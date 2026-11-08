package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "categorias_habitacion",
        uniqueConstraints = @UniqueConstraint(name = "uk_categoria_sede_nombre",
                columnNames = {"sede_id", "nombre"}))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "sede")
public class CategoriaHabitacion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sede_id", nullable = false)
    private Sede sede;

    @Column(nullable = false, length = 80)
    private String nombre;

    @Column(length = 500)
    private String descripcion;

    @Column(name = "capacidad_adultos", nullable = false)
    @Builder.Default
    private Integer capacidadAdultos = 2;

    @Column(name = "capacidad_ninos", nullable = false)
    @Builder.Default
    private Integer capacidadNinos = 0;

    @Column(nullable = false)
    @Builder.Default
    private Integer camas = 1;

    @Column(name = "metros_cuadrados", precision = 6, scale = 2)
    private BigDecimal metrosCuadrados;

    /** Ruta o URL de la foto principal de la categoria (catalogo publico). */
    @Column(name = "imagen_url", length = 500)
    private String imagenUrl;

    @Column(nullable = false)
    @Builder.Default
    private Boolean activo = true;
}
