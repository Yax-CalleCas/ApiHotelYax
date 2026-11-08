package pe.agrocorp.hotel.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

import java.time.OffsetDateTime;

/** Cuenta bloqueada temporalmente (HTTP 429). */
@Getter
public class CuentaBloqueadaException extends BusinessException {

    private final long reintentarEnSegundos;
    private final OffsetDateTime bloqueadoHasta;
    private final int nivel;
    private final String motivo;

    public CuentaBloqueadaException(long reintentarEnSegundos, OffsetDateTime bloqueadoHasta,
                                    int nivel, String motivo) {
        super("Cuenta bloqueada temporalmente. Intenta de nuevo en "
                + reintentarEnSegundos + " segundos.", HttpStatus.TOO_MANY_REQUESTS, motivo);
        this.reintentarEnSegundos = Math.max(1, reintentarEnSegundos);
        this.bloqueadoHasta = bloqueadoHasta;
        this.nivel = nivel;
        this.motivo = motivo;
    }
}
