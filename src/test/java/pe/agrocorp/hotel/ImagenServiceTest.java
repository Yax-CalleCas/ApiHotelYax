package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mock.web.MockMultipartFile;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.service.ImagenService;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * Pruebas del almacenamiento de imagenes.
 *
 * Cubre lo que de verdad rompe en produccion: que se acepte una foto de
 * movil enorme, que un archivo que no es imagen no entre, y que la misma
 * foto subida dos veces no ocupe el doble.
 */
class ImagenServiceTest extends AbstractIntegrationTest {

    @Autowired private ImagenService imagenService;

    /**
     * Genera una imagen tipo fotografia del tamano indicado.
     *
     * Se escribe como JPEG y no como PNG: un PNG de 2400x1600 con textura
     * pesa mas de 20 MB y no representa lo que sube un usuario (una foto de
     * movil en JPEG ronda 2-4 MB).
     */
    private byte[] foto(int ancho, int alto, long semilla) throws Exception {
        BufferedImage imagen = new BufferedImage(ancho, alto, BufferedImage.TYPE_INT_RGB);
        java.util.Random azar = new java.util.Random(semilla);

        for (int y = 0; y < alto; y++) {
            for (int x = 0; x < ancho; x++) {
                int r = (x * 255 / Math.max(1, ancho)) + azar.nextInt(40);
                int g = (y * 255 / Math.max(1, alto)) + azar.nextInt(40);
                int b = 120 + azar.nextInt(40);

                r = Math.min(255, Math.max(0, r));
                g = Math.min(255, Math.max(0, g));
                b = Math.min(255, Math.max(0, b));

                imagen.setRGB(x, y, (r << 16) | (g << 8) | b);
            }
        }

        ByteArrayOutputStream salida = new ByteArrayOutputStream();
        ImageIO.write(imagen, "jpg", salida);
        return salida.toByteArray();
    }

    private MockMultipartFile archivo(byte[] datos, String nombre, String tipo) {
        return new MockMultipartFile("archivo", nombre, tipo, datos);
    }

    @Test
    @DisplayName("Sube una foto de movil y la reduce a 1600 px")
    void reduceFotosGrandes() throws Exception {
        // 2400x1600 (3:2): por encima del lado maximo, como una foto de movil.
        byte[] original = foto(2400, 1600, 42L);

        var resultado = imagenService.subir(archivo(original, "IMG_1234.png", "image/png"));

        assertThat(resultado.id()).isNotNull();
        assertThat(resultado.url()).isEqualTo("/api/imagenes/" + resultado.id());

        // El lado mayor queda en 1600 conservando la proporcion 3:2.
        assertThat(resultado.ancho()).isEqualTo(1600);
        assertThat(resultado.alto()).isEqualTo(1067);

        // Y pesa mucho menos que el original sin comprimir.
        assertThat(resultado.tamano()).isLessThan(original.length);
        assertThat(resultado.contentType()).isEqualTo("image/jpeg");
    }

    @Test
    @DisplayName("Una imagen pequena no se amplia")
    void noAmpliaImagenesPequenas() throws Exception {
        var resultado = imagenService.subir(
                archivo(foto(400, 300, 7L), "pequena.png", "image/png"));

        assertThat(resultado.ancho()).isEqualTo(400);
        assertThat(resultado.alto()).isEqualTo(300);
    }

    @Test
    @DisplayName("La misma foto subida dos veces no se duplica")
    void deduplicaPorContenido() throws Exception {
        // Contenido unico por ejecucion: la base de pruebas puede conservar
        // filas de una corrida anterior.
        byte[] datos = foto(800, 600, System.nanoTime());

        var primera = imagenService.subir(archivo(datos, "a.png", "image/png"));
        var segunda = imagenService.subir(archivo(datos, "b.png", "image/png"));

        assertThat(segunda.id()).isEqualTo(primera.id());
        assertThat(segunda.yaExistia()).isTrue();
    }

    @Test
    @DisplayName("Un archivo que no es imagen se rechaza")
    void rechazaArchivosQueNoSonImagen() {
        byte[] texto = "esto no es una imagen".getBytes();

        assertThatThrownBy(() -> imagenService.subir(
                archivo(texto, "virus.jpg", "image/jpeg")))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("FORMATO_NO_ADMITIDO");
    }

    @Test
    @DisplayName("Un archivo vacio se rechaza")
    void rechazaVacio() {
        assertThatThrownBy(() -> imagenService.subir(
                archivo(new byte[0], "vacia.png", "image/png")))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("ARCHIVO_VACIO");
    }

    @Test
    @DisplayName("La imagen guardada se puede recuperar con su tipo")
    void recuperaLaImagen() throws Exception {
        var subida = imagenService.subir(
                archivo(foto(500, 400, 99L), "foto.png", "image/png"));

        var recuperada = imagenService.obtener(subida.id());

        assertThat(recuperada.getContenido()).isNotEmpty();
        assertThat(recuperada.getContentType()).isEqualTo("image/jpeg");
        assertThat(recuperada.getChecksum()).hasSize(64);
    }

    @Test
    @DisplayName("Borrar una imagen inexistente da 404")
    void borrarInexistente() {
        assertThatThrownBy(() -> imagenService.borrar(999_999L))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("IMAGEN_NO_ENCONTRADA");
    }
}
