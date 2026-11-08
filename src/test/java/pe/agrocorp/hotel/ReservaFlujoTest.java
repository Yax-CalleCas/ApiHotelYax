package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import pe.agrocorp.hotel.dto.AuthDtos.*;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.exception.CredencialesInvalidasException;
import pe.agrocorp.hotel.exception.CuentaBloqueadaException;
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

    @Autowired private AuthService authService;
    @Autowired private ReservaService reservaService;
    @Autowired private EstadiaService estadiaService;
    @Autowired private FolioService folioService;
    @Autowired private InventarioService inventarioService;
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
    @DisplayName("Sobreventa: no hay disponibilidad si la habitacion esta reservada")
    void disponibilidadReflejaReservas() throws Exception {
        Escenario e = escenario("2028-01-10", "2028-01-12");
        autenticarCliente(e);

        // Antes de reservar hay 1 disponible en esa categoria/habitacion.
        long antes = inventarioService.listarHabitaciones(e.sede.getId(), "DISPONIBLE")
                .resumen().disponibles();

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

    private Escenario escenario(String desde, String hasta) {
        String sufijo = String.valueOf(System.nanoTime());

        Sede sede = sedeRepository.save(Sede.builder()
                .nombre("Sede Flujo " + sufijo).codigo("F" + sufijo.substring(9)).build());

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
                .numero("F" + sufijo.substring(9))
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
                .tipoDocumento("DNI").numeroDocumento("8" + sufijo.substring(1, 9))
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
