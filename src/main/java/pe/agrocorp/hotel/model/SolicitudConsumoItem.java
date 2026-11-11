package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

/**
 * Linea de una solicitud de servicio a la habitacion.
 *
 * Guarda el nombre y el precio del momento: si el catalogo cambia, la
 * solicitud historica conserva lo que se pidio y a que precio.
 */
@Entity
@Table(name = "solicitud_consumo_items", indexes = {
        @Index(name = "idx_item_solicitud", columnList = "solicitud_id")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "solicitud")
public class SolicitudConsumoItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "solicitud_id", nullable = false)
    private SolicitudConsumo solicitud;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "producto_id", nullable = false)
    private Producto producto;

    @Column(name = "producto_nombre", nullable = false, length = 120)
    private String productoNombre;

    @Column(nullable = false)
    private Integer cantidad;

    @Column(name = "precio_unitario", nullable = false, precision = 10, scale = 2)
    private BigDecimal precioUnitario;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal subtotal;
}
