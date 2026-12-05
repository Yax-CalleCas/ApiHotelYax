package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * Pruebas de las reglas criticas a nivel de base de datos:
 * anti-sobreventa, inmutabilidad de auditoria y saldo del folio.
 *
 * Estas reglas NO pueden probarse en un mock: son constraints de PostgreSQL.
 */
class EsquemaIntegridadTest extends AbstractIntegrationTest {

    @Autowired private SedeRepository sedeRepository;
    @Autowired private PisoRepository pisoRepository;
    @Autowired private CategoriaHabitacionRepository categoriaRepository;
    @Autowired private HabitacionRepository habitacionRepository;
    @Autowired private PoliticaCancelacionRepository politicaRepository;
    @Autowired private HuespedRepository huespedRepository;
    @Autowired private ReservaRepository reservaRepository;
    @Autowired private ReservaHabitacionRepository lineaRepository;
    @Autowired private FolioRepository folioRepository;
    @Autowired private CargoFolioRepository cargoRepository;
    @Autowired private PagoRepository pagoRepository;
    @Autowired private PagoEventoRepository eventoRepository;

    // ------------------------------------------------------------------

    @Test
    @DisplayName("Anti-sobreventa: dos reservas solapadas en la misma habitacion fallan")
    void noPermiteSolapamiento() {
        Contexto ctx = contexto();

        crearLinea(ctx, "2027-06-01", "2027-06-05");

        assertThatThrownBy(() -> crearLinea(ctx, "2027-06-03", "2027-06-08"))
                .isInstanceOf(DataIntegrityViolationException.class)
                .hasMessageContaining("excl_reserva_sin_solapamiento");
    }

    @Test
    @DisplayName("Anti-sobreventa: entrada el dia de salida SI se permite")
    void permiteBackToBack() {
        Contexto ctx = contexto();

        crearLinea(ctx, "2027-07-01", "2027-07-05");
        crearLinea(ctx, "2027-07-05", "2027-07-08");

        assertThat(lineaRepository.activasDeHabitacion(ctx.habitacion.getId())).hasSize(2);
    }

    @Test
    @DisplayName("Check de fechas: salida debe ser posterior a entrada")
    void rechazaFechasInvertidas() {
        Contexto ctx = contexto();

        assertThatThrownBy(() -> reservaRepository.save(Reserva.builder()
                .codigo("BAD-" + System.nanoTime() % 100000)
                .sede(ctx.sede).huespedTitular(ctx.huesped).politica(ctx.politica)
                .checkIn(LocalDate.of(2027, 8, 10))
                .checkOut(LocalDate.of(2027, 8, 5))
                .build()))
                .isInstanceOf(DataIntegrityViolationException.class)
                .hasMessageContaining("ck_reserva_fechas");
    }

    @Test
    @DisplayName("Auditoria inmutable: UPDATE sobre pago_eventos falla")
    void pagoEventoNoSePuedeModificar() {
        Contexto ctx = contexto();
        crearLinea(ctx, "2027-09-01", "2027-09-03");

        Pago pago = pagoRepository.save(Pago.builder()
                .folio(ctx.folio).tipo("DEPOSITO").metodo("EFECTIVO")
                .monto(new BigDecimal("100.00"))
                .idempotencyKey("idem-" + System.nanoTime())
                .build());

        PagoEvento evento = eventoRepository.save(PagoEvento.builder()
                .pagoId(pago.getId()).estadoNuevo("COMPLETADO").build());

        evento.setEstadoNuevo("RECHAZADO");

        assertThatThrownBy(() -> eventoRepository.saveAndFlush(evento))
                .hasMessageContaining("inmutable");
    }

