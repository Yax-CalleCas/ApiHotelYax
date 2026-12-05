package pe.agrocorp.hotel.repository;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pe.agrocorp.hotel.model.Pago;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface PagoRepository extends JpaRepository<Pago, Long> {

    Optional<Pago> findByIdempotencyKey(String key);

    Optional<Pago> findByCodigoOperacionIgnoreCase(String codigo);

    List<Pago> findByFolioIdOrderByCreadoEnDesc(Long folioId);

    List<Pago> findByEstadoInOrderByCreadoEnAsc(Collection<String> estados);

    List<Pago> findByFolioReservaIdAndEstado(Long reservaId, String estado);

    boolean existsByFolioReservaIdAndTipoAndEstado(Long reservaId, String tipo, String estado);

    /** Pagos de la reserva en cualquiera de los estados indicados. */
    List<Pago> findByFolioReservaIdAndEstadoIn(Long reservaId, Collection<String> estados);

    /** Ultimo pago de la reserva en estado abierto (PENDIENTE/EN_VERIFICACION). */
    Optional<Pago> findFirstByFolioReservaIdAndEstadoInOrderByCreadoEnDesc(
            Long reservaId, Collection<String> estados);

    /** Ultimo pago abierto de un tipo concreto (el QR solo reutiliza depositos). */
    Optional<Pago> findFirstByFolioReservaIdAndTipoAndEstadoInOrderByCreadoEnDesc(
            Long reservaId, String tipo, Collection<String> estados);

    /**
     * Lock pesimista para aprobar o rechazar un pago.
     *
     * Dos recepcionistas pulsando "Aprobar" a la vez deben serializarse: el
     * segundo ve el pago ya COMPLETADO y no vuelve a mover el saldo ni a
     * confirmar la reserva dos veces.
     */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT p FROM Pago p JOIN FETCH p.folio WHERE p.id = :id")
    Optional<Pago> findByIdForUpdate(@Param("id") Long id);

    /**
     * Reserva a la que pertenece un pago, sin bloquear nada.
     *
     * Se usa para resolver el orden de bloqueo global (reserva -> folio ->
     * pago) cuando la operacion arranca desde un {@code pagoId}.
     */
    @Query("SELECT p.folio.reserva.id FROM Pago p WHERE p.id = :id")
    Optional<Long> findReservaIdPorPagoId(@Param("id") Long id);

    @Query("SELECT p.folio.id FROM Pago p WHERE p.id = :id")
    Optional<Long> findFolioIdPorPagoId(@Param("id") Long id);

    /** Numero de intentos de un tipo de pago en la reserva (sufijo de idempotencia). */
    long countByFolioReservaIdAndTipo(Long reservaId, String tipo);

    /**
     * Reservas del listado que ya tienen un deposito aprobado.
     * Evita una consulta por reserva al pintar la lista del cliente.
     */
    @Query("""
            SELECT DISTINCT p.folio.reserva.id FROM Pago p
            WHERE p.folio.reserva.id IN :reservaIds
              AND p.tipo = :tipo
              AND p.estado = 'COMPLETADO'
            """)
    List<Long> reservasConPagoCompletado(@Param("reservaIds") Collection<Long> reservaIds,
                                        @Param("tipo") String tipo);

    /** Reservas del listado con un pago esperando validacion. */
    @Query("""
            SELECT DISTINCT p.folio.reserva.id FROM Pago p
            WHERE p.folio.reserva.id IN :reservaIds
              AND p.estado IN :estados
            """)
    List<Long> reservasConPagoEnRevision(@Param("reservaIds") Collection<Long> reservaIds,
                                        @Param("estados") Collection<String> estados);
}
