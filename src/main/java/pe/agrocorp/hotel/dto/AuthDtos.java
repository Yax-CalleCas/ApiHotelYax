package pe.agrocorp.hotel.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Set;

/**
 * DTOs de autenticacion y usuarios.
 * Se agrupan en un archivo por dominio para evitar proliferacion.
 */
public final class AuthDtos {

    private AuthDtos() {
    }

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password) {
    }

    /**
     * Login social (mock de OAuth).
     *
     * El cliente envía lo que el SDK del proveedor le devolvió. En producción
     * el backend validaría {@code token} contra Meta/Apple; aquí se simula,
     * pero las reglas de vinculación son las reales.
     */
    public record SocialLoginRequest(
            @NotBlank String proveedor,
            @NotBlank @Size(max = 200) String token,
            @NotBlank @Email @Size(max = 150) String email,
            @Size(max = 100) String nombre,
            @Size(max = 100) String apellido,
            Boolean emailVerificado) {
    }

    public record RegisterRequest(
            @NotBlank @Size(min = 3, max = 100) String nombre,
            @NotBlank @Email @Size(max = 150) String email,
            @NotBlank @Size(min = 8, max = 100) String password,
            @Size(max = 30) String telefono) {
    }

    public record AuthResponse(
            String accessToken,
            String tokenType,
            UsuarioDto usuario) {
    }

    public record UsuarioDto(
            Long id,
            String nombre,
            String email,
            String telefono,
            String fotoUrl,
            Boolean activo,
            String motivoDesactivacion,
            String proveedor,
            OffsetDateTime ultimoLogin,
            Set<RolDto> roles,
            Set<SedeDto> sedes,
            Set<String> permisos) {
    }

    public record RolDto(Long id, String nombre, String descripcion,
                         Boolean esSistema, Boolean activo,
                         List<String> permisos) {
    }

    public record SedeDto(
            Long id,
            String nombre,
            String codigo,
            String direccion,
            String ciudad,
            String pais,
            String telefono,
            String email,
            String zonaHoraria,
            java.time.LocalTime horaCheckIn,
            java.time.LocalTime horaCheckOut,
            Boolean activo,
            String imagenUrl) {
    }

    // ---- Requests de administracion de usuarios ----

    public record CrearUsuarioRequest(
            @NotBlank @Size(min = 3, max = 100) String nombre,
            @NotBlank @Email @Size(max = 150) String email,
            @NotBlank @Size(min = 8, max = 100) String password,
            @Size(max = 30) String telefono,
            @NotEmpty Set<String> roles,
            Set<Long> sedes) {
    }

    public record ActualizarUsuarioRequest(
            @NotBlank @Size(min = 3, max = 100) String nombre,
            @Size(max = 30) String telefono,
            @Size(max = 500) String fotoUrl,
            Set<String> roles,
            Set<Long> sedes) {
    }

    public record CambiarEstadoUsuarioRequest(
            @NotNull Boolean activo,
            @Size(max = 255) String motivo) {
    }

    public record CambiarPasswordRequest(
            @NotBlank @Size(min = 8, max = 100) String passwordActual,
            @NotBlank @Size(min = 8, max = 100) String passwordNueva) {
    }

    public record CrearSedeRequest(
            @NotBlank @Size(max = 100) String nombre,
            @NotBlank @Size(max = 20) String codigo,
            @Size(max = 255) String direccion,
            @Size(max = 80) String ciudad,
            @Size(max = 30) String telefono,
            @Size(max = 150) String email,
            java.time.LocalTime horaCheckIn,
            java.time.LocalTime horaCheckOut,
            @Size(max = 500) String imagenUrl) {
    }

    public record CrearRolRequest(
            @NotBlank @Size(max = 50) String nombre,
            @Size(max = 255) String descripcion,
            List<String> permisos) {
    }

    public record BloqueoCuentaDto(
            Long usuarioId,
            String email,
            String nombre,
            int intentosFallidos,
            int nivelBloqueo,
            boolean bloqueado,
            OffsetDateTime bloqueadoHasta,
            Long reintentarEnSegundos) {
    }
}
