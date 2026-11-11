package pe.agrocorp.hotel.model;

/** Categorias del catalogo de servicio a la habitacion. */
public final class CategoriaProducto {

    public static final String BEBIDA = "BEBIDA";
    public static final String SNACK = "SNACK";
    public static final String HIGIENE = "HIGIENE";
    public static final String COMIDA = "COMIDA";
    public static final String OTRO = "OTRO";

    private CategoriaProducto() {
    }

    public static boolean valida(String categoria) {
        return BEBIDA.equals(categoria) || SNACK.equals(categoria)
                || HIGIENE.equals(categoria) || COMIDA.equals(categoria)
                || OTRO.equals(categoria);
    }
}
