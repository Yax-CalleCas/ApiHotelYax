package pe.agrocorp.hotel.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pe.agrocorp.hotel.dto.ServicioHabitacionDtos.*;
import pe.agrocorp.hotel.service.ServicioHabitacionService;

import java.util.List;

/**
 * Servicio a la habitacion.
 *
 * El cliente pide; recepcion aprueba o rechaza y el cargo va al folio.
 */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ServicioHabitacionController {

    private final ServicioHabitacionService servicio;

    // ---- Catalogo (cliente y recepcion) ----

    @GetMapping("/productos")
    public ResponseEntity<List<ProductoDto>> catalogo(
            @RequestParam(required = false) String categoria) {
        return ResponseEntity.ok(servicio.catalogo(categoria));
    }

    // ---- Cliente ----

    @PostMapping("/servicio-habitacion")
    public ResponseEntity<SolicitudDto> crear(
            @Valid @RequestBody CrearSolicitudRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(servicio.crearSolicitud(request));
    }

    @GetMapping("/servicio-habitacion/mias")
    public ResponseEntity<List<SolicitudDto>> mias() {
        return ResponseEntity.ok(servicio.misSolicitudes());
    }

    @PostMapping("/servicio-habitacion/{id}/cancelar")
    public ResponseEntity<SolicitudDto> cancelar(@PathVariable Long id) {
        return ResponseEntity.ok(servicio.cancelarSolicitud(id));
    }

    // ---- Recepcion ----

    @GetMapping("/servicio-habitacion/pendientes")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<List<SolicitudDto>> pendientes() {
        return ResponseEntity.ok(servicio.colaPendientes());
    }

    @GetMapping("/servicio-habitacion/estado/{estado}")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE')")
    public ResponseEntity<List<SolicitudDto>> porEstado(@PathVariable String estado) {
        return ResponseEntity.ok(servicio.listarPorEstado(estado));
    }

    @GetMapping("/servicio-habitacion/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE')")
    public ResponseEntity<SolicitudDto> obtener(@PathVariable Long id) {
        return ResponseEntity.ok(servicio.obtener(id));
    }

    @PostMapping("/servicio-habitacion/{id}/aprobar")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<SolicitudDto> aprobar(@PathVariable Long id,
            @RequestBody(required = false) AprobarSolicitudRequest request) {
        return ResponseEntity.ok(servicio.aprobar(id, request));
    }

    @PostMapping("/servicio-habitacion/{id}/rechazar")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<SolicitudDto> rechazar(@PathVariable Long id,
            @Valid @RequestBody RechazarSolicitudRequest request) {
        return ResponseEntity.ok(servicio.rechazar(id, request));
    }

    @PostMapping("/servicio-habitacion/{id}/entregar")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<SolicitudDto> entregar(@PathVariable Long id) {
        return ResponseEntity.ok(servicio.entregar(id));
    }

    // ---- Administracion del catalogo ----

    @GetMapping("/admin/productos")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<List<ProductoDto>> catalogoAdmin() {
        return ResponseEntity.ok(servicio.catalogoAdmin());
    }

    @PostMapping("/admin/productos")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ProductoDto> crearProducto(
            @Valid @RequestBody CrearProductoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(servicio.crearProducto(request));
    }

    @PutMapping("/admin/productos/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ProductoDto> actualizarProducto(@PathVariable Long id,
            @Valid @RequestBody ActualizarProductoRequest request) {
        return ResponseEntity.ok(servicio.actualizarProducto(id, request));
    }
}
