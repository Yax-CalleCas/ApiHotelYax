package pe.agrocorp.hotel.config;

import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.DriverManager;
import java.util.ArrayList;
import java.util.List;
import java.util.Properties;

/**
 * Resuelve la conexion a PostgreSQL a partir de las variables del proveedor.
 *
 * Orden de preferencia:
 *
 *   1. JDBC_DATABASE_URL   jdbc:postgresql://host:5432/base?sslmode=require
 *   2. DATABASE_URL        postgres://usuario:clave@host:5432/base
 *   3. SPRING_DATASOURCE_URL (formato JDBC)
 *   4. PGHOST/PGPORT/PGDATABASE + PGUSER/PGPASSWORD (formato de Neon)
 *   5. Si nada de lo anterior funciona, la configuracion de
 *      application-cloud.yaml (Neon).
 *
 * Cada candidato se prueba con una conexion real antes de usarlo. Asi una
 * variable que quedo en el panel apuntando a una base de datos eliminada no
 * tumba el arranque: se descarta y se usa la configuracion del repositorio.
 *
 * Las credenciales de una URL mandan sobre DB_USER/DB_PASSWORD; si la URL no
 * trae usuario se usan esas variables.
 */
public final class DatabaseUrl {

    private static final String[] VARIABLES_URL = {
            "JDBC_DATABASE_URL", "DATABASE_URL", "SPRING_DATASOURCE_URL"
    };

    private static final String[] VARIABLES_USUARIO = {
            "DB_USER", "PGUSER", "SPRING_DATASOURCE_USERNAME"
    };

    private static final String[] VARIABLES_CLAVE = {
            "DB_PASSWORD", "PGPASSWORD", "SPRING_DATASOURCE_PASSWORD"
    };

    /** Segundos que se espera a que el servidor acepte la conexion. */
    private static final int TIMEOUT_CONEXION = 20;

    private DatabaseUrl() {
    }

    /** Se llama desde HotelApplication.main antes de SpringApplication.run. */
    public static void normalizar() {
        List<String> candidatos = urlsDeEntorno();

        if (candidatos.isEmpty()) {
            // Nada configurado a mano: manda application-cloud.yaml.
            return;
        }

        List<String> descartadas = new ArrayList<>();

        for (String candidato : candidatos) {
            Credenciales credenciales = aJdbc(candidato);

            if (!puedeConectar(credenciales)) {
                descartadas.add(candidato);
                continue;
            }

            System.setProperty("spring.datasource.url", credenciales.url());
            if (credenciales.usuario() != null && !credenciales.usuario().isBlank()) {
                System.setProperty("spring.datasource.username", credenciales.usuario());
            }
            if (credenciales.clave() != null && !credenciales.clave().isBlank()) {
                System.setProperty("spring.datasource.password", credenciales.clave());
            }

            System.err.println("[DatabaseUrl] Usando la conexion de variables de entorno: "
                    + hostVisible(credenciales.url()));

            if (!descartadas.isEmpty()) {
                System.err.println("[DatabaseUrl] Se ignoraron " + descartadas.size()
                        + " variable(s) de conexion que no responden (probablemente "
                        + "apuntan a una base de datos ya eliminada).");
            }
            return;
        }

        System.err.println("[DatabaseUrl] Ninguna variable de conexion respondio. Se usa "
                + "la configuracion de application-cloud.yaml (Neon). Revisa y borra "
                + "DATABASE_URL/SPRING_DATASOURCE_URL del panel de Render si ya no "
                + "existen.");
    }

    /** Todas las URLs configuradas por el proveedor, en orden de preferencia. */
    private static List<String> urlsDeEntorno() {
        List<String> urls = new ArrayList<>();

        for (String nombre : VARIABLES_URL) {
            String valor = System.getenv(nombre);
            if (valor == null || valor.isBlank()) {
                continue;
            }
            valor = valor.trim();

            // Render a veces entrega el literal sin sustituir; se ignora.
            if (valor.startsWith("${")) {
                System.err.println("[DatabaseUrl] " + nombre + " no fue sustituida por "
                        + "el proveedor; se ignora.");
                continue;
            }

            urls.add(valor);
        }

        String desdePg = desdeVariablesPostgres();
        if (desdePg != null) {
            urls.add(desdePg);
        }

        return urls;
    }

    /** postgresql://<host>:<puerto>/<base> a partir de PGHOST/PGPORT/PGDATABASE. */
    private static String desdeVariablesPostgres() {
        String host = primero("PGHOST");
        if (host == null) {
            return null;
        }

        String puerto = primero("PGPORT");
        if (puerto == null) {
            puerto = host.contains(":") ? "" : "5432";
        }

        String base = primero("PGDATABASE");
        if (base == null) {
            base = "neondb";
        }

        String autoridad = puerto.isBlank() ? host : host + ":" + puerto;
        return "jdbc:postgresql://" + autoridad + "/" + base + "?sslmode=" + ssl(host);
    }

