package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.PoliticaCancelacion;

import java.util.List;
import java.util.Optional;

public interface PoliticaCancelacionRepository extends JpaRepository<PoliticaCancelacion, Long> {
    List<PoliticaCancelacion> findByActivoTrueOrderByNombreAsc();
    Optional<PoliticaCancelacion> findFirstByActivoTrueOrderByIdAsc();
}
