package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pe.agrocorp.hotel.model.ReservaHabitacion;

import java.util.List;

public interface ReservaHabitacionRepository extends JpaRepository<ReservaHabitacion, Long> {

    @Query("""
            SELECT rh FROM ReservaHabitacion rh
            JOIN FETCH rh.categoria
            LEFT JOIN FETCH rh.habitacion
            WHERE rh.reserva.id = :reservaId AND rh.estado = 'ACTIVA'
            """)
    List<ReservaHabitacion> activasDeReserva(@Param("reservaId") Long reservaId);

    @Query("""
            SELECT rh FROM ReservaHabitacion rh
            WHERE rh.habitacion.id = :habitacionId
              AND rh.estado = 'ACTIVA'
            """)
    List<ReservaHabitacion> activasDeHabitacion(@Param("habitacionId") Long habitacionId);
}
