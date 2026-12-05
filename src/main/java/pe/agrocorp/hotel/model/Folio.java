package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

/** Cuenta corriente de una reserva. El saldo lo recalcula un trigger. */
@Entity
@Table(name = "folios")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "reserva")
public class Folio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "reserva_id", nullable = false, unique = true)
    private Reserva reserva;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String estado = "ABIERTO";

    /**
     * Lo mantiene el trigger {@code recalcular_saldo_folio}: JPA solo lo lee.
     * Si Hibernate lo escribiera, guardar un Folio cargado antes de un cargo o
     * un pago pisaria el valor correcto con uno viejo.
     */
    @Column(nullable = false, precision = 12, scale = 2,
            insertable = false, updatable = false)
    @Builder.Default
    private BigDecimal saldo = BigDecimal.ZERO;

    @Column(name = "cerrado_en")
    private OffsetDateTime cerradoEn;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;
}
