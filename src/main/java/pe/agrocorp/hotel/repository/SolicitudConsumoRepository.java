package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import pe.agrocorp.hotel.model.SolicitudConsumo;

import java.util.List;
import java.util.Optional;

public interface SolicitudConsumoRepository extends JpaRepository<SolicitudConsumo, Long> {

    @Query("""
            SELECT DISTINCT s FROM SolicitudConsumo s
            LEFT JOIN FETCH s.items i
            LEFT JOIN FETCH i.producto
            WHERE s.creadoPor = :usuarioId
            ORDER BY s.creadoEn DESC
            """)
    List<SolicitudConsumo> findByCreadoPor(@org.springframework.data.repository.query.Param("usuarioId")
                                           Long usuarioId);

    @Query("""
            SELECT DISTINCT s FROM SolicitudConsumo s
            LEFT JOIN FETCH s.items i
            LEFT JOIN FETCH i.producto
            LEFT JOIN FETCH s.habitacion
            LEFT JOIN FETCH s.huesped
            WHERE s.estado = :estado
            ORDER BY s.creadoEn ASC
            """)
    List<SolicitudConsumo> findByEstadoConDetalle(
            @org.springframework.data.repository.query.Param("estado") String estado);

    @Query("""
            SELECT DISTINCT s FROM SolicitudConsumo s
            LEFT JOIN FETCH s.items i
            LEFT JOIN FETCH i.producto
            LEFT JOIN FETCH s.habitacion
            LEFT JOIN FETCH s.huesped
            WHERE s.id = :id
            """)
    Optional<SolicitudConsumo> findByIdConDetalle(
            @org.springframework.data.repository.query.Param("id") Long id);

    @Query("SELECT MAX(s.id) FROM SolicitudConsumo s")
    Long ultimoSecuencial();

    List<SolicitudConsumo> findByEstadiaIdOrderByCreadoEnDesc(Long estadiaId);
}
