package pe.agrocorp.hotel.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;
import pe.agrocorp.hotel.config.JwtProperties;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.Set;

@Slf4j
@Component
public class JwtTokenProvider {

    /** Claims propios: identidad por id y version de credenciales. */
    public static final String CLAIM_UID = "uid";
    public static final String CLAIM_ROL = "rol";
    public static final String CLAIM_VERSION = "ver";

    /**
     * Secretos que aparecen en el repositorio o en la documentacion. Si alguno
     * se usa con los perfiles de despliegue, el contexto no arranca.
     */
    private static final Set<String> SECRETOS_DE_DESARROLLO = Set.of(
            "clave-de-desarrollo-para-hotel-agrocorp-2026-32chars");

    private static final Set<String> PERFILES_DESPLIEGUE = Set.of("cloud", "prod");

    private final SecretKey secretKey;
    private final long expirationMs;

    public JwtTokenProvider(JwtProperties properties, Environment environment) {
        String secreto = properties.getSecret();

        boolean esDespliegue = java.util.Arrays.stream(environment.getActiveProfiles())
                .anyMatch(PERFILES_DESPLIEGUE::contains);

        if (esDespliegue && SECRETOS_DE_DESARROLLO.contains(secreto)) {
            throw new IllegalStateException(
                    "app.jwt.secret tiene un valor de desarrollo publico. "
                            + "Define JWT_SECRET con una clave aleatoria de al menos 32 caracteres.");
        }

        if (secreto == null || secreto.getBytes(StandardCharsets.UTF_8).length < 32) {
            throw new IllegalStateException(
                    "app.jwt.secret debe tener al menos 32 caracteres (256 bits)");
        }

        this.secretKey = Keys.hmacShaKeyFor(secreto.getBytes(StandardCharsets.UTF_8));
        this.expirationMs = properties.getExpirationMs();
    }

    /**
     * Token de acceso.
     *
     * El sujeto ({@code sub}) es el email solo como dato informativo; la
     * identidad se resuelve con {@code uid}. El claim {@code ver} permite
     * invalidar todos los tokens de un usuario cuando cambia su contrasena,
     * se desactiva la cuenta o se cierra sesion explicitamente.
     */
    public String generarToken(UsuarioPrincipal principal) {
        Date ahora = new Date();
        Date expiracion = new Date(ahora.getTime() + expirationMs);

        return Jwts.builder()
                .subject(principal.getUsername())
                .claim(CLAIM_UID, principal.getId())
                .claim(CLAIM_VERSION, principal.getCredencialesVersion())
                .claim(CLAIM_ROL, principal.rolPrincipal())
                .issuedAt(ahora)
                .expiration(expiracion)
                .signWith(secretKey)
                .compact();
    }

    public Claims parsear(String token) {
        return Jwts.parser().verifyWith(secretKey).build()
                .parseSignedClaims(token).getPayload();
    }

    public boolean esValido(String token) {
        try {
            parsear(token);
            return true;
        } catch (JwtException | IllegalArgumentException ex) {
            return false;
        }
    }

    public long getExpirationMs() {
        return expirationMs;
    }
}
