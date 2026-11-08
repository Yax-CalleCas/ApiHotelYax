package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.DispositivoPush;

import java.util.List;
import java.util.Optional;

public interface DispositivoPushRepository extends JpaRepository<DispositivoPush, Long> {
    Optional<DispositivoPush> findByToken(String token);
    List<DispositivoPush> findByUsuarioIdAndActivoTrue(Long usuarioId);
}
