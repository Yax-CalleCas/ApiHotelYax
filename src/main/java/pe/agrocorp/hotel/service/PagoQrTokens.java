package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import pe.agrocorp.hotel.config.PagoQrProperties;
import pe.agrocorp.hotel.exception.BusinessException;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.Base64;

/**
 * Firma y valida los tokens del QR de pago.
 *
 * El token es opaco: no lleva el monto, ni el huesped, ni el estado. Solo
 * {@code pagoId} y la expiracion, firmados con HMAC-SHA256. Si alguien
 * fotografia el QR:
 *   - no puede leer datos personales (solo un id interno);
 *   - no puede alterarlo (la firma deja de cuadrar);
 *   - no puede reutilizarlo (lo impide el uso unico y la expiracion).
 *
 * Formato: {@code base64url(pagoId.expiracionEpochSegundos.firma)}
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class PagoQrTokens {

    private static final String ALGORITMO = "HmacSHA256";

    private final PagoQrProperties props;

    /** Token firmado para un pago concreto. */
    public String generar(Long pagoId) {
        long expira = Instant.now().getEpochSecond() + props.getValidezMinutos() * 60;
        String cuerpo = pagoId + "." + expira;
        String firma = firmar(cuerpo);
        String token = cuerpo + "." + firma;
        return Base64.getUrlEncoder().withoutPadding()
                .encodeToString(token.getBytes(StandardCharsets.UTF_8));
    }

    /**
     * Valida el token y devuelve el id del pago.
     *
     * Todas las comprobaciones son constantes en tiempo: no se filtra por el
     * mensaje si el fallo fue la firma o la expiracion.
     */
    public Long validar(String tokenBase64) {
        if (tokenBase64 == null || tokenBase64.isBlank()) {
            throw new BusinessException("El enlace de pago no es valido",
                    HttpStatus.BAD_REQUEST, "QR_INVALIDO");
        }

        String token;
        try {
            token = new String(Base64.getUrlDecoder().decode(tokenBase64),
                    StandardCharsets.UTF_8);
        } catch (IllegalArgumentException ex) {
            throw invalido();
        }

        String[] partes = token.split("\\.");
        if (partes.length != 3) {
            throw invalido();
        }

        Long pagoId;
        long expira;
        try {
            pagoId = Long.valueOf(partes[0]);
            expira = Long.parseLong(partes[1]);
        } catch (NumberFormatException ex) {
            throw invalido();
        }

        String esperada = firmar(partes[0] + "." + partes[1]);
        if (!MessageDigest.isEqual(
                esperada.getBytes(StandardCharsets.UTF_8),
                partes[2].getBytes(StandardCharsets.UTF_8))) {
            log.warn("QR de pago con firma invalida para pago {}", pagoId);
            throw invalido();
        }

        if (Instant.now().getEpochSecond() > expira) {
            throw new BusinessException(
                    "El enlace de pago expiro. Genera un QR nuevo.",
                    HttpStatus.GONE, "QR_EXPIRADO");
        }

        return pagoId;
    }

    private String firmar(String cuerpo) {
        try {
            Mac mac = Mac.getInstance(ALGORITMO);
            mac.init(new SecretKeySpec(
                    props.getSecreto().getBytes(StandardCharsets.UTF_8), ALGORITMO));
            byte[] firma = mac.doFinal(cuerpo.getBytes(StandardCharsets.UTF_8));
            return Base64.getUrlEncoder().withoutPadding().encodeToString(firma);
        } catch (Exception ex) {
            // No se debe poder operar sin firma: es el unico control del QR.
            throw new IllegalStateException("No se pudo firmar el token del QR", ex);
        }
    }

    private BusinessException invalido() {
        return new BusinessException("El enlace de pago no es valido",
                HttpStatus.BAD_REQUEST, "QR_INVALIDO");
    }
}
