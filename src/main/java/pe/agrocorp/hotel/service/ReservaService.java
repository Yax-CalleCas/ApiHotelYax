package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.config.NegocioProperties;
import pe.agrocorp.hotel.dto.InventarioDtos.DisponibilidadDto;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.mapper.DtoMapper;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.SecurityUtils;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/** Reservas: creacion, consulta, cancelacion y disponibilidad. */
@Service
@RequiredArgsConstructor
@Slf4j
public class ReservaService {

    private final ReservaRepository reservaRepository;
    private final ReservaHabitacionRepository lineaRepository;
    private final HabitacionRepository habitacionRepository;
    private final CategoriaHabitacionRepository categoriaRepository;
    private final SedeRepository sedeRepository;
    private final HuespedRepository huespedRepository;
    private final UsuarioRepository usuarioRepository;
    private final PoliticaCancelacionRepository politicaRepository;
    private final TarifaRepository tarifaRepository;
    private final FolioRepository folioRepository;
    private final FolioService folioService;
    private final PagoRepository pagoRepository;
    private final NotificacionService notificacionService;
    private final NegocioProperties negocio;
    private final DtoMapper mapper;

    // ------------------------------------------------------------------
    // Disponibilidad
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public List<DisponibilidadDto> consultarDisponibilidad(Long sedeId, LocalDate checkIn,
                                                           LocalDate checkOut) {
        validarRango(checkIn, checkOut);

        List<CategoriaHabitacion> categorias =
                categoriaRepository.findBySedeIdAndActivoTrueOrderByNombreAsc(sedeId);

        return categorias.stream()
                .map(cat -> {
                    List<Habitacion> libres = habitacionRepository
                            .disponibles(cat.getId(), checkIn, checkOut);

                    if (libres.isEmpty()) {
                        return null;
                    }

                    BigDecimal precio = precioParaRango(cat.getId(), checkIn, checkOut);

                    return new DisponibilidadDto(cat.getId(), cat.getNombre(),
                            cat.getDescripcion(), cat.getImagenUrl(), precio,
                            libres.size(), cat.getCapacidadAdultos(), cat.getCapacidadNinos(),
                            cat.getCamas(), cat.getMetrosCuadrados());
                })
                .filter(java.util.Objects::nonNull)
                .sorted(Comparator.comparing(DisponibilidadDto::precioDesde))
                .toList();
    }

    private BigDecimal precioParaRango(Long categoriaId, LocalDate checkIn, LocalDate checkOut) {
        List<Tarifa> tarifas = tarifaRepository
                .findByCategoriaIdOrderByTemporadaPrioridadDesc(categoriaId).stream()
                .filter(t -> Boolean.TRUE.equals(t.getActivo()))
                .toList();

        if (tarifas.isEmpty()) {
            return BigDecimal.ZERO;
        }

        // 1) Tarifa de una temporada que cubra la fecha de entrada.
        var enTemporada = tarifas.stream()
                .filter(t -> Boolean.TRUE.equals(t.getTemporada().getActivo()))
                .filter(t -> t.getTemporada().contiene(checkIn))
                .findFirst();

        if (enTemporada.isPresent()) {
            return enTemporada.get().getPrecioNoche();
        }

        // 2) Sin temporada vigente (p. ej. fecha fuera del calendario anual):
        //    se usa la tarifa base de mayor prioridad. Un hotel siempre tiene
        //    una tarifa de referencia; nunca se devuelve 0 si existe alguna.
        return tarifas.get(0).getPrecioNoche();
    }

    // ------------------------------------------------------------------
    // Creacion
    // ------------------------------------------------------------------

