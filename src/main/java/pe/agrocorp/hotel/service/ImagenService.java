package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import pe.agrocorp.hotel.dto.ImagenDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.Imagen;
import pe.agrocorp.hotel.repository.ImagenRepository;
import pe.agrocorp.hotel.security.SecurityUtils;

import javax.imageio.IIOImage;
import javax.imageio.ImageIO;
import javax.imageio.ImageWriteParam;
import javax.imageio.ImageWriter;
import javax.imageio.stream.ImageOutputStream;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.security.MessageDigest;
import java.util.HexFormat;
import java.util.Set;

/**
 * Almacenamiento y tratamiento de imagenes.
 *
 * Reglas:
 *  - solo se aceptan JPEG, PNG y WEBP (por cabecera real, no por extension);
 *  - tope de 8 MB en la subida: mas que eso no aporta en un catalogo;
 *  - se redimensiona a 1600 px de lado mayor y se recomprime en JPEG, de
 *    modo que una foto de movil de 4 MB termina en ~200 KB;
 *  - se deduplica por SHA-256: subir la misma foto devuelve la existente.
 *
 * Se guarda en la base de datos porque el disco de Render es efimero.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ImagenService {

    /** Lado mayor maximo de la imagen almacenada. */
    private static final int LADO_MAXIMO = 1600;

    /** Calidad JPEG de salida (0-1). 0.82 es un buen equilibrio. */
    private static final float CALIDAD = 0.82f;

    private static final long TAMANO_MAXIMO = 8L * 1024 * 1024;

    private static final Set<String> TIPOS_PERMITIDOS =
            Set.of("image/jpeg", "image/png", "image/webp");

    private final ImagenRepository imagenRepository;

    // ------------------------------------------------------------------
    // Subida
    // ------------------------------------------------------------------

    @Transactional
    public ImagenDto subir(MultipartFile archivo) {
        if (archivo == null || archivo.isEmpty()) {
            throw new BusinessException("No se recibio ningun archivo",
                    HttpStatus.BAD_REQUEST, "ARCHIVO_VACIO");
        }

        if (archivo.getSize() > TAMANO_MAXIMO) {
            throw new BusinessException(
                    "La imagen supera el maximo de 8 MB",
                    HttpStatus.BAD_REQUEST, "ARCHIVO_DEMASIADO_GRANDE");
        }

        byte[] original;
        try {
            original = archivo.getBytes();
        } catch (Exception ex) {
            throw new BusinessException("No se pudo leer el archivo",
                    HttpStatus.BAD_REQUEST, "ARCHIVO_ILEGIBLE");
        }

        // Se valida por cabecera, no por el nombre: un .exe renombrado a .jpg
        // no debe entrar.
        String tipoReal = detectarTipo(original);
        if (tipoReal == null || !TIPOS_PERMITIDOS.contains(tipoReal)) {
            throw new BusinessException(
                    "Formato no admitido. Usa JPG, PNG o WEBP",
                    HttpStatus.BAD_REQUEST, "FORMATO_NO_ADMITIDO");
        }

        BufferedImage imagen = leerImagen(original);
        BufferedImage reducida = redimensionar(imagen);
        byte[] comprimida = comprimirJpeg(reducida);

        String checksum = sha256(comprimida);

        // Subir dos veces la misma foto no duplica la fila.
        var existente = imagenRepository.findByChecksum(checksum);
        if (existente.isPresent()) {
            return aDto(existente.get(), true);
        }

        Imagen entidad = Imagen.builder()
                .contenido(comprimida)
                .contentType("image/jpeg")
                .nombre(nombreSeguro(archivo.getOriginalFilename()))
                .ancho(reducida.getWidth())
                .alto(reducida.getHeight())
                .tamano(comprimida.length)
                .checksum(checksum)
                .subidaPor(SecurityUtils.id())
                .build();

        Imagen guardada = imagenRepository.save(entidad);

        log.info("Imagen {} subida: {}x{} {} KB (original {} KB)",
                guardada.getId(), guardada.getAncho(), guardada.getAlto(),
                guardada.getTamano() / 1024, original.length / 1024);

        return aDto(guardada, false);
    }

    // ------------------------------------------------------------------
    // Lectura
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public Imagen obtener(Long id) {
        return imagenRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Imagen no encontrada",
                        HttpStatus.NOT_FOUND, "IMAGEN_NO_ENCONTRADA"));
    }

    @Transactional(readOnly = true)
    public ImagenDto datos(Long id) {
        return aDto(obtener(id), false);
    }

    // ------------------------------------------------------------------
    // Borrado
    // ------------------------------------------------------------------

    @Transactional
    public void borrar(Long id) {
        if (!imagenRepository.existsById(id)) {
            throw new BusinessException("Imagen no encontrada",
                    HttpStatus.NOT_FOUND, "IMAGEN_NO_ENCONTRADA");
        }
        imagenRepository.deleteById(id);
        log.info("Imagen {} eliminada", id);
    }

    // ------------------------------------------------------------------
    // Tratamiento
    // ------------------------------------------------------------------

    /** Tipo real segun los primeros bytes del archivo. */
    private String detectarTipo(byte[] datos) {
        try {
            String tipo = java.net.URLConnection.guessContentTypeFromStream(
                    new ByteArrayInputStream(datos));
            if (tipo != null) {
                return tipo;
            }
        } catch (Exception ignored) {
            // Se cae a la comprobacion manual de abajo.
        }

        if (datos.length > 3
                && (datos[0] & 0xFF) == 0xFF && (datos[1] & 0xFF) == 0xD8) {
            return "image/jpeg";
        }
        if (datos.length > 8
                && (datos[0] & 0xFF) == 0x89 && datos[1] == 'P') {
            return "image/png";
        }
        if (datos.length > 12
                && datos[0] == 'R' && datos[1] == 'I' && datos[8] == 'W') {
            return "image/webp";
        }
        return null;
    }

    private BufferedImage leerImagen(byte[] datos) {
        try {
            BufferedImage imagen = ImageIO.read(new ByteArrayInputStream(datos));
            if (imagen == null) {
                throw new BusinessException("El archivo no es una imagen valida",
                        HttpStatus.BAD_REQUEST, "IMAGEN_INVALIDA");
            }
            return imagen;
        } catch (BusinessException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new BusinessException("El archivo no es una imagen valida",
                    HttpStatus.BAD_REQUEST, "IMAGEN_INVALIDA");
        }
    }

    /**
     * Reduce la imagen si excede el lado maximo, conservando proporcion.
     * Si ya es pequena se devuelve igual (no se amplia nunca).
     */
    private BufferedImage redimensionar(BufferedImage original) {
        int ancho = original.getWidth();
        int alto = original.getHeight();
        int mayor = Math.max(ancho, alto);

        if (mayor <= LADO_MAXIMO) {
            return aRgb(original);
        }

        double factor = (double) LADO_MAXIMO / mayor;
        int nuevoAncho = Math.max(1, (int) Math.round(ancho * factor));
        int nuevoAlto = Math.max(1, (int) Math.round(alto * factor));

        BufferedImage destino = new BufferedImage(nuevoAncho, nuevoAlto,
                BufferedImage.TYPE_INT_RGB);

        Graphics2D g = destino.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_INTERPOLATION,
                RenderingHints.VALUE_INTERPOLATION_BILINEAR);
        g.setRenderingHint(RenderingHints.KEY_RENDERING,
                RenderingHints.VALUE_RENDER_QUALITY);
        g.drawImage(original, 0, 0, nuevoAncho, nuevoAlto, null);
        g.dispose();

        return destino;
    }

    /**
     * JPEG no admite transparencia: se aplana sobre blanco para que un PNG
     * con fondo transparente no salga con fondo negro.
     */
    private BufferedImage aRgb(BufferedImage original) {
        if (original.getType() == BufferedImage.TYPE_INT_RGB) {
            return original;
        }

        BufferedImage destino = new BufferedImage(
                original.getWidth(), original.getHeight(), BufferedImage.TYPE_INT_RGB);

        Graphics2D g = destino.createGraphics();
        g.setColor(Color.WHITE);
        g.fillRect(0, 0, destino.getWidth(), destino.getHeight());
        g.drawImage(original, 0, 0, null);
        g.dispose();

        return destino;
    }

    private byte[] comprimirJpeg(BufferedImage imagen) {
        try {
            ImageWriter writer = ImageIO.getImageWritersByFormatName("jpeg").next();

            ImageWriteParam parametros = writer.getDefaultWriteParam();
            parametros.setCompressionMode(ImageWriteParam.MODE_EXPLICIT);
            parametros.setCompressionQuality(CALIDAD);

            ByteArrayOutputStream salida = new ByteArrayOutputStream();

            try (ImageOutputStream flujo = ImageIO.createImageOutputStream(salida)) {
                writer.setOutput(flujo);
                writer.write(null, new IIOImage(imagen, null, null), parametros);
            } finally {
                writer.dispose();
            }

            return salida.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("No se pudo comprimir la imagen", ex);
        }
    }

    private String sha256(byte[] datos) {
        try {
            return HexFormat.of().formatHex(
                    MessageDigest.getInstance("SHA-256").digest(datos));
        } catch (Exception ex) {
            throw new IllegalStateException("No se pudo calcular el checksum", ex);
        }
    }

    /** Evita guardar rutas del cliente (C:\Users\..., /etc/...). */
    private String nombreSeguro(String original) {
        if (original == null || original.isBlank()) {
            return null;
        }

        String limpio = original.replaceAll("[\\\\/]", "")
                .replaceAll("[^A-Za-z0-9._-]", "_");

        return limpio.length() > 150 ? limpio.substring(0, 150) : limpio;
    }

    private ImagenDto aDto(Imagen i, boolean yaExistia) {
        return new ImagenDto(i.getId(), i.url(), i.getAncho(), i.getAlto(),
                i.getTamano(), i.getContentType(), i.getNombre(), yaExistia);
    }
}
