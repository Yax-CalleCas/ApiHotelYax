package pe.agrocorp.hotel.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.model.IncidenciaMantenimiento;
import pe.agrocorp.hotel.service.HousekeepingService;
import pe.agrocorp.hotel.service.NotificacionService;
import pe.agrocorp.hotel.security.SecurityUtils;

import java.util.List;
import java.util.Map;

/** Housekeeping y notificaciones. */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class OperacionesController {

    private final HousekeepingService housekeepingService;
    private final NotificacionService notificacionService;

    // ---- Tareas ----

    @GetMapping("/housekeeping/tareas")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE','HOUSEKEEPING','RECEPCIONISTA')")
    public ResponseEntity<List<TareaLimpiezaDto>> tareas(
            @RequestParam(required = false) String estado) {
        return ResponseEntity.ok(housekeepingService.listar(estado));
    }

    @GetMapping("/housekeeping/tareas/todas")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<List<TareaLimpiezaDto>> todas() {
        return ResponseEntity.ok(housekeepingService.todas());
    }

    @PostMapping("/housekeeping/tareas")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE')")
    public ResponseEntity<TareaLimpiezaDto> crear(@Valid @RequestBody CrearTareaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(housekeepingService.crear(request));
    }

    @PatchMapping("/housekeeping/tareas/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE','HOUSEKEEPING','RECEPCIONISTA')")
    public ResponseEntity<TareaLimpiezaDto> actualizar(@PathVariable Long id,
            @Valid @RequestBody ActualizarTareaRequest request) {
        return ResponseEntity.ok(housekeepingService.actualizar(id, request));
    }

    @PostMapping("/housekeeping/incidencias")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE','HOUSEKEEPING','RECEPCIONISTA')")
    public ResponseEntity<IncidenciaMantenimiento> incidencia(
            @RequestBody Map<String, Object> body) {
        Long habitacionId = Long.valueOf(body.get("habitacionId").toString());
        String descripcion = body.get("descripcion").toString();
        String prioridad = body.get("prioridad") != null
                ? body.get("prioridad").toString() : "NORMAL";

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(housekeepingService.registrarIncidencia(
                        habitacionId, descripcion, prioridad));
    }

    // ---- Notificaciones ----

    @GetMapping("/notificaciones")
    public ResponseEntity<List<NotificacionDto>> notificaciones() {
        return ResponseEntity.ok(notificacionService.listar(SecurityUtils.requerirId()));
    }

    @GetMapping("/notificaciones/no-leidas")
    public ResponseEntity<Map<String, Long>> noLeidas() {
        return ResponseEntity.ok(Map.of("cantidad",
                notificacionService.contarNoLeidas(SecurityUtils.requerirId())));
    }

    @PostMapping("/notificaciones/{id}/leer")
    public ResponseEntity<Void> marcarLeida(@PathVariable Long id) {
        notificacionService.marcarLeida(id);
        return ResponseEntity.noContent().build();
    }
}
