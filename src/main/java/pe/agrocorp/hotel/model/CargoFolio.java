package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;

/** Cargo de la cuenta. Nunca se borra: se anula con motivo. */
@Entity
@Table(name = "cargos_folio", indexes = {
        @Index(name = "idx_cargo_folio", columnList = "folio_id,fecha_cargo")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "folio")
public class CargoFolio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "folio_id", nullable = false)
    private Folio folio;

    @Column(nullable = false, length = 30)
    private String concepto;

    @Column(nullable = false, length = 255)
    private String descripcion;

    @Column(nullable = false, precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal cantidad = BigDecimal.ONE;

    @Column(name = "precio_unitario", nullable = false, precision = 10, scale = 2)
    private BigDecimal precioUnitario;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal monto;

    @Column(name = "fecha_cargo", nullable = false)
    @Builder.Default
    private LocalDate fechaCargo = LocalDate.now();

    @Column(name = "creado_por")
    private Long creadoPor;

    @Column(nullable = false)
    @Builder.Default
    private Boolean anulado = false;

    @Column(name = "anulado_por")
    private Long anuladoPor;

    @Column(name = "motivo_anulacion", length = 255)
    private String motivoAnulacion;

    @Column(name = "anulado_en")
    private OffsetDateTime anuladoEn;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;
}
