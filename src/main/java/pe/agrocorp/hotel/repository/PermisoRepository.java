package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Permiso;

import java.util.List;
import java.util.Optional;

public interface PermisoRepository extends JpaRepository<Permiso, Long> {
    Optional<Permiso> findByCodigo(String codigo);
    List<Permiso> findAllByOrderByModuloAscCodigoAsc();
    List<Permiso> findByCodigoIn(List<String> codigos);
}
