package pe.agrocorp.hotel.model;

/** Estados de una reserva. */
public final class EstadoReserva {

    public static final String PENDIENTE = "PENDIENTE";
    public static final String CONFIRMADA = "CONFIRMADA";
    public static final String EN_CURSO = "EN_CURSO";
    public static final String COMPLETADA = "COMPLETADA";
    public static final String CANCELADA = "CANCELADA";
    public static final String NO_SHOW = "NO_SHOW";

    /** Estados que bloquean inventario y por tanto entran en la exclusion. */
    public static final java.util.Set<String> BLOQUEANTES = java.util.Set.of(CONFIRMADA, EN_CURSO);

    private EstadoReserva() {
    }

    public static boolean esFinal(String estado) {
        return COMPLETADA.equals(estado) || CANCELADA.equals(estado) || NO_SHOW.equals(estado);
    }
}
