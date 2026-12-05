package pe.agrocorp.hotel.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.Arrays;
import java.util.Set;

/**
 * Configuracion del cobro con QR simulado.
 *
 * No mueve dinero real: es una pasarela de demostracion que se comporta como
 * una de verdad (token firmado, verificacion en el servidor, un solo uso).
 * El objetivo academico es demostrar el flujo completo sin depender de un
 * proveedor externo ni de una cuenta comercial.
 */
@Getter
@Setter
@ConfigurationProperties(prefix = "app.pago-qr")
public class PagoQrProperties {

    /** Perfiles en los que nunca se aprueba un pago desde la pagina del QR. */
    private static final Set<String> PERFILES_DESPLIEGUE = Set.of("cloud", "prod");

    /**
     * Interruptor maestro del QR. Con el activo, el boton de la pagina solo
     * declara el pago (EN_VERIFICACION); quien lo aprueba es recepcion.
     */
    private boolean habilitado = true;

    /**
     * Solo desarrollo: el boton del QR aprueba el pago al instante, para
     * demostraciones locales. Se ignora en los perfiles cloud/prod.
     */
    private boolean autoAprobar = false;

    /** Secreto HMAC para firmar los tokens del QR (nunca en el repositorio). */
    private String secreto = "";

    /** Minutos de validez del QR desde que se genera. */
    private long validezMinutos = 30;

    /**
     * URL publica base del backend, para construir la URL del QR.
     * Si esta vacia se deduce de la peticion.
     */
    private String urlBase = "";

    /**
     * Indica si el QR puede aprobar sin recepcion. Falla cerrado: en un
     * perfil de despliegue devuelve false aunque {@code autoAprobar} este
     * activo por error, porque ahi el cliente se estaria aprobando su pago.
     */
    public boolean autoAprobacionPermitida(String... perfilesActivos) {
        if (!autoAprobar) {
            return false;
        }
        return Arrays.stream(perfilesActivos).noneMatch(PERFILES_DESPLIEGUE::contains);
    }
}
