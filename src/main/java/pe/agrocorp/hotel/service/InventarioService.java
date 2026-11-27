package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.InventarioDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.mapper.DtoMapper;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.SecurityUtils;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/** Inventario: pisos, categorias, habitaciones, temporadas, tarifas. */
@Service
@RequiredArgsConstructor
public class InventarioService {

    private final SedeRepository sedeRepository;
    private final PisoRepository pisoRepository;
    private final CategoriaHabitacionRepository categoriaRepository;
    private final HabitacionRepository habitacionRepository;
    private final TemporadaRepository temporadaRepository;
    private final TarifaRepository tarifaRepository;
    private final HabitacionEstadoLogRepository logRepository;
    private final DtoMapper mapper;

    // ------------------------------------------------------------------
    // Sedes (lectura publica)
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public List<pe.agrocorp.hotel.dto.AuthDtos.SedeDto> listarSedes() {
        return sedeRepository.findByActivoTrueOrderByNombreAsc().stream()
                .map(mapper::toDto).toList();
    }

    // ------------------------------------------------------------------
    // Pisos
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public List<PisoDto> listarPisos(Long sedeId) {
        return pisoRepository.findBySedeIdOrderByNumeroAsc(sedeId).stream()
                .map(mapper::toDto).toList();
    }

    @Transactional
    public PisoDto crearPiso(CrearPisoRequest request) {
        Sede sede = buscarSede(request.sedeId());

        if (pisoRepository.existsBySedeIdAndNumero(sede.getId(), request.numero())) {
            throw new BusinessException("Ya existe un piso con ese numero en la sede",
                    HttpStatus.CONFLICT, "PISO_DUPLICADO");
        }

        Piso piso = Piso.builder()
                .sede(sede)
                .numero(request.numero())
                .nombre(request.nombre())
                .activo(true)
                .build();

        return mapper.toDto(pisoRepository.save(piso));
    }

