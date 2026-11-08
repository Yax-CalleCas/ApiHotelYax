package pe.agrocorp.hotel.config;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.OffsetDateTime;

/**
 * Cuerpo de error uniforme de la API.
 * Se conservan nombres estables para que Angular los consuma.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ErrorResponse {

    private OffsetDateTime timestamp;
    private int status;
    private String error;
    private String message;
    private String path;
    private String correlationId;
    private String motivo;
    private Integer intentosRestantes;
    private Long reintentarEnSegundos;
    private String bloqueadoHasta;
    private Integer nivel;
    private java.util.Map<String, String> fieldErrors;
}
