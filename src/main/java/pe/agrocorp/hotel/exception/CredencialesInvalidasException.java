package pe.agrocorp.hotel.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

/** Credenciales invalidas con intentos restantes (HTTP 401). */
@Getter
public class CredencialesInvalidasException extends BusinessException {

    private final int intentosRestantes;

    public CredencialesInvalidasException(String mensaje, int intentosRestantes) {
        super(mensaje, HttpStatus.UNAUTHORIZED, "CREDENCIALES_INVALIDAS");
        this.intentosRestantes = intentosRestantes;
    }
}
