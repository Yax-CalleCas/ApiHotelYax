package pe.agrocorp.hotel.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import pe.agrocorp.hotel.model.Usuario;
import pe.agrocorp.hotel.repository.UsuarioRepository;

import java.io.IOException;

/**
 * Autenticacion por Bearer token.
 *
 * La identidad se resuelve por el claim {@code uid} (id inmutable), no por el
 * email: si un administrador cambia el correo de una cuenta, los tokens
 * antiguos no pueden pasar a apuntar a otra.
 */
@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final String HEADER = "Authorization";
    private static final String PREFIX = "Bearer ";

    private final JwtTokenProvider jwtTokenProvider;
    private final UsuarioRepository usuarioRepository;

    @Override
    protected void doFilterInternal(@NonNull HttpServletRequest request,
                                    @NonNull HttpServletResponse response,
                                    @NonNull FilterChain filterChain)
            throws ServletException, IOException {

        String token = extraer(request);

        if (token != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            try {
                Claims claims = jwtTokenProvider.parsear(token);
                Long uid = claims.get(JwtTokenProvider.CLAIM_UID, Long.class);

                if (uid != null) {
                    Usuario usuario = usuarioRepository.findByIdConRoles(uid).orElse(null);

                    if (usuario != null && Boolean.TRUE.equals(usuario.getActivo())) {
                        UsuarioPrincipal principal = new UsuarioPrincipal(usuario);

                        // Token emitido antes del ultimo cambio de credenciales.
                        Integer versionToken = claims.get(
                                JwtTokenProvider.CLAIM_VERSION, Integer.class);
                        if (!principal.getCredencialesVersion().equals(
                                versionToken == null ? 0 : versionToken)) {
                            SecurityContextHolder.clearContext();
                            filterChain.doFilter(request, response);
                            return;
                        }

                        UsernamePasswordAuthenticationToken authentication =
                                new UsernamePasswordAuthenticationToken(
                                        principal, null, principal.getAuthorities());
                        authentication.setDetails(
                                new WebAuthenticationDetailsSource().buildDetails(request));
                        SecurityContextHolder.getContext().setAuthentication(authentication);
                    }
                }
            } catch (JwtException | IllegalArgumentException ex) {
                SecurityContextHolder.clearContext();
            }
        }

        filterChain.doFilter(request, response);
    }

    private String extraer(HttpServletRequest request) {
        String header = request.getHeader(HEADER);
        if (header != null && header.startsWith(PREFIX)) {
            String token = header.substring(PREFIX.length()).trim();
            return token.isEmpty() ? null : token;
        }
        return null;
    }
}
