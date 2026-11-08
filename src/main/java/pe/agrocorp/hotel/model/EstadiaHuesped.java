package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;

import java.io.Serializable;
import java.time.LocalDate;

/**
 * Huespedes de una estadia.
 *
 * {@code fechaEntrada} y {@code fechaSalida} sostienen la restriccion de
 * exclusion que impide que una persona este en dos habitaciones a la vez.
 */
@Entity
@Table(name = "estadia_huespedes")
@IdClass(EstadiaHuesped.Clave.class)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"estadia", "huesped"})
public class EstadiaHuesped {

    @Id
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "estadia_id", nullable = false)
    private Estadia estadia;

    @Id
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "huesped_id", nullable = false)
    private Huesped huesped;

    @Column(name = "es_titular", nullable = false)
    @Builder.Default
    private Boolean esTitular = false;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String rol = "ACOMPANANTE";

    @Column(name = "fecha_entrada", nullable = false)
    private LocalDate fechaEntrada;

    /** infinity mientras la estadia sigue activa. */
    @Column(name = "fecha_salida", nullable = false)
    @Builder.Default
    private LocalDate fechaSalida = LocalDate.of(9999, 12, 31);

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Clave implements Serializable {
        private Long estadia;
        private Long huesped;
    }
}
