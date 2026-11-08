package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Estadia: ocupacion real de una habitacion (check-in materializado).
 *
 * Una linea de reserva genera como maximo una estadia.
 */
@Entity
@Table(name = "estadias", indexes = {
        @Index(name = "idx_estadia_habitacion", columnList = "habitacion_id,estado")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"reservaHabitacion", "habitacion", "huespedes"})
public class Estadia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "reserva_habitacion_id", nullable = false, unique = true)
    private ReservaHabitacion reservaHabitacion;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "habitacion_id", nullable = false)
    private Habitacion habitacion;

    @Column(name = "check_in_real", nullable = false)
    @Builder.Default
    private OffsetDateTime checkInReal = OffsetDateTime.now();

    @Column(name = "check_out_real")
    private OffsetDateTime checkOutReal;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String estado = "ACTIVA";

    @Column(name = "recibido_por")
    private Long recibidoPor;

    @Column(name = "observaciones_check_in", length = 500)
    private String observacionesCheckIn;

    @OneToMany(mappedBy = "estadia", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<EstadiaHuesped> huespedes = new ArrayList<>();

    public boolean activa() {
        return "ACTIVA".equals(estado);
    }
}
