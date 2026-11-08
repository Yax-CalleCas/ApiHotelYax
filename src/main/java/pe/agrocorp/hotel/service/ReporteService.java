package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ReporteDtos.*;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Reportes y estadisticas.
 *
 * KPIs de industria:
 *  - Ocupacion = habitaciones ocupadas / habitaciones disponibles
 *  - ADR = ingresos por alojamiento / noches vendidas
 *  - RevPAR = ingresos por alojamiento / habitaciones disponibles
 */
@Service
@RequiredArgsConstructor
public class ReporteService {

    private final SedeRepository sedeRepository;
    private final HabitacionRepository habitacionRepository;
    private final ReservaRepository reservaRepository;
    private final PagoRepository pagoRepository;
    private final CargoFolioRepository cargoRepository;
    private final TareaLimpiezaRepository tareaRepository;
    private final FolioRepository folioRepository;

    // ------------------------------------------------------------------
    // Dashboard
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public DashboardDto dashboard(Long sedeId) {
        List<Sede> sedes = sedeId != null
                ? sedeRepository.findById(sedeId).map(List::of).orElse(List.of())
                : sedeRepository.findByActivoTrueOrderByNombreAsc();

        List<OcupacionPorSede> porSede = new ArrayList<>();
        long totalHabitaciones = 0;
        long totalOcupadas = 0;
        long llegadas = 0;
        long salidas = 0;

        LocalDate hoy = LocalDate.now();

        for (Sede sede : sedes) {
            long habitaciones = habitacionRepository.countBySedeIdAndActivoTrue(sede.getId());
            long ocupadas = habitacionRepository.countBySedeIdAndEstado(
                    sede.getId(), EstadoHabitacion.OCUPADA);

            totalHabitaciones += habitaciones;
            totalOcupadas += ocupadas;

            porSede.add(new OcupacionPorSede(sede.getId(), sede.getNombre(),
                    habitaciones, ocupadas,
                    habitaciones > 0 ? redondear((double) ocupadas / habitaciones * 100) : 0));

            llegadas += reservaRepository.llegadasDelDia(sede.getId(), hoy).size();
            salidas += reservaRepository.salidasDelDia(sede.getId(), hoy).size();
        }

        long pendientes = reservaRepository.findAll().stream()
                .filter(r -> EstadoReserva.PENDIENTE.equals(r.getEstado()))
                .filter(r -> sedeId == null || r.getSede().getId().equals(sedeId))
                .count();

        long tareasPendientes = tareaRepository.findByEstadoOrderByPrioridadAscCreadoEnAsc(
                        "PENDIENTE").stream()
                .filter(t -> sedeId == null || t.getHabitacion().getSede().getId().equals(sedeId))
                .count();

        BigDecimal ingresosMes = ingresosDelMes(sedeId);
        BigDecimal porCobrar = cuentasPorCobrar(sedeId);

        return new DashboardDto(
                totalHabitaciones, totalOcupadas,
                totalHabitaciones > 0 ? redondear((double) totalOcupadas / totalHabitaciones * 100) : 0,
                llegadas, salidas, pendientes, tareasPendientes,
                ingresosMes, porCobrar, porSede);
    }

