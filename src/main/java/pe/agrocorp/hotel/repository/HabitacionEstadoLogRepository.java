package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.HabitacionEstadoLog;

import java.util.List;

public interface HabitacionEstadoLogRepository extends JpaRepository<HabitacionEstadoLog, Long> {
    List<HabitacionEstadoLog> findByHabitacionIdOrderByCreadoEnDesc(Long habitacionId);
}
