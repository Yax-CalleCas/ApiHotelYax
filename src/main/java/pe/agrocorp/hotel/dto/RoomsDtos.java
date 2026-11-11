package pe.agrocorp.hotel.dto;

import java.math.BigDecimal;

/**
 * DTOs de habitaciones para recepción.
 *
 * Las habitaciones siempre llevan su precio vigente: una habitación sin
 * tarifa (precio 0.00) no se puede vender, así que no se expone.
 */
public final class RoomsDtos {

    private RoomsDtos() {
    }

    public record RoomDto(
            Long id,
            Long sedeId,
            String sedeNombre,
            Long categoriaId,
            String categoriaNombre,
            String numero,
            String estado,
            Integer pisoNumero,
            Integer capacidadAdultos,
            Integer capacidadNinos,
            BigDecimal precioNoche,
            boolean disponible) {
    }

    /**
     * Resultado del check-out con el detalle del cobro.
     *
     * {@code totalCargos} incluye alojamiento y consumos de servicio a la
     * habitación; {@code saldoPendiente} es lo que falta por cobrar.
     */
    public record CheckOutResultDto(
            Long reservaId,
            String reservaCodigo,
            Long estadiaId,
            Long habitacionId,
            String habitacionNumero,
            String estadoReserva,
            String estadoHabitacion,
            BigDecimal totalCargos,
            BigDecimal totalPagado,
            BigDecimal saldoPendiente,
            String mensaje) {
    }
}
