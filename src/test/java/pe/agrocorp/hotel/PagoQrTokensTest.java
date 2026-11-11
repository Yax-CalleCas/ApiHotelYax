package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import pe.agrocorp.hotel.config.PagoQrProperties;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.service.PagoQrTokens;

import java.util.Base64;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * Pruebas del token firmado del QR.
 *
 * No necesitan base de datos: la seguridad del QR es criptografica, y es lo
 * que impide que alguien confirme un pago manipulando el enlace.
 */
class PagoQrTokensTest {

    private PagoQrTokens tokens(long validezMinutos) {
        PagoQrProperties props = new PagoQrProperties();
        props.setSecreto("secreto-de-prueba-qr-hotel-2026-suficiente");
        props.setValidezMinutos(validezMinutos);
        return new PagoQrTokens(props);
    }

    @Test
    @DisplayName("El token generado se valida y devuelve el pago correcto")
    void tokenValido() {
        PagoQrTokens tokens = tokens(30);

        String token = tokens.generar(42L);

        assertThat(tokens.validar(token)).isEqualTo(42L);
    }

    @Test
    @DisplayName("Un token manipulado se rechaza")
    void tokenManipulado() {
        PagoQrTokens tokens = tokens(30);
        String token = tokens.generar(42L);

        // Se cambia el id del pago manteniendo la firma original: el ataque
        // tipico de "pago 1 sol en lugar del deposito".
        String decodificado = new String(Base64.getUrlDecoder().decode(token));
        String[] partes = decodificado.split("\\.");
        String falsificado = Base64.getUrlEncoder().withoutPadding()
                .encodeToString(("999." + partes[1] + "." + partes[2]).getBytes());

        assertThatThrownBy(() -> tokens.validar(falsificado))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("QR_INVALIDO");
    }

    @Test
    @DisplayName("Un token firmado con otro secreto se rechaza")
    void tokenDeOtroSecreto() {
        String ajeno = tokens(30).generar(42L);
        PagoQrTokens otro = tokens(30);

        // Se recrea el servicio con un secreto distinto.
        PagoQrProperties props = new PagoQrProperties();
        props.setSecreto("otro-secreto-completamente-distinto-2026");
        props.setValidezMinutos(30);
        PagoQrTokens impostor = new PagoQrTokens(props);

        assertThatThrownBy(() -> impostor.validar(ajeno))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("QR_INVALIDO");

        // El original sigue siendo valido: no se invalida por el intento.
        assertThat(otro.validar(ajeno)).isEqualTo(42L);
    }

    @Test
    @DisplayName("Un token expirado se rechaza")
    void tokenExpirado() {
        // Validez negativa: nace ya vencido.
        PagoQrTokens tokens = tokens(-1);

        String token = tokens.generar(42L);

        assertThatThrownBy(() -> tokens.validar(token))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("QR_EXPIRADO");
    }

    @Test
    @DisplayName("Un token vacio o con formato invalido se rechaza")
    void tokenInvalido() {
        PagoQrTokens tokens = tokens(30);

        assertThatThrownBy(() -> tokens.validar(null))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("QR_INVALIDO");

        assertThatThrownBy(() -> tokens.validar("no-es-un-token"))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("QR_INVALIDO");

        assertThatThrownBy(() -> tokens.validar(""))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("QR_INVALIDO");
    }

    @Test
    @DisplayName("El token no contiene datos personales")
    void tokenNoFiltraDatos() {
        PagoQrTokens tokens = tokens(30);

        String token = tokens.generar(42L);
        String decodificado = new String(Base64.getUrlDecoder().decode(token));

        // Solo id de pago, expiracion y firma: nada del huesped ni del monto.
        assertThat(decodificado.split("\\.")).hasSize(3);
        assertThat(decodificado).doesNotContain("monto", "huesped", "email");
    }
}
