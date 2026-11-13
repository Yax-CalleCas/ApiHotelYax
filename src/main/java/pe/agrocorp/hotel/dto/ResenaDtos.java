package pe.agrocorp.hotel.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

/** DTOs de reseñas de clientes. */
public final class ResenaDtos {

    private ResenaDtos() {
    }

    public record ResenaDto(
            Long id,
            String autor,
            Short estrellas,
            String comentario,
            String sedeNombre,
            OffsetDateTime creadoEn,
            /** Reserva asociada; null en la portada pública. */
            String reservaCodigo) {
    }

    /**
     * Resumen para la portada: media, total y últimas reseñas.
     *
     * Se envía todo junto para que el home se pinte con una sola petición.
     */
    public record ResumenResenasDto(
            BigDecimal promedio,
            long total,
            List<ResenaDto> recientes) {
    }

    public record CrearResenaRequest(
            @NotNull @Min(1) @Max(5) Short estrellas,
            @Size(max = 1000) String comentario) {
    }

    /** Estado de la reseña de una reserva concreta. */
    public record ResenaDeReservaDto(
            boolean puedeOpinar,
            /** Motivo cuando no puede (aún no se hospedó, ya opinó...). */
            String motivo,
            ResenaDto resena) {
    }
}
