package pe.agrocorp.hotel.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import pe.agrocorp.hotel.dto.ImagenDtos.ImagenDto;
import pe.agrocorp.hotel.model.Imagen;
import pe.agrocorp.hotel.service.ImagenService;

import java.time.Duration;

/**
 * Imagenes del catalogo.
 *
 * La lectura es publica a proposito: una etiqueta {@code <img src>} del
 * navegador o de la app no envia el token, asi que exigir sesion dejaria las
 * fotos en blanco. El contenido no es sensible (fotos de habitaciones).
 *
 * La escritura si exige rol: solo ADMIN y RECEPCIONISTA suben o borran.
 */
@RestController
@RequestMapping("/api/imagenes")
@RequiredArgsConstructor
public class ImagenController {

    private final ImagenService imagenService;

    /** Sirve el binario. Cacheado en el cliente por ser inmutable. */
    @GetMapping("/{id}")
    public ResponseEntity<byte[]> ver(@PathVariable Long id) {
        Imagen imagen = imagenService.obtener(id);

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(imagen.getContentType()))
                .contentLength(imagen.getContenido().length)
                // La URL cambia si cambia la imagen (cada subida es un id
                // nuevo), asi que se puede cachear de forma agresiva.
                .cacheControl(CacheControl.maxAge(Duration.ofDays(30)).cachePublic())
                .header(HttpHeaders.ETAG, "\"" + imagen.getChecksum() + "\"")
                .body(imagen.getContenido());
    }

    /** Sube una foto. Devuelve la URL para guardarla en el recurso. */
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN','RECEPCIONISTA','GERENTE')")
    public ResponseEntity<ImagenDto> subir(@RequestPart("archivo") MultipartFile archivo) {
        ImagenDto imagen = imagenService.subir(archivo);

        // 200 si ya existia (deduplicada), 201 si es nueva.
        return ResponseEntity.status(imagen.yaExistia()
                        ? HttpStatus.OK : HttpStatus.CREATED)
                .body(imagen);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<Void> borrar(@PathVariable Long id) {
        imagenService.borrar(id);
        return ResponseEntity.noContent().build();
    }
}
