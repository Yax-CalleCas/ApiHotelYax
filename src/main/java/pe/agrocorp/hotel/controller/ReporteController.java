package pe.agrocorp.hotel.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pe.agrocorp.hotel.dto.ReporteDtos.*;
import pe.agrocorp.hotel.service.ReporteService;

import java.time.LocalDate;
import java.util.List;

/** Reportes y estadisticas.
 *
 * El dashboard operativo lo ve tambien RECEPCIONISTA (llegadas, salidas,
 * ocupacion del dia). Los reportes financieros historicos quedan restringidos
 * a ADMIN y GERENTE.
 */
@RestController
@RequestMapping("/api/reportes")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN','GERENTE','RECEPCIONISTA')")
public class ReporteController {

    private final ReporteService reporteService;

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardDto> dashboard(
            @RequestParam(required = false) Long sedeId) {
        return ResponseEntity.ok(reporteService.dashboard(sedeId));
    }

    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    @GetMapping("/kpis")
    public ResponseEntity<KpiDto> kpis(
            @RequestParam Long sedeId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate desde,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate hasta) {
        return ResponseEntity.ok(reporteService.kpis(sedeId, desde, hasta));
    }

    @GetMapping("/ocupacion")
    public ResponseEntity<ReporteOcupacionDto> ocupacion(
            @RequestParam Long sedeId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate desde,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate hasta) {
        return ResponseEntity.ok(reporteService.ocupacionDiaria(sedeId, desde, hasta));
    }

    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    @GetMapping("/ingresos/categoria")
    public ResponseEntity<List<IngresoPorCategoria>> ingresosCategoria(
            @RequestParam Long sedeId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate desde,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate hasta) {
        return ResponseEntity.ok(reporteService.ingresosPorCategoria(sedeId, desde, hasta));
    }

    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    @GetMapping("/ingresos/concepto")
    public ResponseEntity<List<IngresoPorConcepto>> ingresosConcepto(
            @RequestParam Long sedeId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate desde,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate hasta) {
        return ResponseEntity.ok(reporteService.ingresosPorConcepto(sedeId, desde, hasta));
    }
}
