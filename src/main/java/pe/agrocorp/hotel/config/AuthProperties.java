package pe.agrocorp.hotel.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "app.auth")
public class AuthProperties {
    private int maxIntentos = 5;
    private long bloqueoNivel1Segundos = 60;
    private long bloqueoNivel2Segundos = 600;
    private int maxNivel = 2;
}
