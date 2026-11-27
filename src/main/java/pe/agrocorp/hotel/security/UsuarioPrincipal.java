package pe.agrocorp.hotel.security;

import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import pe.agrocorp.hotel.model.Permiso;
import pe.agrocorp.hotel.model.Rol;
import pe.agrocorp.hotel.model.Usuario;

import java.util.Collection;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/** Adaptador de Usuario a UserDetails con roles y permisos. */
@Getter
public class UsuarioPrincipal implements UserDetails {

    private final Long id;
    private final String nombre;
    private final String email;
    private final String password;
    private final Set<String> roles;
    private final Set<String> permisos;
    private final boolean activo;
    /** Version de credenciales; se compara con el claim {@code ver} del JWT. */
    private final Integer credencialesVersion;

    public UsuarioPrincipal(Usuario usuario) {
        this.id = usuario.getId();
        this.nombre = usuario.getNombre();
        this.email = usuario.getEmail();
        this.password = usuario.getPassword();
        this.roles = usuario.getRoles().stream()
                .map(Rol::getNombre)
                .map(String::toUpperCase)
                .collect(Collectors.toSet());
        this.permisos = usuario.getRoles().stream()
                .flatMap(r -> r.getPermisos().stream())
                .map(Permiso::getCodigo)
                .collect(Collectors.toSet());
        this.activo = Boolean.TRUE.equals(usuario.getActivo());
        this.credencialesVersion = usuario.getCredencialesVersion() != null
                ? usuario.getCredencialesVersion()
                : 0;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        List<GrantedAuthority> autoridades = roles.stream()
                .map(r -> (GrantedAuthority) new SimpleGrantedAuthority("ROLE_" + r))
                .collect(Collectors.toList());

        permisos.forEach(p -> autoridades.add(new SimpleGrantedAuthority(p)));
        return autoridades;
    }

    public String rolPrincipal() {
        return roles.stream().sorted().findFirst().orElse("CLIENTE");
    }

    @Override public String getUsername() { return email; }
    @Override public String getPassword() { return password; }
    @Override public boolean isAccountNonExpired() { return true; }
    @Override public boolean isAccountNonLocked() { return true; }
    @Override public boolean isCredentialsNonExpired() { return true; }
    @Override public boolean isEnabled() { return activo; }
}
