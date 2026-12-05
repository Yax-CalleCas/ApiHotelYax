package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.UsuarioPrincipal;
import pe.agrocorp.hotel.service.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * Pruebas del flujo de reserva completo contra PostgreSQL real.
 *
 * Cubre las reglas de negocio que dependen de transacciones, locks y triggers.
 */
class ReservaFlujoTest extends AbstractIntegrationTest {

    @Autowired private ReservaService reservaService;
    @Autowired private EstadiaService estadiaService;
    @Autowired private FolioService folioService;
    @Autowired private InventarioService inventarioService;
    @Autowired private pe.agrocorp.hotel.service.PagoQrService pagoQrService;
    @Autowired private pe.agrocorp.hotel.config.PagoQrProperties propsQr;
    @Autowired private pe.agrocorp.hotel.service.PagoQrTokens pagoQrTokens;
    @Autowired private PagoRepository pagoRepository;
    @Autowired private FolioRepository folioRepository;
    @Autowired private SedeRepository sedeRepository;
    @Autowired private CategoriaHabitacionRepository categoriaRepository;
    @Autowired private HabitacionRepository habitacionRepository;
    @Autowired private UsuarioRepository usuarioRepository;
    @Autowired private RolRepository rolRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    // ------------------------------------------------------------------

    @Test
    @DisplayName("Deposito: 50% del total calculado por el servidor")
    void calculaDeposito() throws Exception {
        Escenario e = escenario("2027-06-01", "2027-06-04");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(new CrearReservaRequest(
                e.sede.getId(), e.huesped.getId(), null,
                List.of(new LineaReservaRequest(e.categoria.getId(), e.habitacion.getId(),
                        LocalDate.parse("2027-06-01"), LocalDate.parse("2027-06-04"), 2, 0)),
                null, "APP"));

        // 3 noches x 200 = 600 ; deposito 50% = 300
        assertThat(reserva.montoTotal()).isEqualByComparingTo("600.00");
        assertThat(reserva.depositoRequerido()).isEqualByComparingTo("300.00");
        assertThat(reserva.estado()).isEqualTo(EstadoReserva.PENDIENTE);
    }