    @Transactional
    public ReservaDto crear(CrearReservaRequest request) {
        validarRango(request.lineas().get(0).checkIn(), request.lineas().get(0).checkOut());

        Sede sede = sedeRepository.findById(request.sedeId())
                .orElseThrow(() -> new BusinessException("Sede no encontrada",
                        HttpStatus.NOT_FOUND));

        Huesped titular = resolverHuesped(request);

        PoliticaCancelacion politica = politicaRepository.findFirstByActivoTrueOrderByIdAsc()
                .orElseGet(() -> politicaRepository.save(
                        PoliticaCancelacion.builder().nombre("Flexible").build()));

        boolean esCliente = SecurityUtils.esCliente();

        Reserva reserva = Reserva.builder()
                .codigo(generarCodigo())
                .sede(sede)
                .huespedTitular(titular)
                .canal(request.canal() != null ? request.canal()
                        : (esCliente ? "APP" : "MOSTRADOR"))
                .estado(esCliente ? EstadoReserva.PENDIENTE : EstadoReserva.CONFIRMADA)
                .checkIn(request.lineas().stream().map(LineaReservaRequest::checkIn)
                        .min(LocalDate::compareTo).orElseThrow())
                .checkOut(request.lineas().stream().map(LineaReservaRequest::checkOut)
                        .max(LocalDate::compareTo).orElseThrow())
                .adultos(request.lineas().stream().mapToInt(LineaReservaRequest::adultos).sum())
                .ninos(request.lineas().stream().mapToInt(
                        l -> l.ninos() != null ? l.ninos() : 0).sum())
                .politica(politica)
                .observaciones(request.observaciones())
                .creadoPor(SecurityUtils.id())
                .build();

        BigDecimal total = BigDecimal.ZERO;
        List<ReservaHabitacion> lineas = new ArrayList<>();

        for (LineaReservaRequest lineaReq : request.lineas()) {
            CategoriaHabitacion categoria = categoriaRepository.findById(lineaReq.categoriaId())
                    .orElseThrow(() -> new BusinessException("Categoria no encontrada",
                            HttpStatus.NOT_FOUND));

            if (!categoria.getSede().getId().equals(sede.getId())) {
                throw new BusinessException("La categoria pertenece a otra sede",
                        HttpStatus.BAD_REQUEST, "CATEGORIA_SEDE_INCOHERENTE");
            }

            validarRango(lineaReq.checkIn(), lineaReq.checkOut());
            validarCapacidad(categoria, lineaReq);

            BigDecimal precio = precioParaRango(categoria.getId(),
                    lineaReq.checkIn(), lineaReq.checkOut());

            if (precio.compareTo(BigDecimal.ZERO) <= 0) {
                throw new BusinessException(
                        "No hay tarifa configurada para " + categoria.getNombre()
                                + " en las fechas solicitadas",
                        HttpStatus.CONFLICT, "SIN_TARIFA");
            }

            Habitacion asignada = resolverHabitacion(categoria, lineaReq);

            ReservaHabitacion linea = ReservaHabitacion.builder()
                    .reserva(reserva)
                    .categoria(categoria)
                    .habitacion(asignada)
                    .checkIn(lineaReq.checkIn())
                    .checkOut(lineaReq.checkOut())
                    .precioNoche(precio)
                    .adultos(lineaReq.adultos())
                    .ninos(lineaReq.ninos() != null ? lineaReq.ninos() : 0)
                    .estado("ACTIVA")
                    .build();

            lineas.add(linea);
            total = total.add(linea.subtotal());
        }

        total = total.setScale(2, RoundingMode.HALF_UP);
        BigDecimal deposito = total
                .multiply(negocio.getDepositoPorcentaje())
                .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);

        reserva.setMontoTotal(total);
        reserva.setDepositoRequerido(deposito);
        reserva.setLineas(lineas);

        // La reserva PENDIENTE bloquea inventario solo hasta expiraEn.
        if (EstadoReserva.PENDIENTE.equals(reserva.getEstado())) {
            reserva.setExpiraEn(OffsetDateTime.now()
                    .plusMinutes(negocio.getReservaExpiracionMinutos()));
        }

        Reserva guardada = reservaRepository.save(reserva);

        // El folio se crea junto con la reserva (misma transaccion).
        Folio folio = Folio.builder()
                .reserva(guardada)
                .estado("ABIERTO")
                .saldo(BigDecimal.ZERO)
                .build();
        folioRepository.save(folio);

