package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.IntentoLogin;

import java.time.OffsetDateTime;

public interface IntentoLoginRepository extends JpaRepository<IntentoLogin, Long> {
    long countByIpAndExitoFalseAndCreadoEnAfter(String ip, OffsetDateTime desde);
    long countByIpAndCreadoEnAfter(String ip, OffsetDateTime desde);
}
