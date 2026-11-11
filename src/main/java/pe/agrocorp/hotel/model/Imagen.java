package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.OffsetDateTime;

/**
 * Imagen del catalogo (sedes, categorias, productos, foto de perfil).
 *
 * Se guarda en la base de datos y no en disco porque el sistema de archivos
 * de Render es efimero: un archivo escrito hoy desaparece en el siguiente
 * despliegue. PostgreSQL conserva la imagen.
 *
 * El binario ya viene redimensionado y comprimido por {@code ImagenService},
 * de modo que la fila tipica pesa 150-300 KB y no se sirve un original de
 * 5 MB desde el movil.
 */
@Entity
@Table(name = "imagenes")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "contenido")
public class Imagen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, columnDefinition = "bytea")
    private byte[] contenido;

    @Column(name = "content_type", nullable = false, length = 50)
    private String contentType;

    @Column(length = 150)
    private String nombre;

    @Column(nullable = false)
    private Integer ancho;

    @Column(nullable = false)
    private Integer alto;

    /** Tamano en bytes del binario almacenado (ya comprimido). */
    @Column(nullable = false)
    private Integer tamano;

    /** SHA-256 del contenido: evita guardar la misma foto dos veces. */
    @Column(nullable = false, unique = true, length = 64)
    private String checksum;

    @Column(name = "subida_por")
    private Long subidaPor;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;

    /** URL relativa con la que referenciar la imagen desde la UI. */
    public String url() {
        return "/api/imagenes/" + id;
    }
}
