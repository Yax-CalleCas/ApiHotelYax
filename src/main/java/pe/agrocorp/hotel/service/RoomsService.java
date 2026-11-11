package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ReservaDtos.CheckOutRequest;
import pe.agrocorp.hotel.dto.RoomsDtos.CheckOutResultDto;
import pe.agrocorp.hotel.dto.RoomsDtos.RoomDto;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;

/**
 * Habitaciones vendibles y check-out con cobro desde recepción.
 *
 * Reglas:
 *  - Una habitación sin tarifa (precio 0.00) no es vendible: se excluye.
 *  - El check-out exige saldo cero; si falta cobrar responde 400.
 *  - Al cerrar, la habitación pasa a LIMPIEZA (nunca directo a DISPONIBLE)
 *    y se crea la tarea de housekeeping.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class RoomsService {

    private final HabitacionRepository habitacionRepository;
    private final EstadiaRepository estadiaRepository;
    private final ReservaRepository reservaRepository;
    private final FolioRepository folioRepository;
    private final CargoFolioRepository cargoRepository;
    private final InventarioService inventarioService;
    private final FolioService folioService;
    private final EstadiaService estadiaService;

    // ==================================================================
    // Habitaciones vendibles
    // ==================================================================

    /**
     * Habitaciones activas y libres, con precio vigente mayor que cero.
     *
     * Se descartan las de mantenimiento y fuera de servicio: no se pueden
     * vender. El orden es por precio ascendente (lo más barato primero), que
     * es lo que recepción ofrece al huésped.
     */
    @Transactional(readOnly = true)
    public List<RoomDto> habitacionesVendibles(Long sedeId, Long categoriaId) {
        List<Habitacion> habitaciones = habitacionRepository.listarPorSede(sedeId).stream()
                .filter(h -> Boolean.TRUE.equals(h.getActivo()))
                .filter(h -> EstadoHabitacion.DISPONIBLE.equals(h.getEstado()))
                .filter(h -> categoriaId == null
                        || categoriaId.equals(h.getCategoria().getId()))
                .toList();

        return habitaciones.stream()
                .map(this::toRoom)
                .filter(room -> room.precioNoche() != null
                        && room.precioNoche().compareTo(BigDecimal.ZERO) > 0)
                .sorted(Comparator.comparing(RoomDto::precioNoche))
                .toList();
    }

    private RoomDto toRoom(Habitacion h) {
        BigDecimal precio = inventarioService.precioVigente(
                h.getCategoria().getId(), java.time.LocalDate.now());

        return new RoomDto(
                h.getId(),
                h.getSede().getId(),
                h.getSede().getNombre(),
                h.getCategoria().getId(),
                h.getCategoria().getNombre(),
                h.getNumero(),
                h.getEstado(),
                h.getPiso().getNumero(),
                h.getCategoria().getCapacidadAdultos(),
                h.getCategoria().getCapacidadNinos(),
                precio,
                EstadoHabitacion.DISPONIBLE.equals(h.getEstado()));
    }

    // ==================================================================
    // Check-out con cobro
    // ==================================================================

    /**
     * Cierra la estancia de una reserva cobrando el total.
     *
     * Suma alojamiento + consumos del folio. Si queda saldo pendiente sin
     * pagar, rechaza con 400. Si está cubierto, finaliza la estadía, completa
     * la reserva y deja la habitación en LIMPIEZA.
     */
    @Transactional
    public CheckOutResultDto checkOut(Long reservaId, String observaciones) {
        Reserva reserva = reservaRepository.findById(reservaId)
                .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                        HttpStatus.NOT_FOUND));

        // La estadía activa es la que se cierra. Si no hay, la reserva no
        // tiene huésped dentro.
        Estadia estadia = estadiaRepository
                .findFirstByReservaHabitacionReservaIdAndEstado(reservaId, "ACTIVA")
                .orElseThrow(() -> new BusinessException(
                        "La reserva no tiene ninguna estancia activa: no hay check-out que hacer",
                        HttpStatus.CONFLICT, "SIN_ESTADIA_ACTIVA"));

        Folio folio = folioRepository.findByReservaId(reservaId)
                .orElseThrow(() -> new BusinessException("Folio no encontrado",
                        HttpStatus.NOT_FOUND));

        BigDecimal totalCargos = totalCargos(folio.getId());
        BigDecimal totalPagado = folioService.totalPagado(reservaId);
        BigDecimal saldo = totalCargos.subtract(totalPagado).max(BigDecimal.ZERO)
                .setScale(2, java.math.RoundingMode.HALF_UP);

        // Cobro obligatorio: sin saldo cero no se libera la habitación.
        if (saldo.compareTo(BigDecimal.ZERO) > 0) {
            throw new BusinessException(
                    "No se puede hacer check-out: queda un saldo pendiente de S/ " + saldo,
                    HttpStatus.BAD_REQUEST, "SALDO_PENDIENTE");
        }

        // Delegado: aplica las reglas de cierre (estado, huespedes, tarea).
        estadiaService.checkOut(estadia.getId(),
                new CheckOutRequest(observaciones, true));

        Reserva cerrada = reservaRepository.findById(reservaId).orElse(reserva);
        Habitacion habitacion = habitacionRepository.findById(estadia.getHabitacion().getId())
                .orElseThrow(() -> new BusinessException("Habitacion no encontrada",
                        HttpStatus.NOT_FOUND));

        log.info("Check-out reserva {}: cargos={} pagado={} habitacion={}",
                reserva.getCodigo(), totalCargos, totalPagado, habitacion.getNumero());

        return new CheckOutResultDto(
                cerrada.getId(),
                cerrada.getCodigo(),
                estadia.getId(),
                habitacion.getId(),
                habitacion.getNumero(),
                cerrada.getEstado(),
                habitacion.getEstado(),
                totalCargos,
                totalPagado,
                BigDecimal.ZERO.setScale(2),
                "Check-out realizado. Habitacion en limpieza.");
    }

    /** Cargos no anulados del folio: alojamiento + consumos. */
    private BigDecimal totalCargos(Long folioId) {
        return cargoRepository
                .findByFolioIdAndAnuladoFalseOrderByFechaCargoAsc(folioId).stream()
                .map(CargoFolio::getMonto)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, java.math.RoundingMode.HALF_UP);
    }
}
