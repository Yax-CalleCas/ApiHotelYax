package pe.agrocorp.hotel.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

/** DTOs de servicio a la habitacion. */
public final class ServicioHabitacionDtos {

    private ServicioHabitacionDtos() {
    }

    // ---- Catalogo ----

    public record ProductoDto(
            Long id,
            String nombre,
            String descripcion,
            String categoria,
            BigDecimal precio,
            String imagenUrl,
            Boolean activo) {
    }

    public record CrearProductoRequest(
            @NotBlank @Size(max = 120) String nombre,
            @Size(max = 255) String descripcion,
            @NotBlank String categoria,
            @NotNull @DecimalMin("0.01") BigDecimal precio,
            @Size(max = 500) String imagenUrl) {
    }

    public record ActualizarProductoRequest(
            @NotBlank @Size(max = 120) String nombre,
            @Size(max = 255) String descripcion,
            @NotBlank String categoria,
            @NotNull @DecimalMin("0.01") BigDecimal precio,
            @Size(max = 500) String imagenUrl,
            @NotNull Boolean activo) {
    }

    // ---- Solicitud del cliente ----

    public record ItemSolicitudRequest(
            @NotNull Long productoId,
            @NotNull @Min(1) @Max(50) Integer cantidad) {
    }

    public record CrearSolicitudRequest(
            @NotNull @Size(min = 1, max = 30) List<@Valid ItemSolicitudRequest> items,
            @Size(max = 500) String observaciones) {
    }

    public record ItemSolicitudDto(
            Long id,
            Long productoId,
            String productoNombre,
            Integer cantidad,
            BigDecimal precioUnitario,
            BigDecimal subtotal) {
    }

    public record SolicitudDto(
            Long id,
            String codigo,
            String estado,
            Long estadiaId,
            Long habitacionId,
            String habitacionNumero,
            Long huespedId,
            String huespedNombre,
            BigDecimal total,
            int totalUnidades,
            String observaciones,
            String motivoRechazo,
            Long cargoId,
            OffsetDateTime creadoEn,
            OffsetDateTime gestionadoEn,
            List<ItemSolicitudDto> items) {
    }

    // ---- Gestion de recepcion ----

    public record AprobarSolicitudRequest(
            @Size(max = 255) String observacion) {
    }

    public record RechazarSolicitudRequest(
            @NotBlank @Size(max = 255) String motivo) {
    }
}