        // Cargo de alojamiento: una linea por noche y habitacion.
        folioService.generarCargosAlojamiento(guardada, folio);

        notificacionService.notificarNuevaReserva(guardada);

        log.info("Reserva {} creada: sede={} total={} deposito={}",
                guardada.getCodigo(), sede.getCodigo(), total, deposito);

        return mapper.toDtoConFolio(guardada, folioService.construirFolio(folio.getId()));
    }

    private Habitacion resolverHabitacion(CategoriaHabitacion categoria,
                                          LineaReservaRequest linea) {
        if (linea.habitacionId() != null) {
            Habitacion habitacion = habitacionRepository.findById(linea.habitacionId())
                    .orElseThrow(() -> new BusinessException("Habitacion no encontrada",
                            HttpStatus.NOT_FOUND));

            if (!habitacion.getCategoria().getId().equals(categoria.getId())) {
                throw new BusinessException(
                        "La habitacion indicada no pertenece a la categoria",
                        HttpStatus.BAD_REQUEST, "HABITACION_CATEGORIA_INCOHERENTE");
            }
            if (EstadoHabitacion.FUERA_SERVICIO.equals(habitacion.getEstado())) {
                throw new BusinessException("La habitacion esta fuera de servicio",
                        HttpStatus.CONFLICT, "HABITACION_FUERA_SERVICIO");
            }
            return habitacion;
        }

        // Sin habitacion explicita: el sistema asigna la primera libre.
        return habitacionRepository.disponibles(categoria.getId(),
                        linea.checkIn(), linea.checkOut())
                .stream()
                .findFirst()
                .orElseThrow(() -> new BusinessException(
                        "No hay habitaciones disponibles de " + categoria.getNombre()
                                + " para esas fechas",
                        HttpStatus.CONFLICT, "SIN_DISPONIBILIDAD"));
    }

    private void validarCapacidad(CategoriaHabitacion categoria, LineaReservaRequest linea) {
        int adultos = linea.adultos();
        int ninos = linea.ninos() != null ? linea.ninos() : 0;

        if (adultos > categoria.getCapacidadAdultos()) {
            throw new BusinessException(
                    "La categoria " + categoria.getNombre() + " admite maximo "
                            + categoria.getCapacidadAdultos() + " adultos",
                    HttpStatus.BAD_REQUEST, "CAPACIDAD_EXCEDIDA");
        }
        if (ninos > categoria.getCapacidadNinos()) {
            throw new BusinessException(
                    "La categoria " + categoria.getNombre() + " admite maximo "
                            + categoria.getCapacidadNinos() + " ninos",
                    HttpStatus.BAD_REQUEST, "CAPACIDAD_EXCEDIDA");
        }
    }

    private Huesped resolverHuesped(CrearReservaRequest request) {
        if (request.huespedId() != null) {
            return huespedRepository.findById(request.huespedId())
                    .orElseThrow(() -> new BusinessException("Huesped no encontrado",
                            HttpStatus.NOT_FOUND));
        }

        if (request.huespedNuevo() != null) {
            CrearHuespedRequest h = request.huespedNuevo();
            return huespedRepository
                    .findByTipoDocumentoAndNumeroDocumento(h.tipoDocumento(), h.numeroDocumento())
                    .orElseGet(() -> huespedRepository.save(Huesped.builder()
                            .tipoDocumento(h.tipoDocumento())
                            .numeroDocumento(h.numeroDocumento())
                            .nombres(h.nombres())
                            .apellidos(h.apellidos())
                            .email(h.email())
                            .telefono(h.telefono())
                            .nacionalidad(h.nacionalidad())
                            .notas(h.notas())
                            .build()));
        }

        // Cliente autenticado: su ficha de huesped.
        Long usuarioId = SecurityUtils.requerirId();
        return huespedRepository.findByUsuarioId(usuarioId)
                .orElseThrow(() -> new BusinessException(
                        "No tienes ficha de huesped. Completa tus datos para reservar.",
                        HttpStatus.CONFLICT, "HUESPED_REQUERIDO"));
    }

    private String generarCodigo() {
        Integer ultimo = reservaRepository.ultimoSecuencial();
        int siguiente = (ultimo == null ? 0 : ultimo) + 1;
        String anio = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyy"));
        return String.format("RES-%s-%05d", anio, siguiente);
    }

    // ------------------------------------------------------------------
    // Consulta
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public List<ReservaResumenDto> listar(Long sedeId, String estado,
                                          LocalDate desde, LocalDate hasta) {
        Long sedeFiltro = sedeId;

        if (sedeFiltro == null && !SecurityUtils.esAdmin()) {
            // Sin sede explicita, el usuario solo ve las suyas.
            return resumenesDe(reservasDeCliente());
        }

        if (sedeFiltro == null) {
            sedeFiltro = sedeRepository.findByActivoTrueOrderByNombreAsc().stream()
                    .findFirst()
                    .map(Sede::getId)
                    .orElseThrow(() -> new BusinessException("No hay sedes configuradas",
                            HttpStatus.NOT_FOUND));
        }

        LocalDate desdeFiltro = desde != null ? desde : LocalDate.now().minusMonths(1);
        LocalDate hastaFiltro = hasta != null ? hasta : LocalDate.now().plusMonths(6);

        return resumenesDe(reservaRepository.buscar(sedeFiltro,
                estado != null && !estado.isBlank() ? estado.toUpperCase() : null,
                desdeFiltro, hastaFiltro));
    }

    @Transactional(readOnly = true)
    public List<ReservaResumenDto> misReservas() {
        return resumenesDe(reservasDeCliente());
    }

    /**
     * Resumen con el estado del deposito resuelto en una sola consulta.
     *
     * Asi la app puede decidir si muestra "Pagar deposito", "Pago en revision"
     * o "Confirmada" sin pedir el folio completo de cada reserva.
     */
    private List<ReservaResumenDto> resumenesDe(List<Reserva> reservas) {
        if (reservas.isEmpty()) {
            return List.of();
        }

        List<Long> ids = reservas.stream().map(Reserva::getId).toList();

        java.util.Set<Long> conDeposito = new java.util.HashSet<>(
                pagoRepository.reservasConPagoCompletado(ids, Pago.DEPOSITO));
        java.util.Set<Long> enRevision = new java.util.HashSet<>(
                pagoRepository.reservasConPagoEnRevision(ids,
                        java.util.Set.of(Pago.PENDIENTE, Pago.EN_VERIFICACION)));

        return reservas.stream()
                .map(r -> mapper.toResumen(r,
                        conDeposito.contains(r.getId()),
                        enRevision.contains(r.getId())))
                .toList();
    }

    private List<Reserva> reservasDeCliente() {
        Long usuarioId = SecurityUtils.requerirId();
        return reservaRepository.findByUsuarioCliente(usuarioId);
    }

    @Transactional(readOnly = true)
    public ReservaDto obtener(Long id) {
        Reserva reserva = reservaRepository.findByIdCompleta(id)
                .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                        HttpStatus.NOT_FOUND));

        validarAcceso(reserva);

        return mapper.toDtoConFolio(reserva, folioService.construirFolioPorReserva(id));
    }

    @Transactional(readOnly = true)
    public ReservaDto obtenerPorCodigo(String codigo) {
        Reserva reserva = reservaRepository.findByCodigoCompleta(codigo)
                .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                        HttpStatus.NOT_FOUND));
        validarAcceso(reserva);
        return mapper.toDtoConFolio(reserva, folioService.construirFolioPorReserva(reserva.getId()));
    }

    private void validarAcceso(Reserva reserva) {
        if (SecurityUtils.esAdmin() || SecurityUtils.tiene("reserva.leer")) {
            return;
        }
        Long usuarioId = SecurityUtils.requerirId();
        boolean esDueno = reserva.getHuespedTitular().getUsuario() != null
                && reserva.getHuespedTitular().getUsuario().getId().equals(usuarioId);
        if (!esDueno) {
            throw new BusinessException("No tienes acceso a esta reserva",
                    HttpStatus.FORBIDDEN, "SIN_PERMISOS");
        }
    }

    // ------------------------------------------------------------------
    // Cancelacion
    // ------------------------------------------------------------------

    @Transactional
    public ReservaDto cancelar(Long id, CancelarReservaRequest request) {
        Reserva reserva = reservaRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                        HttpStatus.NOT_FOUND));

        validarAcceso(reserva);

        if (EstadoReserva.CANCELADA.equals(reserva.getEstado())) {
            // Idempotente: cancelar dos veces no duplica efectos.
            return mapper.toDtoConFolio(reserva, folioService.construirFolioPorReserva(id));
        }

        if (EstadoReserva.COMPLETADA.equals(reserva.getEstado())) {
            throw new BusinessException("Una reserva completada no se puede cancelar",
                    HttpStatus.CONFLICT, "RESERVA_COMPLETADA");
        }

        if (EstadoReserva.EN_CURSO.equals(reserva.getEstado())) {
            throw new BusinessException(
                    "La estadia esta en curso: usa el check-out para finalizarla",
                    HttpStatus.CONFLICT, "ESTADIA_EN_CURSO");
        }

        BigDecimal reembolso = calcularReembolso(reserva);

        reserva.setEstado(EstadoReserva.CANCELADA);
        reserva.setActualizadoEn(OffsetDateTime.now());

        for (ReservaHabitacion linea : reserva.getLineas()) {
            linea.setEstado("CANCELADA");
        }

        reservaRepository.save(reserva);

        // Un pago en revision de una reserva cancelada queda muerto: se rechaza
        // para que no siga apareciendo en la cola de recepcion.
        rechazarPagosEnRevision(reserva.getId(), "Reserva cancelada");

        // Los cargos de alojamiento dejan de ser exigibles: se anulan (nunca se
        // borran) para que una reserva cancelada no siga mostrando saldo pendiente.
        folioService.anularCargosDeAlojamiento(reserva,
                "Reserva cancelada" + (request != null && request.motivo() != null
                        ? ": " + request.motivo() : ""));

        if (reembolso.compareTo(BigDecimal.ZERO) > 0) {
            folioService.registrarReembolso(reserva, reembolso,
                    request != null ? request.motivo() : null);
        }

        notificacionService.notificarCancelacion(reserva, reembolso);

        log.info("Reserva {} cancelada. Reembolso: {}", reserva.getCodigo(), reembolso);

        return mapper.toDtoConFolio(reserva, folioService.construirFolioPorReserva(id));
    }

    /**
     * Politica de reembolso congelada en la reserva:
     *  > limite total      -> 100 % de lo pagado
     *  > limite parcial    -> porcentajeParcial de lo pagado
     *  <= limite parcial   -> sin reembolso
     */
    private BigDecimal calcularReembolso(Reserva reserva) {
        BigDecimal pagado = folioService.totalPagado(reserva.getId());

        if (pagado.compareTo(BigDecimal.ZERO) <= 0) {
            return BigDecimal.ZERO;
        }

        long horasHastaCheckIn = ChronoUnit.HOURS.between(
                OffsetDateTime.now(),
                reserva.getCheckIn().atStartOfDay().atOffset(OffsetDateTime.now().getOffset()));

        PoliticaCancelacion politica = reserva.getPolitica();

        if (horasHastaCheckIn >= politica.getHorasLimiteReembolsoTotal()) {
            return pagado.setScale(2, RoundingMode.HALF_UP);
        }
        if (horasHastaCheckIn >= politica.getHorasLimiteReembolsoParcial()) {
            return pagado.multiply(BigDecimal.valueOf(politica.getPorcentajeParcial()))
                    .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
        }
        return BigDecimal.ZERO;
    }

    /**
     * Job: libera reservas PENDIENTES cuyo plazo de deposito vencio.
     * Se ejecuta cada minuto; el lock pesimista evita doble proceso.
     *
     * Una reserva con un pago en revision (PENDIENTE/EN_VERIFICACION) NO se
     * libera: el cliente ya hizo su parte y solo falta que recepcion la valide.
     * Se le concede el mismo plazo extra desde la creacion del pago.
     */
    @Transactional
    public int expirarPendientes() {
        List<Reserva> vencidas = reservaRepository.pendientesVencidas(OffsetDateTime.now());
        int expiradas = 0;

        for (Reserva reserva : vencidas) {
            Reserva bloqueada = reservaRepository.findByIdForUpdate(reserva.getId())
                    .orElse(null);
            if (bloqueada == null || !EstadoReserva.PENDIENTE.equals(bloqueada.getEstado())) {
                continue;
            }

            if (tienePagoEnRevision(bloqueada.getId())) {
                // Margen extra para que recepcion resuelva la revision.
                if (bloqueada.getExpiraEn() == null
                        || bloqueada.getExpiraEn()
                                .plusMinutes(negocio.getReservaExpiracionMinutos())
                                .isAfter(OffsetDateTime.now())) {
                    continue;
                }
                log.warn("Reserva {} lleva demasiado tiempo con un pago sin validar",
                        bloqueada.getCodigo());
            }

            liberarReserva(bloqueada, "expirada por falta de deposito");
            expiradas++;
        }

        return expiradas;
    }

    private boolean tienePagoEnRevision(Long reservaId) {
        return pagoRepository.findFirstByFolioReservaIdAndEstadoInOrderByCreadoEnDesc(
                reservaId, java.util.Set.of(Pago.PENDIENTE, Pago.EN_VERIFICACION))
                .isPresent();
    }

    /** Rechaza los pagos abiertos de una reserva que deja de existir. */
    private void rechazarPagosEnRevision(Long reservaId, String motivo) {
        List<Pago> abiertos = pagoRepository.findByFolioReservaIdAndEstadoIn(
                reservaId, java.util.Set.of(Pago.PENDIENTE, Pago.EN_VERIFICACION));

        for (Pago pago : abiertos) {
            pago.setEstado(Pago.RECHAZADO);
            pago.setMotivoRechazo(motivo);
            pago.setVerificadoEn(OffsetDateTime.now());
            pagoRepository.save(pago);
        }

        if (!abiertos.isEmpty()) {
            log.info("Reserva {}: {} pagos en revision rechazados ({})",
                    reservaId, abiertos.size(), motivo);
        }
    }

    /**
     * Libera una reserva no confirmada: cancela sus lineas y anula los cargos
     * de alojamiento para que el huesped no quede como deudor de una estadia
     * que ya no va a ocurrir (el trigger del folio recalcula el saldo a cero).
     */
    private void liberarReserva(Reserva reserva, String motivo) {
        reserva.setEstado(EstadoReserva.CANCELADA);
        reserva.setExpiraEn(null);

        for (ReservaHabitacion linea : reserva.getLineas()) {
            linea.setEstado("CANCELADA");
        }
        reservaRepository.save(reserva);

        rechazarPagosEnRevision(reserva.getId(), "Reserva " + motivo);
        folioService.anularCargosDeAlojamiento(reserva, "Reserva " + motivo);

        log.info("Reserva {} {} y liberada", reserva.getCodigo(), motivo);
    }

    private void validarRango(LocalDate checkIn, LocalDate checkOut) {
        if (checkIn == null || checkOut == null) {
            throw new BusinessException("Las fechas son obligatorias",
                    HttpStatus.BAD_REQUEST, "FECHAS_REQUERIDAS");
        }
        if (!checkOut.isAfter(checkIn)) {
            throw new BusinessException("La fecha de salida debe ser posterior a la de entrada",
                    HttpStatus.BAD_REQUEST, "FECHAS_INVALIDAS");
        }
        if (checkIn.isBefore(LocalDate.now())) {
            throw new BusinessException("No se puede reservar para fechas pasadas",
                    HttpStatus.BAD_REQUEST, "FECHA_PASADA");
        }
    }
}
