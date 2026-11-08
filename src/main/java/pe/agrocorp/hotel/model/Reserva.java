package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Reserva: compromiso comercial a futuro.
 *
 * El estado PENDIENTE bloquea inventario solo hasta {@code expiraEn}. Un job
 * libera las que no pagaron el deposito.
 */
@Entity
@Table(name = "reservas", indexes = {
        @Index(name = "idx_reserva_sede_estado", columnList = "sede_id,estado"),
        @Index(name = "idx_reserva_fechas", columnList = "check_in,check_out")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"sede", "huespedTitular", "lineas", "politica"})
public class Reserva {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String codigo;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sede_id", nullable = false)
    private Sede sede;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "huesped_titular_id", nullable = false)
    private Huesped huespedTitular;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String canal = "APP";

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String estado = EstadoReserva.PENDIENTE;

    @Column(name = "check_in", nullable = false)
    private LocalDate checkIn;

    @Column(name = "check_out", nullable = false)
    private LocalDate checkOut;

    @Column(nullable = false)
    @Builder.Default
    private Integer adultos = 1;

    @Column(nullable = false)
    @Builder.Default
    private Integer ninos = 0;

    @Column(name = "monto_total", nullable = false, precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal montoTotal = BigDecimal.ZERO;

    @Column(name = "deposito_requerido", nullable = false, precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal depositoRequerido = BigDecimal.ZERO;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "politica_cancelacion_id", nullable = false)
    private PoliticaCancelacion politica;

    @Column(name = "expira_en")
    private OffsetDateTime expiraEn;

    @Column(columnDefinition = "TEXT")
    private String observaciones;

    @Column(name = "creado_por")
    private Long creadoPor;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;

    @org.hibernate.annotations.UpdateTimestamp
    @Column(name = "actualizado_en")
    private OffsetDateTime actualizadoEn;

    @Version
    @Column(nullable = false)
    @Builder.Default
    private Long version = 0L;

    @OneToMany(mappedBy = "reserva", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ReservaHabitacion> lineas = new ArrayList<>();

    @OneToOne(mappedBy = "reserva", cascade = CascadeType.ALL)
    private Folio folio;

    public int noches() {
        return (int) java.time.temporal.ChronoUnit.DAYS.between(checkIn, checkOut);
    }

    public boolean esFinal() {
        return EstadoReserva.esFinal(estado);
    }
}
