package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Estadia;

import java.util.List;
import java.util.Optional;

public interface EstadiaRepository extends JpaRepository<Estadia, Long> {

    Optional<Estadia> findByReservaHabitacionId(Long reservaHabitacionId);

    List<Estadia> findByHabitacionIdAndEstado(Long habitacionId, String estado);

    Optional<Estadia> findFirstByReservaHabitacionReservaIdAndEstado(Long reservaId, String estado);

    /**
     * Estadía ACTIVA del usuario autenticado.
     *
     * Un usuario puede tener varias reservas, pero solo una estadía en curso a
     * la vez (lo garantiza la restricción de exclusión de estadia_huespedes).
     */
    @org.springframework.data.jpa.repository.Query("""
            SELECT DISTINCT e FROM Estadia e
            LEFT JOIN FETCH e.huespedes eh
            LEFT JOIN FETCH eh.huesped h
            LEFT JOIN FETCH e.habitacion
            LEFT JOIN FETCH e.reservaHabitacion rh
            LEFT JOIN FETCH rh.reserva r
            WHERE e.estado = 'ACTIVA'
              AND (h.usuario.id = :usuarioId OR r.huespedTitular.usuario.id = :usuarioId)
            """)
    Optional<Estadia> findFirstActivaPorUsuario(
            @org.springframework.data.repository.query.Param("usuarioId") Long usuarioId);
}
