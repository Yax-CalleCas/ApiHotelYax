package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import pe.agrocorp.hotel.dto.InventarioDtos.*;
import pe.agrocorp.hotel.dto.ResenaDtos.*;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.UsuarioPrincipal;
import pe.agrocorp.hotel.service.FolioService;
import pe.agrocorp.hotel.service.ResenaService;
import pe.agrocorp.hotel.service.ReservaService;
import pe.agrocorp.hotel.service.EstadiaService;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * Reseñas de huéspedes.
 *
 * Cubre las reglas que importan: solo opina quien se hospedó, solo una vez,
 * el nombre se abrevia y la portada suma correctamente.
 */
class ResenaTest extends AbstractIntegrationTest {

    @Autowired private ResenaService resenaService;
    @Autowired private ReservaService reservaService;
    @Autowired private EstadiaService estadiaService;
    @Autowired private FolioService folioService;
    @Autowired private SedeRepository sedeRepository;
    @Autowired private CategoriaHabitacionRepository categoriaRepository;
    @Autowired private HabitacionRepository habitacionRepository;
    @Autowired private UsuarioRepository usuarioRepository;
    @Autowired private RolRepository rolRepository;
    @Autowired private PisoRepository pisoRepository;
    @Autowired private TemporadaRepository temporadaRepository;
    @Autowired private TarifaRepository tarifaRepository;
    @Autowired private HuespedRepository huespedRepository;
    @Autowired private ReservaRepository reservaRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @Test
    @DisplayName("Solo se puede calificar una estancia completada")
    void soloReservasCompletadas() {
        Escenario e = escenario("2029-02-01", "2029-02-03");
        autenticar(e.cliente, "CLIENTE");

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2029-02-01", "2029-02-03"));

        assertThatThrownBy(() -> resenaService.crear(reserva.id(),
                new CrearResenaRequest((short) 5, "Excelente")))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("RESERVA_NO_COMPLETADA");
    }

    @Test
    @DisplayName("Una estancia completada se califica y aparece en la portada")
    void publicaYAparece() {
        Escenario e = escenario("2029-03-01", "2029-03-03");
        ReservaDto reserva = estanciaCompletada(e, "2029-03-01", "2029-03-03");

        autenticar(e.cliente, "CLIENTE");

        ResenaDto creada = resenaService.crear(reserva.id(),
                new CrearResenaRequest((short) 5, "Habitación impecable y trato excelente."));

        assertThat(creada.estrellas()).isEqualTo((short) 5);

        // El nombre se abrevia: no debe aparecer el apellido completo.
        assertThat(creada.autor()).doesNotContain("Flujo");
        assertThat(creada.autor()).contains(".");

        autenticarRecepcion(e);
        var resumen = resenaService.resumenPublico(e.sede.getId(), 6);

        assertThat(resumen.total()).isGreaterThanOrEqualTo(1);
        assertThat(resumen.promedio()).isGreaterThan(BigDecimal.ZERO);
        assertThat(resumen.recientes()).anyMatch(r -> r.id().equals(creada.id()));
    }

    @Test
    @DisplayName("No se puede calificar dos veces la misma estancia")
    void unaSolaVez() {
        Escenario e = escenario("2029-04-01", "2029-04-03");
        ReservaDto reserva = estanciaCompletada(e, "2029-04-01", "2029-04-03");

        autenticar(e.cliente, "CLIENTE");
        resenaService.crear(reserva.id(), new CrearResenaRequest((short) 4, "Muy bien"));

        assertThatThrownBy(() -> resenaService.crear(reserva.id(),
                new CrearResenaRequest((short) 5, "Otra vez")))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("RESENA_DUPLICADA");
    }

    @Test
    @DisplayName("Otro cliente no puede calificar una reserva ajena")
    void noPuedeOpinarDeOtro() {
        Escenario e = escenario("2029-05-01", "2029-05-03");
        ReservaDto reserva = estanciaCompletada(e, "2029-05-01", "2029-05-03");

        // Se autentica el recepcionista, que no es el dueño de la reserva.
        autenticarRecepcion(e);

        assertThatThrownBy(() -> resenaService.crear(reserva.id(),
                new CrearResenaRequest((short) 5, "No es mía")))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("SIN_PERMISOS");
    }

    @Test
    @DisplayName("El estado indica si puede opinar y si ya lo hizo")
    void estadoDeLaReserva() {
        Escenario e = escenario("2029-06-01", "2029-06-03");
        ReservaDto reserva = estanciaCompletada(e, "2029-06-01", "2029-06-03");

        autenticar(e.cliente, "CLIENTE");

        var antes = resenaService.estadoDeReserva(reserva.id());
        assertThat(antes.puedeOpinar()).isTrue();

        resenaService.crear(reserva.id(), new CrearResenaRequest((short) 5, "Genial"));

        var despues = resenaService.estadoDeReserva(reserva.id());
        assertThat(despues.puedeOpinar()).isFalse();
        assertThat(despues.resena()).isNotNull();
    }

