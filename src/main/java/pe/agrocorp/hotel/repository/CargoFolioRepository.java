package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.CargoFolio;

import java.util.List;

public interface CargoFolioRepository extends JpaRepository<CargoFolio, Long> {
    List<CargoFolio> findByFolioIdOrderByFechaCargoAscIdAsc(Long folioId);
    List<CargoFolio> findByFolioIdAndAnuladoFalseOrderByFechaCargoAsc(Long folioId);
}
