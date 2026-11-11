package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.mapper.DtoMapper;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;

/**
 * Gestion del folio: cargos, pagos, saldo y reembolsos.
 *
 * El saldo lo mantiene un trigger de PostgreSQL; esta clase devuelve el
 * detalle y aplica las reglas de negocio sobre el.
 */
@Service
@RequiredArgsConstructor
public class FolioService {

    private final FolioRepository folioRepository;
    private final CargoFolioRepository cargoRepository;
    private final PagoRepository pagoRepository;
    private final PagoEventoRepository eventoRepository;
    private final ReservaRepository reservaRepository;
    private final NotificacionService notificacionService;
    private final DtoMapper mapper;

    // ------------------------------------------------------------------
    // Cargos
    // ------------------------------------------------------------------

    /**
     * Genera el cargo de alojamiento noche por noche.
     * Es el estandar hotelero y permite el night audit diario.
     */
    @Transactional
    public void generarCargosAlojamiento(Reserva reserva, Folio folio) {
        for (ReservaHabitacion linea : reserva.getLineas()) {
            LocalDate fecha = linea.getCheckIn();

            String numeroHabitacion = linea.getHabitacion() != null
                    ? linea.getHabitacion().getNumero()
                    : null;
            String categoria = linea.getCategoria() != null
                    ? linea.getCategoria().getNombre()
                    : "Habitacion";

            while (fecha.isBefore(linea.getCheckOut())) {
                BigDecimal monto = linea.getPrecioNoche().setScale(2, RoundingMode.HALF_UP);

                // Descripcion legible para el huesped: nunca el toString() de la entidad.
                String descripcion = numeroHabitacion != null
                        ? "Noche " + fecha + " - Habitacion " + numeroHabitacion
                        : "Noche " + fecha + " - " + categoria;

                cargoRepository.save(CargoFolio.builder()
                        .folio(folio)
                        .concepto("ALOJAMIENTO")
                        .descripcion(descripcion)
                        .cantidad(BigDecimal.ONE)
                        .precioUnitario(linea.getPrecioNoche())
                        .monto(monto)
                        .fechaCargo(fecha)
                        .build());

                fecha = fecha.plusDays(1);
            }
        }
    }

    @Transactional
    public CargoDto agregarCargo(Long reservaId, CrearCargoRequest request) {
        Folio folio = buscarFolioPorReserva(reservaId);

        if (!"ABIERTO".equals(folio.getEstado())) {
            throw new BusinessException("El folio esta cerrado: no admite nuevos cargos",
                    HttpStatus.CONFLICT, "FOLIO_CERRADO");
        }

        BigDecimal monto = request.cantidad()
                .multiply(request.precioUnitario())
                .setScale(2, RoundingMode.HALF_UP);

        CargoFolio cargo = CargoFolio.builder()
                .folio(folio)
                .concepto(request.concepto().toUpperCase())
                .descripcion(request.descripcion())
                .cantidad(request.cantidad())
                .precioUnitario(request.precioUnitario())
                .monto(monto)
                .fechaCargo(LocalDate.now())
                .build();

        return mapper.toDto(cargoRepository.save(cargo));
    }

    /** Nunca se borra: se anula con motivo y queda en el historial. */
    @Transactional
    public CargoDto anularCargo(Long cargoId, AnularCargoRequest request) {
        CargoFolio cargo = cargoRepository.findById(cargoId)
                .orElseThrow(() -> new BusinessException("Cargo no encontrado",
                        HttpStatus.NOT_FOUND));

        if (Boolean.TRUE.equals(cargo.getAnulado())) {
            return mapper.toDto(cargo);
        }

        cargo.setAnulado(true);
        cargo.setMotivoAnulacion(request.motivo());
        cargo.setAnuladoEn(java.time.OffsetDateTime.now());

        return mapper.toDto(cargoRepository.save(cargo));
    }

