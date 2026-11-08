package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Linea de reserva: una habitacion para un rango de fechas.
 *
 * Aqui vive la restriccion anti-sobreventa (indice de exclusion en base de
 * datos). {@code precioNoche} es un snapshot: el historial no cambia si se
 * modifican las tarifas despues.
 */
@Entity
@Table(name = "reserva_habitaciones", indexes = {
        @Index(name = "idx_reserva_hab_reserva", columnList = "reserva_id"),
        @Index(name = "idx_reserva_hab_habitacion", columnList = "habitacion_id")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"reserva", "categoria", "habitacion"})
public class ReservaHabitacion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "reserva_id", nullable = false)
    private Reserva reserva;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "categoria_id", nullable = false)
    private CategoriaHabitacion categoria;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "habitacion_id")
    private Habitacion habitacion;

    @Column(name = "check_in", nullable = false)
    private LocalDate checkIn;

    @Column(name = "check_out", nullable = false)
    private LocalDate checkOut;

    @Column(name = "precio_noche", nullable = false, precision = 10, scale = 2)
    private BigDecimal precioNoche;

    @Column(nullable = false)
    @Builder.Default
    private Integer adultos = 1;

    @Column(nullable = false)
    @Builder.Default
    private Integer ninos = 0;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String estado = "ACTIVA";

    public int noches() {
        return (int) java.time.temporal.ChronoUnit.DAYS.between(checkIn, checkOut);
    }

    public BigDecimal subtotal() {
        return precioNoche.multiply(BigDecimal.valueOf(noches()));
    }
}
