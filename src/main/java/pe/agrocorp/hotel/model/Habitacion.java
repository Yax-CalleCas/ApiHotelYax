package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;

@Entity
@Table(name = "habitaciones",
        uniqueConstraints = @UniqueConstraint(name = "uk_habitacion_sede_numero",
                columnNames = {"sede_id", "numero"}))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"sede", "piso", "categoria"})
public class Habitacion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sede_id", nullable = false)
    private Sede sede;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "piso_id", nullable = false)
    private Piso piso;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "categoria_id", nullable = false)
    private CategoriaHabitacion categoria;

    @Column(nullable = false, length = 10)
    private String numero;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String estado = EstadoHabitacion.DISPONIBLE;

    @Column(name = "motivo_bloqueo", length = 255)
    private String motivoBloqueo;

    @Column(nullable = false)
    @Builder.Default
    private Boolean activo = true;

    @Version
    @Column(nullable = false)
    @Builder.Default
    private Long version = 0L;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;

    @UpdateTimestamp
    @Column(name = "actualizado_en")
    private OffsetDateTime actualizadoEn;

    public boolean estaOcupada() {
        return EstadoHabitacion.OCUPADA.equals(estado);
    }

    public boolean admiteEdicionEstructural() {
        return EstadoHabitacion.admiteEdicionEstructural(estado);
    }
}
