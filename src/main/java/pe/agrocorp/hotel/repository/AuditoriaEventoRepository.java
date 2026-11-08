package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.AuditoriaEvento;

import java.util.List;

public interface AuditoriaEventoRepository extends JpaRepository<AuditoriaEvento, Long> {
    List<AuditoriaEvento> findByEntidadAndEntidadIdOrderByCreadoEnDesc(String entidad, Long entidadId);
    List<AuditoriaEvento> findTop200ByOrderByCreadoEnDesc();
}
