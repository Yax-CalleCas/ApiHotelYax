package pe.agrocorp.hotel.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

/** DTOs del registro walk-in de recepcion. */
public final class WalkInDtos {

    private WalkInDtos() {
    }

    /**
     * Alta de huesped en mostrador. Si el cliente no existe (por documento o
     * email) se le crea la cuenta con rol CLIENTE y contrasena temporal.
     */
    public record WalkInRequest(
            @NotBlank @Size(max = 20) String tipoDocumento,
            @NotBlank @Size(max = 30) String numeroDocumento,
            @NotBlank @Size(max = 100) String nombres,
            @NotBlank @Size(max = 100) String apellidos,
            @Email @Size(max = 150) String email,
            @Size(max = 30) String telefono,
            @NotNull Long sedeId,
            @NotNull Long categoriaId,
            Long habitacionId,
            @NotNull LocalDate checkIn,
            @NotNull LocalDate checkOut,
            @NotNull @Min(1) @Max(10) Integer adultos,
            @Min(0) @Max(10) Integer ninos,
            @Size(max = 1000) String observaciones) {
    }

    /** Resultado plano: credenciales generadas y estado de la reserva. */
    public record WalkInResponse(
            Long reservaId,
            String reservaCodigo,
            String estadoReserva,
            String canal,
            Long huespedId,
            String huespedNombre,
            Long usuarioId,
            String email,
            String passwordTemporal,
            boolean cuentaCreada,
            Long sedeId,
            String sedeNombre,
            String categoriaNombre,
            String habitacionNumero,
            LocalDate checkIn,
            LocalDate checkOut,
            int noches,
            BigDecimal montoTotal,
            BigDecimal depositoRequerido) {
    }
}
