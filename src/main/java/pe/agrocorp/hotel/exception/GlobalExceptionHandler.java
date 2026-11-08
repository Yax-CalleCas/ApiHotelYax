package pe.agrocorp.hotel.exception;

import lombok.extern.slf4j.Slf4j;
import org.slf4j.MDC;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import pe.agrocorp.hotel.config.ErrorResponse;
import tools.jackson.databind.ObjectMapper;

import jakarta.servlet.http.HttpServletRequest;

import java.time.OffsetDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

/** Traduce excepciones a ErrorResponse uniforme. */
@RestControllerAdvice
@Slf4j
public class GlobalExceptionHandler {

    private final ObjectMapper objectMapper;

    public GlobalExceptionHandler(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @ExceptionHandler(CredencialesInvalidasException.class)
    public ResponseEntity<ErrorResponse> credenciales(CredencialesInvalidasException ex,
                                                      HttpServletRequest request) {
        ErrorResponse body = base(HttpStatus.UNAUTHORIZED, ex.getMessage(), request)
                .motivo(ex.getMotivo())
                .intentosRestantes(ex.getIntentosRestantes())
                .build();
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(body);
    }

    @ExceptionHandler(CuentaBloqueadaException.class)
    public ResponseEntity<ErrorResponse> bloqueo(CuentaBloqueadaException ex,
                                                 HttpServletRequest request) {
        ErrorResponse body = base(HttpStatus.TOO_MANY_REQUESTS, ex.getMessage(), request)
                .motivo(ex.getMotivo())
                .reintentarEnSegundos(ex.getReintentarEnSegundos())
                .bloqueadoHasta(ex.getBloqueadoHasta() != null
                        ? ex.getBloqueadoHasta().toString() : null)
                .nivel(ex.getNivel())
                .build();
        return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                .header(HttpHeaders.RETRY_AFTER, String.valueOf(ex.getReintentarEnSegundos()))
                .body(body);
    }

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ErrorResponse> negocio(BusinessException ex,
                                                 HttpServletRequest request) {
        return ResponseEntity.status(ex.getStatus())
                .body(base(ex.getStatus(), ex.getMessage(), request)
                        .motivo(ex.getMotivo()).build());
    }

    /**
     * La exclusion de PostgreSQL (anti-sobreventa) llega como violacion de
     * integridad. Se traduce a 409 con mensaje de negocio, no a 500.
     */
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ErrorResponse> integridad(DataIntegrityViolationException ex,
                                                    HttpServletRequest request) {
        String detalle = ex.getMostSpecificCause().getMessage();
        String mensaje = "La operacion viola una regla de integridad de datos.";

        if (detalle != null && detalle.contains("excl_reserva_sin_solapamiento")) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(base(HttpStatus.CONFLICT,
                            "La habitacion ya esta reservada en ese rango de fechas.",
                            request).motivo("HABITACION_OCUPADA").build());
        }
        if (detalle != null && detalle.contains("excl_huesped_sin_solapamiento")) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(base(HttpStatus.CONFLICT,
                            "El huesped ya tiene una estadia activa en otra habitacion.",
                            request).motivo("HUESPED_DUPLICADO").build());
        }
        if (detalle != null && detalle.contains("inmutable")) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(base(HttpStatus.CONFLICT, "Registro de auditoria inmutable.",
                            request).motivo("AUDITORIA_INMUTABLE").build());
        }

        log.warn("Violacion de integridad en {} {}: {}", request.getMethod(),
                request.getRequestURI(), detalle);
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(base(HttpStatus.CONFLICT, mensaje, request).motivo("CONFLICTO_DATOS").build());
    }

    @ExceptionHandler(OptimisticLockingFailureException.class)
    public ResponseEntity<ErrorResponse> conflicto(OptimisticLockingFailureException ex,
                                                   HttpServletRequest request) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(base(HttpStatus.CONFLICT,
                        "Otra operacion modifico el registro. Recarga e intenta de nuevo.",
                        request).motivo("CONFLICTO_CONCURRENCIA").build());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> validacion(MethodArgumentNotValidException ex,
                                                    HttpServletRequest request) {
        Map<String, String> errores = new LinkedHashMap<>();
        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            errores.putIfAbsent(error.getField(), error.getDefaultMessage());
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(base(HttpStatus.BAD_REQUEST, "La peticion contiene datos invalidos",
                        request).motivo("VALIDACION").fieldErrors(errores).build());
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponse> ilegible(HttpMessageNotReadableException ex,
                                                  HttpServletRequest request) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(base(HttpStatus.BAD_REQUEST,
                        "El cuerpo de la peticion no es valido o esta mal formado",
                        request).motivo("CUERPO_INVALIDO").build());
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ErrorResponse> denegado(AccessDeniedException ex,
                                                  HttpServletRequest request) {
        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(base(HttpStatus.FORBIDDEN,
                        "No tiene permisos para realizar esta operacion",
                        request).motivo("SIN_PERMISOS").build());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> generico(Exception ex, HttpServletRequest request) {
        String correlationId = MDC.get("correlationId");
        log.error("Error no controlado [correlationId={}] {} {}",
                correlationId, request.getMethod(), request.getRequestURI(), ex);

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(base(HttpStatus.INTERNAL_SERVER_ERROR, "Error interno del servidor",
                        request).motivo("ERROR_INTERNO").build());
    }

    private ErrorResponse.ErrorResponseBuilder base(HttpStatus status, String message,
                                                    HttpServletRequest request) {
        return ErrorResponse.builder()
                .timestamp(OffsetDateTime.now())
                .status(status.value())
                .error(status.getReasonPhrase())
                .message(message)
                .path(request.getRequestURI())
                .correlationId(MDC.get("correlationId"));
    }
}
