package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity
@Table(name = "incidencias_mantenimiento")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "habitacion")
public class IncidenciaMantenimiento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "habitacion_id", nullable = false)
    private Habitacion habitacion;

    @Column(nullable = false, length = 500)
    private String descripcion;

    @Column(nullable = false, length = 10)
    @Builder.Default
    private String prioridad = "NORMAL";

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String estado = "ABIERTA";

    @Column(name = "reportado_por")
    private Long reportadoPor;

    @Column(name = "asignado_a")
    private Long asignadoA;

    @Column(name = "resuelto_en")
    private OffsetDateTime resueltoEn;

    @Column(precision = 10, scale = 2)
    private BigDecimal costo;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;
}
