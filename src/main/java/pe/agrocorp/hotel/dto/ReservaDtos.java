package pe.agrocorp.hotel.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/** DTOs de reservas, estadias y pagos. */
public final class ReservaDtos {

    private ReservaDtos() {
    }

    // ---- Huesped ----

    public record HuespedDto(
            Long id,
            Long usuarioId,
            String tipoDocumento,
            String numeroDocumento,
            String nombres,
            String apellidos,
            String email,
            String telefono,
            String nacionalidad,
            String notas) {
    }

    public record CrearHuespedRequest(
            @NotBlank @Size(max = 20) String tipoDocumento,
            @NotBlank @Size(max = 30) String numeroDocumento,
            @NotBlank @Size(max = 100) String nombres,
            @NotBlank @Size(max = 100) String apellidos,
            @Email @Size(max = 150) String email,
            @Size(max = 30) String telefono,
            @Size(max = 80) String nacionalidad,
            @Size(max = 500) String notas) {
    }

    // ---- Reserva ----

    public record LineaReservaRequest(
            @NotNull Long categoriaId,
            Long habitacionId,
            @NotNull LocalDate checkIn,
            @NotNull LocalDate checkOut,
            @NotNull @Min(1) @Max(10) Integer adultos,
            @Min(0) @Max(10) Integer ninos) {
    }

    public record CrearReservaRequest(
            @NotNull Long sedeId,
            Long huespedId,
            CrearHuespedRequest huespedNuevo,
            @NotNull @Size(min = 1) List<LineaReservaRequest> lineas,
            @Size(max = 1000) String observaciones,
            String canal) {
    }

    public record ReservaHabitacionDto(
            Long id,
            Long categoriaId,
            String categoriaNombre,
            Long habitacionId,
            String habitacionNumero,
            LocalDate checkIn,
            LocalDate checkOut,
            BigDecimal precioNoche,
            Integer adultos,
            Integer ninos,
            BigDecimal subtotal,
            int noches,
            String estado) {
    }

    public record ReservaDto(
            Long id,
            String codigo,
            Long sedeId,
            String sedeNombre,
            String estado,
            String canal,
            LocalDate checkIn,
            LocalDate checkOut,
            int noches,
            Integer adultos,
            Integer ninos,
            BigDecimal montoTotal,
            BigDecimal depositoRequerido,
            java.time.OffsetDateTime expiraEn,
            HuespedDto huespedTitular,
            List<ReservaHabitacionDto> lineas,
            String observaciones,
            FolioDto folio,
            java.time.OffsetDateTime creadoEn) {
    }

    public record ReservaResumenDto(
            Long id,
            String codigo,
            String estado,
            String huespedNombre,
            LocalDate checkIn,
            LocalDate checkOut,
            BigDecimal montoTotal,
            String huespedTelefono,
            boolean depositoPagado,
            boolean pagoEnRevision) {
    }

    public record CancelarReservaRequest(
            @Size(max = 255) String motivo) {
    }

    // ---- Check-in / Check-out ----

    public record CheckInRequest(
            @NotNull Long lineaId,
            Long habitacionId,
            @Size(max = 500) String observaciones,
            List<AcompananteRequest> acompanantes) {
    }

    public record AcompananteRequest(
            @NotNull Long huespedId,
            Boolean esTitular) {
    }

    public record CheckOutRequest(
            @Size(max = 500) String observaciones,
            Boolean cerrarFolio) {
    }

    public record EstadiaDto(
            Long id,
            Long reservaId,
            String reservaCodigo,
            Long habitacionId,
            String habitacionNumero,
            java.time.OffsetDateTime checkInReal,
            java.time.OffsetDateTime checkOutReal,
            String estado,
            List<HuespedDto> huespedes) {
    }

    // ---- Folio y pagos ----

    public record CargoDto(
            Long id,
            String concepto,
            String descripcion,
            BigDecimal cantidad,
            BigDecimal precioUnitario,
            BigDecimal monto,
            LocalDate fechaCargo,
            Boolean anulado,
            String motivoAnulacion) {
    }

    public record PagoDto(
            Long id,
            String tipo,
            String metodo,
            BigDecimal monto,
            String moneda,
            String estado,
            String codigoOperacion,
            String motivoRechazo,
            java.time.OffsetDateTime creadoEn,
            java.time.OffsetDateTime verificadoEn) {
    }

    public record FolioDto(
            Long id,
            Long reservaId,
            String estado,
            BigDecimal totalCargos,
            BigDecimal totalPagado,
            BigDecimal saldo,
            List<CargoDto> cargos,
            List<PagoDto> pagos) {
    }

    public record CrearCargoRequest(
            @NotBlank String concepto,
            @NotBlank @Size(max = 255) String descripcion,
            @NotNull @DecimalMin("0.01") BigDecimal cantidad,
            @NotNull @DecimalMin("0.01") BigDecimal precioUnitario) {
    }

    public record AnularCargoRequest(
            @NotBlank @Size(max = 255) String motivo) {
    }

    public record CrearPagoRequest(
            @NotBlank String tipo,
            @NotBlank String metodo,
            @NotNull @DecimalMin("0.01") BigDecimal monto,
            @NotBlank @Size(max = 64) String idempotencyKey,
            @Size(max = 100) String codigoOperacion) {
    }

    public record RechazarPagoRequest(
            @NotBlank String motivo,
            @Size(max = 255) String observacion) {
    }

    public record AprobarPagoRequest(
            @Size(max = 100) String codigoOperacion,
            @Size(max = 255) String observacion) {
    }

    // ---- Housekeeping ----

    public record TareaLimpiezaDto(
            Long id,
            Long habitacionId,
            String habitacionNumero,
            String tipo,
            String estado,
            String prioridad,
            Long asignadaA,
            java.time.OffsetDateTime inicioEn,
            java.time.OffsetDateTime finEn) {
    }

    public record CrearTareaRequest(
            @NotNull Long habitacionId,
            @NotBlank String tipo,
            String prioridad,
            Long asignadaA,
            @Size(max = 500) String observaciones) {
    }

    public record ActualizarTareaRequest(
            @NotBlank String estado,
            @Size(max = 500) String observaciones) {
    }

    // ---- Notificaciones ----

    public record NotificacionDto(
            Long id,
            String tipo,
            String titulo,
            String mensaje,
            Long referenciaId,
            String referenciaTipo,
            Boolean leida,
            java.time.OffsetDateTime creadoEn) {
    }
}
