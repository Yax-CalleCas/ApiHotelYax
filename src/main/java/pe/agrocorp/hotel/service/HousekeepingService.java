package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.mapper.DtoMapper;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.SecurityUtils;

import java.time.OffsetDateTime;
import java.util.List;

/**
 * Housekeeping: tareas de limpieza y transicion LIMPIEZA -> DISPONIBLE.
 *
 * Regla de negocio: una habitacion solo pasa a DISPONIBLE cuando su tarea
 * esta VERIFICADA. Es el doble control del estandar hotelero.
 */
@Service
@RequiredArgsConstructor
public class HousekeepingService {

    private final TareaLimpiezaRepository tareaRepository;
    private final HabitacionRepository habitacionRepository;
    private final HabitacionEstadoLogRepository logRepository;
    private final IncidenciaMantenimientoRepository incidenciaRepository;
    private final DtoMapper mapper;

    @Transactional(readOnly = true)
    public List<TareaLimpiezaDto> listar(String estado) {
        if (estado != null && !estado.isBlank()) {
            return tareaRepository.findByEstadoOrderByPrioridadAscCreadoEnAsc(
                    estado.toUpperCase()).stream().map(mapper::toDto).toList();
        }

        Long usuarioId = SecurityUtils.id();
        return tareaRepository.findByAsignadaAAndEstadoNotOrderByPrioridadAsc(
                        usuarioId, "VERIFICADA").stream()
                .map(mapper::toDto).toList();
    }

    @Transactional(readOnly = true)
    public List<TareaLimpiezaDto> todas() {
        return tareaRepository.findAll().stream()
                .filter(t -> !"VERIFICADA".equals(t.getEstado()))
                .map(mapper::toDto).toList();
    }

    @Transactional
    public TareaLimpiezaDto crear(CrearTareaRequest request) {
        Habitacion habitacion = habitacionRepository.findById(request.habitacionId())
                .orElseThrow(() -> new BusinessException("Habitacion no encontrada",
                        HttpStatus.NOT_FOUND));

        TareaLimpieza tarea = TareaLimpieza.builder()
                .habitacion(habitacion)
                .tipo(request.tipo().toUpperCase())
                .estado("PENDIENTE")
                .prioridad(request.prioridad() != null ? request.prioridad().toUpperCase() : "NORMAL")
                .asignadaA(request.asignadaA())
                .observaciones(request.observaciones())
                .build();

        return mapper.toDto(tareaRepository.save(tarea));
    }

    /**
     * Avanza el estado de la tarea.
     *
     * PENDIENTE -> EN_PROCESO -> COMPLETADA -> VERIFICADA
     *
     * La habitacion pasa a DISPONIBLE solo al VERIFICAR, nunca antes.
     */
    @Transactional
    public TareaLimpiezaDto actualizar(Long tareaId, ActualizarTareaRequest request) {
        TareaLimpieza tarea = tareaRepository.findById(tareaId)
                .orElseThrow(() -> new BusinessException("Tarea no encontrada",
                        HttpStatus.NOT_FOUND));

        String nuevo = request.estado().toUpperCase();
        String anterior = tarea.getEstado();

        validarTransicion(anterior, nuevo);

        tarea.setEstado(nuevo);
        if (request.observaciones() != null) {
            tarea.setObservaciones(request.observaciones());
        }

        if ("EN_PROCESO".equals(nuevo)) {
            tarea.setInicioEn(OffsetDateTime.now());
        }
        if ("COMPLETADA".equals(nuevo) || "VERIFICADA".equals(nuevo)) {
            tarea.setFinEn(OffsetDateTime.now());
        }
        if ("VERIFICADA".equals(nuevo)) {
            tarea.setVerificadaPor(SecurityUtils.id());
            tarea.setVerificadoEn(OffsetDateTime.now());

            liberarHabitacion(tarea.getHabitacion().getId(),
                    "Limpieza verificada tarea " + tarea.getId());
        }

        return mapper.toDto(tareaRepository.save(tarea));
    }

    @Transactional
    public IncidenciaMantenimiento registrarIncidencia(Long habitacionId, String descripcion,
                                                       String prioridad) {
        Habitacion habitacion = habitacionRepository.findById(habitacionId)
                .orElseThrow(() -> new BusinessException("Habitacion no encontrada",
                        HttpStatus.NOT_FOUND));

        IncidenciaMantenimiento incidencia = IncidenciaMantenimiento.builder()
                .habitacion(habitacion)
                .descripcion(descripcion)
                .prioridad(prioridad != null ? prioridad.toUpperCase() : "NORMAL")
                .estado("ABIERTA")
                .reportadoPor(SecurityUtils.id())
                .build();

        return incidenciaRepository.save(incidencia);
    }

    // ------------------------------------------------------------------

    private void validarTransicion(String anterior, String nuevo) {
        boolean valida = switch (anterior) {
            case "PENDIENTE" -> "EN_PROCESO".equals(nuevo) || "COMPLETADA".equals(nuevo);
            case "EN_PROCESO" -> "COMPLETADA".equals(nuevo);
            case "COMPLETADA" -> "VERIFICADA".equals(nuevo) || "EN_PROCESO".equals(nuevo);
            default -> false;
        };

        if (!valida) {
            throw new BusinessException(
                    "Transicion de tarea no permitida: " + anterior + " -> " + nuevo,
                    HttpStatus.CONFLICT, "TRANSICION_INVALIDA");
        }
    }

    /** LIMPIEZA -> DISPONIBLE solo si no hay incidencias abiertas criticas. */
    private void liberarHabitacion(Long habitacionId, String motivo) {
        Habitacion habitacion = habitacionRepository.findByIdForUpdate(habitacionId)
                .orElseThrow(() -> new BusinessException("Habitacion no encontrada",
                        HttpStatus.NOT_FOUND));

        boolean tieneIncidenciaAbierta = incidenciaRepository
                .findByHabitacionIdOrderByCreadoEnDesc(habitacionId).stream()
                .anyMatch(i -> "ABIERTA".equals(i.getEstado())
                        && ("ALTA".equals(i.getPrioridad()) || "CRITICA".equals(i.getPrioridad())));

        if (tieneIncidenciaAbierta) {
            throw new BusinessException(
                    "No se puede liberar la habitacion: hay incidencias de mantenimiento abiertas",
                    HttpStatus.CONFLICT, "INCIDENCIA_ABIERTA");
        }

        String anterior = habitacion.getEstado();

        if (!EstadoHabitacion.LIMPIEZA.equals(anterior)) {
            throw new BusinessException(
                    "Solo se libera una habitacion en LIMPIEZA. Estado actual: " + anterior,
                    HttpStatus.CONFLICT, "ESTADO_INVALIDO");
        }

        habitacion.setEstado(EstadoHabitacion.DISPONIBLE);
        habitacionRepository.save(habitacion);

        logRepository.save(HabitacionEstadoLog.builder()
                .habitacionId(habitacionId)
                .estadoAnterior(anterior)
                .estadoNuevo(EstadoHabitacion.DISPONIBLE)
                .motivo(motivo)
                .actorId(SecurityUtils.id())
                .actorRol(SecurityUtils.rol())
                .build());
    }
}