    @Test
    @DisplayName("Sin deposito pagado no se permite check-in")
    void checkInRequiereDeposito() throws Exception {
        Escenario e = escenario("2027-07-01", "2027-07-03");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2027-07-01", "2027-07-03"));
        autenticarRecepcionista(e);

        assertThatThrownBy(() -> estadiaService.checkIn(reserva.id(),
                new CheckInRequest(reserva.lineas().get(0).id(), e.habitacion.getId(),
                        null, null)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("DEPOSITO_PENDIENTE");
    }

    @Test
    @DisplayName("Check-in con deposito aprobado pasa habitacion a OCUPADA")
    void checkInOcupaHabitacion() throws Exception {
        Escenario e = escenario("2027-08-01", "2027-08-03");
        ReservaDto reserva = reservaConDepositoPagado(e, "2027-08-01", "2027-08-03");

        autenticarRecepcionista(e);
        EstadiaDto estadia = estadiaService.checkIn(reserva.id(),
                new CheckInRequest(reserva.lineas().get(0).id(), e.habitacion.getId(),
                        "Llego puntual", null));

        assertThat(estadia.estado()).isEqualTo("ACTIVA");
        assertThat(habitacionRepository.findById(e.habitacion.getId()).orElseThrow().getEstado())
                .isEqualTo(EstadoHabitacion.OCUPADA);
    }

    @Test
    @DisplayName("Check-out con saldo pendiente se rechaza")
    void checkOutRechazaSaldoPendiente() throws Exception {
        Escenario e = escenario("2027-09-01", "2027-09-03");
        ReservaDto reserva = reservaConDepositoPagado(e, "2027-09-01", "2027-09-03");

        autenticarRecepcionista(e);
        EstadiaDto estadia = estadiaService.checkIn(reserva.id(),
                new CheckInRequest(reserva.lineas().get(0).id(), e.habitacion.getId(), null, null));

        assertThatThrownBy(() -> estadiaService.checkOut(estadia.id(),
                new CheckOutRequest(null, true)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("SALDO_PENDIENTE");
    }

    @Test
    @DisplayName("Check-out completo: habitacion LIMPIEZA, tarea creada, reserva COMPLETADA")
    void checkOutCompleto() throws Exception {
        Escenario e = escenario("2027-10-01", "2027-10-03");
        ReservaDto reserva = reservaConDepositoPagado(e, "2027-10-01", "2027-10-03");

        autenticarRecepcionista(e);
        EstadiaDto estadia = estadiaService.checkIn(reserva.id(),
                new CheckInRequest(reserva.lineas().get(0).id(), e.habitacion.getId(), null, null));

        // Cobra el saldo restante.
        BigDecimal saldo = folioService.saldoPendiente(reserva.id());
        PagoDto pagoSaldo = folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("SALDO", "EFECTIVO", saldo,
                        "saldo-" + System.nanoTime(), null));
        folioService.aprobarPago(pagoSaldo.id(), null);

        assertThat(folioService.saldoPendiente(reserva.id())).isEqualByComparingTo("0.00");

        estadiaService.checkOut(estadia.id(), new CheckOutRequest(null, true));

        assertThat(habitacionRepository.findById(e.habitacion.getId()).orElseThrow().getEstado())
                .isEqualTo(EstadoHabitacion.LIMPIEZA);
        assertThat(reservaRepository.findById(reserva.id()).orElseThrow().getEstado())
                .isEqualTo(EstadoReserva.COMPLETADA);
    }

    @Test
    @DisplayName("Idempotencia: registrar el mismo pago dos veces no duplica")
    void pagoIdempotente() throws Exception {
        Escenario e = escenario("2027-11-01", "2027-11-02");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2027-11-01", "2027-11-02"));
        String key = "idem-" + System.nanoTime();

        PagoDto p1 = folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        new BigDecimal("100.00"), key, null));
        PagoDto p2 = folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        new BigDecimal("100.00"), key, null));

