package pe.agrocorp.hotel.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "app.jwt")
public class JwtProperties {
    private String secret = "clave-de-desarrollo-para-hotel-agrocorp-2026-32chars";
    private long expirationMs = 86_400_000L;
}
