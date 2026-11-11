package pe.agrocorp.hotel.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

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

    /**
     * Interruptor maestro. En produccion real debe quedar en {@code false}:
     * con el activo, cualquiera podria confirmar un pago sin pagar.
     */
    private boolean habilitado = true;

    /** Secreto HMAC para firmar los tokens del QR (nunca en el repositorio). */
    private String secreto = "";

    /** Minutos de validez del QR desde que se genera. */
    private long validezMinutos = 30;

    /**
     * URL publica base del backend, para construir la URL del QR.
     * Si esta vacia se deduce de la peticion.
     */
    private String urlBase = "";
}
