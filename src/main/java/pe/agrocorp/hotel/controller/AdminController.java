package pe.agrocorp.hotel.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pe.agrocorp.hotel.dto.AuthDtos.*;
import pe.agrocorp.hotel.service.AuthService;
import pe.agrocorp.hotel.service.UsuarioAdminService;

import java.util.List;
import java.util.Map;

/** CRUD de usuarios, roles, sedes y gestion de bloqueos. */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UsuarioAdminService usuarioAdminService;
    private final AuthService authService;

    // ---- Usuarios ----

    @GetMapping("/usuarios")
    public ResponseEntity<List<UsuarioDto>> usuarios() {
        return ResponseEntity.ok(usuarioAdminService.listar());
    }

    @GetMapping("/usuarios/{id}")
    public ResponseEntity<UsuarioDto> usuario(@PathVariable Long id) {
        return ResponseEntity.ok(usuarioAdminService.obtener(id));
    }

    @PostMapping("/usuarios")
    public ResponseEntity<UsuarioDto> crearUsuario(
            @Valid @RequestBody CrearUsuarioRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(usuarioAdminService.crear(request));
    }

    @PutMapping("/usuarios/{id}")
    public ResponseEntity<UsuarioDto> actualizarUsuario(@PathVariable Long id,
            @Valid @RequestBody ActualizarUsuarioRequest request) {
        return ResponseEntity.ok(usuarioAdminService.actualizar(id, request));
    }

    @PatchMapping("/usuarios/{id}/estado")
    public ResponseEntity<UsuarioDto> cambiarEstado(@PathVariable Long id,
            @Valid @RequestBody CambiarEstadoUsuarioRequest request) {
        return ResponseEntity.ok(usuarioAdminService.cambiarEstado(id, request));
    }

    @PostMapping("/usuarios/{id}/reset-password")
    public ResponseEntity<UsuarioDto> resetPassword(@PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(
                usuarioAdminService.resetearPassword(id, body.get("password")));
    }

    // ---- Bloqueos ----

    @GetMapping("/usuarios/{id}/bloqueo")
    public ResponseEntity<BloqueoCuentaDto> bloqueo(@PathVariable Long id) {
        return ResponseEntity.ok(authService.estadoBloqueo(id));
    }

    @PostMapping("/usuarios/{id}/desbloquear")
    public ResponseEntity<Void> desbloquear(@PathVariable Long id) {
        authService.desbloquear(id);
        return ResponseEntity.noContent().build();
    }

    // ---- Roles y permisos ----

    @GetMapping("/roles")
    public ResponseEntity<List<RolDto>> roles() {
        return ResponseEntity.ok(usuarioAdminService.listarRoles());
    }

    @GetMapping("/permisos")
    public ResponseEntity<List<String>> permisos() {
        return ResponseEntity.ok(usuarioAdminService.listarPermisos());
    }

    @PostMapping("/roles")
    public ResponseEntity<RolDto> crearRol(@Valid @RequestBody CrearRolRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(usuarioAdminService.crearRol(request));
    }

    @PutMapping("/roles/{id}")
    public ResponseEntity<RolDto> actualizarRol(@PathVariable Long id,
            @Valid @RequestBody CrearRolRequest request) {
        return ResponseEntity.ok(usuarioAdminService.actualizarRol(id, request));
    }

    @DeleteMapping("/roles/{id}")
    public ResponseEntity<Void> eliminarRol(@PathVariable Long id) {
        usuarioAdminService.eliminarRol(id);
        return ResponseEntity.noContent().build();
    }

    // ---- Sedes ----

    @GetMapping("/sedes")
    public ResponseEntity<List<SedeDto>> sedes() {
        return ResponseEntity.ok(usuarioAdminService.listarSedes());
    }

    @PostMapping("/sedes")
    public ResponseEntity<SedeDto> crearSede(@Valid @RequestBody CrearSedeRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(usuarioAdminService.crearSede(request));
    }

    @PutMapping("/sedes/{id}")
    public ResponseEntity<SedeDto> actualizarSede(@PathVariable Long id,
            @Valid @RequestBody CrearSedeRequest request) {
        return ResponseEntity.ok(usuarioAdminService.actualizarSede(id, request));
    }

    @DeleteMapping("/sedes/{id}")
    public ResponseEntity<Void> desactivarSede(@PathVariable Long id) {
        usuarioAdminService.desactivarSede(id);
        return ResponseEntity.noContent().build();
    }
}
