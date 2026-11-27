package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import pe.agrocorp.hotel.dto.ReservaDtos.CrearPagoRequest;
import pe.agrocorp.hotel.dto.ReservaDtos.CrearReservaRequest;
import pe.agrocorp.hotel.dto.ReservaDtos.LineaReservaRequest;
import pe.agrocorp.hotel.dto.ReservaDtos.ReservaDto;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.UsuarioPrincipal;
import pe.agrocorp.hotel.service.FolioService;
import pe.agrocorp.hotel.service.PagoQrService;
import pe.agrocorp.hotel.service.ReservaService;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Concurrencia real: N hilos concurrentes contra PostgreSQL, sin mocks.
 *
 * Cada hilo abre su propia transaccion, asi que los locks pesimistas y las
 * restricciones unicas se ejercitan de verdad. Esta es la unica forma de
 * detectar un pago duplicado: un test secuencial siempre pasa.
 */
class PagoConcurrenciaTest extends AbstractIntegrationTest {

    @Autowired private ReservaService reservaService;
    @Autowired private FolioService folioService;
    @Autowired private PagoQrService pagoQrService;
    @Autowired private PagoRepository pagoRepository;
    @Autowired private FolioRepository folioRepository;
    @Autowired private UsuarioRepository usuarioRepository;
    @Autowired private RolRepository rolRepository;
    @Autowired private SedeRepository sedeRepository;
    @Autowired private PisoRepository pisoRepository;
    @Autowired private CategoriaHabitacionRepository categoriaRepository;
    @Autowired private HabitacionRepository habitacionRepository;
    @Autowired private TemporadaRepository temporadaRepository;
    @Autowired private TarifaRepository tarifaRepository;
    @Autowired private HuespedRepository huespedRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    /** Hilos que compiten. Mas que nucleos, para forzar contencion real. */
    private static final int HILOS = 8;

    @Test
    @DisplayName("Concurrencia: 8 pagos simultaneos del mismo deposito -> un solo cobro")
    void depositoConcurrenteNoDuplica() throws Exception {
        Escenario e = escenario("2031-01-05", "2031-01-07");
        autenticar(e.cliente);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2031-01-05", "2031-01-07"));

        // 8 peticiones a la vez, cada una con su propia clave de idempotencia:
        // es justo el escenario de "el cliente pulso pagar varias veces".
        AtomicInteger exitos = new AtomicInteger();
        AtomicInteger conflictos = new AtomicInteger();

        List<Callable<Void>> tareas = new ArrayList<>();
        for (int i = 0; i < HILOS; i++) {
            final int intento = i;
            tareas.add(() -> {
                try {
                    folioService.registrarPago(reserva.id(),
                            new CrearPagoRequest("DEPOSITO", "TARJETA",
                                    reserva.depositoRequerido(),
                                    "concurrente-" + reserva.id() + "-" + intento, null));
                    exitos.incrementAndGet();
                } catch (Exception ex) {
                    conflictos.incrementAndGet();
                }
                return null;
            });
        }

        ejecutarEnParalelo(tareas);

        // Un unico cobro abierto, gane quien gane la carrera.
        long abiertos = pagoRepository
                .findByFolioReservaIdAndEstadoIn(reserva.id(),
                        List.of(Pago.PENDIENTE, Pago.EN_VERIFICACION))
                .size();

        assertThat(abiertos)
                .as("solo puede quedar un deposito abierto por reserva")
                .isEqualTo(1);
        assertThat(exitos.get() + conflictos.get()).isEqualTo(HILOS);
    }

    @Test
    @DisplayName("Concurrencia: 8 aprobaciones simultaneas -> un solo pago COMPLETADO")
    void aprobacionConcurrenteNoDuplica() throws Exception {
        Escenario e = escenario("2031-02-05", "2031-02-07");
        autenticar(e.cliente);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2031-02-05", "2031-02-07"));

        var pago = folioService.registrarPago(reserva.id(),
                new CrearPagoRequest("DEPOSITO", "TARJETA",
                        reserva.depositoRequerido(), "aprob-" + reserva.id(), null));

        autenticar(e.recepcionista);

        List<Callable<Void>> tareas = new ArrayList<>();
        for (int i = 0; i < HILOS; i++) {
            tareas.add(() -> {
                try {
                    folioService.aprobarPago(pago.id(), null);
                } catch (Exception ignored) {
                    // El lock hace que el segundo vea COMPLETADO: no es error.
                }
                return null;
            });
        }

        ejecutarEnParalelo(tareas);

        var folio = folioRepository.findByReservaId(reserva.id()).orElseThrow();
        long completados = pagoRepository
                .findByFolioReservaIdAndEstado(reserva.id(), Pago.COMPLETADO)
                .stream().filter(p -> Pago.DEPOSITO.equals(p.getTipo())).count();

        assertThat(completados).as("un solo deposito aprobado").isEqualTo(1);
        // El trigger recalculo el saldo una sola vez, no dos.
        assertThat(folio.getSaldo())
                .isEqualByComparingTo(
                        new BigDecimal("400.00").subtract(reserva.depositoRequerido()));
    }

