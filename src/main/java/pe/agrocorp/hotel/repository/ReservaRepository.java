package pe.agrocorp.hotel.repository;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pe.agrocorp.hotel.model.Reserva;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;

public interface ReservaRepository extends JpaRepository<Reserva, Long> {

    @Query("""
            SELECT DISTINCT r FROM Reserva r
            JOIN FETCH r.huespedTitular
            JOIN FETCH r.sede
            LEFT JOIN FETCH r.lineas l
            LEFT JOIN FETCH l.categoria
            LEFT JOIN FETCH l.habitacion
            WHERE r.id = :id
            """)
    Optional<Reserva> findByIdCompleta(@Param("id") Long id);

    @Query("""
            SELECT DISTINCT r FROM Reserva r
            JOIN FETCH r.huespedTitular
            LEFT JOIN FETCH r.lineas l
            LEFT JOIN FETCH l.habitacion
            WHERE r.codigo = :codigo
            """)
    Optional<Reserva> findByCodigoCompleta(@Param("codigo") String codigo);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT r FROM Reserva r WHERE r.id = :id")
    Optional<Reserva> findByIdForUpdate(@Param("id") Long id);

    @Query("""
            SELECT r FROM Reserva r
            JOIN FETCH r.huespedTitular
            WHERE r.sede.id = :sedeId
              AND (:estado IS NULL OR r.estado = :estado)
              AND r.checkIn >= :desde
              AND r.checkIn <= :hasta
            ORDER BY r.checkIn DESC
            """)
    List<Reserva> buscar(@Param("sedeId") Long sedeId,
                         @Param("estado") String estado,
                         @Param("desde") LocalDate desde,
                         @Param("hasta") LocalDate hasta);

    /**
     * Variante para "salidas del dia": filtra por fecha de salida exacta.
     *
     * Se declara como consulta aparte en vez de anadir
     * `AND (:checkOut IS NULL OR ...)` al metodo anterior: con Hibernate 6 un
     * parametro nulo dentro de un `IS NULL` obliga a inferir el tipo y es una
     * fuente clasica de fallos en runtime. Aqui el rango solo acota por
     * entrada y la salida se compara directamente.
     */
    @Query("""
            SELECT r FROM Reserva r
            JOIN FETCH r.huespedTitular
            WHERE r.sede.id = :sedeId
              AND (:estado IS NULL OR r.estado = :estado)
              AND r.checkIn >= :desde
              AND r.checkIn <= :hasta
              AND r.checkOut = :checkOut
            ORDER BY r.checkIn DESC
            """)
    List<Reserva> buscarPorCheckOut(@Param("sedeId") Long sedeId,
                                    @Param("estado") String estado,
                                    @Param("desde") LocalDate desde,
                                    @Param("hasta") LocalDate hasta,
                                    @Param("checkOut") LocalDate checkOut);

    @Query("""
            SELECT r FROM Reserva r
            JOIN FETCH r.huespedTitular h
            JOIN FETCH r.sede
            WHERE h.usuario.id = :usuarioId
            ORDER BY r.checkIn DESC
            """)
    List<Reserva> findByUsuarioCliente(@Param("usuarioId") Long usuarioId);

    /** Llegadas del dia para el tablero de recepcion. */
    @Query("""
            SELECT r FROM Reserva r
            JOIN FETCH r.huespedTitular
            LEFT JOIN FETCH r.lineas l
            LEFT JOIN FETCH l.habitacion
            WHERE r.sede.id = :sedeId
              AND r.estado = 'CONFIRMADA'
              AND r.checkIn = :fecha
            ORDER BY r.codigo
            """)
    List<Reserva> llegadasDelDia(@Param("sedeId") Long sedeId, @Param("fecha") LocalDate fecha);

    /** Salidas del dia: reservas en curso cuya ultima noche termina hoy. */
    @Query("""
            SELECT r FROM Reserva r
            JOIN FETCH r.huespedTitular
            LEFT JOIN FETCH r.lineas l
            LEFT JOIN FETCH l.habitacion
            WHERE r.sede.id = :sedeId
              AND r.estado = 'EN_CURSO'
              AND r.checkOut = :fecha
            ORDER BY r.codigo
            """)
    List<Reserva> salidasDelDia(@Param("sedeId") Long sedeId, @Param("fecha") LocalDate fecha);

    /** Reservas PENDIENTES cuyo plazo de deposito vencio. */
    @Query("""
            SELECT r FROM Reserva r
            WHERE r.estado = 'PENDIENTE'
              AND r.expiraEn IS NOT NULL
              AND r.expiraEn < :ahora
            """)
    List<Reserva> pendientesVencidas(@Param("ahora") OffsetDateTime ahora);

    /**
     * Ultimo secuencial de reservas cuyo codigo respeta el formato
     * RES-YYYY-NNNNN. Se filtra por patron para que codigos de prueba u otros
     * formatos no rompan el cast.
     */
    @Query(value = """
            SELECT COALESCE(MAX(CAST(SPLIT_PART(codigo, '-', 3) AS integer)), 0)
            FROM reservas
            WHERE codigo ~ '^RES-[0-9]{4}-[0-9]+$'
            """, nativeQuery = true)
    Integer ultimoSecuencial();
}
