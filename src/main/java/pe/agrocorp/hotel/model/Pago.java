package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

/**
 * Pago sobre un folio.
 *
 * {@code idempotencyKey} es unico: si el cliente reintenta el mismo pago, el
 * backend devuelve el existente en lugar de cobrar dos veces.
 */
@Entity
@Table(name = "pagos", indexes = {
        @Index(name = "idx_pago_estado", columnList = "estado,creado_en"),
        @Index(name = "idx_pago_folio", columnList = "folio_id")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "folio")
public class Pago {

    public static final String DEPOSITO = "DEPOSITO";
    public static final String SALDO = "SALDO";
    public static final String REEMBOLSO = "REEMBOLSO";

    public static final String PENDIENTE = "PENDIENTE";
    public static final String EN_VERIFICACION = "EN_VERIFICACION";
    public static final String COMPLETADO = "COMPLETADO";
    public static final String RECHAZADO = "RECHAZADO";
    public static final String REEMBOLSADO = "REEMBOLSADO";

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "folio_id", nullable = false)
    private Folio folio;

    @Column(nullable = false, length = 20)
    private String tipo;

    @Column(nullable = false, length = 20)
    private String metodo;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal monto;

    @Column(nullable = false, length = 3)
    @Builder.Default
    private String moneda = "PEN";

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String estado = PENDIENTE;

    @Column(name = "idempotency_key", nullable = false, unique = true, length = 64)
    private String idempotencyKey;

    @Column(name = "codigo_operacion", unique = true, length = 100)
    private String codigoOperacion;

    @Column(name = "verificado_por")
    private Long verificadoPor;

    @Column(name = "verificado_en")
    private OffsetDateTime verificadoEn;

    @Column(name = "motivo_rechazo", length = 40)
    private String motivoRechazo;

    @Column(length = 255)
    private String observacion;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;
}
