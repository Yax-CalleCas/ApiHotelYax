package pe.agrocorp.hotel.model;

/** Estados de una habitacion y transiciones validas. */
public final class EstadoHabitacion {

    public static final String DISPONIBLE = "DISPONIBLE";
    public static final String OCUPADA = "OCUPADA";
    public static final String LIMPIEZA = "LIMPIEZA";
    public static final String MANTENIMIENTO = "MANTENIMIENTO";
    public static final String FUERA_SERVICIO = "FUERA_SERVICIO";

    private EstadoHabitacion() {
    }

    public static boolean puedeOcuparse(String estado) {
        return DISPONIBLE.equals(estado);
    }

    public static boolean admiteEdicionEstructural(String estado) {
        return !OCUPADA.equals(estado);
    }
}
