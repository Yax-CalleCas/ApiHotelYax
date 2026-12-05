package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import pe.agrocorp.hotel.config.PagoQrProperties;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * La aprobacion automatica del QR deja que el cliente se apruebe su propio
 * pago: solo puede existir en desarrollo y debe fallar cerrado en despliegue.
 */
class PagoQrPropertiesTest {

    private PagoQrProperties props(boolean autoAprobar) {
        PagoQrProperties props = new PagoQrProperties();
        props.setAutoAprobar(autoAprobar);
        return props;
    }

    @Test
    @DisplayName("Por defecto el QR nunca aprueba")
    void apagadoPorDefecto() {
        assertThat(new PagoQrProperties().autoAprobacionPermitida()).isFalse();
        assertThat(props(false).autoAprobacionPermitida("dev")).isFalse();
    }

    @Test
    @DisplayName("Activado en desarrollo, aprueba")
    void activoEnDesarrollo() {
        assertThat(props(true).autoAprobacionPermitida()).isTrue();
        assertThat(props(true).autoAprobacionPermitida("dev")).isTrue();
    }

    @Test
    @DisplayName("En cloud o prod se ignora aunque este activado")
    void ignoradoEnDespliegue() {
        assertThat(props(true).autoAprobacionPermitida("cloud")).isFalse();
        assertThat(props(true).autoAprobacionPermitida("prod")).isFalse();
        assertThat(props(true).autoAprobacionPermitida("dev", "cloud")).isFalse();
    }
}