    /** Prueba la conexion de verdad; solo asi se detectan bases eliminadas. */
    private static boolean puedeConectar(Credenciales credenciales) {
        Properties props = new Properties();
        if (credenciales.usuario() != null) {
            props.setProperty("user", credenciales.usuario());
        }
        if (credenciales.clave() != null) {
            props.setProperty("password", credenciales.clave());
        }
        props.setProperty("connectTimeout", String.valueOf(TIMEOUT_CONEXION));
        props.setProperty("loginTimeout", String.valueOf(TIMEOUT_CONEXION));
        props.setProperty("socketTimeout", String.valueOf(TIMEOUT_CONEXION));

        try {
            Class.forName("org.postgresql.Driver");
            DriverManager.setLoginTimeout(TIMEOUT_CONEXION);
            try (Connection conexion = DriverManager.getConnection(
                    credenciales.url(), props)) {
                return conexion.isValid(5);
            }
        } catch (Exception ex) {
            System.err.println("[DatabaseUrl] Conexion descartada ("
                    + hostVisible(credenciales.url()) + "): " + ex.getMessage());
            return false;
        }
    }

    /** Resultado de traducir una URL de proveedor a formato JDBC. */
    public record Credenciales(String url, String usuario, String clave) {
    }

    /**
     * postgres://u:p@host:5432/db  ->  jdbc:postgresql://host:5432/db?sslmode=require
     */
    public static Credenciales aJdbc(String databaseUrl) {
        String limpia = databaseUrl.trim();

        if (limpia.startsWith("jdbc:")) {
            Credenciales desdeJdbc = new Credenciales(limpia, null, null);
            return new Credenciales(limpia, primero(VARIABLES_USUARIO),
                    primero(VARIABLES_CLAVE));
        }

        if (limpia.startsWith("postgres://")) {
            limpia = limpia.substring("postgres://".length());
        } else if (limpia.startsWith("postgresql://")) {
            limpia = limpia.substring("postgresql://".length());
        }

        // El query se separa antes de buscar la '@' para no confundir
        // parametros que contengan ese caracter.
        String query = "";
        int interrogacion = limpia.indexOf('?');
        if (interrogacion >= 0) {
            query = limpia.substring(interrogacion + 1);
            limpia = limpia.substring(0, interrogacion);
        }

        int arroba = limpia.lastIndexOf('@');
        String usuario = null;
        String clave = null;
        String hostBase = limpia;

        if (arroba >= 0) {
            String credenciales = limpia.substring(0, arroba);
            hostBase = limpia.substring(arroba + 1);

            int dosPuntos = credenciales.indexOf(':');
            usuario = decodificar(dosPuntos >= 0
                    ? credenciales.substring(0, dosPuntos)
                    : credenciales);
            clave = decodificar(dosPuntos >= 0
                    ? credenciales.substring(dosPuntos + 1)
                    : "");
        }

        // Las credenciales sueltas completan lo que la URL no traiga.
        if (usuario == null) {
            usuario = primero(VARIABLES_USUARIO);
        }
        if (clave == null) {
            clave = primero(VARIABLES_CLAVE);
        }

        if (!query.toLowerCase().contains("sslmode=")) {
            query = query.isBlank()
                    ? "sslmode=" + ssl(hostBase)
                    : query + "&sslmode=" + ssl(hostBase);
        }

        return new Credenciales(
                "jdbc:postgresql://" + hostBase + "?" + query, usuario, clave);
    }

    /** Neon solo acepta TLS; el resto de proveedores se queda en "prefer". */
    private static String ssl(String host) {
        return host.toLowerCase().contains("neon.tech") ? "require" : "prefer";
    }

    private static String primero(String... nombres) {
        for (String nombre : nombres) {
            String valor = System.getenv(nombre);
            if (valor != null && !valor.isBlank()) {
                return valor.trim();
            }
        }
        return null;
    }

    private static String decodificar(String valor) {
        try {
            return URLDecoder.decode(valor, StandardCharsets.UTF_8);
        } catch (Exception ex) {
            return valor;
        }
    }

    /** host/base de una URL JDBC, para los mensajes de log (sin credenciales). */
    private static String hostVisible(String url) {
        String limpia = url.substring(url.indexOf("//") + 2);
        int interrogacion = limpia.indexOf('?');
        return interrogacion >= 0 ? limpia.substring(0, interrogacion) : limpia;
    }
}
