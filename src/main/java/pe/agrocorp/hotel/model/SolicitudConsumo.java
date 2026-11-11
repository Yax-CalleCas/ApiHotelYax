package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Solicitud de servicio a la habitacion.
 *
 * El cliente pide; recepcion aprueba o rechaza. Al aprobar se genera un cargo
 * en el folio de la estadia, que se cobra en el check-out.
 */
@Entity
@Table(name = "solicitudes_consumo", indexes = {
        @Index(name = "idx_solicitud_estadia", columnList = "estadia_id,estado"),
        @Index(name = "idx_solicitud_estado_fecha", columnList = "estado,creado_en")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"items", "estadia", "habitacion", "huesped"})
public class SolicitudConsumo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String codigo;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "estadia_id", nullable = false)
    private Estadia estadia;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "habitacion_id", nullable = false)
    private Habitacion habitacion;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "huesped_id", nullable = false)
    private Huesped huesped;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String estado = EstadoSolicitud.PENDIENTE;

    @Column(nullable = false, precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal total = BigDecimal.ZERO;

    @Column(length = 500)
    private String observaciones;

    @Column(name = "motivo_rechazo", length = 255)
    private String motivoRechazo;

    @Column(name = "creado_por")
    private Long creadoPor;

    @Column(name = "gestionado_por")
    private Long gestionadoPor;

    @Column(name = "gestionado_en")
    private OffsetDateTime gestionadoEn;

    @Column(name = "cargo_id")
    private Long cargoId;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;

    @UpdateTimestamp
    @Column(name = "actualizado_en")
    private OffsetDateTime actualizadoEn;

    @OneToMany(mappedBy = "solicitud", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<SolicitudConsumoItem> items = new ArrayList<>();

    public boolean pendiente() {
        return EstadoSolicitud.PENDIENTE.equals(estado);
    }

    public int totalUnidades() {
        return items.stream().mapToInt(SolicitudConsumoItem::getCantidad).sum();
    }
}
