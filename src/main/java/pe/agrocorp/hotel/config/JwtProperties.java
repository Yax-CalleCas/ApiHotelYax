package pe.agrocorp.hotel.config;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

/**
 * Configuracion del token JWT.
 *
 * No hay valor por defecto en el codigo: en los perfiles {@code cloud} y
 * {@code prod} la propiedad {@code app.jwt.secret} se declara como
 * <code>${JWT_SECRET}</code> sin valor de reserva, de modo que si falta la
 * variable de entorno el arranque falla en lugar de firmar tokens con una
 * clave publica del repositorio.
 */
@Getter
@Setter
@Validated
@ConfigurationProperties(prefix = "app.jwt")
public class JwtProperties {

    /** Clave HMAC. Minimo 256 bits (32 caracteres en UTF-8). */
    @NotBlank
    @Size(min = 32)
    private String secret;

    @Min(60_000)
    private long expirationMs = 86_400_000L;
}
