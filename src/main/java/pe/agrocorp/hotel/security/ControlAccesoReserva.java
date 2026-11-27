package pe.agrocorp.hotel.security;

import org.springframework.http.HttpStatus;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.Reserva;

/**
 * Control de acceso a una reserva concreta.
 *
 * Se centraliza aqui para que el servicio de reservas y el de folio apliquen
 * exactamente la misma regla. Antes solo lo hacia {@code ReservaService}, de
 * modo que endpoints como {@code GET /api/reservas/{id}/folio} o
 * {@code POST /api/reservas/{id}/pagos} aceptaban cualquier id de otra
 * persona (IDOR).
 */
public final class ControlAccesoReserva {

    private ControlAccesoReserva() {
    }

    /** ADMIN o quien tenga el permiso {@code reserva.leer} ve cualquier reserva. */
    public static boolean accesoTotal() {
        return SecurityUtils.esAdmin() || SecurityUtils.tiene("reserva.leer");
    }

    public static boolean esDueno(Reserva reserva) {
        Long usuarioId = SecurityUtils.id();
        if (usuarioId == null || reserva == null || reserva.getHuespedTitular() == null) {
            return false;
        }
        return reserva.getHuespedTitular().getUsuario() != null
                && usuarioId.equals(reserva.getHuespedTitular().getUsuario().getId());
    }

    /**
     * Lanza 401 si no hay sesion y 403 si la hay pero la reserva es ajena.
     */
    public static void validar(Reserva reserva) {
        if (accesoTotal()) {
            return;
        }
        SecurityUtils.requerirId();
        if (!esDueno(reserva)) {
            throw new BusinessException("No tienes acceso a esta reserva",
                    HttpStatus.FORBIDDEN, "SIN_PERMISOS");
        }
    }
}
