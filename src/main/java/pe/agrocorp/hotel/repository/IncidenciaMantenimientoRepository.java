package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.IncidenciaMantenimiento;

import java.util.List;

public interface IncidenciaMantenimientoRepository extends JpaRepository<IncidenciaMantenimiento, Long> {
    List<IncidenciaMantenimiento> findByEstadoOrderByPrioridadDescCreadoEnAsc(String estado);
    List<IncidenciaMantenimiento> findByHabitacionIdOrderByCreadoEnDesc(Long habitacionId);
}
