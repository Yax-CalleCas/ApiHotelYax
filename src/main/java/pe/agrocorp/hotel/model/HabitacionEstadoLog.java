package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.OffsetDateTime;

/** Registro inmutable de cada cambio de estado de una habitacion. */
@Entity
@Table(name = "habitacion_estado_log", indexes = {
        @Index(name = "idx_habitacion_log", columnList = "habitacion_id,creado_en")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class HabitacionEstadoLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "habitacion_id", nullable = false)
    private Long habitacionId;

    @Column(name = "estado_anterior", length = 20)
    private String estadoAnterior;

    @Column(name = "estado_nuevo", nullable = false, length = 20)
    private String estadoNuevo;

    @Column(length = 255)
    private String motivo;

    @Column(name = "actor_id")
    private Long actorId;

    @Column(name = "actor_rol", length = 50)
    private String actorRol;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;
}
