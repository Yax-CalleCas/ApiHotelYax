package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import pe.agrocorp.hotel.dto.AuthDtos.CambiarPasswordRequest;
import pe.agrocorp.hotel.dto.AuthDtos.LoginRequest;
import pe.agrocorp.hotel.dto.ReservaDtos.CrearPagoRequest;
import pe.agrocorp.hotel.dto.ReservaDtos.CrearReservaRequest;
import pe.agrocorp.hotel.dto.ReservaDtos.LineaReservaRequest;
import pe.agrocorp.hotel.dto.ReservaDtos.ReservaDto;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.JwtTokenProvider;
import pe.agrocorp.hotel.security.UsuarioPrincipal;
import pe.agrocorp.hotel.service.AuthService;
import pe.agrocorp.hotel.service.FolioService;
import pe.agrocorp.hotel.service.NotificacionService;
import pe.agrocorp.hotel.service.ReservaService;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * Regresion de las correcciones de la auditoria de seguridad.
 *
 * Cubre los cuatro hallazgos criticos que antes eran explotables con una
 * cuenta CLIENTE gratuita:
 *   - IDOR en folio, pagos y notificaciones.
 *   - Tokens que seguian valiendo tras cambiar la contrasena.
 *   - Login social con email del body (modo mock en produccion).
 */
class SeguridadTest extends AbstractIntegrationTest {

    @Autowired private AuthService authService;
    @Autowired private ReservaService reservaService;
    @Autowired private FolioService folioService;
    @Autowired private NotificacionService notificacionService;
    @Autowired private JwtTokenProvider jwtTokenProvider;
    @Autowired private UsuarioRepository usuarioRepository;
    @Autowired private NotificacionRepository notificacionRepository;
    @Autowired private RolRepository rolRepository;
    @Autowired private SedeRepository sedeRepository;
    @Autowired private PisoRepository pisoRepository;
    @Autowired private CategoriaHabitacionRepository categoriaRepository;
    @Autowired private HabitacionRepository habitacionRepository;
    @Autowired private TemporadaRepository temporadaRepository;
    @Autowired private TarifaRepository tarifaRepository;
    @Autowired private HuespedRepository huespedRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    // ------------------------------------------------------------------
    // IDOR: el folio y los pagos exigen ser el dueno de la reserva
    // ------------------------------------------------------------------

    @Test
    @DisplayName("IDOR: un cliente no puede leer el folio de una reserva ajena")
    void folioAjenoDevuelve403() throws Exception {
        Escenario e = escenario("2029-03-01", "2029-03-03");

        autenticar(e.titular);
        ReservaDto reserva = reservaService.crear(crearRequest(e, "2029-03-01", "2029-03-03"));

        // Otro cliente, del mismo hotel, intenta ver el folio por id.
        autenticar(e.intruso);

        assertThatThrownBy(() -> folioService.construirFolioPorReserva(reserva.id()))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("SIN_PERMISOS");
    }

