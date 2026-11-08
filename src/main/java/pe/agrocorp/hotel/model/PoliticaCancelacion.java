package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;

/**
 * Politica de cancelacion y no-show.
 * Se congela en la reserva al crearse para que los cambios futuros no alteren
 * el historial.
 */
@Entity
@Table(name = "politicas_cancelacion")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class PoliticaCancelacion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 80)
    private String nombre;

    @Column(length = 500)
    private String descripcion;

    @Column(name = "horas_limite_reembolso_total", nullable = false)
    @Builder.Default
    private Integer horasLimiteReembolsoTotal = 48;

    @Column(name = "horas_limite_reembolso_parcial", nullable = false)
    @Builder.Default
    private Integer horasLimiteReembolsoParcial = 24;

    @Column(name = "porcentaje_parcial", nullable = false)
    @Builder.Default
    private Integer porcentajeParcial = 50;

    @Column(name = "cargo_no_show", nullable = false)
    @Builder.Default
    private Integer cargoNoShow = 100;

    @Column(nullable = false)
    @Builder.Default
    private Boolean activo = true;
}
