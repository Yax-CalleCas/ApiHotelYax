package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Estadia;

import java.util.List;
import java.util.Optional;

public interface EstadiaRepository extends JpaRepository<Estadia, Long> {

    Optional<Estadia> findByReservaHabitacionId(Long reservaHabitacionId);

    List<Estadia> findByHabitacionIdAndEstado(Long habitacionId, String estado);

    Optional<Estadia> findFirstByReservaHabitacionReservaIdAndEstado(Long reservaId, String estado);
}
