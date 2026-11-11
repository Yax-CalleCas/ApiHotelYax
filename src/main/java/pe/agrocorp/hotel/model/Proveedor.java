package pe.agrocorp.hotel.model;

/** Origen de la cuenta de usuario. */
public final class Proveedor {

    /** Contrasena propia gestionada por el sistema. */
    public static final String LOCAL = "LOCAL";

    public static final String FACEBOOK = "FACEBOOK";
    public static final String APPLE = "APPLE";

    private Proveedor() {
    }

    public static boolean esSocial(String proveedor) {
        return FACEBOOK.equals(proveedor) || APPLE.equals(proveedor);
    }

    public static boolean valido(String proveedor) {
        return LOCAL.equals(proveedor) || esSocial(proveedor);
    }
}
