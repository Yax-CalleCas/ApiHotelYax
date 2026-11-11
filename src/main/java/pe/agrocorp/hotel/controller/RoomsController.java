package pe.agrocorp.hotel.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pe.agrocorp.hotel.dto.RoomsDtos.CheckOutResultDto;
import pe.agrocorp.hotel.dto.RoomsDtos.RoomDto;
import pe.agrocorp.hotel.service.RoomsService;

import java.util.List;

/** Habitaciones vendibles y check-out con cobro. */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class RoomsController {

    private final RoomsService roomsService;

    /**
     * Habitaciones disponibles y activas, con precio vigente mayor que cero.
     */
    @GetMapping("/rooms")
    public ResponseEntity<List<RoomDto>> habitaciones(
            @RequestParam(required = false) Long sedeId,
            @RequestParam(required = false) Long categoriaId) {
        return ResponseEntity.ok(roomsService.habitacionesVendibles(sedeId, categoriaId));
    }

    /**
     * Check-out con cobro.
     *
     * 400 si queda saldo pendiente; 200 si está pagado y se cierra.
     */
    @PostMapping("/reception/check-out/{reservationId}")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<CheckOutResultDto> checkOut(
            @PathVariable Long reservationId,
            @RequestParam(required = false) String observaciones) {
        return ResponseEntity.ok(roomsService.checkOut(reservationId, observaciones));
    }
}
