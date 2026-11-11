package pe.agrocorp.hotel.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pe.agrocorp.hotel.dto.WalkInDtos.WalkInRequest;
import pe.agrocorp.hotel.dto.WalkInDtos.WalkInResponse;
import pe.agrocorp.hotel.service.WalkInService;

import java.util.Map;

/** Registro walk-in desde recepcion. */
@RestController
@RequestMapping("/api/reception")
@RequiredArgsConstructor
public class WalkInController {

    private final WalkInService walkInService;

    @PostMapping("/walk-in")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<WalkInResponse> walkIn(@Valid @RequestBody WalkInRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(walkInService.registrar(request));
    }

    /** Comprobacion previa: permite saber si el documento ya tiene ficha. */
    @GetMapping("/walk-in/buscar")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA')")
    public ResponseEntity<Map<String, Object>> buscar(
            @RequestParam String tipoDocumento,
            @RequestParam String numeroDocumento) {
        return walkInService.buscarPorDocumento(tipoDocumento, numeroDocumento)
                .map(dto -> ResponseEntity.ok(Map.of("existe", true, "huesped", dto)))
                .orElseGet(() -> ResponseEntity.ok(Map.of("existe", false)));
    }
}
