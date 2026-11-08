package pe.agrocorp.hotel.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/** DTOs de reportes y estadisticas. */
public final class ReporteDtos {

    private ReporteDtos() {
    }

    public record DashboardDto(
            long totalHabitaciones,
            long habitacionesOcupadas,
            double porcentajeOcupacion,
            long llegadasHoy,
            long salidasHoy,
            long reservasPendientes,
            long tareasPendientes,
            BigDecimal ingresosMes,
            BigDecimal cuentasPorCobrar,
            List<OcupacionPorSede> porSede) {
    }

    public record OcupacionPorSede(
            Long sedeId,
            String sedeNombre,
            long habitaciones,
            long ocupadas,
            double porcentaje) {
    }

    public record KpiDto(
            LocalDate desde,
            LocalDate hasta,
            long habitacionesDisponibles,
            long habitacionesOcupadas,
            double porcentajeOcupacion,
            BigDecimal ingresos,
            BigDecimal adr,
            BigDecimal revpar) {
    }

    public record IngresoPorCategoria(
            Long categoriaId,
            String categoriaNombre,
            long reservas,
            BigDecimal ingresos) {
    }

    public record IngresoPorConcepto(
            String concepto,
            BigDecimal monto) {
    }

    public record OcupacionDiaria(
            LocalDate fecha,
            long ocupadas,
            long disponibles,
            double porcentaje) {
    }

    public record ReporteOcupacionDto(
            Long sedeId,
            LocalDate desde,
            LocalDate hasta,
            List<OcupacionDiaria> dias) {
    }
}