    @Test
    @DisplayName("Saldo del folio: lo calcula PostgreSQL al insertar cargos y pagos")
    void saldoSeCalculaPorTrigger() {
        Contexto ctx = contexto();
        crearLinea(ctx, "2027-10-01", "2027-10-04");

        cargoRepository.save(CargoFolio.builder()
                .folio(ctx.folio).concepto("ALOJAMIENTO").descripcion("3 noches")
                .cantidad(BigDecimal.ONE).precioUnitario(new BigDecimal("200.00"))
                .monto(new BigDecimal("600.00")).build());

        pagoRepository.save(Pago.builder()
                .folio(ctx.folio).tipo("DEPOSITO").metodo("TARJETA")
                .monto(new BigDecimal("300.00")).estado(Pago.COMPLETADO)
                .idempotencyKey("saldo-" + System.nanoTime())
                .build());

        Folio recargado = folioRepository.findById(ctx.folio.getId()).orElseThrow();

        assertThat(recargado.getSaldo()).isEqualByComparingTo("300.00");
    }

    @Test
    @DisplayName("Saldo del folio (C3): un reembolso aumenta el saldo, no lo reduce")
    void reembolsoAumentaElSaldo() {
        Contexto ctx = contexto();
        crearLinea(ctx, "2027-10-10", "2027-10-13");

        cargoRepository.save(CargoFolio.builder()
                .folio(ctx.folio).concepto("ALOJAMIENTO").descripcion("3 noches")
                .cantidad(BigDecimal.ONE).precioUnitario(new BigDecimal("600.00"))
                .monto(new BigDecimal("600.00")).build());

        pagoRepository.save(Pago.builder()
                .folio(ctx.folio).tipo("DEPOSITO").metodo("TARJETA")
                .monto(new BigDecimal("300.00")).estado(Pago.COMPLETADO)
                .idempotencyKey("c3-dep-" + System.nanoTime()).build());

        pagoRepository.save(Pago.builder()
                .folio(ctx.folio).tipo("REEMBOLSO").metodo("TRANSFERENCIA")
                .monto(new BigDecimal("100.00")).estado(Pago.COMPLETADO)
                .idempotencyKey("REFUND-c3-" + System.nanoTime()).build());

        // 600 de cargos - (300 cobrados - 100 devueltos) = 400 pendientes.
        assertThat(folioRepository.findById(ctx.folio.getId()).orElseThrow().getSaldo())
                .isEqualByComparingTo("400.00");
    }

    @Test
    @DisplayName("Saldo del folio (C3): guardar un Folio desactualizado no pisa el trigger")
    void guardarFolioNoPisaElSaldo() {
        Contexto ctx = contexto();
        crearLinea(ctx, "2027-10-20", "2027-10-22");

        cargoRepository.save(CargoFolio.builder()
                .folio(ctx.folio).concepto("ALOJAMIENTO").descripcion("2 noches")
                .cantidad(BigDecimal.ONE).precioUnitario(new BigDecimal("250.00"))
                .monto(new BigDecimal("250.00")).build());

        // ctx.folio quedo en memoria con saldo 0: guardarlo no debe borrar el 250.
        ctx.folio.setEstado("EN_COBRANZA");
        folioRepository.save(ctx.folio);

        Folio recargado = folioRepository.findById(ctx.folio.getId()).orElseThrow();
        assertThat(recargado.getEstado()).isEqualTo("EN_COBRANZA");
        assertThat(recargado.getSaldo()).isEqualByComparingTo("250.00");
    }

    @Test
    @DisplayName("Idempotencia de pago: idempotencyKey unico")
    void idempotencyKeyUnica() {
        Contexto ctx = contexto();
        crearLinea(ctx, "2027-11-01", "2027-11-03");

        String key = "dup-" + System.nanoTime();

        pagoRepository.save(Pago.builder()
                .folio(ctx.folio).tipo("DEPOSITO").metodo("EFECTIVO")
                .monto(new BigDecimal("50.00")).idempotencyKey(key).build());

        assertThatThrownBy(() -> pagoRepository.saveAndFlush(Pago.builder()
                .folio(ctx.folio).tipo("DEPOSITO").metodo("EFECTIVO")
                .monto(new BigDecimal("50.00")).idempotencyKey(key).build()))
                .isInstanceOf(DataIntegrityViolationException.class);
    }

