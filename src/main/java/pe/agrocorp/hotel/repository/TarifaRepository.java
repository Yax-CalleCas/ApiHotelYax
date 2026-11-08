package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Tarifa;

import java.util.List;
import java.util.Optional;

public interface TarifaRepository extends JpaRepository<Tarifa, Long> {
    List<Tarifa> findByCategoriaIdOrderByTemporadaPrioridadDesc(Long categoriaId);
    Optional<Tarifa> findByCategoriaIdAndTemporadaId(Long categoriaId, Long temporadaId);
}
