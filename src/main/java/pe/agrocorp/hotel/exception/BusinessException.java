package pe.agrocorp.hotel.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

/** Error de negocio controlado con status HTTP y motivo estable. */
@Getter
public class BusinessException extends RuntimeException {

    private final HttpStatus status;
    private final String motivo;

    public BusinessException(String message, HttpStatus status) {
        this(message, status, null);
    }

    public BusinessException(String message, HttpStatus status, String motivo) {
        super(message);
        this.status = status;
        this.motivo = motivo;
    }

    public BusinessException(String message) {
        this(message, HttpStatus.BAD_REQUEST, null);
    }
}
