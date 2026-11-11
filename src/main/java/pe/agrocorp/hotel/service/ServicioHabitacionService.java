package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ServicioHabitacionDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.SecurityUtils;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Servicio a la habitacion.
 *
 * El cliente con check-in activo solicita productos; recepcion aprueba o
 * rechaza. Al aprobar se crea un cargo CONSUMO en el folio de la estadia, que
 * se liquida en el check-out junto con el resto del saldo.
 *
 * Reglas:
 *  - Solo se puede pedir con una estadia ACTIVA (check-in hecho).
 *  - El total lo calcula el servidor: el cliente nunca envia precios.
 *  - El precio y el nombre del producto se congelan en la linea.
 *  - Aprobar y rechazar son idempotentes: una segunda llamada no duplica.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ServicioHabitacionService {

    private final ProductoRepository productoRepository;
    private final SolicitudConsumoRepository solicitudRepository;
    private final EstadiaRepository estadiaRepository;
    private final FolioRepository folioRepository;
    private final CargoFolioRepository cargoRepository;

    // ==================================================================
    // Catalogo
    // ==================================================================

    @Transactional(readOnly = true)
    public List<ProductoDto> catalogo(String categoria) {
        List<Producto> productos = (categoria != null && !categoria.isBlank())
                ? productoRepository.findByActivoTrueAndCategoriaOrderByNombreAsc(
                        categoria.trim().toUpperCase())
                : productoRepository.findByActivoTrueOrderByCategoriaAscNombreAsc();

        return productos.stream().map(this::toDto).toList();
    }

    @Transactional(readOnly = true)
    public List<ProductoDto> catalogoAdmin() {
        return productoRepository.findAllByOrderByCategoriaAscNombreAsc()
                .stream().map(this::toDto).toList();
    }

    @Transactional
    public ProductoDto crearProducto(CrearProductoRequest request) {
        String categoria = validarCategoria(request.categoria());

        if (productoRepository.existsByNombreIgnoreCase(request.nombre().trim())) {
            throw new BusinessException("Ya existe un producto con ese nombre",
                    HttpStatus.CONFLICT, "PRODUCTO_DUPLICADO");
        }

        Producto producto = Producto.builder()
                .nombre(request.nombre().trim())
                .descripcion(request.descripcion())
                .categoria(categoria)
                .precio(request.precio())
                .imagenUrl(request.imagenUrl())
                .activo(true)
                .build();

        return toDto(productoRepository.save(producto));
    }

    @Transactional
    public ProductoDto actualizarProducto(Long id, ActualizarProductoRequest request) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Producto no encontrado",
                        HttpStatus.NOT_FOUND));

        String categoria = validarCategoria(request.categoria());

        productoRepository.findByNombreIgnoreCase(request.nombre().trim())
                .filter(otro -> !otro.getId().equals(id))
                .ifPresent(otro -> {
                    throw new BusinessException("Ya existe un producto con ese nombre",
                            HttpStatus.CONFLICT, "PRODUCTO_DUPLICADO");
                });

        producto.setNombre(request.nombre().trim());
        producto.setDescripcion(request.descripcion());
        producto.setCategoria(categoria);
        producto.setPrecio(request.precio());
        producto.setImagenUrl(request.imagenUrl());
        producto.setActivo(request.activo());

        return toDto(productoRepository.save(producto));
    }

    // ==================================================================
    // Cliente: crear y consultar solicitudes
    // ==================================================================

    @Transactional
    public SolicitudDto crearSolicitud(CrearSolicitudRequest request) {
        Long usuarioId = SecurityUtils.requerirId();

        Estadia estadia = estadiaActivaDe(usuarioId);

        // Un solo producto por linea, cantidades agrupadas.
        Map<Long, Integer> pedido = new LinkedHashMap<>();
        for (ItemSolicitudRequest item : request.items()) {
            pedido.merge(item.productoId(), item.cantidad(), Integer::sum);
        }

        SolicitudConsumo solicitud = SolicitudConsumo.builder()
                .codigo(generarCodigo())
                .estadia(estadia)
                .habitacion(estadia.getHabitacion())
                .huesped(titularDe(estadia, usuarioId))
                .estado(EstadoSolicitud.PENDIENTE)
                .total(BigDecimal.ZERO)
                .observaciones(request.observaciones())
                .creadoPor(usuarioId)
                .items(new ArrayList<>())
                .build();

        BigDecimal total = BigDecimal.ZERO;

        for (Map.Entry<Long, Integer> entrada : pedido.entrySet()) {
            Producto producto = productoRepository.findById(entrada.getKey())
                    .orElseThrow(() -> new BusinessException(
                            "Producto no encontrado: " + entrada.getKey(),
                            HttpStatus.NOT_FOUND));

            if (!Boolean.TRUE.equals(producto.getActivo())) {
                throw new BusinessException(
                        "El producto ya no esta disponible: " + producto.getNombre(),
                        HttpStatus.CONFLICT, "PRODUCTO_INACTIVO");
            }

            int cantidad = entrada.getValue();
            BigDecimal subtotal = producto.getPrecio()
                    .multiply(BigDecimal.valueOf(cantidad))
                    .setScale(2, RoundingMode.HALF_UP);

            solicitud.getItems().add(SolicitudConsumoItem.builder()
                    .solicitud(solicitud)
                    .producto(producto)
                    .productoNombre(producto.getNombre())
                    .cantidad(cantidad)
                    .precioUnitario(producto.getPrecio())
                    .subtotal(subtotal)
                    .build());

            total = total.add(subtotal);
        }

        solicitud.setTotal(total.setScale(2, RoundingMode.HALF_UP));

        SolicitudConsumo guardada = solicitudRepository.save(solicitud);

        log.info("Solicitud {} creada: estadia={} habitacion={} total={}",
                guardada.getCodigo(), estadia.getId(),
                estadia.getHabitacion().getNumero(), total);

        return toDto(guardada);
    }

    @Transactional(readOnly = true)
    public List<SolicitudDto> misSolicitudes() {
        Long usuarioId = SecurityUtils.requerirId();
        return solicitudRepository.findByCreadoPor(usuarioId)
                .stream().map(this::toDto).toList();
    }

    /**
     * El cliente anula su solicitud mientras sigue PENDIENTE.
     * Una vez gestionada por recepcion ya no se toca.
     */
    @Transactional
    public SolicitudDto cancelarSolicitud(Long id) {
        Long usuarioId = SecurityUtils.requerirId();

        SolicitudConsumo solicitud = solicitudRepository.findByIdConDetalle(id)
                .orElseThrow(() -> new BusinessException("Solicitud no encontrada",
                        HttpStatus.NOT_FOUND));

        if (!usuarioId.equals(solicitud.getCreadoPor())) {
            throw new BusinessException("Esta solicitud no es tuya",
                    HttpStatus.FORBIDDEN, "SIN_PERMISOS");
        }

        if (!solicitud.pendiente()) {
            throw new BusinessException(
                    "La solicitud ya fue gestionada por recepcion",
                    HttpStatus.CONFLICT, "SOLICITUD_GESTIONADA");
        }

        solicitud.setEstado(EstadoSolicitud.CANCELADA);
        solicitud.setGestionadoEn(OffsetDateTime.now());

        return toDto(solicitudRepository.save(solicitud));
    }

    // ==================================================================
    // Recepcion: cola y gestion
    // ==================================================================

    @Transactional(readOnly = true)
    public List<SolicitudDto> colaPendientes() {
        return solicitudRepository
                .findByEstadoConDetalle(EstadoSolicitud.PENDIENTE)
                .stream().map(this::toDto).toList();
    }

    @Transactional(readOnly = true)
    public List<SolicitudDto> listarPorEstado(String estado) {
        String filtro = (estado == null || estado.isBlank())
                ? EstadoSolicitud.PENDIENTE
                : estado.trim().toUpperCase();

        return solicitudRepository.findByEstadoConDetalle(filtro)
                .stream().map(this::toDto).toList();
    }

    @Transactional(readOnly = true)
    public SolicitudDto obtener(Long id) {
        return toDto(buscarConDetalle(id));
    }

    /**
     * Aprueba y carga al folio. Idempotente: si ya estaba aprobada devuelve la
     * misma respuesta sin duplicar el cargo.
     */
    @Transactional
    public SolicitudDto aprobar(Long id, AprobarSolicitudRequest request) {
        SolicitudConsumo solicitud = buscarConDetalle(id);

        if (EstadoSolicitud.APROBADA.equals(solicitud.getEstado())
                || EstadoSolicitud.ENTREGADA.equals(solicitud.getEstado())) {
            return toDto(solicitud);
        }

        if (!solicitud.pendiente()) {
            throw new BusinessException(
                    "La solicitud esta en estado " + solicitud.getEstado()
                            + " y no se puede aprobar",
                    HttpStatus.CONFLICT, "ESTADO_SOLICITUD_INVALIDO");
        }

        Folio folio = folioRepository
                .findByReservaId(solicitud.getEstadia().getReservaHabitacion()
                        .getReserva().getId())
                .orElseThrow(() -> new BusinessException(
                        "No hay folio para la estadia",
                        HttpStatus.CONFLICT, "FOLIO_NO_ENCONTRADO"));

        if (!"ABIERTO".equals(folio.getEstado())) {
            throw new BusinessException("El folio esta cerrado: no admite cargos",
                    HttpStatus.CONFLICT, "FOLIO_CERRADO");
        }

        CargoFolio cargo = cargoRepository.save(CargoFolio.builder()
                .folio(folio)
                .concepto("CONSUMO")
                .descripcion(descripcionCargo(solicitud))
                .cantidad(BigDecimal.ONE)
                .precioUnitario(solicitud.getTotal())
                .monto(solicitud.getTotal())
                .fechaCargo(LocalDate.now())
                .creadoPor(SecurityUtils.id())
                .build());

        solicitud.setEstado(EstadoSolicitud.APROBADA);
        solicitud.setCargoId(cargo.getId());
        solicitud.setGestionadoPor(SecurityUtils.id());
        solicitud.setGestionadoEn(OffsetDateTime.now());

        if (request != null && request.observacion() != null
                && !request.observacion().isBlank()) {
            String previa = solicitud.getObservaciones();
            solicitud.setObservaciones((previa == null || previa.isBlank())
                    ? request.observacion()
                    : previa + " | " + request.observacion());
        }

        log.info("Solicitud {} aprobada: cargo={} monto={}",
                solicitud.getCodigo(), cargo.getId(), solicitud.getTotal());

        return toDto(solicitudRepository.save(solicitud));
    }

    @Transactional
    public SolicitudDto rechazar(Long id, RechazarSolicitudRequest request) {
        SolicitudConsumo solicitud = buscarConDetalle(id);

        if (EstadoSolicitud.RECHAZADA.equals(solicitud.getEstado())) {
            return toDto(solicitud);
        }

        if (!solicitud.pendiente()) {
            throw new BusinessException(
                    "Solo se rechaza una solicitud pendiente. Estado actual: "
                            + solicitud.getEstado(),
                    HttpStatus.CONFLICT, "ESTADO_SOLICITUD_INVALIDO");
        }

        solicitud.setEstado(EstadoSolicitud.RECHAZADA);
        solicitud.setMotivoRechazo(request.motivo());
        solicitud.setGestionadoPor(SecurityUtils.id());
        solicitud.setGestionadoEn(OffsetDateTime.now());

        log.info("Solicitud {} rechazada: {}", solicitud.getCodigo(), request.motivo());

        return toDto(solicitudRepository.save(solicitud));
    }

    /** Marca la entrega fisica en la habitacion. */
    @Transactional
    public SolicitudDto entregar(Long id) {
        SolicitudConsumo solicitud = buscarConDetalle(id);

        if (EstadoSolicitud.ENTREGADA.equals(solicitud.getEstado())) {
            return toDto(solicitud);
        }

        if (!EstadoSolicitud.APROBADA.equals(solicitud.getEstado())) {
            throw new BusinessException(
                    "Solo se entrega una solicitud aprobada. Estado actual: "
                            + solicitud.getEstado(),
                    HttpStatus.CONFLICT, "ESTADO_SOLICITUD_INVALIDO");
        }

        solicitud.setEstado(EstadoSolicitud.ENTREGADA);
        solicitud.setGestionadoPor(SecurityUtils.id());
        solicitud.setGestionadoEn(OffsetDateTime.now());

        return toDto(solicitudRepository.save(solicitud));
    }

    // ==================================================================
    // Apoyo
    // ==================================================================

    /**
     * Estadía activa del usuario autenticado.
     * Es la puerta de entrada: sin check-in no hay servicio a la habitacion.
     */
    private Estadia estadiaActivaDe(Long usuarioId) {
        return estadiaRepository
                .findFirstActivaPorUsuario(usuarioId)
                .orElseThrow(() -> new BusinessException(
                        "Necesitas un check-in activo para pedir servicio a la habitacion",
                        HttpStatus.CONFLICT, "SIN_ESTADIA_ACTIVA"));
    }

    private Huesped titularDe(Estadia estadia, Long usuarioId) {
        return estadia.getHuespedes().stream()
                .map(EstadiaHuesped::getHuesped)
                .filter(h -> h.getUsuario() != null
                        && usuarioId.equals(h.getUsuario().getId()))
                .findFirst()
                .orElseGet(() -> estadia.getReservaHabitacion().getReserva()
                        .getHuespedTitular());
    }

    private SolicitudConsumo buscarConDetalle(Long id) {
        return solicitudRepository.findByIdConDetalle(id)
                .orElseThrow(() -> new BusinessException("Solicitud no encontrada",
                        HttpStatus.NOT_FOUND));
    }

    private String descripcionCargo(SolicitudConsumo solicitud) {
        String detalle = solicitud.getItems().stream()
                .map(i -> i.getCantidad() + "x " + i.getProductoNombre())
                .reduce((a, b) -> a + ", " + b)
                .orElse("Consumo");

        String texto = "Habitacion " + solicitud.getHabitacion().getNumero()
                + " - " + solicitud.getCodigo() + ": " + detalle;

        return texto.length() > 255 ? texto.substring(0, 252) + "..." : texto;
    }

    private String validarCategoria(String categoria) {
        String normalizada = categoria.trim().toUpperCase();
        if (!CategoriaProducto.valida(normalizada)) {
            throw new BusinessException("Categoria invalida: " + categoria,
                    HttpStatus.BAD_REQUEST, "CATEGORIA_INVALIDA");
        }
        return normalizada;
    }

    private String generarCodigo() {
        Long ultimo = solicitudRepository.ultimoSecuencial();
        long siguiente = (ultimo == null ? 0 : ultimo) + 1;
        String anio = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyy"));
        return String.format("SC-%s-%05d", anio, siguiente);
    }

    private ProductoDto toDto(Producto p) {
        return new ProductoDto(p.getId(), p.getNombre(), p.getDescripcion(),
                p.getCategoria(), p.getPrecio(), p.getImagenUrl(), p.getActivo());
    }

    private SolicitudDto toDto(SolicitudConsumo s) {
        List<ItemSolicitudDto> items = s.getItems().stream()
                .map(i -> new ItemSolicitudDto(i.getId(),
                        i.getProducto().getId(), i.getProductoNombre(),
                        i.getCantidad(), i.getPrecioUnitario(), i.getSubtotal()))
                .toList();

        return new SolicitudDto(
                s.getId(),
                s.getCodigo(),
                s.getEstado(),
                s.getEstadia() != null ? s.getEstadia().getId() : null,
                s.getHabitacion() != null ? s.getHabitacion().getId() : null,
                s.getHabitacion() != null ? s.getHabitacion().getNumero() : null,
                s.getHuesped() != null ? s.getHuesped().getId() : null,
                s.getHuesped() != null ? s.getHuesped().nombreCompleto() : null,
                s.getTotal(),
                s.totalUnidades(),
                s.getObservaciones(),
                s.getMotivoRechazo(),
                s.getCargoId(),
                s.getCreadoEn(),
                s.getGestionadoEn(),
                items);
    }
}
