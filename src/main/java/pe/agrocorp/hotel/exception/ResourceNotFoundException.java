package pe.agrocorp.hotel.exception;

import org.springframework.http.HttpStatus;

public class ResourceNotFoundException extends BusinessException {
    public ResourceNotFoundException(String recurso, Object id) {
        super(recurso + " no encontrado con id " + id, HttpStatus.NOT_FOUND, "NO_ENCONTRADO");
    }

    public ResourceNotFoundException(String mensaje) {
        super(mensaje, HttpStatus.NOT_FOUND, "NO_ENCONTRADO");
    }
}
