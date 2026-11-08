package pe.agrocorp.hotel.repository;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pe.agrocorp.hotel.model.Habitacion;

import java.util.List;
import java.util.Optional;

public interface HabitacionRepository extends JpaRepository<Habitacion, Long> {

    @Query("""
            SELECT h FROM Habitacion h
            JOIN FETCH h.categoria
            JOIN FETCH h.piso
            WHERE h.sede.id = :sedeId AND h.activo = true
            ORDER BY h.numero
            """)
    List<Habitacion> listarPorSede(@Param("sedeId") Long sedeId);

    @Query("""
            SELECT h FROM Habitacion h
            JOIN FETCH h.categoria
            JOIN FETCH h.piso
            WHERE h.sede.id = :sedeId AND h.estado = :estado AND h.activo = true
            ORDER BY h.numero
            """)
    List<Habitacion> listarPorSedeYEstado(@Param("sedeId") Long sedeId,
                                          @Param("estado") String estado);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT h FROM Habitacion h WHERE h.id = :id")
    Optional<Habitacion> findByIdForUpdate(@Param("id") Long id);

    boolean existsBySedeIdAndNumeroIgnoreCase(Long sedeId, String numero);

    boolean existsBySedeIdAndNumeroIgnoreCaseAndIdNot(Long sedeId, String numero, Long id);

    long countBySedeIdAndEstado(Long sedeId, String estado);

    long countBySedeIdAndActivoTrue(Long sedeId);

    /**
     * Habitaciones libres de una categoria en un rango de fechas.
     * El rango semiabierto [) permite entrada el dia de salida de otro huesped.
     */
    @Query("""
            SELECT h FROM Habitacion h
            WHERE h.categoria.id = :categoriaId
              AND h.activo = true
              AND h.estado <> 'FUERA_SERVICIO'
              AND NOT EXISTS (
                  SELECT 1 FROM ReservaHabitacion rh
                  WHERE rh.habitacion = h
                    AND rh.estado = 'ACTIVA'
                    AND rh.checkIn < :checkOut
                    AND rh.checkOut > :checkIn
              )
            ORDER BY h.numero
            """)
    List<Habitacion> disponibles(@Param("categoriaId") Long categoriaId,
                                 @Param("checkIn") java.time.LocalDate checkIn,
                                 @Param("checkOut") java.time.LocalDate checkOut);
}
