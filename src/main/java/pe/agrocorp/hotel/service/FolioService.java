package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import org.springframework.dao.PessimisticLockingFailureException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.mapper.DtoMapper;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.ControlAccesoReserva;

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
     * Registra un pago con idempotencia y seccion critica sobre la reserva.
     *
     * <p>Concurrencia. El orden de bloqueo es siempre
     * <b>reserva -> folio -> pago</b>, y todos los caminos que mueven dinero
     * entran por aqui, por {@code aprobarPago}, por {@code rechazarPago} o por
     * {@code PagoQrService}. Al ser un orden total no hay ciclos de espera y
     * PostgreSQL no puede detectar un deadlock entre ellos.
     *
     * <p>Por que no {@code SERIALIZABLE}: en PostgreSQL eso es SSI, que aborta
     * transacciones con SQLState 40001 bajo contencion. JPA no reintenta solo,
     * asi que habria que envolver cada llamada en Spring Retry desde un bean
     * exterior (la autoinvocacion no pasa por el proxy). El bloqueo pesimista
     * sobre el folio da la misma garantia sin abanicos de reintentos, y ademas
     * es el mismo recurso que ya bloquea el trigger {@code recalcular_saldo_folio}.
     *
     * <p>Por que el folio y no el pago: el agregado que contiene la suma de
     * cargos y pagos es el folio. Bloquearlo serializa "leer saldo y decidir".
     */
    @Transactional
    public PagoDto registrarPago(Long reservaId, CrearPagoRequest request) {
        // 1) Camino rapido: si la clave ya existe devolvemos el pago original.
        var existente = pagoRepository.findByIdempotencyKey(request.idempotencyKey());
        if (existente.isPresent()) {
            return mapper.toDto(existente.get());
        }

        // 2) Seccion critica: reserva y folio bloqueados en ese orden.
        //    El lock de la reserva evita que expirarPendientes la cancele entre
        //    la validacion y el INSERT; el del folio serializa el saldo.
        Reserva reserva = bloquearReserva(reservaId);

        // IDOR: cualquier cliente autenticado podria abonar una reserva ajena.
        ControlAccesoReserva.validar(reserva);

        Folio folio = bloquearFolio(reservaId);

        // 3) Reintento de idempotencia: otra transaccion pudo insertar la misma
        //    clave mientras esperabamos el lock. Sin esta segunda lectura, el
        //    INSERT chocaria contra la restriccion unica y el cliente veria un
        //    409 en un reintento que deberia ser transparente.
        var trasLock = pagoRepository.findByIdempotencyKey(request.idempotencyKey());
        if (trasLock.isPresent()) {
            return mapper.toDto(trasLock.get());
        }

        validarReservaCobrable(reserva);

        if ("CERRADO".equals(folio.getEstado())) {
            throw new BusinessException("El folio esta cerrado",
                    HttpStatus.CONFLICT, "FOLIO_CERRADO");
        }

        String tipo = request.tipo().trim().toUpperCase();
        validarTipoPago(tipo);
        validarMontoContraSaldo(folio, request.monto());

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

        // El folio esta bloqueado, asi que dos clics simultaneos no llegan a
        // la vez: el segundo espera, relee la clave de idempotencia y devuelve
        // el pago del primero (paso 3). Las restricciones unicas
        // (uk_pago_deposito_abierto, pagos.idempotency_key) quedan como red
        // final y, si saltaran, el handler global las traduce a 409.
        return mapper.toDto(pagoRepository.saveAndFlush(pago));
    }

    /**
     * Bloquea la reserva con un mensaje de negocio en lugar de un 500 si el
     * timeout de espera expira (contencion extrema sobre la misma reserva).
     */
    private Reserva bloquearReserva(Long reservaId) {
        try {
            return reservaRepository.findByIdForUpdate(reservaId)
                    .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                            HttpStatus.NOT_FOUND));
        } catch (PessimisticLockingFailureException ex) {
            throw new BusinessException(
                    "La reserva esta siendo modificada por otra operacion. "
                            + "Reintenta en unos segundos.",
                    HttpStatus.CONFLICT, "CONFLICTO_CONCURRENCIA");
        }
    }

    /** Bloquea el folio (mutex monetario del agregado). */
    private Folio bloquearFolio(Long reservaId) {
        try {
            return folioRepository.findByReservaIdForUpdate(reservaId)
                    .orElseThrow(() -> new BusinessException(
                            "Folio no encontrado para la reserva", HttpStatus.NOT_FOUND));
        } catch (PessimisticLockingFailureException ex) {
            throw new BusinessException(
                    "No se pudo obtener el bloqueo del folio. Reintenta.",
                    HttpStatus.CONFLICT, "CONFLICTO_CONCURRENCIA");
        }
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

    /**
     * Tipos que se pueden registrar por {@code POST /reservas/{id}/pagos}.
     *
     * REEMBOLSO no esta: lo genera solo la cancelacion segun la politica
     * ({@link #registrarReembolso}). Antes cualquier dueño de la reserva podia
     * registrarse un reembolso por el monto que quisiera.
     */
    private void validarTipoPago(String tipo) {
        if (Pago.REEMBOLSO.equals(tipo)) {
            throw new BusinessException(
                    "Los reembolsos no se registran a mano: se generan al cancelar "
                            + "la reserva segun su politica",
                    HttpStatus.BAD_REQUEST, "REEMBOLSO_NO_PERMITIDO");
        }
        if (!Pago.DEPOSITO.equals(tipo) && !Pago.SALDO.equals(tipo)) {
            throw new BusinessException("Tipo de pago invalido: " + tipo,
                    HttpStatus.BAD_REQUEST, "TIPO_PAGO_INVALIDO");
        }
    }

    private void validarMontoContraSaldo(Folio folio, BigDecimal monto) {
        BigDecimal saldoPendiente = saldoPendiente(folio.getReserva().getId());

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
    /**
     * Aprueba un pago. Solo ADMIN o RECEPCIONISTA con permiso.
     * Al aprobar el deposito, la reserva pasa a CONFIRMADA.
     *
     * <p>Orden de bloqueo identico a {@code registrarPago}: reserva -> folio
     * -> pago. Antes se bloqueaba el pago primero, lo que permitia un ciclo
     * de espera con un cobro concurrente de la misma reserva (deadlock 40P01).
     */
    @Transactional
    public PagoDto aprobarPago(Long pagoId, AprobarPagoRequest request) {
        Long reservaId = pagoRepository.findReservaIdPorPagoId(pagoId)
                .orElseThrow(() -> new BusinessException("Pago no encontrado",
                        HttpStatus.NOT_FOUND));

        // 1) Reserva y folio: serializan la aprobacion con cualquier cobro nuevo.
        Reserva reserva = reservaRepository.findByIdForUpdate(reservaId)
                .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                        HttpStatus.NOT_FOUND));

        folioRepository.findByReservaIdForUpdate(reservaId)
                .orElseThrow(() -> new BusinessException("Folio no encontrado",
                        HttpStatus.NOT_FOUND));

        // 2) Ahora si, el pago. Dos recepcionistas aprobando a la vez se
        //    serializan: el segundo ve el pago ya COMPLETADO y no mueve nada.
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

        // Los reembolsos legitimos nacen COMPLETADO al cancelar: uno abierto
        // solo pudo crearlo un cliente antes de la correccion. Aprobarlo
        // registraria una devolucion de dinero que nadie autorizo.
        if (Pago.REEMBOLSO.equals(pago.getTipo())) {
            throw new BusinessException(
                    "Un reembolso no se aprueba: se genera al cancelar la reserva. "
                            + "Rechaza este pago.",
                    HttpStatus.CONFLICT, "REEMBOLSO_NO_APROBABLE");
        }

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

    /**
     * El cliente declara que ya pago (boton de la pagina del QR).
     *
     * No mueve dinero ni confirma la reserva: deja el pago EN_VERIFICACION
     * para que recepcion compruebe el abono y lo apruebe o rechace. Es el
     * mismo criterio de Yape/Plin o de una pasarela real: el pago lo confirma
     * quien puede ver el dinero, nunca quien paga.
     *
     * <p>Orden de bloqueo identico a {@code aprobarPago}: reserva -> folio -> pago.
     */
    @Transactional
    public PagoDto declararPago(Long pagoId, String motivo) {
        Long reservaId = pagoRepository.findReservaIdPorPagoId(pagoId)
                .orElseThrow(() -> new BusinessException("Pago no encontrado",
                        HttpStatus.NOT_FOUND));

        bloquearReserva(reservaId);
        bloquearFolio(reservaId);

        Pago pago = pagoRepository.findByIdForUpdate(pagoId)
                .orElseThrow(() -> new BusinessException("Pago no encontrado",
                        HttpStatus.NOT_FOUND));

        // Idempotente: declarar dos veces, o despues de aprobado, no cambia nada.
        if (!Pago.PENDIENTE.equals(pago.getEstado())) {
            return mapper.toDto(pago);
        }

        pago.setEstado(Pago.EN_VERIFICACION);
        pagoRepository.save(pago);

        registrarEvento(pago, Pago.PENDIENTE, Pago.EN_VERIFICACION, motivo);

        return mapper.toDto(pago);
    }

    @Transactional
    public PagoDto rechazarPago(Long pagoId, RechazarPagoRequest request) {
        Long reservaId = pagoRepository.findReservaIdPorPagoId(pagoId)
                .orElseThrow(() -> new BusinessException("Pago no encontrado",
                        HttpStatus.NOT_FOUND));

        // Mismo orden que el resto: evade ciclos de espera con la aprobacion.
        reservaRepository.findByIdForUpdate(reservaId)
                .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                        HttpStatus.NOT_FOUND));
        folioRepository.findByReservaIdForUpdate(reservaId)
                .orElseThrow(() -> new BusinessException("Folio no encontrado",
                        HttpStatus.NOT_FOUND));

        Pago pago = pagoRepository.findByIdForUpdate(pagoId)
                .orElseThrow(() -> new BusinessException("Pago no encontrado",
                        HttpStatus.NOT_FOUND));

        if (Pago.COMPLETADO.equals(pago.getEstado())) {
            throw new BusinessException("Un pago completado no se rechaza: usa reembolso",
                    HttpStatus.CONFLICT, "PAGO_COMPLETADO");
        }

        // Idempotente: rechazar dos veces no cambia el evento ni notifica de nuevo.
        if (Pago.RECHAZADO.equals(pago.getEstado())) {
            return mapper.toDto(pago);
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
     *
     * <p>La clave de idempotencia se deriva del numero de reembolsos previos,
     * no de {@code System.currentTimeMillis()}: antes, dos cancelaciones
     * simultaneas generaban dos claves distintas y el huesped cobraba dos
     * veces. Ahora ambas producen {@code REFUND-<reserva>-1} y la segunda
     * choca contra la restriccion unica.
     */
    @Transactional
    public void registrarReembolso(Reserva reserva, BigDecimal monto, String motivo) {
        Folio folio = folioRepository.findByReservaIdForUpdate(reserva.getId())
                .orElse(null);
        if (folio == null || monto.compareTo(BigDecimal.ZERO) <= 0) {
            return;
        }

        long intento = pagoRepository.countByFolioReservaIdAndTipo(
                reserva.getId(), Pago.REEMBOLSO) + 1;

        Pago reembolso = Pago.builder()
                .folio(folio)
                .tipo(Pago.REEMBOLSO)
                .metodo("TRANSFERENCIA")
                .monto(monto)
                .estado(Pago.COMPLETADO)
                .idempotencyKey("REFUND-" + reserva.getId() + "-" + intento)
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

        // El folio contiene datos personales y movimientos economicos: se
        // comprueba el acceso igual que en ReservaService.obtener().
        if (folio.getReserva() != null) {
            ControlAccesoReserva.validar(folio.getReserva());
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

    /**
     * Cola de recepcion: pagos que esperan resolucion, incluidos los que el
     * cliente declaro pagados desde el QR (EN_VERIFICACION).
     */
    @Transactional(readOnly = true)
    public List<PagoDto> pagosPendientes() {
        return pagoRepository.findByEstadoInOrderByCreadoEnAsc(ESTADOS_ABIERTOS).stream()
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
