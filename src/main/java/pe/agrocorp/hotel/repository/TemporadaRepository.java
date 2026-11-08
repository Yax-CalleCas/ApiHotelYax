package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Temporada;

import java.util.List;

public interface TemporadaRepository extends JpaRepository<Temporada, Long> {
    List<Temporada> findBySedeIdOrderByPrioridadDescFechaInicioAsc(Long sedeId);
    List<Temporada> findBySedeIdAndActivoTrueOrderByPrioridadDesc(Long sedeId);
}
