package pe.agrocorp.hotel.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/** DTOs de inventario: pisos, categorias, habitaciones, tarifas. */
public final class InventarioDtos {

    private InventarioDtos() {
    }

    public record PisoDto(Long id, Long sedeId, Integer numero, String nombre, Boolean activo) {
    }

    public record CrearPisoRequest(
            @NotNull Long sedeId,
            @NotNull @Min(0) Integer numero,
            @Size(max = 60) String nombre) {
    }

    public record CategoriaDto(
            Long id,
            Long sedeId,
            String nombre,
            String descripcion,
            Integer capacidadAdultos,
            Integer capacidadNinos,
            Integer camas,
            BigDecimal metrosCuadrados,
            Boolean activo,
            BigDecimal precioBase,
            String imagenUrl) {
    }

    public record CrearCategoriaRequest(
            @NotNull Long sedeId,
            @NotBlank @Size(max = 80) String nombre,
            @Size(max = 500) String descripcion,
            @NotNull @Min(1) @Max(20) Integer capacidadAdultos,
            @NotNull @Min(0) @Max(20) Integer capacidadNinos,
            @NotNull @Min(1) Integer camas,
            @DecimalMin("0.0") BigDecimal metrosCuadrados,
            @Size(max = 500) String imagenUrl) {
    }

    public record HabitacionDto(
            Long id,
            Long sedeId,
            String sedeNombre,
            Long pisoId,
            Integer pisoNumero,
            Long categoriaId,
            String categoriaNombre,
            String numero,
            String estado,
            String motivoBloqueo,
            Boolean activo,
            Integer capacidadAdultos,
            Integer capacidadNinos) {
    }

    public record CrearHabitacionRequest(
            @NotNull Long sedeId,
            @NotNull Long pisoId,
            @NotNull Long categoriaId,
            @NotBlank @Size(max = 10) String numero) {
    }

    public record ActualizarHabitacionRequest(
            @NotNull Long pisoId,
            @NotNull Long categoriaId,
            @NotBlank @Size(max = 10) String numero,
            @NotNull Boolean activo) {
    }

    public record CambiarEstadoHabitacionRequest(
            @NotBlank String estado,
            @Size(max = 255) String motivo) {
    }

    public record TemporadaDto(
            Long id,
            Long sedeId,
            String nombre,
            LocalDate fechaInicio,
            LocalDate fechaFin,
            Integer prioridad,
            Boolean activo) {
    }

    public record CrearTemporadaRequest(
            @NotNull Long sedeId,
            @NotBlank @Size(max = 80) String nombre,
            @NotNull LocalDate fechaInicio,
            @NotNull LocalDate fechaFin,
            @Min(0) Integer prioridad) {
    }

    public record TarifaDto(
            Long id,
            Long categoriaId,
            String categoriaNombre,
            Long temporadaId,
            String temporadaNombre,
            BigDecimal precioNoche,
            String moneda,
            Integer minimoNoches,
            Boolean activo) {
    }

    public record CrearTarifaRequest(
            @NotNull Long categoriaId,
            @NotNull Long temporadaId,
            @NotNull @DecimalMin("0.01") BigDecimal precioNoche,
            @Min(1) Integer minimoNoches) {
    }

    public record PoliticaCancelacionDto(
            Long id,
            String nombre,
            String descripcion,
            Integer horasLimiteReembolsoTotal,
            Integer horasLimiteReembolsoParcial,
            Integer porcentajeParcial,
            Integer cargoNoShow,
            Boolean activo) {
    }

    public record HabitacionEstadoLogDto(
            Long id,
            String estadoAnterior,
            String estadoNuevo,
            String motivo,
            Long actorId,
            String actorRol,
            java.time.OffsetDateTime creadoEn) {
    }

    // ---- Disponibilidad ----

    public record DisponibilidadDto(
            Long categoriaId,
            String categoriaNombre,
            String descripcion,
            String imagenUrl,
            BigDecimal precioDesde,
            int habitacionesDisponibles,
            int capacidadAdultos,
            int capacidadNinos,
            int camas,
            BigDecimal metrosCuadrados) {
    }

    public record OcupacionDto(
            Long sedeId,
            String sedeNombre,
            long habitacionesTotales,
            long ocupadas,
            long disponibles,
            long limpieza,
            long mantenimiento,
            double porcentajeOcupacion) {
    }

    public record HabitacionDisponibleDto(Long id, String numero, Long categoriaId,
                                          String categoriaNombre, String estado) {
    }

    public record ListaHabitacionesDto(List<HabitacionDto> habitaciones, ResumenEstado resumen) {
    }

    public record ResumenEstado(long total, long disponibles, long ocupadas,
                                long limpieza, long mantenimiento, long fueraServicio) {
    }
}
