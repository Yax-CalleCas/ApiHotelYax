package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pe.agrocorp.hotel.model.Resena;

import java.util.List;
import java.util.Optional;

public interface ResenaRepository extends JpaRepository<Resena, Long> {

    Optional<Resena> findByReservaId(Long reservaId);

    boolean existsByReservaId(Long reservaId);

    /** Reseñas publicadas para la portada, las más recientes primero. */
    @Query("""
            SELECT r FROM Resena r
            JOIN FETCH r.sede
            WHERE r.visible = true
              AND (:sedeId IS NULL OR r.sede.id = :sedeId)
            ORDER BY r.creadoEn DESC
            """)
    List<Resena> publicadas(@Param("sedeId") Long sedeId);

    /** Reseñas del huésped autenticado (para saber si ya opinó). */
    @Query("""
            SELECT r FROM Resena r
            WHERE r.reserva.huespedTitular.usuario.id = :usuarioId
            ORDER BY r.creadoEn DESC
            """)
    List<Resena> delUsuario(@Param("usuarioId") Long usuarioId);

    /**
     * Media y total de estrellas.
     *
     * Se devuelve una proyección con tipo en lugar de `Object[]`: Hibernate
     * envuelve los agregados y un cast directo a Number falla o llega vacío
     * según la versión, así que se declara el contrato explícitamente.
     */
    @Query("""
            SELECT COALESCE(AVG(r.estrellas), 0) AS promedio, COUNT(r) AS total
            FROM Resena r
            WHERE r.visible = true
              AND (:sedeId IS NULL OR r.sede.id = :sedeId)
            """)
    PromedioResenas promedio(@Param("sedeId") Long sedeId);

    /** Proyección de los agregados. */
    interface PromedioResenas {
        Double getPromedio();

        Long getTotal();
    }
}
