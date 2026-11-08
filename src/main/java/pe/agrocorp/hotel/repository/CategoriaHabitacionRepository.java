package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.CategoriaHabitacion;

import java.util.List;

public interface CategoriaHabitacionRepository extends JpaRepository<CategoriaHabitacion, Long> {
    List<CategoriaHabitacion> findBySedeIdOrderByNombreAsc(Long sedeId);
    List<CategoriaHabitacion> findBySedeIdAndActivoTrueOrderByNombreAsc(Long sedeId);
    boolean existsBySedeIdAndNombreIgnoreCase(Long sedeId, String nombre);
    boolean existsBySedeIdAndNombreIgnoreCaseAndIdNot(Long sedeId, String nombre, Long id);
}
