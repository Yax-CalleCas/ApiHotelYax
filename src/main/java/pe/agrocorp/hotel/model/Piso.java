package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "pisos",
        uniqueConstraints = @UniqueConstraint(name = "uk_piso_sede_numero",
                columnNames = {"sede_id", "numero"}))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "sede")
public class Piso {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sede_id", nullable = false)
    private Sede sede;

    @Column(nullable = false)
    private Integer numero;

    @Column(length = 60)
    private String nombre;

    @Column(nullable = false)
    @Builder.Default
    private Boolean activo = true;
}
