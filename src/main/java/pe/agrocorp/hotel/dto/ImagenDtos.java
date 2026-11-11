package pe.agrocorp.hotel.dto;

import java.util.List;

/** DTOs de las imagenes del catalogo. */
public final class ImagenDtos {

    private ImagenDtos() {
    }

    /**
     * Resultado de una subida.
     *
     * {@code url} es lo que se guarda en el campo `imagenUrl` de la sede, la
     * categoria o el producto: `/api/imagenes/42`.
     */
    public record ImagenDto(
            Long id,
            String url,
            Integer ancho,
            Integer alto,
            Integer tamano,
            String contentType,
            String nombre,
            boolean yaExistia) {
    }

    /** Listado ligero (sin el binario) para el panel de administracion. */
    public record ImagenResumenDto(
            List<ImagenDto> imagenes,
            int total) {
    }
}
