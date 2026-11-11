package pe.agrocorp.hotel.model;

/** Estados de una solicitud de servicio a la habitacion. */
public final class EstadoSolicitud {

    /** El cliente la creo; espera a recepcion. */
    public static final String PENDIENTE = "PENDIENTE";

    /** Recepcion la aprobo y se cargo al folio. */
    public static final String APROBADA = "APROBADA";

    /** Recepcion la rechazo (con motivo). No genera cargo. */
    public static final String RECHAZADA = "RECHAZADA";

    /** Se entrego en la habitacion. */
    public static final String ENTREGADA = "ENTREGADA";

    /** El cliente la anulo antes de que recepcion la gestionara. */
    public static final String CANCELADA = "CANCELADA";

    private EstadoSolicitud() {
    }

    public static boolean esFinal(String estado) {
        return APROBADA.equals(estado) || RECHAZADA.equals(estado)
                || ENTREGADA.equals(estado) || CANCELADA.equals(estado);
    }

    public static boolean esGestionada(String estado) {
        return !PENDIENTE.equals(estado);
    }
}
