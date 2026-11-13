package pe.agrocorp.hotel.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pe.agrocorp.hotel.dto.ResenaDtos.*;
import pe.agrocorp.hotel.service.ResenaService;

import java.util.List;

/**
 * Reseñas de huéspedes.
 *
 * El resumen es público (lo pinta la portada). Escribir exige sesión, y solo
 * el dueño de una reserva completada puede hacerlo.
 */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ResenaController {

    private final ResenaService resenaService;

    /** Portada: media de estrellas y últimas reseñas. Sin sesión. */
    @GetMapping("/resenas")
    public ResponseEntity<ResumenResenasDto> resumen(
            @RequestParam(required = false) Long sedeId,
            @RequestParam(defaultValue = "6") int limite) {
        return ResponseEntity.ok(resenaService.resumenPublico(sedeId, Math.min(limite, 20)));
    }

    /** ¿Puede el cliente calificar esta reserva? */
    @GetMapping("/reservas/{reservaId}/resena")
    public ResponseEntity<ResenaDeReservaDto> estado(@PathVariable Long reservaId) {
        return ResponseEntity.ok(resenaService.estadoDeReserva(reservaId));
    }

    @PostMapping("/reservas/{reservaId}/resena")
    public ResponseEntity<ResenaDto> crear(@PathVariable Long reservaId,
            @Valid @RequestBody CrearResenaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(resenaService.crear(reservaId, request));
    }

    @GetMapping("/resenas/mias")
    public ResponseEntity<List<ResenaDto>> mias() {
        return ResponseEntity.ok(resenaService.misResenas());
    }

    /** Moderación: ocultar o republicar. Nunca se borra la reseña. */
    @PatchMapping("/resenas/{id}/visibilidad")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<Void> visibilidad(@PathVariable Long id,
            @RequestParam boolean visible) {
        resenaService.cambiarVisibilidad(id, visible);
        return ResponseEntity.noContent().build();
    }
}
