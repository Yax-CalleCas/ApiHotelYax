package pe.agrocorp.hotel.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.service.EstadiaService;
import pe.agrocorp.hotel.service.FolioService;
import pe.agrocorp.hotel.service.ReservaService;

import java.time.LocalDate;
import java.util.List;

/** Reservas, check-in/out, folio y pagos. */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ReservaController {

    private final ReservaService reservaService;
    private final EstadiaService estadiaService;
    private final FolioService folioService;

    // ---- Reservas ----

    @GetMapping("/reservas")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE')")
    public ResponseEntity<List<ReservaResumenDto>> listar(
            @RequestParam(required = false) Long sedeId,
            @RequestParam(required = false) String estado,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate desde,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate hasta,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate checkOut) {
        return ResponseEntity.ok(reservaService.listar(sedeId, estado, desde, hasta, checkOut));
    }

    @GetMapping("/reservas/mias")
    public ResponseEntity<List<ReservaResumenDto>> misReservas() {
        return ResponseEntity.ok(reservaService.misReservas());
    }

    @GetMapping("/reservas/{id}")
    public ResponseEntity<ReservaDto> obtener(@PathVariable Long id) {
        return ResponseEntity.ok(reservaService.obtener(id));
    }

    @GetMapping("/reservas/codigo/{codigo}")
    public ResponseEntity<ReservaDto> porCodigo(@PathVariable String codigo) {
        return ResponseEntity.ok(reservaService.obtenerPorCodigo(codigo));
    }

    @PostMapping("/reservas")
    public ResponseEntity<ReservaDto> crear(@Valid @RequestBody CrearReservaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(reservaService.crear(request));
    }

    @PostMapping("/reservas/{id}/cancelar")
    public ResponseEntity<ReservaDto> cancelar(@PathVariable Long id,
            @RequestBody(required = false) CancelarReservaRequest request) {
        return ResponseEntity.ok(reservaService.cancelar(id, request));
    }

    // ---- Estadia ----

    @PostMapping("/reservas/{id}/check-in")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<EstadiaDto> checkIn(@PathVariable Long id,
            @Valid @RequestBody CheckInRequest request) {
        return ResponseEntity.ok(estadiaService.checkIn(id, request));
    }

    @PostMapping("/estadias/{id}/check-out")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<EstadiaDto> checkOut(@PathVariable Long id,
            @RequestBody(required = false) CheckOutRequest request) {
        return ResponseEntity.ok(estadiaService.checkOut(id,
                request != null ? request : new CheckOutRequest(null, true)));
    }

    @GetMapping("/estadias/activas")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE')")
    public ResponseEntity<List<EstadiaDto>> activas() {
        return ResponseEntity.ok(estadiaService.listarActivas());
    }

    // ---- Folio y pagos ----

    @GetMapping("/reservas/{id}/folio")
    public ResponseEntity<FolioDto> folio(@PathVariable Long id) {
        return ResponseEntity.ok(folioService.construirFolioPorReserva(id));
    }

    @PostMapping("/reservas/{id}/cargos")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<CargoDto> agregarCargo(@PathVariable Long id,
            @Valid @RequestBody CrearCargoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(folioService.agregarCargo(id, request));
    }

    @PostMapping("/cargos/{cargoId}/anular")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<CargoDto> anularCargo(@PathVariable Long cargoId,
            @Valid @RequestBody AnularCargoRequest request) {
        return ResponseEntity.ok(folioService.anularCargo(cargoId, request));
    }

    /** Pago: idempotente por idempotencyKey. */
    @PostMapping("/reservas/{id}/pagos")
    public ResponseEntity<PagoDto> registrarPago(@PathVariable Long id,
            @Valid @RequestBody CrearPagoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(folioService.registrarPago(id, request));
    }

    @PostMapping("/pagos/{pagoId}/aprobar")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<PagoDto> aprobarPago(@PathVariable Long pagoId,
            @RequestBody(required = false) AprobarPagoRequest request) {
        return ResponseEntity.ok(folioService.aprobarPago(pagoId, request));
    }

    @PostMapping("/pagos/{pagoId}/rechazar")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<PagoDto> rechazarPago(@PathVariable Long pagoId,
            @Valid @RequestBody RechazarPagoRequest request) {
        return ResponseEntity.ok(folioService.rechazarPago(pagoId, request));
    }

    @GetMapping("/pagos/pendientes")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE')")
    public ResponseEntity<List<PagoDto>> pagosPendientes() {
        return ResponseEntity.ok(folioService.pagosPendientes());
    }
}
