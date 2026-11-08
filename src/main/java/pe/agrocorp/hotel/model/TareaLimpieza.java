package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.OffsetDateTime;

@Entity
@Table(name = "tareas_limpieza", indexes = {
        @Index(name = "idx_tarea_estado", columnList = "estado,prioridad")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "habitacion")
public class TareaLimpieza {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "habitacion_id", nullable = false)
    private Habitacion habitacion;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String tipo = "SALIDA";

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String estado = "PENDIENTE";

    @Column(nullable = false, length = 10)
    @Builder.Default
    private String prioridad = "NORMAL";

    @Column(name = "asignada_a")
    private Long asignadaA;

    @Column(name = "inicio_en")
    private OffsetDateTime inicioEn;

    @Column(name = "fin_en")
    private OffsetDateTime finEn;

    @Column(name = "verificada_por")
    private Long verificadaPor;

    @Column(name = "verificado_en")
    private OffsetDateTime verificadoEn;

    @Column(length = 500)
    private String observaciones;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;
}