    @Test
    @DisplayName("IDOR: un cliente no puede registrar pagos en una reserva ajena")
    void pagoEnReservaAjenaDevuelve403() throws Exception {
        Escenario e = escenario("2029-04-01", "2029-04-03");

        autenticar(e.titular);
        ReservaDto reserva = reservaService.crear(crearRequest(e, "2029-04-01", "2029-04-03"));

        autenticar(e.intruso);

        assertThatThrownBy(() -> folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        reserva.depositoRequerido(), "idor-" + System.nanoTime(), null)))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("SIN_PERMISOS");
    }

    @Test
    @DisplayName("IDOR: el dueno si puede ver su propio folio")
    void duenoVeSuFolio() throws Exception {
        Escenario e = escenario("2029-05-01", "2029-05-03");

        autenticar(e.titular);
        ReservaDto reserva = reservaService.crear(crearRequest(e, "2029-05-01", "2029-05-03"));

        assertThat(folioService.construirFolioPorReserva(reserva.id())).isNotNull();
    }

    @Test
    @DisplayName("IDOR: no se marcan como leidas notificaciones ajenas")
    void notificacionAjenaDevuelve403() {
        Escenario e = escenario("2029-06-01", "2029-06-02");

        Notificacion notificacion = notificacionRepository.save(Notificacion.builder()
                .usuarioId(e.titular.getId())
                .tipo("PRUEBA").titulo("Solo para el titular").mensaje("...")
                .build());

        autenticar(e.intruso);

        assertThatThrownBy(() -> notificacionService.marcarLeida(notificacion.getId()))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("SIN_PERMISOS");
    }

    // ------------------------------------------------------------------
    // Revocacion de tokens (claim "ver")
    // ------------------------------------------------------------------

    @Test
    @DisplayName("JWT: cambiar la contrasena invalida el token anterior")
    void cambiarPasswordInvalidaElToken() {
        Escenario e = escenario("2029-07-01", "2029-07-02");

        String tokenAntes = authService.login(new LoginRequest(
                e.titular.getEmail(), "Hotel2026")).accessToken();

        autenticar(e.titular, "Hotel2026");
        authService.cambiarPassword(new CambiarPasswordRequest("Hotel2026", "NuevaClave2026"));

        UsuarioPrincipal principalDespues = new UsuarioPrincipal(
                usuarioRepository.findById(e.titular.getId()).orElseThrow());

        // El token emitido antes lleva ver=0; el usuario ya esta en ver=1.
        Integer verToken = jwtTokenProvider.parsear(tokenAntes)
                .get(JwtTokenProvider.CLAIM_VERSION, Integer.class);

        assertThat(principalDespues.getCredencialesVersion()).isEqualTo(1);
        assertThat(verToken).isZero();
        assertThat(jwtTokenProvider.esValido(tokenAntes)).isTrue(); // firma valida...
        // ...pero el filtro lo rechaza porque la version no coincide.
        assertThat(principalDespues.getCredencialesVersion()).isNotEqualTo(verToken);
    }

    @Test
    @DisplayName("JWT: el token incluye uid y version de credenciales")
    void tokenIncluyeUidYVersion() {
        Escenario e = escenario("2029-08-01", "2029-08-02");

        String token = authService.login(new LoginRequest(
                e.titular.getEmail(), "Hotel2026")).accessToken();

        var claims = jwtTokenProvider.parsear(token);

        assertThat(claims.get(JwtTokenProvider.CLAIM_UID, Long.class))
                .isEqualTo(e.titular.getId());
        assertThat(claims.get(JwtTokenProvider.CLAIM_VERSION, Integer.class)).isZero();
    }

    @Test
    @DisplayName("JWT: cerrar sesiones expulsa los tokens vigentes")
    void cerrarSesionesSubeLaVersion() {
        Escenario e = escenario("2029-09-01", "2029-09-02");

        autenticar(e.titular, "Hotel2026");
        authService.cerrarTodasLasSesiones();

        Usuario recargado = usuarioRepository.findById(e.titular.getId()).orElseThrow();
        assertThat(recargado.getCredencialesVersion()).isEqualTo(1);
    }

    // ------------------------------------------------------------------
    // Login social en modo mock
    // ------------------------------------------------------------------

    @Test
    @DisplayName("Social: sin Firebase y sin modo mock habilitado no inicia sesion")
    void socialMockDeshabilitado() {
        // Se construye el servicio con un perfil de despliegue y sin el
        // interruptor explicito: el fallback que aceptaba el email del body
        // ya no existe.
        var entorno = new org.springframework.mock.env.MockEnvironment();
        entorno.setActiveProfiles("cloud");
        entorno.setProperty("app.firebase.mock", "false");

        var servicio = new pe.agrocorp.hotel.service.FirebaseTokenService(
                new pe.agrocorp.hotel.config.FirebaseProperties(), entorno);

        assertThatThrownBy(() -> servicio.verificar("token-inventado",
                "objetivo@test.com", "Intruso"))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("SOCIAL_NO_DISPONIBLE");
    }

    // ------------------------------------------------------------------
    // Infraestructura de prueba
    // ------------------------------------------------------------------

    private record Escenario(Sede sede, CategoriaHabitacion categoria,
                             Habitacion habitacion, Huesped huesped,
                             Usuario titular, Usuario intruso) {
    }

    private static final java.util.concurrent.atomic.AtomicLong SECUENCIA =
            new java.util.concurrent.atomic.AtomicLong();

    private static String sufijoUnico() {
        return System.nanoTime() + "" + SECUENCIA.incrementAndGet();
    }

    private Escenario escenario(String desde, String hasta) {
        String sufijo = sufijoUnico();
        String corto = sufijo.length() > 6 ? sufijo.substring(sufijo.length() - 6) : sufijo;

        Sede sede = sedeRepository.save(Sede.builder()
                .nombre("Sede Seguridad " + sufijo).codigo("S" + corto).build());

        Piso piso = new Piso();
        piso.setSede(sede);
        piso.setNumero(1);
        piso.setNombre("Piso seguridad");
        piso = pisoRepository.save(piso);

        CategoriaHabitacion categoria = categoriaRepository.save(
                CategoriaHabitacion.builder()
                        .sede(sede).nombre("Cat " + sufijo)
                        .capacidadAdultos(2).capacidadNinos(1).camas(1).build());

        Habitacion habitacion = habitacionRepository.save(Habitacion.builder()
                .sede(sede).piso(piso).categoria(categoria)
                .numero("H" + corto)
                .estado(EstadoHabitacion.DISPONIBLE).build());

        Temporada temporada = temporadaRepository.save(Temporada.builder()
                .sede(sede).nombre("Temporada " + sufijo)
                .fechaInicio(LocalDate.of(2027, 1, 1))
                .fechaFin(LocalDate.of(2030, 12, 31))
                .prioridad(1).build());
        tarifaRepository.save(Tarifa.builder()
                .categoria(categoria).temporada(temporada)
                .precioNoche(new BigDecimal("200.00")).minimoNoches(1).build());

        Rol rolCliente = rolRepository.findByNombreIgnoreCase("CLIENTE").orElseThrow();

        Usuario titular = usuarioRepository.save(Usuario.builder()
                .nombre("Titular").email("titular-" + sufijo + "@test.com")
                .password(passwordEncoder.encode("Hotel2026")).activo(true)
                .roles(java.util.Set.of(rolCliente)).build());

        Usuario intruso = usuarioRepository.save(Usuario.builder()
                .nombre("Intruso").email("intruso-" + sufijo + "@test.com")
                .password(passwordEncoder.encode("Hotel2026")).activo(true)
                .roles(java.util.Set.of(rolCliente)).build());

        Huesped huesped = huespedRepository.save(Huesped.builder()
                .usuario(titular)
                .tipoDocumento("DNI").numeroDocumento("9" + corto)
                .nombres("Titular").apellidos("Seguridad").build());

        return new Escenario(sede, categoria, habitacion, huesped, titular, intruso);
    }

    private CrearReservaRequest crearRequest(Escenario e, String desde, String hasta) {
        return new CrearReservaRequest(
                e.sede.getId(), e.huesped.getId(), null,
                List.of(new LineaReservaRequest(e.categoria.getId(), e.habitacion.getId(),
                        LocalDate.parse(desde), LocalDate.parse(hasta), 2, 0)),
                null, "APP");
    }

    private void autenticar(Usuario usuario) {
        autenticar(usuario, "Hotel2026");
    }

    private void autenticar(Usuario usuario, String password) {
        UsuarioPrincipal principal = new UsuarioPrincipal(usuario);
        SecurityContextHolder.getContext().setAuthentication(
                new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                        principal, password, principal.getAuthorities()));
    }

    @org.junit.jupiter.api.AfterEach
    void limpiar() {
        SecurityContextHolder.clearContext();
    }
}
