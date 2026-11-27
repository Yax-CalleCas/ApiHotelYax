package pe.agrocorp.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.agrocorp.hotel.model.Usuario;

import java.util.List;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    java.util.Optional<Usuario> findByProveedorAndProveedorId(String proveedor, String proveedorId);

    List<Usuario> findAllByOrderByNombreAsc();

    @org.springframework.data.jpa.repository.Query("""
            SELECT DISTINCT u FROM Usuario u
            LEFT JOIN FETCH u.roles r
            LEFT JOIN FETCH r.permisos
            WHERE LOWER(u.email) = LOWER(:email)
            """)
    Optional<Usuario> findByEmailConRoles(
            @org.springframework.data.repository.query.Param("email") String email);

    @org.springframework.data.jpa.repository.Query("""
            SELECT DISTINCT u FROM Usuario u
            LEFT JOIN FETCH u.roles r
            LEFT JOIN FETCH r.permisos
            WHERE u.id = :id
            """)
    Optional<Usuario> findByIdConRoles(
            @org.springframework.data.repository.query.Param("id") Long id);

    @org.springframework.data.jpa.repository.Lock(jakarta.persistence.LockModeType.PESSIMISTIC_WRITE)
    @org.springframework.data.jpa.repository.Query("""
            SELECT u FROM Usuario u WHERE LOWER(u.email) = LOWER(:email)
            """)
    Optional<Usuario> findByEmailForUpdate(
            @org.springframework.data.repository.query.Param("email") String email);
}
