package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Huesped;

import java.util.List;
import java.util.Optional;

public interface HuespedRepository extends JpaRepository<Huesped, Long> {
    Optional<Huesped> findByUsuarioId(Long usuarioId);
    Optional<Huesped> findByTipoDocumentoAndNumeroDocumento(String tipo, String numero);
    List<Huesped> findByActivoTrueOrderByApellidosAsc();
    List<Huesped> findByApellidosContainingIgnoreCaseOrNombresContainingIgnoreCase(
            String apellidos, String nombres);
}