    /**
     * Anula todos los cargos de alojamiento de una reserva cancelada.
     *
     * Los cargos no se borran: quedan en el historial marcados como anulados,
     * de modo que el saldo pendiente baja a cero y el huesped no aparece como
     * deudor de una estadia que ya no va a ocurrir.
     */
    @Transactional
    public void anularCargosDeAlojamiento(Reserva reserva, String motivo) {
        Folio folio = folioRepository.findByReservaId(reserva.getId()).orElse(null);
        if (folio == null) {
            return;
        }

        java.time.OffsetDateTime ahora = java.time.OffsetDateTime.now();

        cargoRepository.findByFolioIdOrderByFechaCargoAscIdAsc(folio.getId()).stream()
                .filter(c -> "ALOJAMIENTO".equals(c.getConcepto()))
                .filter(c -> !Boolean.TRUE.equals(c.getAnulado()))
                .forEach(c -> {
                    c.setAnulado(true);
                    c.setMotivoAnulacion(motivo);
                    c.setAnuladoEn(ahora);
                });

        // El flush lo hace la transaccion; se guarda explicitamente por claridad.
        cargoRepository.flush();
    }

    // ------------------------------------------------------------------
    // Pagos
    // ------------------------------------------------------------------

    /**
     * Registra un pago con idempotencia.
     *
     * Si la clave ya existe, devuelve el pago original sin cobrar dos veces.
     * Regla de negocio: el deposito no puede exceder lo requerido; el saldo
     * no puede exceder el saldo pendiente.
     */
    @Transactional
    public PagoDto registrarPago(Long reservaId, CrearPagoRequest request) {
        var existente = pagoRepository.findByIdempotencyKey(request.idempotencyKey());
        if (existente.isPresent()) {
            return mapper.toDto(existente.get());
        }

        Folio folio = buscarFolioPorReserva(reservaId);
        Reserva reserva = folio.getReserva();

        validarReservaCobrable(reserva);

        if ("CERRADO".equals(folio.getEstado())
                && !Pago.REEMBOLSO.equals(request.tipo())) {
            throw new BusinessException("El folio esta cerrado",
                    HttpStatus.CONFLICT, "FOLIO_CERRADO");
        }

        String tipo = request.tipo().toUpperCase();
        validarTipoPago(tipo);
        validarMontoContraSaldo(folio, tipo, request.monto());

        // El deposito no es un abono libre: es exactamente el 50 % exigido.
        // Sin esta regla se podia pagar S/ 1 como DEPOSITO, recepcion lo
        // aprobaba y la reserva quedaba CONFIRMADA sin haber pagado nada.
        if (Pago.DEPOSITO.equals(tipo)) {
            validarDeposito(reserva, request.monto());
        }

        if (request.codigoOperacion() != null) {
            pagoRepository.findByCodigoOperacionIgnoreCase(request.codigoOperacion())
                    .ifPresent(otro -> {
                        throw new BusinessException(
                                "El codigo de operacion ya fue registrado",
                                HttpStatus.CONFLICT, "CODIGO_DUPLICADO");
                    });
        }

        Pago pago = Pago.builder()
                .folio(folio)
                .tipo(tipo)
                .metodo(request.metodo().toUpperCase())
                .monto(request.monto())
                .estado(Pago.PENDIENTE)
                .idempotencyKey(request.idempotencyKey())
                .codigoOperacion(request.codigoOperacion())
                .build();

        return mapper.toDto(pagoRepository.save(pago));
    }

    /** Una reserva cancelada o completada no admite cobros nuevos. */
    private void validarReservaCobrable(Reserva reserva) {
        if (EstadoReserva.CANCELADA.equals(reserva.getEstado())) {
            throw new BusinessException(
                    "La reserva esta cancelada: no admite pagos",
                    HttpStatus.CONFLICT, "RESERVA_CANCELADA");
        }
        if (EstadoReserva.COMPLETADA.equals(reserva.getEstado())) {
            throw new BusinessException(
                    "La reserva ya fue completada: no admite pagos",
                    HttpStatus.CONFLICT, "RESERVA_COMPLETADA");
        }
    }

