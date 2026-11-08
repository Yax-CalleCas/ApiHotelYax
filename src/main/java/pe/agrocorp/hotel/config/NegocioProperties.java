package pe.agrocorp.hotel.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

import java.math.BigDecimal;

/** Parametros de negocio del hotel. */
@Getter
@Setter
@ConfigurationProperties(prefix = "app.negocio")
public class NegocioProperties {

    /** Porcentaje del total exigido como deposito al reservar. */
    private BigDecimal depositoPorcentaje = new BigDecimal("50");

    /** Minutos que una reserva PENDIENTE bloquea inventario antes de expirar. */
    private long reservaExpiracionMinutos = 30;
}
