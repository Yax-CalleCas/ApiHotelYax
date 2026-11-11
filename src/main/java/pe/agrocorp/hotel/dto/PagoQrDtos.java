package pe.agrocorp.hotel.dto;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

/** DTOs del pago con QR simulado. */
public final class PagoQrDtos {

    private PagoQrDtos() {
    }

    /**
     * Respuesta al cliente al pedir el QR.
     *
     * {@code imagenBase64} es el PNG ya renderizado: la app lo pinta sin una
     * segunda peticion y sin depender de una libreria de QR en el dispositivo.
     */
    public record PagoQrDto(
            Long pagoId,
            BigDecimal monto,
            String estado,
            String url,
            String imagenBase64,
            OffsetDateTime expiraEn) {
    }

    /**
     * Datos que muestra la pagina de la pasarela simulada.
     *
     * {@code confirmable} es false cuando el pago ya fue confirmado, rechazado
     * o expiro: asi la pagina puede explicar el estado en lugar de mostrar un
     * boton que ya no sirve.
     */
    public record ResumenQrDto(
            Long pagoId,
            BigDecimal monto,
            String estado,
            boolean confirmable,
            String mensaje,
            String reservaCodigo,
            String sedeNombre,
            String checkIn,
            String checkOut) {
    }
}
