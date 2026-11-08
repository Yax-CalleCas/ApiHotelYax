package pe.agrocorp.hotel.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pe.agrocorp.hotel.dto.InventarioDtos.*;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.service.*;

import java.time.LocalDate;
import java.util.List;

/** Inventario y disponibilidad. */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class InventarioController {

    private final InventarioService inventarioService;
    private final ReservaService reservaService;
    private final HousekeepingService housekeepingService;

    // ---- Publico: sedes y oferta ----

    @GetMapping("/sedes")
    public ResponseEntity<List<pe.agrocorp.hotel.dto.AuthDtos.SedeDto>> sedes() {
        return ResponseEntity.ok(inventarioService.listarSedes());
    }

    @GetMapping("/categorias")
    public ResponseEntity<List<CategoriaDto>> categorias(@RequestParam Long sedeId) {
        return ResponseEntity.ok(inventarioService.listarCategorias(sedeId));
    }

    @GetMapping("/disponibilidad")
    public ResponseEntity<List<DisponibilidadDto>> disponibilidad(
            @RequestParam Long sedeId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkIn,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut) {
        return ResponseEntity.ok(
                reservaService.consultarDisponibilidad(sedeId, checkIn, checkOut));
    }

    // ---- Pisos ----

    @GetMapping("/pisos")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE')")
    public ResponseEntity<List<PisoDto>> pisos(@RequestParam Long sedeId) {
        return ResponseEntity.ok(inventarioService.listarPisos(sedeId));
    }

    @PostMapping("/pisos")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<PisoDto> crearPiso(@Valid @RequestBody CrearPisoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(inventarioService.crearPiso(request));
    }

    @PutMapping("/pisos/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<PisoDto> actualizarPiso(@PathVariable Long id,
            @Valid @RequestBody CrearPisoRequest request) {
        return ResponseEntity.ok(inventarioService.actualizarPiso(id, request));
    }

    @DeleteMapping("/pisos/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> eliminarPiso(@PathVariable Long id) {
        inventarioService.eliminarPiso(id);
        return ResponseEntity.noContent().build();
    }

    // ---- Categorias ----

    @PostMapping("/categorias")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CategoriaDto> crearCategoria(
            @Valid @RequestBody CrearCategoriaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(inventarioService.crearCategoria(request));
    }

    @PutMapping("/categorias/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CategoriaDto> actualizarCategoria(@PathVariable Long id,
            @Valid @RequestBody CrearCategoriaRequest request) {
        return ResponseEntity.ok(inventarioService.actualizarCategoria(id, request));
    }

    @DeleteMapping("/categorias/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> eliminarCategoria(@PathVariable Long id) {
        inventarioService.eliminarCategoria(id);
        return ResponseEntity.noContent().build();
    }

    // ---- Habitaciones ----

    @GetMapping("/habitaciones")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE','HOUSEKEEPING')")
    public ResponseEntity<ListaHabitacionesDto> habitaciones(
            @RequestParam Long sedeId,
            @RequestParam(required = false) String estado) {
        return ResponseEntity.ok(inventarioService.listarHabitaciones(sedeId, estado));
    }

    @GetMapping("/habitaciones/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE','HOUSEKEEPING')")
    public ResponseEntity<HabitacionDto> habitacion(@PathVariable Long id) {
        return ResponseEntity.ok(inventarioService.obtenerHabitacion(id));
    }

    @PostMapping("/habitaciones")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HabitacionDto> crearHabitacion(
            @Valid @RequestBody CrearHabitacionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(inventarioService.crearHabitacion(request));
    }

    @PutMapping("/habitaciones/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HabitacionDto> actualizarHabitacion(@PathVariable Long id,
            @Valid @RequestBody ActualizarHabitacionRequest request) {
        return ResponseEntity.ok(inventarioService.actualizarHabitacion(id, request));
    }

    @PatchMapping("/habitaciones/{id}/estado")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','HOUSEKEEPING')")
    public ResponseEntity<HabitacionDto> cambiarEstado(@PathVariable Long id,
            @Valid @RequestBody CambiarEstadoHabitacionRequest request) {
        return ResponseEntity.ok(inventarioService.cambiarEstado(id, request));
    }

    @GetMapping("/habitaciones/{id}/historial")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<List<HabitacionEstadoLogDto>> historial(@PathVariable Long id) {
        return ResponseEntity.ok(inventarioService.historialEstado(id));
    }

    // ---- Temporadas y tarifas ----

    @GetMapping("/temporadas")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<List<TemporadaDto>> temporadas(@RequestParam Long sedeId) {
        return ResponseEntity.ok(inventarioService.listarTemporadas(sedeId));
    }

    @PostMapping("/temporadas")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<TemporadaDto> crearTemporada(
            @Valid @RequestBody CrearTemporadaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(inventarioService.crearTemporada(request));
    }

    @GetMapping("/tarifas")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<List<TarifaDto>> tarifas(@RequestParam Long categoriaId) {
        return ResponseEntity.ok(inventarioService.listarTarifas(categoriaId));
    }

    @PostMapping("/tarifas")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<TarifaDto> crearTarifa(
            @Valid @RequestBody CrearTarifaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(inventarioService.crearTarifa(request));
    }
}
