package pe.agrocorp.hotel.repository;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pe.agrocorp.hotel.model.Folio;

import java.util.Optional;

public interface FolioRepository extends JpaRepository<Folio, Long> {

    Optional<Folio> findByReservaId(Long reservaId);

    /**
     * Mutex monetario de la reserva.
     *
     * El folio es el agregado que contiene cargos y pagos, y el trigger
     * {@code recalcular_saldo_folio} ya serializa sobre su fila. Bloquearlo
     * aqui por delante convierte "leer saldos y decidir" en una seccion
     * critica: dos pagos concurrentes de la misma reserva ya no pueden pasar
     * los dos la validacion de saldo.
     */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT f FROM Folio f WHERE f.reserva.id = :reservaId")
    Optional<Folio> findByReservaIdForUpdate(@Param("reservaId") Long reservaId);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT f FROM Folio f WHERE f.id = :id")
    Optional<Folio> findByIdForUpdate(@Param("id") Long id);
}
