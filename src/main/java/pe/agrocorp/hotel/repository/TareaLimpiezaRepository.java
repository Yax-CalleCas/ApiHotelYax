package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.TareaLimpieza;

import java.util.List;

public interface TareaLimpiezaRepository extends JpaRepository<TareaLimpieza, Long> {
    List<TareaLimpieza> findByEstadoOrderByPrioridadAscCreadoEnAsc(String estado);
    List<TareaLimpieza> findByAsignadaAAndEstadoNotOrderByPrioridadAsc(Long usuarioId, String estado);
    List<TareaLimpieza> findByHabitacionIdAndEstadoNotOrderByCreadoEnDesc(Long habitacionId, String estado);
}