    @Test
    @DisplayName("Concurrencia: generar QR en paralelo devuelve el mismo pago")
    void qrConcurrenteReutilizaElPago() throws Exception {
        Escenario e = escenario("2031-03-05", "2031-03-07");
        autenticar(e.cliente);

        ReservaDto reserva = reservaService.crear(crearRequest(e, "2031-03-05", "2031-03-07"));

        ConcurrentLinkedQueue<Long> ids = new ConcurrentLinkedQueue<>();
        List<Callable<Void>> tareas = new ArrayList<>();
        for (int i = 0; i < HILOS; i++) {
            tareas.add(() -> {
                try {
                    ids.add(pagoQrService.generarParaReserva(
                            reserva.id(), "http://localhost:8082").pagoId());
                } catch (Exception ignored) {
                    // Perder la carrera no es un fallo funcional.
                }
                return null;
            });
        }

        ejecutarEnParalelo(tareas);

        assertThat(ids).as("todas las respuestas apuntan al mismo pago").isNotEmpty();
        assertThat(ids.stream().distinct().count()).isEqualTo(1);

        long abiertos = pagoRepository
                .findByFolioReservaIdAndEstadoIn(reserva.id(),
                        List.of(Pago.PENDIENTE, Pago.EN_VERIFICACION))
                .size();
        assertThat(abiertos).isEqualTo(1);
    }

    // ------------------------------------------------------------------

    /**
     * Lanza las tareas a la vez y espera. Se usa un {@code CountDownLatch}
     * para que arranquen realmente en paralelo y no en fila.
     *
     * El {@code SecurityContext} es thread-local: se captura el del hilo de
     * test y se inyecta en cada hilo de trabajo. Sin esto, las llamadas que
     * pasan por {@code ControlAccesoReserva} fallan con 401 y el test no
     * ejercitaria la concurrencia que pretende medir.
     */
    private void ejecutarEnParalelo(List<Callable<Void>> tareas) throws Exception {
        var autenticacion = SecurityContextHolder.getContext().getAuthentication();

        ExecutorService pool = Executors.newFixedThreadPool(HILOS);
        CountDownLatch salida = new CountDownLatch(1);

        List<Future<Void>> futuros = new ArrayList<>();
        for (Callable<Void> tarea : tareas) {
            Callable<Void> conContexto = () -> {
                try {
                    if (autenticacion != null) {
                        var contexto = SecurityContextHolder.createEmptyContext();
                        contexto.setAuthentication(autenticacion);
                        SecurityContextHolder.setContext(contexto);
                    }
                    salida.await();
                    return tarea.call();
                } finally {
                    SecurityContextHolder.clearContext();
                }
            };
            futuros.add(pool.submit(conContexto));
        }

        salida.countDown();

        for (Future<Void> futuro : futuros) {
            try {
                futuro.get(30, TimeUnit.SECONDS);
            } catch (ExecutionException ex) {
                // Las excepciones de negocio ya se contabilizan en la tarea.
            }
        }

        pool.shutdown();
    }

    // ------------------------------------------------------------------

    private record Escenario(Sede sede, CategoriaHabitacion categoria,
                             Habitacion habitacion, Huesped huesped,
                             Usuario cliente, Usuario recepcionista) {
    }

    private static final java.util.concurrent.atomic.AtomicLong SECUENCIA =
            new java.util.concurrent.atomic.AtomicLong();

    private Escenario escenario(String desde, String hasta) {
        String sufijo = System.nanoTime() + "" + SECUENCIA.incrementAndGet();
        String corto = sufijo.substring(sufijo.length() - 6);

        Sede sede = sedeRepository.save(Sede.builder()
                .nombre("Sede Concurrencia " + sufijo).codigo("C" + corto).build());

        Piso piso = new Piso();
        piso.setSede(sede);
        piso.setNumero(1);
        piso.setNombre("Piso concurrencia");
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
                .fechaInicio(LocalDate.of(2031, 1, 1))
                .fechaFin(LocalDate.of(2031, 12, 31))
                .prioridad(1).build());
        tarifaRepository.save(Tarifa.builder()
                .categoria(categoria).temporada(temporada)
                .precioNoche(new BigDecimal("200.00")).minimoNoches(1).build());

        Rol rolCliente = rolRepository.findByNombreIgnoreCase("CLIENTE").orElseThrow();
        Rol rolRecepcion = rolRepository.findByNombreIgnoreCase("RECEPCIONISTA").orElseThrow();

        Usuario cliente = usuarioRepository.save(Usuario.builder()
                .nombre("Cliente Concurrencia").email("conc-" + sufijo + "@test.com")
                .password(passwordEncoder.encode("Hotel2026")).activo(true)
                .roles(java.util.Set.of(rolCliente)).build());

        Usuario recepcionista = usuarioRepository.save(Usuario.builder()
                .nombre("Recepcion Concurrencia").email("conc-recep-" + sufijo + "@test.com")
                .password(passwordEncoder.encode("Hotel2026")).activo(true)
                .roles(java.util.Set.of(rolRecepcion)).build());

        Huesped huesped = huespedRepository.save(Huesped.builder()
                .usuario(cliente)
                .tipoDocumento("DNI").numeroDocumento("6" + corto)
                .nombres("Cliente").apellidos("Concurrencia").build());

        return new Escenario(sede, categoria, habitacion, huesped, cliente, recepcionista);
    }

    private CrearReservaRequest crearRequest(Escenario e, String desde, String hasta) {
        return new CrearReservaRequest(
                e.sede.getId(), e.huesped.getId(), null,
                List.of(new LineaReservaRequest(e.categoria.getId(), e.habitacion.getId(),
                        LocalDate.parse(desde), LocalDate.parse(hasta), 2, 0)),
                null, "APP");
    }

    private void autenticar(Usuario usuario) {
        UsuarioPrincipal principal = new UsuarioPrincipal(usuario);
        SecurityContextHolder.getContext().setAuthentication(
                new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                        principal, "Hotel2026", principal.getAuthorities()));
    }

    @org.junit.jupiter.api.AfterEach
    void limpiar() {
        SecurityContextHolder.clearContext();
    }
}
