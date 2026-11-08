package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.mapper.DtoMapper;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.SecurityUtils;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

/** Check-in, check-out y gestion de la estadia. */
@Service
@RequiredArgsConstructor
@Slf4j
public class EstadiaService {

    private final ReservaRepository reservaRepository;
    private final ReservaHabitacionRepository lineaRepository;
    private final EstadiaRepository estadiaRepository;
    private final HabitacionRepository habitacionRepository;
    private final HabitacionEstadoLogRepository logRepository;
    private final HuespedRepository huespedRepository;
    private final TareaLimpiezaRepository tareaRepository;
    private final FolioService folioService;
    private final NotificacionService notificacionService;
    private final DtoMapper mapper;

    // ------------------------------------------------------------------
    // Check-in
    // ------------------------------------------------------------------

    /**
     * Materializa la llegada:
     *  - Valida que la reserva este CONFIRMADA y que el deposito este pagado.
     *  - Verifica que la habitacion este DISPONIBLE.
     *  - Crea la estadia, registra acompanantes y pasa la habitacion a OCUPADA.
     *  - Si era la unica linea pendiente, la reserva pasa a EN_CURSO.
     */
    @Transactional
    public EstadiaDto checkIn(Long reservaId, CheckInRequest request) {
        Reserva reserva = reservaRepository.findByIdForUpdate(reservaId)
                .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                        HttpStatus.NOT_FOUND));

        if (EstadoReserva.CANCELADA.equals(reserva.getEstado())) {
            throw new BusinessException("La reserva esta cancelada",
                    HttpStatus.CONFLICT, "RESERVA_CANCELADA");
        }
        if (EstadoReserva.COMPLETADA.equals(reserva.getEstado())) {
            throw new BusinessException("La reserva ya fue completada",
                    HttpStatus.CONFLICT, "RESERVA_COMPLETADA");
        }
        if (EstadoReserva.EN_CURSO.equals(reserva.getEstado())) {
            throw new BusinessException("La reserva ya tiene un check-in activo",
                    HttpStatus.CONFLICT, "YA_EN_CURSO");
        }

        if (!folioService.tieneDepositoPagado(reserva.getId())) {
            throw new BusinessException(
                    "No se puede hacer check-in: el deposito no esta pagado",
                    HttpStatus.CONFLICT, "DEPOSITO_PENDIENTE");
        }

        ReservaHabitacion linea = reserva.getLineas().stream()
                .filter(l -> l.getId().equals(request.lineaId()))
                .findFirst()
                .orElseThrow(() -> new BusinessException("Linea de reserva no encontrada",
                        HttpStatus.NOT_FOUND));

        if (!"ACTIVA".equals(linea.getEstado())) {
            throw new BusinessException("La linea de reserva no esta activa",
                    HttpStatus.CONFLICT, "LINEA_INACTIVA");
        }

        Long habitacionId = request.habitacionId() != null
                ? request.habitacionId()
                : (linea.getHabitacion() != null ? linea.getHabitacion().getId() : null);

        if (habitacionId == null) {
            throw new BusinessException("Debes asignar una habitacion para el check-in",
                    HttpStatus.BAD_REQUEST, "HABITACION_REQUERIDA");
        }

        Habitacion habitacion = habitacionRepository.findByIdForUpdate(habitacionId)
                .orElseThrow(() -> new BusinessException("Habitacion no encontrada",
                        HttpStatus.NOT_FOUND));

        if (!habitacion.getCategoria().getId().equals(linea.getCategoria().getId())) {
            throw new BusinessException("La habitacion no corresponde a la categoria reservada",
                    HttpStatus.BAD_REQUEST, "CATEGORIA_INCOHERENTE");
        }
        if (!EstadoHabitacion.admiteEdicionEstructural(habitacion.getEstado())
                || EstadoHabitacion.OCUPADA.equals(habitacion.getEstado())) {
            throw new BusinessException(
                    "La habitacion no esta disponible. Estado actual: " + habitacion.getEstado(),
                    HttpStatus.CONFLICT, "HABITACION_NO_DISPONIBLE");
        }
        if (EstadoHabitacion.FUERA_SERVICIO.equals(habitacion.getEstado())
                || EstadoHabitacion.MANTENIMIENTO.equals(habitacion.getEstado())
                || EstadoHabitacion.LIMPIEZA.equals(habitacion.getEstado())) {
            throw new BusinessException(
                    "La habitacion esta en " + habitacion.getEstado()
                            + " y no puede recibir huespedes",
                    HttpStatus.CONFLICT, "HABITACION_NO_DISPONIBLE");
        }

        linea.setHabitacion(habitacion);
        lineaRepository.save(linea);

        Estadia estadia = Estadia.builder()
                .reservaHabitacion(linea)
                .habitacion(habitacion)
                .checkInReal(OffsetDateTime.now())
                .estado("ACTIVA")
                .recibidoPor(SecurityUtils.id())
                .observacionesCheckIn(request.observaciones())
                .build();

        // Titular siempre presente.
        List<EstadiaHuesped> acompanantes = new ArrayList<>();
        acompanantes.add(EstadiaHuesped.builder()
                .estadia(estadia)
                .huesped(reserva.getHuespedTitular())
                .esTitular(true)
                .rol("TITULAR")
                .fechaEntrada(LocalDate.now())
                .build());

        if (request.acompanantes() != null) {
            for (AcompananteRequest a : request.acompanantes()) {
                Huesped h = huespedRepository.findById(a.huespedId())
                        .orElseThrow(() -> new BusinessException("Acompanante no encontrado",
                                HttpStatus.NOT_FOUND));

                boolean yaIncluido = acompanantes.stream()
                        .anyMatch(eh -> eh.getHuesped().getId().equals(h.getId()));
                if (yaIncluido) {
                    continue;
                }

                acompanantes.add(EstadiaHuesped.builder()
                        .estadia(estadia)
                        .huesped(h)
                        .esTitular(false)
                        .rol("ACOMPANANTE")
                        .fechaEntrada(LocalDate.now())
                        .build());
            }
        }

        estadia.setHuespedes(acompanantes);
        Estadia guardada = estadiaRepository.save(estadia);

        cambiarEstadoHabitacion(habitacion, EstadoHabitacion.OCUPADA,
                "Check-in reserva " + reserva.getCodigo());

        // La reserva pasa a EN_CURSO cuando tiene al menos un check-in.
        reserva.setEstado(EstadoReserva.EN_CURSO);
        reservaRepository.save(reserva);

        notificacionService.notificarCheckIn(guardada);

        log.info("Check-in reserva {} habitacion {} por usuario {}",
                reserva.getCodigo(), habitacion.getNumero(), SecurityUtils.id());

        return mapper.toDto(guardada);
    }

    // ------------------------------------------------------------------
    // Check-out
    // ------------------------------------------------------------------

    /**
     * Cierra la estadia:
     *  - Exige saldo cero (o que el ADMIN fuerce con cerrarFolio=false).
     *  - Pasa la habitacion a LIMPIEZA y crea la tarea de housekeeping.
     *  - Si todas las lineas cerraron, la reserva pasa a COMPLETADA.
     */
    @Transactional
    public EstadiaDto checkOut(Long estadiaId, CheckOutRequest request) {
        Estadia estadia = estadiaRepository.findById(estadiaId)
                .orElseThrow(() -> new BusinessException("Estadia no encontrada",
                        HttpStatus.NOT_FOUND));

        if (!estadia.activa()) {
            throw new BusinessException("La estadia ya fue finalizada",
                    HttpStatus.CONFLICT, "ESTADIA_FINALIZADA");
        }

        Reserva reserva = estadia.getReservaHabitacion().getReserva();
        var saldo = folioService.saldoPendiente(reserva.getId());

        if (saldo.compareTo(java.math.BigDecimal.ZERO) > 0) {
            throw new BusinessException(
                    "No se puede hacer check-out: hay un saldo pendiente de S/ " + saldo,
                    HttpStatus.CONFLICT, "SALDO_PENDIENTE");
        }

        estadia.setCheckOutReal(OffsetDateTime.now());
        estadia.setEstado("FINALIZADA");

        // Cierra el rango del huesped para liberar la restriccion de exclusion.
        for (EstadiaHuesped eh : estadia.getHuespedes()) {
            eh.setFechaSalida(LocalDate.now().plusDays(1));
        }

        estadiaRepository.save(estadia);

        // La habitacion pasa a LIMPIEZA, nunca directo a DISPONIBLE.
        Habitacion habitacion = habitacionRepository
                .findByIdForUpdate(estadia.getHabitacion().getId())
                .orElseThrow(() -> new BusinessException("Habitacion no encontrada",
                        HttpStatus.NOT_FOUND));

        cambiarEstadoHabitacion(habitacion, EstadoHabitacion.LIMPIEZA,
                "Check-out reserva " + reserva.getCodigo());

        tareaRepository.save(TareaLimpieza.builder()
                .habitacion(habitacion)
                .tipo("SALIDA")
                .estado("PENDIENTE")
                .prioridad("URGENTE")
                .observaciones("Check-out " + reserva.getCodigo())
                .build());

        // Si ya no quedan estadias activas, la reserva se completa.
        boolean quedanActivas = reserva.getLineas().stream()
                .anyMatch(l -> estadiaRepository
                        .findByReservaHabitacionId(l.getId())
                        .map(Estadia::activa)
                        .orElse(false));

        if (!quedanActivas) {
            reserva.setEstado(EstadoReserva.COMPLETADA);
            reservaRepository.save(reserva);
        }

        notificacionService.notificarCheckOut(estadia);

        log.info("Check-out estadia {} habitacion {} saldo {}",
                estadiaId, habitacion.getNumero(), saldo);

        return mapper.toDto(estadia);
    }

    @Transactional(readOnly = true)
    public List<EstadiaDto> listarActivas() {
        return estadiaRepository.findAll().stream()
                .filter(Estadia::activa)
                .map(mapper::toDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public EstadiaDto obtener(Long id) {
        return mapper.toDto(estadiaRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Estadia no encontrada",
                        HttpStatus.NOT_FOUND)));
    }

    private void cambiarEstadoHabitacion(Habitacion habitacion, String nuevo, String motivo) {
        String anterior = habitacion.getEstado();
        habitacion.setEstado(nuevo);
        habitacion.setMotivoBloqueo(null);
        habitacionRepository.save(habitacion);

        logRepository.save(HabitacionEstadoLog.builder()
                .habitacionId(habitacion.getId())
                .estadoAnterior(anterior)
                .estadoNuevo(nuevo)
                .motivo(motivo)
                .actorId(SecurityUtils.id())
                .actorRol(SecurityUtils.rol())
                .build());
    }
}
