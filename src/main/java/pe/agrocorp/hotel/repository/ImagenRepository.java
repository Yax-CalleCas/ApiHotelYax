package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Imagen;

import java.util.Optional;

public interface ImagenRepository extends JpaRepository<Imagen, Long> {

    /** Para no guardar dos veces la misma foto (comparacion por contenido). */
    Optional<Imagen> findByChecksum(String checksum);

    boolean existsByChecksum(String checksum);
}