    /**
     * Reglas del deposito:
     *  - el monto debe ser exactamente {@code depositoRequerido};
     *  - solo puede existir un deposito completado por reserva;
     *  - no puede haber dos depositos abiertos esperando aprobacion
     *    (el cliente pulsa "pagar" varias veces y solo debe haber un cobro).
     */
    private void validarDeposito(Reserva reserva, BigDecimal monto) {
        if (pagoRepository.existsByFolioReservaIdAndTipoAndEstado(
                reserva.getId(), Pago.DEPOSITO, Pago.COMPLETADO)) {
            throw new BusinessException(
                    "El deposito de esta reserva ya fue pagado",
                    HttpStatus.CONFLICT, "DEPOSITO_YA_PAGADO");
        }

        if (pagoRepository.findFirstByFolioReservaIdAndEstadoInOrderByCreadoEnDesc(
                reserva.getId(), ESTADOS_ABIERTOS).isPresent()) {
            throw new BusinessException(
                    "Ya existe un pago en revision para esta reserva. "
                            + "Espera la confirmacion o anula el intento anterior.",
                    HttpStatus.CONFLICT, "PAGO_EN_REVISION");
        }

        BigDecimal requerido = reserva.getDepositoRequerido().setScale(2, RoundingMode.HALF_UP);
        BigDecimal recibido = monto.setScale(2, RoundingMode.HALF_UP);

        if (recibido.compareTo(requerido) != 0) {
            throw new BusinessException(
                    "El deposito debe ser exactamente " + requerido
                            + " (50 % del total). Recibido: " + recibido,
                    HttpStatus.BAD_REQUEST, "DEPOSITO_MONTO_INCORRECTO");
        }
    }

    /** Estados de un pago que aun esperan resolucion. */
    private static final java.util.Set<String> ESTADOS_ABIERTOS =
            java.util.Set.of(Pago.PENDIENTE, Pago.EN_VERIFICACION);

    private void validarTipoPago(String tipo) {
        if (!Pago.DEPOSITO.equals(tipo) && !Pago.SALDO.equals(tipo)
                && !Pago.REEMBOLSO.equals(tipo)) {
            throw new BusinessException("Tipo de pago invalido: " + tipo,
                    HttpStatus.BAD_REQUEST, "TIPO_PAGO_INVALIDO");
        }
    }

    private void validarMontoContraSaldo(Folio folio, String tipo, BigDecimal monto) {
        BigDecimal saldoPendiente = saldoPendiente(folio.getReserva().getId());

        if (Pago.REEMBOLSO.equals(tipo)) {
            return;
        }

        // Los pagos abiertos (PENDIENTE/EN_VERIFICACION) no descuentan saldo
        // hasta que se aprueban, pero si reservan parte del importe: si no se
        // descuentan aqui, dos recepcionistas pueden registrar el mismo saldo
        // dos veces y cobrar el doble.
        BigDecimal enRevision = totalEnRevision(folio.getReserva().getId());
        BigDecimal disponible = saldoPendiente.subtract(enRevision);

        if (monto.compareTo(disponible) > 0 && disponible.compareTo(BigDecimal.ZERO) > 0) {
            throw new BusinessException(
                    "El monto excede el saldo pendiente (" + disponible + ")",
                    HttpStatus.BAD_REQUEST, "MONTO_EXCEDE_SALDO");
        }
    }