    @Test
    @DisplayName("Una reseña oculta deja de aparecer pero no se borra")
    void moderacionOculta() {
        Escenario e = escenario("2029-07-01", "2029-07-03");
        ReservaDto reserva = estanciaCompletada(e, "2029-07-01", "2029-07-03");

        autenticar(e.cliente, "CLIENTE");
        ResenaDto creada = resenaService.crear(reserva.id(),
                new CrearResenaRequest((short) 2, "Ruido por la noche"));

        autenticarRecepcion(e);
        resenaService.cambiarVisibilidad(creada.id(), false);

        var resumen = resenaService.resumenPublico(e.sede.getId(), 6);
        assertThat(resumen.recientes()).noneMatch(r -> r.id().equals(creada.id()));
    }

    // ------------------------------------------------------------------

    private record Escenario(Sede sede, CategoriaHabitacion categoria,
                             Habitacion habitacion, Huesped huesped,
                             Usuario cliente, Usuario recepcionista) {
    }

    private static final java.util.concurrent.atomic.AtomicLong SEQ =
            new java.util.concurrent.atomic.AtomicLong();

    private String sufijo() {
        return System.nanoTime() + "" + SEQ.incrementAndGet();
    }

    private Escenario escenario(String desde, String hasta) {
        String s = sufijo();
        String corto = s.length() > 6 ? s.substring(s.length() - 6) : s;

        Sede sede = sedeRepository.save(Sede.builder()
                .nombre("Sede Reseña " + s).codigo("R" + corto).build());

        Piso piso = new Piso();
        piso.setSede(sede);
        piso.setNumero(1);
        piso.setNombre("Piso reseña");
        piso = pisoRepository.save(piso);

        CategoriaHabitacion categoria = categoriaRepository.save(
                CategoriaHabitacion.builder()
                        .sede(sede).nombre("Cat " + s)
                        .capacidadAdultos(2).capacidadNinos(0).camas(1).build());

        Habitacion habitacion = habitacionRepository.save(Habitacion.builder()
                .sede(sede).piso(piso).categoria(categoria)
                .numero("R" + corto).estado(EstadoHabitacion.DISPONIBLE).build());

        Temporada temporada = temporadaRepository.save(Temporada.builder()
                .sede(sede).nombre("Temp " + s)
                .fechaInicio(LocalDate.of(2029, 1, 1))
                .fechaFin(LocalDate.of(2029, 12, 31))
                .prioridad(1).build());

        tarifaRepository.save(Tarifa.builder()
                .categoria(categoria).temporada(temporada)
                .precioNoche(new BigDecimal("150.00")).minimoNoches(1).build());

        Rol rolCliente = rolRepository.findByNombreIgnoreCase("CLIENTE").orElseThrow();
        Rol rolRecepcion = rolRepository.findByNombreIgnoreCase("RECEPCIONISTA").orElseThrow();

        Usuario cliente = usuarioRepository.save(Usuario.builder()
                .nombre("María Fernanda").email("res-" + s + "@test.com")
                .password(passwordEncoder.encode("Hotel2026")).activo(true)
                .roles(java.util.Set.of(rolCliente)).build());

        Usuario recepcionista = usuarioRepository.save(Usuario.builder()
                .nombre("Recepción Reseña").email("recep-r-" + s + "@test.com")
                .password(passwordEncoder.encode("Hotel2026")).activo(true)
                .roles(java.util.Set.of(rolRecepcion)).build());

        Huesped huesped = huespedRepository.save(Huesped.builder()
                .usuario(cliente)
                .tipoDocumento("DNI").numeroDocumento("7" + corto)
                .nombres("María Fernanda").apellidos("Gómez Ruiz").build());

        return new Escenario(sede, categoria, habitacion, huesped, cliente, recepcionista);
    }

    private CrearReservaRequest crearRequest(Escenario e, String desde, String hasta) {
        return new CrearReservaRequest(
                e.sede.getId(), e.huesped.getId(), null,
                List.of(new LineaReservaRequest(e.categoria.getId(), e.habitacion.getId(),
                        LocalDate.parse(desde), LocalDate.parse(hasta), 2, 0)),
                null, "APP");
    }

    /** Reserva con depósito aprobado, check-in y check-out: queda COMPLETADA. */
    private ReservaDto estanciaCompletada(Escenario e, String desde, String hasta) {
        autenticar(e.cliente, "CLIENTE");
        ReservaDto reserva = reservaService.crear(crearRequest(e, desde, hasta));

        PagoDto deposito = folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA", reserva.depositoRequerido(),
                        "dep-" + sufijo(), null));

        autenticarRecepcion(e);
        folioService.aprobarPago(deposito.id(), null);

        EstadiaDto estadia = estadiaService.checkIn(reserva.id(),
                new CheckInRequest(reserva.lineas().get(0).id(), e.habitacion.getId(), null, null));

        // Se cobra el saldo para poder cerrar el folio en el check-out.
        BigDecimal saldo = folioService.saldoPendiente(reserva.id());
        PagoDto pagoSaldo = folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("SALDO", "EFECTIVO", saldo, "saldo-" + sufijo(), null));
        folioService.aprobarPago(pagoSaldo.id(), null);

        estadiaService.checkOut(estadia.id(), new CheckOutRequest(null, true));

        return reservaService.obtener(reserva.id());
    }

    private void autenticarRecepcion(Escenario e) {
        autenticar(e.recepcionista, "RECEPCIONISTA");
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
}
