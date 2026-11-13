package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.OffsetDateTime;

/**
 * Reseña de un huésped sobre su estancia.
 *
 * Se vincula a la reserva y es única por reserva: solo opina quien realmente
 * se hospedó, y solo una vez. El nombre que se publica es reducido
 * ("María G.") para no exponer datos personales en la portada.
 */
@Entity
@Table(name = "resenas",
        uniqueConstraints = @UniqueConstraint(name = "uk_resena_reserva", columnNames = "reserva_id"),
        indexes = {
                @Index(name = "idx_resena_visible", columnList = "visible,creado_en"),
                @Index(name = "idx_resena_sede", columnList = "sede_id,visible")
        })
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"reserva", "sede"})
public class Resena {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "reserva_id", nullable = false, unique = true)
    private Reserva reserva;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sede_id", nullable = false)
    private Sede sede;

    @Column(name = "huesped_id")
    private Long huespedId;

    @Column(nullable = false, length = 80)
    private String autor;

    @Column(nullable = false)
    private Short estrellas;

    @Column(length = 1000)
    private String comentario;

    @Column(nullable = false)
    @Builder.Default
    private Boolean visible = true;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;
}