    // ------------------------------------------------------------------
    // KPIs
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public KpiDto kpis(Long sedeId, LocalDate desde, LocalDate hasta) {
        long habitaciones = habitacionRepository.countBySedeIdAndActivoTrue(sedeId);
        long noches = java.time.temporal.ChronoUnit.DAYS.between(desde, hasta) + 1;
        long disponibles = habitaciones * noches;

        BigDecimal ingresosAlojamiento = ingresosAlojamiento(sedeId, desde, hasta);

        // Noches vendidas: suma de noches de las reservas activas en el rango.
        long nochesVendidas = reservaRepository.findAll().stream()
                .filter(r -> r.getSede().getId().equals(sedeId))
                .filter(r -> EstadoReserva.BLOQUEANTES.contains(r.getEstado())
                        || EstadoReserva.COMPLETADA.equals(r.getEstado()))
                .filter(r -> !r.getCheckOut().isBefore(desde) && !r.getCheckIn().isAfter(hasta))
                .mapToLong(Reserva::noches)
                .sum();

        BigDecimal adr = nochesVendidas > 0
                ? ingresosAlojamiento.divide(BigDecimal.valueOf(nochesVendidas), 2,
                        RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        BigDecimal revpar = disponibles > 0
                ? ingresosAlojamiento.divide(BigDecimal.valueOf(disponibles), 2,
                        RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        return new KpiDto(desde, hasta, disponibles, nochesVendidas,
                disponibles > 0 ? redondear((double) nochesVendidas / disponibles * 100) : 0,
                ingresosAlojamiento, adr, revpar);
    }

    @Transactional(readOnly = true)
    public ReporteOcupacionDto ocupacionDiaria(Long sedeId, LocalDate desde, LocalDate hasta) {
        long habitaciones = habitacionRepository.countBySedeIdAndActivoTrue(sedeId);
        List<OcupacionDiaria> dias = new ArrayList<>();

        LocalDate fecha = desde;
        while (!fecha.isAfter(hasta)) {
            LocalDate dia = fecha;

            long ocupadas = reservaRepository.findAll().stream()
                    .filter(r -> r.getSede().getId().equals(sedeId))
                    .filter(r -> EstadoReserva.BLOQUEANTES.contains(r.getEstado())
                            || EstadoReserva.COMPLETADA.equals(r.getEstado()))
                    .filter(r -> !dia.isBefore(r.getCheckIn()) && dia.isBefore(r.getCheckOut()))
                    .count();

            dias.add(new OcupacionDiaria(dia, ocupadas, habitaciones,
                    habitaciones > 0 ? redondear((double) ocupadas / habitaciones * 100) : 0));

            fecha = fecha.plusDays(1);
        }

        return new ReporteOcupacionDto(sedeId, desde, hasta, dias);
    }

    @Transactional(readOnly = true)
    public List<IngresoPorCategoria> ingresosPorCategoria(Long sedeId, LocalDate desde,
                                                          LocalDate hasta) {
        Map<Long, List<Reserva>> porCategoria = reservaRepository.findAll().stream()
                .filter(r -> r.getSede().getId().equals(sedeId))
                .filter(r -> !r.getCheckOut().isBefore(desde) && !r.getCheckIn().isAfter(hasta))
                .flatMap(r -> r.getLineas().stream()
                        .map(l -> Map.entry(l.getCategoria(), r)))
                .collect(Collectors.groupingBy(
                        e -> e.getKey().getId(),
                        Collectors.mapping(Map.Entry::getValue, Collectors.toList())));

        List<IngresoPorCategoria> resultado = new ArrayList<>();

        porCategoria.forEach((categoriaId, reservas) -> {
            Reserva primera = reservas.get(0);
            String nombre = primera.getLineas().stream()
                    .filter(l -> l.getCategoria().getId().equals(categoriaId))
                    .findFirst()
                    .map(l -> l.getCategoria().getNombre())
                    .orElse("—");

            BigDecimal ingresos = reservas.stream()
                    .flatMap(r -> r.getLineas().stream())
                    .filter(l -> l.getCategoria().getId().equals(categoriaId))
                    .map(ReservaHabitacion::subtotal)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            resultado.add(new IngresoPorCategoria(categoriaId, nombre,
                    reservas.size(), ingresos));
        });

        return resultado.stream()
                .sorted((a, b) -> b.ingresos().compareTo(a.ingresos()))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<IngresoPorConcepto> ingresosPorConcepto(Long sedeId, LocalDate desde,
                                                        LocalDate hasta) {
        List<Long> folios = reservaRepository.findAll().stream()
                .filter(r -> r.getSede().getId().equals(sedeId))
                .filter(r -> !r.getCheckOut().isBefore(desde) && !r.getCheckIn().isAfter(hasta))
                .map(Reserva::getId)
                .flatMap(id -> folioRepository.findByReservaId(id).stream())
                .map(Folio::getId)
                .toList();

        Map<String, BigDecimal> porConcepto = new java.util.HashMap<>();

        for (Long folioId : folios) {
            for (CargoFolio cargo : cargoRepository
                    .findByFolioIdAndAnuladoFalseOrderByFechaCargoAsc(folioId)) {
                if (cargo.getFechaCargo().isBefore(desde) || cargo.getFechaCargo().isAfter(hasta)) {
                    continue;
                }
                porConcepto.merge(cargo.getConcepto(), cargo.getMonto(), BigDecimal::add);
            }
        }

        return porConcepto.entrySet().stream()
                .map(e -> new IngresoPorConcepto(e.getKey(), e.getValue()))
                .sorted((a, b) -> b.monto().compareTo(a.monto()))
                .toList();
    }

    // ------------------------------------------------------------------

    private BigDecimal ingresosDelMes(Long sedeId) {
        YearMonth mes = YearMonth.now();
        return ingresosAlojamiento(sedeId, mes.atDay(1), mes.atEndOfMonth());
    }

    private BigDecimal ingresosAlojamiento(Long sedeId, LocalDate desde, LocalDate hasta) {
        return reservaRepository.findAll().stream()
                .filter(r -> sedeId == null || r.getSede().getId().equals(sedeId))
                .filter(r -> !r.getCheckOut().isBefore(desde) && !r.getCheckIn().isAfter(hasta))
                .filter(r -> !EstadoReserva.CANCELADA.equals(r.getEstado()))
                .flatMap(r -> r.getLineas().stream())
                .map(ReservaHabitacion::subtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);
    }

    private BigDecimal cuentasPorCobrar(Long sedeId) {
        return folioRepository.findAll().stream()
                .filter(f -> sedeId == null
                        || f.getReserva().getSede().getId().equals(sedeId))
                .filter(f -> "ABIERTO".equals(f.getEstado()))
                .map(Folio::getSaldo)
                .filter(s -> s.compareTo(BigDecimal.ZERO) > 0)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);
    }

    private double redondear(double valor) {
        return Math.round(valor * 10.0) / 10.0;
    }
}
