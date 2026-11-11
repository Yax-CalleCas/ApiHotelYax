package pe.agrocorp.hotel.config;

/**
 * Normaliza la variable DATABASE_URL de los proveedores cloud.
 *
 * Render (y otros) entregan la conexion como:
 *   postgres://usuario:clave@host:5432/base
 *
 * Spring necesita el formato JDBC. Se traduce al arrancar, antes de que se
 * lea la configuracion, y se expone como variable de entorno para que
 * application-cloud.yaml la consuma con ${JDBC_DATABASE_URL}.
 *
 * No hace nada si JDBC_DATABASE_URL ya esta definida a mano.
 */
public final class DatabaseUrl {

    private static final String ORIGEN = "DATABASE_URL";
    private static final String DESTINO = "JDBC_DATABASE_URL";

    private DatabaseUrl() {
    }

    /** Se llama desde HotelApplication.main antes de SpringApplication.run. */
    public static void normalizar() {
        String yaDefinida = System.getenv(DESTINO);
        if (yaDefinida != null && !yaDefinida.isBlank()) {
            return;
        }

        String databaseUrl = System.getenv(ORIGEN);

        // Sin DATABASE_URL, se dejan las variables sueltas. Si tampoco hay,
        // el error de Spring sera explicito en vez de mostrar ${...}.
        if (databaseUrl == null || databaseUrl.isBlank()) {
            return;
        }

        // Render a veces entrega el literal sin sustituir; se ignora.
        if (databaseUrl.startsWith("${")) {
            System.err.println("[DatabaseUrl] DATABASE_URL no fue sustituida por el "
                    + "proveedor. Revisa que el servicio tenga la variable enlazada.");
            return;
        }

        String jdbc = aJdbc(databaseUrl);
        System.setProperty(DESTINO, jdbc);

        // Respaldo: algunas versiones leen solo el entorno.
        System.setProperty("spring.datasource.url", jdbc);
    }

    /**
     * postgres://u:p@host:5432/db  ->  jdbc:postgresql://host:5432/db?...
     */
    public static String aJdbc(String databaseUrl) {
        String limpia = databaseUrl.trim();

        if (limpia.startsWith("jdbc:")) {
            return limpia;
        }

        if (limpia.startsWith("postgres://")) {
            limpia = limpia.substring("postgres://".length());
        } else if (limpia.startsWith("postgresql://")) {
            limpia = limpia.substring("postgresql://".length());
        } else {
            return "jdbc:postgresql://" + limpia;
        }

        int arroba = limpia.lastIndexOf('@');
        if (arroba < 0) {
            return "jdbc:postgresql://" + limpia + separador(limpia) + "sslmode=prefer";
        }

        String credenciales = limpia.substring(0, arroba);
        String hostBase = limpia.substring(arroba + 1);

        int dosPuntos = credenciales.indexOf(':');
        String usuario = dosPuntos > 0 ? credenciales.substring(0, dosPuntos) : credenciales;
        String clave = dosPuntos > 0 ? credenciales.substring(dosPuntos + 1) : "";

        StringBuilder url = new StringBuilder("jdbc:postgresql://").append(hostBase);
        url.append(separador(hostBase)).append("sslmode=prefer");
        url.append("&user=").append(codificar(usuario));
        url.append("&password=").append(codificar(clave));

        return url.toString();
    }

    private static String separador(String url) {
        return url.contains("?") ? "&" : "?";
    }

    private static String codificar(String valor) {
        try {
            return java.net.URLEncoder.encode(valor,
                    java.nio.charset.StandardCharsets.UTF_8);
        } catch (Exception ex) {
            return valor;
        }
    }
}