    @Transactional
    public PisoDto actualizarPiso(Long id, CrearPisoRequest request) {
        Piso piso = pisoRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Piso no encontrado",
                        HttpStatus.NOT_FOUND));

        if (pisoRepository.existsBySedeIdAndNumeroAndIdNot(
                piso.getSede().getId(), request.numero(), id)) {
            throw new BusinessException("Ya existe un piso con ese numero en la sede",
                    HttpStatus.CONFLICT, "PISO_DUPLICADO");
        }

        piso.setNumero(request.numero());
        piso.setNombre(request.nombre());
        return mapper.toDto(pisoRepository.save(piso));
    }

    @Transactional
    public void eliminarPiso(Long id) {
        Piso piso = pisoRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Piso no encontrado",
                        HttpStatus.NOT_FOUND));

        boolean tieneHabitaciones = habitacionRepository
                .listarPorSede(piso.getSede().getId()).stream()
                .anyMatch(h -> h.getPiso().getId().equals(id));

        if (tieneHabitaciones) {
            throw new BusinessException("No puedes eliminar un piso con habitaciones activas",
                    HttpStatus.CONFLICT, "PISO_CON_HABITACIONES");
        }

        piso.setActivo(false);
        pisoRepository.save(piso);
    }

    // ------------------------------------------------------------------
    // Categorias
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public List<CategoriaDto> listarCategorias(Long sedeId) {
        return categoriaRepository.findBySedeIdOrderByNombreAsc(sedeId).stream()
                .map(c -> mapper.toDto(c, precioBase(c.getId())))
                .toList();
    }

    @Transactional
    public CategoriaDto crearCategoria(CrearCategoriaRequest request) {
        Sede sede = buscarSede(request.sedeId());

        if (categoriaRepository.existsBySedeIdAndNombreIgnoreCase(
                sede.getId(), request.nombre())) {
            throw new BusinessException("Ya existe una categoria con ese nombre",
                    HttpStatus.CONFLICT, "CATEGORIA_DUPLICADA");
        }

        CategoriaHabitacion categoria = CategoriaHabitacion.builder()
                .sede(sede)
                .nombre(request.nombre().trim())
                .descripcion(request.descripcion())
                .capacidadAdultos(request.capacidadAdultos())
                .capacidadNinos(request.capacidadNinos())
                .camas(request.camas())
                .metrosCuadrados(request.metrosCuadrados())
                .imagenUrl(request.imagenUrl())
                .activo(true)
                .build();

        return mapper.toDto(categoriaRepository.save(categoria), null);
    }

    @Transactional
    public CategoriaDto actualizarCategoria(Long id, CrearCategoriaRequest request) {
        CategoriaHabitacion categoria = categoriaRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Categoria no encontrada",
                        HttpStatus.NOT_FOUND));

        if (categoriaRepository.existsBySedeIdAndNombreIgnoreCaseAndIdNot(
                categoria.getSede().getId(), request.nombre(), id)) {
            throw new BusinessException("Ya existe una categoria con ese nombre",
                    HttpStatus.CONFLICT, "CATEGORIA_DUPLICADA");
        }

        categoria.setNombre(request.nombre().trim());
        categoria.setDescripcion(request.descripcion());
        categoria.setCapacidadAdultos(request.capacidadAdultos());
        categoria.setCapacidadNinos(request.capacidadNinos());
        categoria.setCamas(request.camas());
        categoria.setMetrosCuadrados(request.metrosCuadrados());
        categoria.setImagenUrl(request.imagenUrl());

        return mapper.toDto(categoriaRepository.save(categoria),
                precioBase(categoria.getId()));
    }

    @Transactional
    public void eliminarCategoria(Long id) {
        CategoriaHabitacion categoria = categoriaRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Categoria no encontrada",
                        HttpStatus.NOT_FOUND));

        boolean tieneHabitaciones = habitacionRepository
                .listarPorSede(categoria.getSede().getId()).stream()
                .anyMatch(h -> h.getCategoria().getId().equals(id));

        if (tieneHabitaciones) {
            throw new BusinessException(
                    "No puedes eliminar una categoria con habitaciones asignadas",
                    HttpStatus.CONFLICT, "CATEGORIA_CON_HABITACIONES");
        }

        categoria.setActivo(false);
        categoriaRepository.save(categoria);
    }

    // ------------------------------------------------------------------
    // Habitaciones
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public ListaHabitacionesDto listarHabitaciones(Long sedeId, String estado) {
        List<Habitacion> habitaciones = (estado == null || estado.isBlank())
                ? habitacionRepository.listarPorSede(sedeId)
                : habitacionRepository.listarPorSedeYEstado(sedeId, estado.toUpperCase());

        List<HabitacionDto> dtos = habitaciones.stream().map(mapper::toDto).toList();

        ResumenEstado resumen = new ResumenEstado(
                dtos.size(),
                dtos.stream().filter(h -> "DISPONIBLE".equals(h.estado())).count(),
                dtos.stream().filter(h -> "OCUPADA".equals(h.estado())).count(),
                dtos.stream().filter(h -> "LIMPIEZA".equals(h.estado())).count(),
                dtos.stream().filter(h -> "MANTENIMIENTO".equals(h.estado())).count(),
                dtos.stream().filter(h -> "FUERA_SERVICIO".equals(h.estado())).count());

        return new ListaHabitacionesDto(dtos, resumen);
    }

    @Transactional(readOnly = true)
    public HabitacionDto obtenerHabitacion(Long id) {
        return mapper.toDto(buscarHabitacion(id));
    }

    @Transactional
    public HabitacionDto crearHabitacion(CrearHabitacionRequest request) {
        Sede sede = buscarSede(request.sedeId());
        Piso piso = pisoRepository.findById(request.pisoId())
                .orElseThrow(() -> new BusinessException("Piso no encontrado",
                        HttpStatus.NOT_FOUND));
        CategoriaHabitacion categoria = categoriaRepository.findById(request.categoriaId())
                .orElseThrow(() -> new BusinessException("Categoria no encontrada",
                        HttpStatus.NOT_FOUND));

        if (!piso.getSede().getId().equals(sede.getId())) {
            throw new BusinessException("El piso no pertenece a la sede indicada",
                    HttpStatus.BAD_REQUEST, "PISO_SEDE_INCOHERENTE");
        }
        if (!categoria.getSede().getId().equals(sede.getId())) {
            throw new BusinessException("La categoria no pertenece a la sede indicada",
                    HttpStatus.BAD_REQUEST, "CATEGORIA_SEDE_INCOHERENTE");
        }

        if (habitacionRepository.existsBySedeIdAndNumeroIgnoreCase(
                sede.getId(), request.numero())) {
            throw new BusinessException("Ya existe una habitacion con ese numero",
                    HttpStatus.CONFLICT, "HABITACION_DUPLICADA");
        }

        Habitacion habitacion = Habitacion.builder()
                .sede(sede)
                .piso(piso)
                .categoria(categoria)
                .numero(request.numero().trim())
                .estado(EstadoHabitacion.DISPONIBLE)
                .activo(true)
                .build();

        return mapper.toDto(habitacionRepository.save(habitacion));
    }

    /**
     * Regla de negocio: una habitacion OCUPADA no admite cambios estructurales
     * (numero, piso, categoria) porque afectaria a la estadia en curso.
     */
    @Transactional
    public HabitacionDto actualizarHabitacion(Long id, ActualizarHabitacionRequest request) {
        Habitacion habitacion = buscarHabitacion(id);

        if (habitacion.estaOcupada()) {
            throw new BusinessException(
                    "La habitacion esta OCUPADA: no puedes cambiar numero, piso ni categoria "
                            + "mientras haya un huesped alojado.",
                    HttpStatus.CONFLICT, "HABITACION_OCUPADA");
        }

        Piso piso = pisoRepository.findById(request.pisoId())
                .orElseThrow(() -> new BusinessException("Piso no encontrado",
                        HttpStatus.NOT_FOUND));
        CategoriaHabitacion categoria = categoriaRepository.findById(request.categoriaId())
                .orElseThrow(() -> new BusinessException("Categoria no encontrada",
                        HttpStatus.NOT_FOUND));

        // Misma coherencia de sede que en el alta: si no se valida aquí, un
        // cuarto de Lima puede quedar apuntando a una categoria de Piura.
        if (!piso.getSede().getId().equals(habitacion.getSede().getId())) {
            throw new BusinessException("El piso no pertenece a la sede de la habitacion",
                    HttpStatus.BAD_REQUEST, "PISO_SEDE_INCOHERENTE");
        }
        if (!categoria.getSede().getId().equals(habitacion.getSede().getId())) {
            throw new BusinessException(
                    "La categoria no pertenece a la sede de la habitacion",
                    HttpStatus.BAD_REQUEST, "CATEGORIA_SEDE_INCOHERENTE");
        }

        if (habitacionRepository.existsBySedeIdAndNumeroIgnoreCaseAndIdNot(
                habitacion.getSede().getId(), request.numero(), id)) {
            throw new BusinessException("Ya existe una habitacion con ese numero",
                    HttpStatus.CONFLICT, "HABITACION_DUPLICADA");
        }

        habitacion.setPiso(piso);
        habitacion.setCategoria(categoria);
        habitacion.setNumero(request.numero().trim());
        habitacion.setActivo(request.activo());

        return mapper.toDto(habitacionRepository.save(habitacion));
    }

    /**
     * Transiciones validas:
     * DISPONIBLE -> MANTENIMIENTO | FUERA_SERVICIO
     * MANTENIMIENTO -> DISPONIBLE
     * FUERA_SERVICIO -> DISPONIBLE
     * LIMPIEZA -> DISPONIBLE (lo hace housekeeping)
     * OCUPADA solo la cambia el check-out.
     */
    @Transactional
    public HabitacionDto cambiarEstado(Long id, CambiarEstadoHabitacionRequest request) {
        Habitacion habitacion = habitacionRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new BusinessException("Habitacion no encontrada",
                        HttpStatus.NOT_FOUND));

        String nuevo = request.estado().trim().toUpperCase();
        String anterior = habitacion.getEstado();

        validarTransicion(anterior, nuevo);

        if ((EstadoHabitacion.MANTENIMIENTO.equals(nuevo)
                || EstadoHabitacion.FUERA_SERVICIO.equals(nuevo))
                && (request.motivo() == null || request.motivo().isBlank())) {
            throw new BusinessException("Debes indicar el motivo del bloqueo",
                    HttpStatus.BAD_REQUEST, "MOTIVO_REQUERIDO");
        }

        habitacion.setEstado(nuevo);
        habitacion.setMotivoBloqueo(
                EstadoHabitacion.DISPONIBLE.equals(nuevo) ? null : request.motivo());

        Habitacion guardada = habitacionRepository.save(habitacion);
        registrarLog(id, anterior, nuevo, request.motivo());

        return mapper.toDto(guardada);
    }

    private void validarTransicion(String anterior, String nuevo) {
        if (anterior.equals(nuevo)) {
            return;
        }

        boolean valida = switch (anterior) {
            case EstadoHabitacion.DISPONIBLE ->
                    EstadoHabitacion.MANTENIMIENTO.equals(nuevo)
                            || EstadoHabitacion.FUERA_SERVICIO.equals(nuevo)
                            || EstadoHabitacion.OCUPADA.equals(nuevo);
            case EstadoHabitacion.MANTENIMIENTO ->
                    EstadoHabitacion.DISPONIBLE.equals(nuevo)
                            || EstadoHabitacion.FUERA_SERVICIO.equals(nuevo);
            case EstadoHabitacion.FUERA_SERVICIO -> EstadoHabitacion.DISPONIBLE.equals(nuevo);
            case EstadoHabitacion.LIMPIEZA -> EstadoHabitacion.DISPONIBLE.equals(nuevo);
            case EstadoHabitacion.OCUPADA -> false;
            default -> false;
        };

        if (!valida) {
            throw new BusinessException(
                    "Transicion de estado no permitida: " + anterior + " -> " + nuevo,
                    HttpStatus.CONFLICT, "TRANSICION_INVALIDA");
        }
    }

    @Transactional(readOnly = true)
    public List<HabitacionEstadoLogDto> historialEstado(Long habitacionId) {
        return logRepository.findByHabitacionIdOrderByCreadoEnDesc(habitacionId).stream()
                .map(mapper::toDto).toList();
    }

    // ------------------------------------------------------------------
    // Temporadas y tarifas
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public List<TemporadaDto> listarTemporadas(Long sedeId) {
        return temporadaRepository.findBySedeIdOrderByPrioridadDescFechaInicioAsc(sedeId)
                .stream().map(mapper::toDto).toList();
    }

    @Transactional
    public TemporadaDto crearTemporada(CrearTemporadaRequest request) {
        Sede sede = buscarSede(request.sedeId());

        if (request.fechaFin().isBefore(request.fechaInicio())) {
            throw new BusinessException("La fecha fin no puede ser anterior a la de inicio",
                    HttpStatus.BAD_REQUEST, "FECHAS_INVALIDAS");
        }

        Temporada temporada = Temporada.builder()
                .sede(sede)
                .nombre(request.nombre().trim())
                .fechaInicio(request.fechaInicio())
                .fechaFin(request.fechaFin())
                .prioridad(request.prioridad() != null ? request.prioridad() : 0)
                .activo(true)
                .build();

        return mapper.toDto(temporadaRepository.save(temporada));
    }

    @Transactional(readOnly = true)
    public List<TarifaDto> listarTarifas(Long categoriaId) {
        return tarifaRepository.findByCategoriaIdOrderByTemporadaPrioridadDesc(categoriaId)
                .stream().map(mapper::toDto).toList();
    }

    @Transactional
    public TarifaDto crearTarifa(CrearTarifaRequest request) {
        CategoriaHabitacion categoria = categoriaRepository.findById(request.categoriaId())
                .orElseThrow(() -> new BusinessException("Categoria no encontrada",
                        HttpStatus.NOT_FOUND));
        Temporada temporada = temporadaRepository.findById(request.temporadaId())
                .orElseThrow(() -> new BusinessException("Temporada no encontrada",
                        HttpStatus.NOT_FOUND));

        if (!temporada.getSede().getId().equals(categoria.getSede().getId())) {
            throw new BusinessException("La temporada pertenece a otra sede",
                    HttpStatus.BAD_REQUEST, "TEMPORADA_SEDE_INCOHERENTE");
        }

        Tarifa tarifa = tarifaRepository
                .findByCategoriaIdAndTemporadaId(categoria.getId(), temporada.getId())
                .orElseGet(() -> Tarifa.builder()
                        .categoria(categoria)
                        .temporada(temporada)
                        .build());

        tarifa.setPrecioNoche(request.precioNoche());
        tarifa.setMinimoNoches(request.minimoNoches() != null ? request.minimoNoches() : 1);
        tarifa.setActivo(true);

        return mapper.toDto(tarifaRepository.save(tarifa));
    }

    // ------------------------------------------------------------------

    /**
     * Precio vigente de una categoria: la tarifa activa de mayor prioridad
     * cuya temporada este activa. Si no hay tarifa, devuelve 0.
     */
    @Transactional(readOnly = true)
    public BigDecimal precioVigente(Long categoriaId, java.time.LocalDate fecha) {
        List<Tarifa> tarifas = tarifaRepository
                .findByCategoriaIdOrderByTemporadaPrioridadDesc(categoriaId);

        return tarifas.stream()
                .filter(t -> Boolean.TRUE.equals(t.getActivo()))
                .filter(t -> Boolean.TRUE.equals(t.getTemporada().getActivo()))
                .filter(t -> t.getTemporada().contiene(fecha))
                .map(Tarifa::getPrecioNoche)
                .findFirst()
                .orElse(BigDecimal.ZERO);
    }

    private BigDecimal precioBase(Long categoriaId) {
        return precioVigente(categoriaId, java.time.LocalDate.now());
    }

    private Sede buscarSede(Long id) {
        return sedeRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Sede no encontrada",
                        HttpStatus.NOT_FOUND));
    }

    private Habitacion buscarHabitacion(Long id) {
        return habitacionRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Habitacion no encontrada",
                        HttpStatus.NOT_FOUND));
    }

    private void registrarLog(Long habitacionId, String anterior, String nuevo, String motivo) {
        HabitacionEstadoLog log = HabitacionEstadoLog.builder()
                .habitacionId(habitacionId)
                .estadoAnterior(anterior)
                .estadoNuevo(nuevo)
                .motivo(motivo)
                .actorId(SecurityUtils.id())
                .actorRol(SecurityUtils.rol())
                .build();
        logRepository.save(log);
    }
}
