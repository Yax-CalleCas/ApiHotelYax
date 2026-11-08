package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "parametros",
        uniqueConstraints = @UniqueConstraint(name = "uk_parametro_sede_clave",
                columnNames = {"sede_id", "clave"}))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class Parametro {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "sede_id")
    private Long sedeId;

    @Column(nullable = false, length = 80)
    private String clave;

    @Column(nullable = false, length = 255)
    private String valor;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String tipo = "STRING";

    @Column(length = 255)
    private String descripcion;
}