    @Test
    @DisplayName("Unicidad: numero de habitacion unico por sede")
    void numeroHabitacionUnicoPorSede() {
        Contexto ctx = contexto();

        assertThatThrownBy(() -> habitacionRepository.saveAndFlush(Habitacion.builder()
                .sede(ctx.sede).piso(ctx.piso).categoria(ctx.categoria)
                .numero(ctx.habitacion.getNumero())
                .estado(EstadoHabitacion.DISPONIBLE)
                .build()))
                .isInstanceOf(DataIntegrityViolationException.class);
    }

    // ------------------------------------------------------------------

    private record Contexto(Sede sede, Piso piso, CategoriaHabitacion categoria,
                            Habitacion habitacion, Huesped huesped,
                            PoliticaCancelacion politica, Folio folio) {
    }

    private Contexto contexto() {
        String sufijo = sufijoUnico();
        String corto = sufijo.length() > 6 ? sufijo.substring(sufijo.length() - 6) : sufijo;

        Sede sede = sedeRepository.save(Sede.builder()
                .nombre("Sede Test " + sufijo).codigo("T" + corto).build());

        Piso piso = pisoRepository.save(Piso.builder()
                .sede(sede).numero(1).nombre("Piso test").build());

        CategoriaHabitacion categoria = categoriaRepository.save(
                CategoriaHabitacion.builder()
                        .sede(sede).nombre("Cat " + sufijo)
                        .capacidadAdultos(2).capacidadNinos(1).camas(1).build());

        Habitacion habitacion = habitacionRepository.save(Habitacion.builder()
                .sede(sede).piso(piso).categoria(categoria)
                .numero("T" + corto)
                .estado(EstadoHabitacion.DISPONIBLE).build());

        Huesped huesped = huespedRepository.save(Huesped.builder()
                .tipoDocumento("DNI").numeroDocumento("9" + corto)
                .nombres("Test").apellidos("Integridad").build());

        PoliticaCancelacion politica = politicaRepository.save(
                PoliticaCancelacion.builder().nombre("Pol " + sufijo).build());

        Folio folio = folioRepository.save(Folio.builder()
                .reserva(reservaRepository.save(Reserva.builder()
                        .codigo("T-" + sufijo)
                        .sede(sede).huespedTitular(huesped).politica(politica)
                        .checkIn(LocalDate.of(2027, 5, 1))
                        .checkOut(LocalDate.of(2027, 5, 2))
                        .build()))
                .estado("ABIERTO")
                .saldo(BigDecimal.ZERO)
                .build());

        return new Contexto(sede, piso, categoria, habitacion, huesped, politica, folio);
    }

    /**
     * Secuencial unico entre llamadas.
     *
     * `System.nanoTime()` solo no basta: dos invocaciones muy cercanas pueden
     * producir el mismo sufijo y romper las claves unicas (sedes.codigo).
     */
    private static final java.util.concurrent.atomic.AtomicLong SECUENCIA =
            new java.util.concurrent.atomic.AtomicLong();

    private static String sufijoUnico() {
        return System.nanoTime() + "" + SECUENCIA.incrementAndGet();
    }

    private void crearLinea(Contexto ctx, String desde, String hasta) {
        Reserva reserva = reservaRepository.save(Reserva.builder()
                .codigo("L-" + sufijoUnico())
                .sede(ctx.sede).huespedTitular(ctx.huesped).politica(ctx.politica)
                .checkIn(LocalDate.parse(desde))
                .checkOut(LocalDate.parse(hasta))
                .build());

        lineaRepository.saveAndFlush(ReservaHabitacion.builder()
                .reserva(reserva).categoria(ctx.categoria).habitacion(ctx.habitacion)
                .checkIn(LocalDate.parse(desde))
                .checkOut(LocalDate.parse(hasta))
                .precioNoche(new BigDecimal("200.00"))
                .estado("ACTIVA")
                .build());
    }
}
