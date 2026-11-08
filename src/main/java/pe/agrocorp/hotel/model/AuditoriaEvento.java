package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.OffsetDateTime;

/** Auditoria generica de cambios administrativos. Solo INSERT. */
@Entity
@Table(name = "auditoria_eventos", indexes = {
        @Index(name = "idx_auditoria_entidad", columnList = "entidad,entidad_id"),
        @Index(name = "idx_auditoria_fecha", columnList = "creado_en")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class AuditoriaEvento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 60)
    private String entidad;

    @Column(name = "entidad_id", nullable = false)
    private Long entidadId;

    @Column(nullable = false, length = 20)
    private String accion;

    @Column(name = "actor_id")
    private Long actorId;

    @Column(name = "actor_rol", length = 50)
    private String actorRol;

    @Column(name = "datos_anteriores", columnDefinition = "jsonb")
    private String datosAnteriores;

    @Column(name = "datos_nuevos", columnDefinition = "jsonb")
    private String datosNuevos;

    @Column(length = 45)
    private String ip;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;
}
