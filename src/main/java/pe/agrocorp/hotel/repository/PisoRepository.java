package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Piso;

import java.util.List;

public interface PisoRepository extends JpaRepository<Piso, Long> {
    List<Piso> findBySedeIdOrderByNumeroAsc(Long sedeId);
    boolean existsBySedeIdAndNumero(Long sedeId, Integer numero);
    boolean existsBySedeIdAndNumeroAndIdNot(Long sedeId, Integer numero, Long id);
}
