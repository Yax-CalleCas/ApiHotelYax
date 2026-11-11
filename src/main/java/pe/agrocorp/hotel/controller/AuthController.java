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

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> registrar(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registrar(request));
    }

    /** Login social (mock OAuth). 409 si la cuenta exige vinculacion manual. */
    @PostMapping("/social")
    public ResponseEntity<AuthResponse> social(@Valid @RequestBody SocialLoginRequest request) {
        return ResponseEntity.ok(authService.loginSocial(request));
    }

    @GetMapping("/me")
    public ResponseEntity<UsuarioDto> perfil() {
        return ResponseEntity.ok(authService.perfil());
    }

    @PostMapping("/cambiar-password")
    public ResponseEntity<Void> cambiarPassword(
            @Valid @RequestBody CambiarPasswordRequest request) {
        authService.cambiarPassword(request);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout() {
        // JWT es stateless: el cliente descarta el token.
        return ResponseEntity.noContent().build();
    }
}