        assertThat(p2.id()).isEqualTo(p1.id());
    }

    @Test
    @DisplayName("Monto mayor al saldo se rechaza")
    void rechazaMontoExcedido() throws Exception {
        Escenario e = escenario("2027-12-01", "2027-12-02");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2027-12-01", "2027-12-02"));

        assertThatThrownBy(() -> folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        new BigDecimal("99999.00"), "excedido-" + System.nanoTime(), null)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("MONTO_EXCEDE_SALDO");
    }

    @Test
    @DisplayName("Deposito: un monto distinto al 50 % se rechaza")
    void depositoDebeSerElMontoExacto() throws Exception {
        Escenario e = escenario("2028-02-01", "2028-02-03");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-02-01", "2028-02-03"));
        // Total 400, deposito 200: pagar 1 sol no puede confirmar la reserva.
        assertThat(reserva.depositoRequerido()).isEqualByComparingTo("200.00");

        assertThatThrownBy(() -> folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        new BigDecimal("1.00"), "simbolico-" + System.nanoTime(), null)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("DEPOSITO_MONTO_INCORRECTO");
    }

    @Test
    @DisplayName("Deposito: no se admiten dos cobros abiertos a la vez")
    void depositoNoSeDuplica() throws Exception {
        Escenario e = escenario("2028-04-01", "2028-04-03");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-04-01", "2028-04-03"));

        folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        reserva.depositoRequerido(), "dup-1-" + System.nanoTime(), null));

        // El cliente pulsa "pagar" otra vez: mismo monto, clave distinta.
        assertThatThrownBy(() -> folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        reserva.depositoRequerido(), "dup-2-" + System.nanoTime(), null)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("PAGO_EN_REVISION");
    }

    @Test
    @DisplayName("Deposito aprobado no se puede volver a cobrar")
    void depositoYaPagadoNoSeRepite() throws Exception {
        Escenario e = escenario("2028-05-01", "2028-05-03");

        ReservaDto reserva = reservaConDepositoPagado(e, "2028-05-01", "2028-05-03");

        autenticarCliente(e);

        assertThatThrownBy(() -> folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        reserva.depositoRequerido(), "otro-dep-" + System.nanoTime(), null)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("DEPOSITO_YA_PAGADO");
    }

    @Test
    @DisplayName("Reserva cancelada no admite pagos nuevos")
    void reservaCanceladaNoAdmitePagos() throws Exception {
        Escenario e = escenario("2028-06-01", "2028-06-02");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-06-01", "2028-06-02"));
        reservaService.cancelar(reserva.id(), new CancelarReservaRequest("Prueba"));

        assertThatThrownBy(() -> folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        reserva.depositoRequerido(), "cancel-" + System.nanoTime(), null)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("RESERVA_CANCELADA");
    }

    @Test
    @DisplayName("Job de expiracion: no libera una reserva con pago en revision")
    void expiracionRespetaPagoEnRevision() throws Exception {
        Escenario e = escenario("2028-07-01", "2028-07-02");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-07-01", "2028-07-02"));

        folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        reserva.depositoRequerido(), "rev-" + System.nanoTime(), null));

        // Se fuerza el vencimiento del plazo original.
        Reserva entidad = reservaRepository.findById(reserva.id()).orElseThrow();
        entidad.setExpiraEn(java.time.OffsetDateTime.now().minusMinutes(5));
        reservaRepository.saveAndFlush(entidad);

        reservaService.expirarPendientes();

        Reserva recargada = reservaRepository.findById(reserva.id()).orElseThrow();
        assertThat(recargada.getEstado()).isEqualTo(EstadoReserva.PENDIENTE);
        // Las lineas se comprueban dentro de la consulta: fuera de sesion la
        // coleccion es lazy y no puede inicializarse.
        assertThat(reservaRepository.findByIdCompleta(reserva.id()).orElseThrow().getLineas())
                .isNotEmpty();
    }

    @Test
    @DisplayName("Listado del cliente: refleja deposito pagado y pago en revision")
    void resumenDelClienteReflejaElDeposito() throws Exception {
        Escenario e = escenario("2028-08-01", "2028-08-03");

        // 1) Recien creada: ni pagada ni en revision.
        autenticarCliente(e);
        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-08-01", "2028-08-03"));

        ReservaResumenDto inicial = reservaService.misReservas().stream()
                .filter(r -> r.id().equals(reserva.id()))
                .findFirst().orElseThrow();

        assertThat(inicial.depositoPagado()).isFalse();
        assertThat(inicial.pagoEnRevision()).isFalse();

        // 2) Pago registrado: aparece en revision, aun no pagado.
        folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        reserva.depositoRequerido(), "resumen-" + System.nanoTime(), null));

        ReservaResumenDto enRevision = reservaService.misReservas().stream()
                .filter(r -> r.id().equals(reserva.id()))
                .findFirst().orElseThrow();

        assertThat(enRevision.pagoEnRevision()).isTrue();
        assertThat(enRevision.depositoPagado()).isFalse();

        // 3) Aprobado: pagado y fuera de revision.
        autenticarRecepcionista(e);
        Long pagoId = folioService.construirFolioPorReserva(reserva.id()).pagos().stream()
                .filter(p -> "DEPOSITO".equals(p.tipo()))
                .findFirst().orElseThrow().id();
        folioService.aprobarPago(pagoId, null);

        autenticarCliente(e);
        ReservaResumenDto pagada = reservaService.misReservas().stream()
                .filter(r -> r.id().equals(reserva.id()))
                .findFirst().orElseThrow();

        assertThat(pagada.depositoPagado()).isTrue();
        assertThat(pagada.pagoEnRevision()).isFalse();
        assertThat(pagada.estado()).isEqualTo(EstadoReserva.CONFIRMADA);
    }

    @Test
    @DisplayName("QR: el cliente declara el pago y recepcion lo aprueba")
    void pagoConQrConfirmaLaReserva() throws Exception {
        Escenario e = escenario("2028-09-01", "2028-09-03");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-09-01", "2028-09-03"));

        // 1) El cliente pide el QR: se crea el pago por el monto exacto.
        var qr = pagoQrService.generarParaReserva(reserva.id(), "http://localhost:8082");

        assertThat(qr.monto()).isEqualByComparingTo(reserva.depositoRequerido());
        assertThat(qr.estado()).isEqualTo(Pago.PENDIENTE);
        assertThat(qr.imagenBase64()).isNotBlank();
        assertThat(qr.url()).contains("/pago/qr/");

        // 2) Pedirlo dos veces no crea un segundo cobro.
        var qr2 = pagoQrService.generarParaReserva(reserva.id(), "http://localhost:8082");
        assertThat(qr2.pagoId()).isEqualTo(qr.pagoId());

        // 3) La pagina del QR esta disponible y es confirmable.
        String token = qr.url().substring(qr.url().indexOf("/pago/qr/") + "/pago/qr/".length());
        var resumen = pagoQrService.resumen(token);
        assertThat(resumen.confirmable()).isTrue();
        assertThat(resumen.reservaCodigo()).isEqualTo(reserva.codigo());

        // 4) El cliente pulsa "ya pague": el pago queda en verificacion.
        var declarado = pagoQrService.confirmar(token);
        assertThat(declarado.estado()).isEqualTo(Pago.EN_VERIFICACION);
        assertThat(declarado.confirmable()).isFalse();

        // 5) Pulsar otra vez no cambia nada (idempotente).
        assertThat(pagoQrService.confirmar(token).estado()).isEqualTo(Pago.EN_VERIFICACION);

        // 6) Aparece en la cola de recepcion.
        assertThat(folioService.pagosPendientes())
                .anyMatch(p -> p.id().equals(qr.pagoId())
                        && Pago.EN_VERIFICACION.equals(p.estado()));

        // 7) Recepcion lo aprueba y recien ahi se confirma la reserva.
        autenticarRecepcionista(e);
        folioService.aprobarPago(qr.pagoId(), null);

        assertThat(reservaService.obtener(reserva.id()).estado())
                .isEqualTo(EstadoReserva.CONFIRMADA);
        assertThat(folioService.tieneDepositoPagado(reserva.id())).isTrue();

        // 8) El QR ya aprobado no vuelve a mover el saldo.
        assertThat(pagoQrService.confirmar(token).estado()).isEqualTo(Pago.COMPLETADO);
        assertThat(folioService.totalPagado(reserva.id()))
                .isEqualByComparingTo(reserva.depositoRequerido());
    }

    @Test
    @DisplayName("QR (C1): con auto-aprobar (solo desarrollo) se confirma al instante")
    void qrAutoAprobarEnDesarrollo() throws Exception {
        Escenario e = escenario("2028-09-20", "2028-09-22");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-09-20", "2028-09-22"));
        var qr = pagoQrService.generarParaReserva(reserva.id(), "http://localhost:8082");
        String token = qr.url().substring(qr.url().indexOf("/pago/qr/") + "/pago/qr/".length());

        boolean anterior = propsQr.isAutoAprobar();
        propsQr.setAutoAprobar(true);
        try {
            // Las pruebas no activan perfiles cloud/prod: se permite.
            assertThat(pagoQrService.confirmar(token).estado()).isEqualTo(Pago.COMPLETADO);
            assertThat(reservaService.obtener(reserva.id()).estado())
                    .isEqualTo(EstadoReserva.CONFIRMADA);
        } finally {
            propsQr.setAutoAprobar(anterior);
        }
    }

    @Test
    @DisplayName("QR (C1): el cliente no puede aprobar su propio deposito")
    void qrNoAutoapruebaElDeposito() throws Exception {
        Escenario e = escenario("2028-09-10", "2028-09-12");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-09-10", "2028-09-12"));
        var qr = pagoQrService.generarParaReserva(reserva.id(), "http://localhost:8082");
        String token = qr.url().substring(qr.url().indexOf("/pago/qr/") + "/pago/qr/".length());

        // El boton de la pagina publica solo declara el pago.
        var declarado = pagoQrService.confirmar(token);

        assertThat(declarado.estado()).isEqualTo(Pago.EN_VERIFICACION);
        assertThat(folioService.tieneDepositoPagado(reserva.id())).isFalse();
        assertThat(folioService.totalPagado(reserva.id())).isEqualByComparingTo("0");
        assertThat(reservaService.obtener(reserva.id()).estado())
                .isEqualTo(EstadoReserva.PENDIENTE);
    }

    @Test
    @DisplayName("C2: el cliente no puede registrarse un reembolso")
    void clienteNoRegistraReembolso() throws Exception {
        Escenario e = escenario("2028-09-24", "2028-09-26");
        autenticarCliente(e);
        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-09-24", "2028-09-26"));

        assertThatThrownBy(() -> folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("REEMBOLSO", "TRANSFERENCIA",
                        new BigDecimal("5000.00"), "c2-reembolso-" + reserva.id(), null)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("REEMBOLSO_NO_PERMITIDO");

        assertThat(pagoRepository.countByFolioReservaIdAndTipo(reserva.id(), Pago.REEMBOLSO))
                .isZero();
    }

    @Test
    @DisplayName("C2: tampoco recepcion registra reembolsos a mano")
    void recepcionNoRegistraReembolso() throws Exception {
        Escenario e = escenario("2028-09-27", "2028-09-29");
        autenticarCliente(e);
        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-09-27", "2028-09-29"));

        autenticarRecepcionista(e);
        assertThatThrownBy(() -> folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("reembolso", "EFECTIVO",
                        new BigDecimal("10.00"), "c2-reembolso-rec-" + reserva.id(), null)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("REEMBOLSO_NO_PERMITIDO");
    }

    @Test
    @DisplayName("C2: el QR solo cobra el deposito, no reutiliza otro pago abierto")
    void qrSoloCobraDeposito() throws Exception {
        Escenario e = escenario("2028-10-05", "2028-10-07");
        autenticarCliente(e);
        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-10-05", "2028-10-07"));

        // Hay un pago SALDO abierto antes de pedir el QR.
        var saldo = folioService.registrarPago(reserva.id(), new CrearPagoRequest(
                "SALDO", "YAPE", new BigDecimal("10.00"), "c2-saldo-" + reserva.id(), null));

        var qr = pagoQrService.generarParaReserva(reserva.id(), "http://localhost:8082");

        assertThat(qr.pagoId()).isNotEqualTo(saldo.id());
        assertThat(qr.monto()).isEqualByComparingTo(reserva.depositoRequerido());
        assertThat(pagoRepository.findById(qr.pagoId()).orElseThrow().getTipo())
                .isEqualTo(Pago.DEPOSITO);

        // Un enlace firmado que apunte al pago SALDO no se puede usar.
        String tokenSaldo = pagoQrTokens.generar(saldo.id());
        assertThatThrownBy(() -> pagoQrService.confirmar(tokenSaldo))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("QR_SOLO_DEPOSITO");
        assertThat(pagoRepository.findById(saldo.id()).orElseThrow().getEstado())
                .isEqualTo(Pago.PENDIENTE);
    }

    @Test
    @DisplayName("C2: un reembolso pendiente (dato antiguo) no se puede aprobar")
    void reembolsoPendienteNoSeAprueba() throws Exception {
        Escenario e = escenario("2028-10-08", "2028-10-10");
        autenticarCliente(e);
        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-10-08", "2028-10-10"));

        // Simula un reembolso creado por un cliente antes de la correccion.
        Folio folio = folioRepository.findByReservaId(reserva.id()).orElseThrow();
        Pago falso = pagoRepository.save(Pago.builder()
                .folio(folio).tipo(Pago.REEMBOLSO).metodo("TRANSFERENCIA")
                .monto(new BigDecimal("5000.00")).estado(Pago.PENDIENTE)
                .idempotencyKey("c2-falso-" + reserva.id()).build());

        autenticarRecepcionista(e);
        assertThatThrownBy(() -> folioService.aprobarPago(falso.getId(), null))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("REEMBOLSO_NO_APROBABLE");

        assertThat(folioService.totalPagado(reserva.id())).isEqualByComparingTo("0");
    }

    @Test
    @DisplayName("QR: un enlace manipulado no confirma nada")
    void qrManipuladoNoConfirma() throws Exception {
        Escenario e = escenario("2028-10-01", "2028-10-02");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-10-01", "2028-10-02"));
        var qr = pagoQrService.generarParaReserva(reserva.id(), "http://localhost:8082");

        String token = qr.url().substring(qr.url().indexOf("/pago/qr/") + "/pago/qr/".length());

        assertThatThrownBy(() -> pagoQrService.confirmar(token + "x"))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("QR_INVALIDO");

        // La reserva sigue pendiente: el intento no tuvo efecto.
        assertThat(reservaService.obtener(reserva.id()).estado())
                .isEqualTo(EstadoReserva.PENDIENTE);
    }

    @Test
    @DisplayName("QR: deshabilitado por configuracion no genera pagos")
    void qrDeshabilitado() throws Exception {
        Escenario e = escenario("2028-11-01", "2028-11-02");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-11-01", "2028-11-02"));

        // Se apaga el interruptor como en produccion.
        var props = propsQr;
        boolean anterior = props.isHabilitado();
        props.setHabilitado(false);

        try {
            assertThatThrownBy(() -> pagoQrService.generarParaReserva(
                    reserva.id(), "http://localhost:8082"))
                    .isInstanceOf(BusinessException.class)
                    .extracting("motivo").isEqualTo("PAGO_QR_DESHABILITADO");
        } finally {
            props.setHabilitado(anterior);
        }
    }

    @Test
    @DisplayName("QR de check-in: contiene solo el codigo de la reserva")
    void qrDeReservaContieneSoloElCodigo() throws Exception {
        Escenario e = escenario("2028-12-01", "2028-12-03");
        autenticarCliente(e);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2028-12-01", "2028-12-03"));

        // El PNG debe generarse y decodificarse de vuelta al mismo codigo.
        byte[] png = pagoQrService.png(reserva.codigo());
        assertThat(png).isNotEmpty();

        String decodificado = leerQr(png);
        assertThat(decodificado).isEqualTo(reserva.codigo());
        // No debe filtrar datos del huesped ni del folio.
        assertThat(decodificado).doesNotContain("@", "S/", "DNI");
    }

    /** Decodifica un PNG con ZXing para comprobar que el QR es legible. */
    private String leerQr(byte[] png) throws Exception {
        var imagen = javax.imageio.ImageIO.read(new java.io.ByteArrayInputStream(png));
        var bitmap = new com.google.zxing.client.j2se.BufferedImageLuminanceSource(imagen);
        var binario = new com.google.zxing.common.HybridBinarizer(bitmap);
        var resultado = new com.google.zxing.MultiFormatReader()
                .decode(new com.google.zxing.BinaryBitmap(binario),
                        java.util.Map.of());
        return resultado.getText();
    }

    @Test
    @DisplayName("Sobreventa: no hay disponibilidad si la habitacion esta reservada")
    void disponibilidadReflejaReservas() throws Exception {
        Escenario e = escenario("2028-01-10", "2028-01-12");
        autenticarCliente(e);

        // Antes de reservar hay 1 disponible en esa categoria/habitacion.
        long antes = inventarioService.listarHabitaciones(e.sede.getId(), "DISPONIBLE")
                .resumen().disponibles();
        assertThat(antes).isPositive();

        reservaService.crear(crearRequest(e, "2028-01-10", "2028-01-12"));

        // La consulta de disponibilidad ya no devuelve esa categoria.
        var disponibles = reservaService.consultarDisponibilidad(e.sede.getId(),
                LocalDate.parse("2028-01-10"), LocalDate.parse("2028-01-12"));

        assertThat(disponibles.stream()
                .filter(d -> d.categoriaId().equals(e.categoria.getId()))
                .findFirst()
                .map(d -> d.habitacionesDisponibles())
                .orElse(0))
                .isZero();
    }

    @Test
    @DisplayName("Cancelacion con reembolso total a mas de 48 h")
    void cancelacionConReembolso() throws Exception {
        Escenario e = escenario("2028-03-01", "2028-03-03");

        ReservaDto reserva = reservaConDepositoPagado(e, "2028-03-01", "2028-03-03");

        autenticarCliente(e);

        ReservaDto cancelada = reservaService.cancelar(reserva.id(),
                new CancelarReservaRequest("Cambio de planes"));

        assertThat(cancelada.estado()).isEqualTo(EstadoReserva.CANCELADA);

        // El deposito se reembolso: saldo a favor cero.
        FolioDto folio = folioService.construirFolioPorReserva(reserva.id());
        assertThat(folio.pagos().stream()
                .anyMatch(p -> "REEMBOLSO".equals(p.tipo())))
                .isTrue();

        // C3: la columna que calcula el trigger coincide con Java: cero.
        assertThat(folioRepository.findByReservaId(reserva.id()).orElseThrow().getSaldo())
                .isEqualByComparingTo("0");
        assertThat(folioService.saldoPendiente(reserva.id())).isEqualByComparingTo("0");
        assertThat(folioService.totalPagado(reserva.id())).isEqualByComparingTo("0");
    }

    @Test
    @DisplayName("RBAC: recepcionista no puede crear usuarios")
    void recepcionistaNoCreaUsuarios() {
        // Verificado en el controlador con @PreAuthorize; aqui se comprueba
        // que el rol no tiene el permiso en el seeder.
        Rol recepcion = rolRepository.findByNombreIgnoreCase("RECEPCIONISTA").orElseThrow();

        assertThat(recepcion.getPermisos().stream().map(Permiso::getCodigo))
                .doesNotContain("usuario.crear")
                .doesNotContain("rol.gestionar");
    }

    // ------------------------------------------------------------------

    private record Escenario(Sede sede, CategoriaHabitacion categoria,
                             Habitacion habitacion, Huesped huesped,
                             Usuario cliente, Usuario recepcionista) {
    }

    /**
     * Secuencial unico para los datos de prueba.
     *
     * `System.nanoTime()` no garantiza unicidad entre llamadas muy cercanas y
     * `substring(9)` puede desbordar si el valor tiene menos de 10 digitos;
     * eso producia claves duplicadas en `sedes.codigo`. Un contador atomico
     * mas el nanoTime si es estable dentro de una misma JVM.
     */
    private static final java.util.concurrent.atomic.AtomicLong SECUENCIA =
            new java.util.concurrent.atomic.AtomicLong();

    private static String sufijoUnico() {
        return System.nanoTime() + "" + SECUENCIA.incrementAndGet();
    }

    private Escenario escenario(String desde, String hasta) {
        String sufijo = sufijoUnico();
        // Codigo corto y estable: ultimos 6 digitos del sufijo.
        String corto = sufijo.length() > 6 ? sufijo.substring(sufijo.length() - 6) : sufijo;

        Sede sede = sedeRepository.save(Sede.builder()
                .nombre("Sede Flujo " + sufijo).codigo("F" + corto).build());

        Piso piso = new Piso();
        piso.setSede(sede);
        piso.setNumero(1);
        piso.setNombre("Piso flujo");
        piso = pisoRepository.save(piso);

        CategoriaHabitacion categoria = categoriaRepository.save(
                CategoriaHabitacion.builder()
                        .sede(sede).nombre("Cat " + sufijo)
                        .capacidadAdultos(2).capacidadNinos(1).camas(1).build());

        Habitacion habitacion = habitacionRepository.save(Habitacion.builder()
                .sede(sede).piso(piso).categoria(categoria)
                .numero("H" + corto)
                .estado(EstadoHabitacion.DISPONIBLE).build());

        // Tarifa para el rango de prueba: 200 por noche.
        Temporada temporada = temporadaRepository.save(Temporada.builder()
                .sede(sede).nombre("Temporada " + sufijo)
                .fechaInicio(LocalDate.of(2027, 1, 1))
                .fechaFin(LocalDate.of(2028, 12, 31))
                .prioridad(1).build());
        tarifaRepository.save(Tarifa.builder()
                .categoria(categoria).temporada(temporada)
                .precioNoche(new BigDecimal("200.00")).minimoNoches(1).build());

        Rol rolCliente = rolRepository.findByNombreIgnoreCase("CLIENTE").orElseThrow();
        Rol rolRecepcion = rolRepository.findByNombreIgnoreCase("RECEPCIONISTA").orElseThrow();

        Usuario cliente = usuarioRepository.save(Usuario.builder()
                .nombre("Cliente Flujo").email("cliente-" + sufijo + "@test.com")
                .password(passwordEncoder.encode("Hotel2026")).activo(true)
                .roles(java.util.Set.of(rolCliente)).build());

        Usuario recepcionista = usuarioRepository.save(Usuario.builder()
                .nombre("Recepcion Flujo").email("recep-" + sufijo + "@test.com")
                .password(passwordEncoder.encode("Hotel2026")).activo(true)
                .roles(java.util.Set.of(rolRecepcion)).build());

        Huesped huesped = huespedRepository.save(Huesped.builder()
                .usuario(cliente)
                .tipoDocumento("DNI").numeroDocumento("8" + corto)
                .nombres("Cliente").apellidos("Flujo").build());

        return new Escenario(sede, categoria, habitacion, huesped, cliente, recepcionista);
    }

    private CrearReservaRequest crearRequest(Escenario e, String desde, String hasta) {
        return new CrearReservaRequest(
                e.sede.getId(), e.huesped.getId(), null,
                List.of(new LineaReservaRequest(e.categoria.getId(), e.habitacion.getId(),
                        LocalDate.parse(desde), LocalDate.parse(hasta), 2, 0)),
                null, "APP");
    }

    private ReservaDto reservaConDepositoPagado(Escenario e, String desde, String hasta)
            throws Exception {
        autenticarCliente(e);
        ReservaDto reserva = reservaService.crear(crearRequest(e, desde, hasta));

        PagoDto deposito = folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA", reserva.depositoRequerido(),
                        "dep-" + System.nanoTime(), null));

        autenticarRecepcionista(e);
        folioService.aprobarPago(deposito.id(), null);

        return reservaService.obtener(reserva.id());
    }

    private void autenticarCliente(Escenario e) {
        autenticar(e.cliente(), "CLIENTE");
    }

    private void autenticarRecepcionista(Escenario e) {
        autenticar(e.recepcionista(), "RECEPCIONISTA");
    }

    private void autenticar(Usuario usuario, String rol) {
        UsuarioPrincipal principal = new UsuarioPrincipal(usuario);
        var auth = new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                principal, null, principal.getAuthorities());
        org.springframework.security.core.context.SecurityContextHolder
                .getContext().setAuthentication(auth);
    }

    @org.junit.jupiter.api.AfterEach
    void limpiar() {
        org.springframework.security.core.context.SecurityContextHolder.clearContext();
    }

    @Autowired private PisoRepository pisoRepository;
    @Autowired private TemporadaRepository temporadaRepository;
    @Autowired private TarifaRepository tarifaRepository;
    @Autowired private ReservaRepository reservaRepository;
    @Autowired private HuespedRepository huespedRepository;
}
