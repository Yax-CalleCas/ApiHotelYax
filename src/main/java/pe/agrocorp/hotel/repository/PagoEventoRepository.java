package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.PagoEvento;

import java.util.List;

public interface PagoEventoRepository extends JpaRepository<PagoEvento, Long> {
    List<PagoEvento> findByPagoIdOrderByCreadoEnAsc(Long pagoId);
}
