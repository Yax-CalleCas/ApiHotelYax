package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ReservaDtos.NotificacionDto;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.mapper.DtoMapper;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.SecurityUtils;

import java.math.BigDecimal;
import java.util.List;

/**
 * Notificaciones internas.
 *
 * Se persisten en base de datos para que la app iOS las consulte con su badge.
 * El envio push real (APNs) se delega a un servicio externo en produccion;
 * aqui queda el registro y el token del dispositivo.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class NotificacionService {

    private final NotificacionRepository notificacionRepository;
    private final UsuarioRepository usuarioRepository;
    private final DtoMapper mapper;

    @Transactional(readOnly = true)
    public List<NotificacionDto> listar(Long usuarioId) {
        return notificacionRepository.findTop50ByUsuarioIdOrderByCreadoEnDesc(usuarioId).stream()
                .map(mapper::toDto).toList();
    }

    @Transactional(readOnly = true)
    public long contarNoLeidas(Long usuarioId) {
        return notificacionRepository.countByUsuarioIdAndLeidaFalse(usuarioId);
    }

    @Transactional
    public void marcarLeida(Long notificacionId) {
        Long usuarioId = SecurityUtils.requerirId();

        notificacionRepository.findById(notificacionId).ifPresent(n -> {
            // IDOR: sin esta comprobacion cualquier usuario marca como leidas
            // las notificaciones de otro con solo cambiar el id.
            if (!usuarioId.equals(n.getUsuarioId()) && !SecurityUtils.esAdmin()) {
                throw new BusinessException("No tienes acceso a esta notificacion",
                        HttpStatus.FORBIDDEN, "SIN_PERMISOS");
            }
            n.setLeida(true);
            n.setLeidaEn(java.time.OffsetDateTime.now());
            notificacionRepository.save(n);
        });
    }

    // ------------------------------------------------------------------
    // Eventos de negocio
    // ------------------------------------------------------------------

    /** Avisa a recepcion y admin de una reserva nueva. */
    @Transactional
    public void notificarNuevaReserva(Reserva reserva) {
        String titulo = "Nueva reserva " + reserva.getCodigo();
        String mensaje = String.format(
                "%s reservo del %s al %s. Total S/ %s. Deposito requerido S/ %s.",
                reserva.getHuespedTitular().nombreCompleto(),
                reserva.getCheckIn(), reserva.getCheckOut(),
                reserva.getMontoTotal(), reserva.getDepositoRequerido());

        notificarRoles(List.of("ADMIN", "RECEPCIONISTA", "GERENTE"),
                "RESERVA_CREADA", titulo, mensaje, reserva.getId(), "RESERVA");

        // El cliente recibe confirmacion de su solicitud.
        if (reserva.getHuespedTitular().getUsuario() != null) {
            crear(reserva.getHuespedTitular().getUsuario().getId(),
                    "RESERVA_CREADA",
                    "Reserva " + reserva.getCodigo() + " registrada",
                    "Paga el deposito de S/ " + reserva.getDepositoRequerido()
                            + " para confirmar tu reserva.",
                    reserva.getId(), "RESERVA");
        }
    }

    @Transactional
    public void notificarPagoConfirmado(Pago pago) {
        Reserva reserva = pago.getFolio().getReserva();
        notificarRoles(List.of("ADMIN", "RECEPCIONISTA"),
                "PAGO_RECIBIDO",
                "Pago confirmado " + reserva.getCodigo(),
                "Se registro un pago de S/ " + pago.getMonto() + " (" + pago.getTipo() + ").",
                pago.getId(), "PAGO");

        // El cliente debe saber que su deposito ya fue validado: sin este aviso
        // la app seguia mostrando la reserva como pendiente.
        if (reserva.getHuespedTitular().getUsuario() != null) {
            String mensaje = Pago.DEPOSITO.equals(pago.getTipo())
                    ? "Tu deposito de S/ " + pago.getMonto()
                            + " fue confirmado. La reserva " + reserva.getCodigo()
                            + " ya esta garantizada."
                    : "Registramos tu pago de S/ " + pago.getMonto()
                            + " en la reserva " + reserva.getCodigo() + ".";
            crear(reserva.getHuespedTitular().getUsuario().getId(),
                    "PAGO_RECIBIDO",
                    "Pago confirmado",
                    mensaje,
                    reserva.getId(), "RESERVA");
        }
    }

    @Transactional
    public void notificarPagoRechazado(Pago pago) {
        Reserva reserva = pago.getFolio().getReserva();

        if (reserva.getHuespedTitular().getUsuario() != null) {
            String motivo = pago.getMotivoRechazo() != null
                    ? " Motivo: " + pago.getMotivoRechazo() + "."
                    : "";
            crear(reserva.getHuespedTitular().getUsuario().getId(),
                    "PAGO_RECHAZADO",
                    "Pago no validado",
                    "No pudimos validar tu pago de S/ " + pago.getMonto()
                            + " de la reserva " + reserva.getCodigo() + "." + motivo
                            + " Puedes registrar un nuevo pago.",
                    reserva.getId(), "RESERVA");
        }
    }

    @Transactional
    public void notificarCheckIn(Estadia estadia) {
        Reserva reserva = estadia.getReservaHabitacion().getReserva();
        notificarRoles(List.of("RECEPCIONISTA", "HOUSEKEEPING"),
                "CHECK_IN",
                "Check-in " + reserva.getCodigo(),
                "Huesped en habitacion " + estadia.getHabitacion().getNumero() + ".",
                estadia.getId(), "ESTADIA");

        if (reserva.getHuespedTitular().getUsuario() != null) {
            crear(reserva.getHuespedTitular().getUsuario().getId(), "CHECK_IN",
                    "Bienvenido a " + reserva.getSede().getNombre(),
                    "Tu habitacion " + estadia.getHabitacion().getNumero() + " esta lista.",
                    estadia.getId(), "ESTADIA");
        }
    }

    @Transactional
    public void notificarCheckOut(Estadia estadia) {
        Reserva reserva = estadia.getReservaHabitacion().getReserva();

        notificarRoles(List.of("HOUSEKEEPING"),
                "HABITACION_PENDIENTE",
                "Habitacion " + estadia.getHabitacion().getNumero() + " por limpiar",
                "Check-out de " + reserva.getCodigo() + ". Tarea creada.",
                estadia.getHabitacion().getId(), "HABITACION");

        if (reserva.getHuespedTitular().getUsuario() != null) {
            crear(reserva.getHuespedTitular().getUsuario().getId(), "CHECK_OUT",
                    "Gracias por tu estadia",
                    "Esperamos verte pronto en " + reserva.getSede().getNombre() + ".",
                    estadia.getId(), "ESTADIA");
        }
    }

    @Transactional
    public void notificarCancelacion(Reserva reserva, BigDecimal reembolso) {
        String detalle = reembolso.compareTo(BigDecimal.ZERO) > 0
                ? "Se registrara un reembolso de S/ " + reembolso + "."
                : "No aplica reembolso segun la politica de cancelacion.";

        notificarRoles(List.of("ADMIN", "RECEPCIONISTA"),
                "CANCELACION",
                "Reserva " + reserva.getCodigo() + " cancelada",
                detalle, reserva.getId(), "RESERVA");

        if (reserva.getHuespedTitular().getUsuario() != null) {
            crear(reserva.getHuespedTitular().getUsuario().getId(), "CANCELACION",
                    "Reserva cancelada",
                    "Tu reserva " + reserva.getCodigo() + " fue cancelada. " + detalle,
                    reserva.getId(), "RESERVA");
        }
    }

    // ------------------------------------------------------------------

    private void notificarRoles(List<String> roles, String tipo, String titulo,
                                String mensaje, Long referenciaId, String referenciaTipo) {
        List<Usuario> destinatarios = usuarioRepository.findAll().stream()
                .filter(u -> Boolean.TRUE.equals(u.getActivo()))
                .filter(u -> u.getRoles().stream()
                        .anyMatch(r -> roles.contains(r.getNombre().toUpperCase())))
                .toList();

        for (Usuario usuario : destinatarios) {
            crear(usuario.getId(), tipo, titulo, mensaje, referenciaId, referenciaTipo);
        }
    }

    private void crear(Long usuarioId, String tipo, String titulo, String mensaje,
                       Long referenciaId, String referenciaTipo) {
        notificacionRepository.save(Notificacion.builder()
                .usuarioId(usuarioId)
                .tipo(tipo)
                .titulo(titulo)
                .mensaje(mensaje)
                .referenciaId(referenciaId)
                .referenciaTipo(referenciaTipo)
                .leida(false)
                .build());
    }
}
