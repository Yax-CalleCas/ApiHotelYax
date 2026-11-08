package pe.agrocorp.hotel.security;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import pe.agrocorp.hotel.exception.BusinessException;
import org.springframework.http.HttpStatus;

import java.util.Set;
import java.util.stream.Collectors;

/** Acceso al usuario autenticado y a sus permisos. */
public final class SecurityUtils {

    private SecurityUtils() {
    }

    public static UsuarioPrincipal actual() {
        var auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof UsuarioPrincipal principal) {
            return principal;
        }
        return null;
    }

    public static Long id() {
        UsuarioPrincipal p = actual();
        return p != null ? p.getId() : null;
    }

    public static String rol() {
        UsuarioPrincipal p = actual();
        return p != null ? p.rolPrincipal() : null;
    }

    public static Set<String> permisos() {
        UsuarioPrincipal p = actual();
        if (p == null) {
            return Set.of();
        }
        return p.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .filter(a -> !a.startsWith("ROLE_"))
                .collect(Collectors.toSet());
    }

    public static boolean tiene(String permiso) {
        return permisos().contains(permiso);
    }

    public static boolean esAdmin() {
        UsuarioPrincipal p = actual();
        return p != null && p.getRoles().contains("ADMIN");
    }

    public static boolean esCliente() {
        UsuarioPrincipal p = actual();
        return p != null && p.getRoles().contains("CLIENTE")
                && !p.getRoles().contains("ADMIN")
                && !p.getRoles().contains("RECEPCIONISTA");
    }

    public static Long requerirId() {
        Long id = id();
        if (id == null) {
            throw new BusinessException("No hay usuario autenticado",
                    HttpStatus.UNAUTHORIZED, "NO_AUTENTICADO");
        }
        return id;
    }

    public static void requerirPermiso(String permiso) {
        if (!tiene(permiso)) {
            throw new BusinessException("No tiene el permiso: " + permiso,
                    HttpStatus.FORBIDDEN, "SIN_PERMISOS");
        }
    }
}
