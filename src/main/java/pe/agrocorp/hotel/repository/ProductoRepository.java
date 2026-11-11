package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import pe.agrocorp.hotel.model.Producto;

import java.util.List;
import java.util.Optional;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

    List<Producto> findByActivoTrueOrderByCategoriaAscNombreAsc();

    List<Producto> findByActivoTrueAndCategoriaOrderByNombreAsc(String categoria);

    List<Producto> findAllByOrderByCategoriaAscNombreAsc();

    Optional<Producto> findByNombreIgnoreCase(String nombre);

    boolean existsByNombreIgnoreCase(String nombre);
}