    private BigDecimal totalEnRevision(Long reservaId) {
        return pagoRepository.findByFolioReservaIdAndEstadoIn(reservaId, ESTADOS_ABIERTOS).stream()
                .filter(p -> !Pago.REEMBOLSO.equals(p.getTipo()))
                .map(Pago::getMonto)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);
    }

    /**
     * Aprueba un pago. Solo ADMIN o RECEPCIONISTA con permiso.
     * Al aprobar el deposito, la reserva pasa a CONFIRMADA.
     */
    @Transactional
    public PagoDto aprobarPago(Long pagoId, AprobarPagoRequest request) {
        // Lock pesimista: dos recepcionistas aprobando a la vez se serializan.
        Pago pago = pagoRepository.findByIdForUpdate(pagoId)
                .orElseThrow(() -> new BusinessException("Pago no encontrado",
                        HttpStatus.NOT_FOUND));

        if (Pago.COMPLETADO.equals(pago.getEstado())) {
            return mapper.toDto(pago);
        }

        if (!ESTADOS_ABIERTOS.contains(pago.getEstado())) {
            throw new BusinessException("El pago ya esta en estado terminal: " + pago.getEstado(),
                    HttpStatus.CONFLICT, "ESTADO_PAGO_INVALIDO");
        }

        Reserva reserva = pago.getFolio().getReserva();

        // Al aprobar el deposito se vuelve a comprobar el estado de la reserva:
        // pudo cancelarse por expiracion mientras el pago esperaba revision.
        if (Pago.DEPOSITO.equals(pago.getTipo())) {
            if (EstadoReserva.CANCELADA.equals(reserva.getEstado())) {
                throw new BusinessException(
                        "La reserva expiro o fue cancelada: el deposito ya no aplica",
                        HttpStatus.CONFLICT, "RESERVA_CANCELADA");
            }
            if (pagoRepository.existsByFolioReservaIdAndTipoAndEstado(
                    reserva.getId(), Pago.DEPOSITO, Pago.COMPLETADO)) {
                throw new BusinessException(
                        "La reserva ya tiene un deposito aprobado",
                        HttpStatus.CONFLICT, "DEPOSITO_YA_PAGADO");
            }
        }

        String anterior = pago.getEstado();
        pago.setEstado(Pago.COMPLETADO);
        pago.setVerificadoEn(java.time.OffsetDateTime.now());
        pago.setVerificadoPor(pe.agrocorp.hotel.security.SecurityUtils.id());
        if (request != null && request.codigoOperacion() != null) {
            pago.setCodigoOperacion(request.codigoOperacion());
        }
        pagoRepository.save(pago);

        registrarEvento(pago, anterior, Pago.COMPLETADO, "PAGO_APROBADO");

        // Si es el deposito, la reserva se confirma automaticamente.
        if (Pago.DEPOSITO.equals(pago.getTipo())
                && EstadoReserva.PENDIENTE.equals(reserva.getEstado())) {
            reserva.setEstado(EstadoReserva.CONFIRMADA);
            reserva.setExpiraEn(null);
            reservaRepository.save(reserva);
        }

        notificacionService.notificarPagoConfirmado(pago);

        return mapper.toDto(pago);
    }

    @Transactional
    public PagoDto rechazarPago(Long pagoId, RechazarPagoRequest request) {
        Pago pago = pagoRepository.findByIdForUpdate(pagoId)
                .orElseThrow(() -> new BusinessException("Pago no encontrado",
                        HttpStatus.NOT_FOUND));

        if (Pago.COMPLETADO.equals(pago.getEstado())) {
            throw new BusinessException("Un pago completado no se rechaza: usa reembolso",
                    HttpStatus.CONFLICT, "PAGO_COMPLETADO");
        }

        String anterior = pago.getEstado();
        pago.setEstado(Pago.RECHAZADO);
        pago.setMotivoRechazo(request.motivo());
        pago.setObservacion(request.observacion());
        pago.setVerificadoEn(java.time.OffsetDateTime.now());
        pago.setVerificadoPor(pe.agrocorp.hotel.security.SecurityUtils.id());
        pagoRepository.save(pago);

        registrarEvento(pago, anterior, Pago.RECHAZADO, request.motivo());

        notificacionService.notificarPagoRechazado(pago);

        return mapper.toDto(pago);
    }

    /**
     * Reembolso por cancelacion autorizada.
     * Nunca automatico: lo dispara la cancelacion de la reserva.
     */
    @Transactional
    public void registrarReembolso(Reserva reserva, BigDecimal monto, String motivo) {
        Folio folio = folioRepository.findByReservaId(reserva.getId()).orElse(null);
        if (folio == null || monto.compareTo(BigDecimal.ZERO) <= 0) {
            return;
        }

        Pago reembolso = Pago.builder()
                .folio(folio)
                .tipo(Pago.REEMBOLSO)
                .metodo("TRANSFERENCIA")
                .monto(monto)
                .estado(Pago.COMPLETADO)
                .idempotencyKey("REFUND-" + reserva.getId() + "-" + System.currentTimeMillis())
                .observacion(motivo)
                .verificadoEn(java.time.OffsetDateTime.now())
                .build();

        pagoRepository.save(reembolso);
        registrarEvento(reembolso, null, Pago.COMPLETADO, "REEMBOLSO_CANCELACION");
    }

    // ------------------------------------------------------------------
    // Consultas
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public FolioDto construirFolio(Long folioId) {
        Folio folio = folioRepository.findById(folioId)
                .orElseThrow(() -> new BusinessException("Folio no encontrado",
                        HttpStatus.NOT_FOUND));

        var cargos = cargoRepository.findByFolioIdOrderByFechaCargoAscIdAsc(folioId);
        var pagos = pagoRepository.findByFolioIdOrderByCreadoEnDesc(folioId);

        return mapper.toDto(folio, cargos, pagos);
    }

    @Transactional(readOnly = true)
    public FolioDto construirFolioPorReserva(Long reservaId) {
        Folio folio = folioRepository.findByReservaId(reservaId).orElse(null);
        if (folio == null) {
            return null;
        }
        return construirFolio(folio.getId());
    }

    @Transactional(readOnly = true)
    public BigDecimal saldoPendiente(Long reservaId) {
        var folio = folioRepository.findByReservaId(reservaId).orElse(null);
        if (folio == null) {
            return BigDecimal.ZERO;
        }

        BigDecimal cargos = cargoRepository
                .findByFolioIdAndAnuladoFalseOrderByFechaCargoAsc(folio.getId()).stream()
                .map(CargoFolio::getMonto)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal pagado = totalPagado(reservaId);

        return cargos.subtract(pagado).max(BigDecimal.ZERO)
                .setScale(2, RoundingMode.HALF_UP);
    }

    @Transactional(readOnly = true)
    public BigDecimal totalPagado(Long reservaId) {
        return pagoRepository.findByFolioReservaIdAndEstado(reservaId, Pago.COMPLETADO).stream()
                .map(p -> Pago.REEMBOLSO.equals(p.getTipo()) ? p.getMonto().negate() : p.getMonto())
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);
    }

    @Transactional(readOnly = true)
    public boolean tieneDepositoPagado(Long reservaId) {
        return pagoRepository.existsByFolioReservaIdAndTipoAndEstado(
                reservaId, Pago.DEPOSITO, Pago.COMPLETADO);
    }

    @Transactional(readOnly = true)
    public List<PagoDto> pagosPendientes() {
        return pagoRepository.findByEstadoOrderByCreadoEnAsc(Pago.PENDIENTE).stream()
                .map(mapper::toDto).toList();
    }

    private Folio buscarFolioPorReserva(Long reservaId) {
        return folioRepository.findByReservaId(reservaId)
                .orElseThrow(() -> new BusinessException("Folio no encontrado para la reserva",
                        HttpStatus.NOT_FOUND));
    }

    private void registrarEvento(Pago pago, String anterior, String nuevo, String motivo) {
        eventoRepository.save(PagoEvento.builder()
                .pagoId(pago.getId())
                .estadoAnterior(anterior)
                .estadoNuevo(nuevo)
                .monto(pago.getMonto())
                .motivo(motivo)
                .actorId(pe.agrocorp.hotel.security.SecurityUtils.id())
                .actorRol(pe.agrocorp.hotel.security.SecurityUtils.rol())
                .build());
    }
}
