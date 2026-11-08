package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Pago;

import java.util.List;
import java.util.Optional;

public interface PagoRepository extends JpaRepository<Pago, Long> {

    Optional<Pago> findByIdempotencyKey(String key);

    Optional<Pago> findByCodigoOperacionIgnoreCase(String codigo);

    List<Pago> findByFolioIdOrderByCreadoEnDesc(Long folioId);

    List<Pago> findByEstadoOrderByCreadoEnAsc(String estado);

    List<Pago> findByFolioReservaIdAndEstado(Long reservaId, String estado);

    boolean existsByFolioReservaIdAndTipoAndEstado(Long reservaId, String tipo, String estado);
}
