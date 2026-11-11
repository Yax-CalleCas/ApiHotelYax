package pe.agrocorp.hotel.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * Configuracion de Firebase.
 *
 * {@code credentials} es la ruta al service account JSON. Se lee de la variable
 * de entorno FIREBASE_CREDENTIALS para no dejar secretos en el repositorio.
 * Si esta vacia, la verificacion social funciona en modo mock (desarrollo).
 */
@Getter
@Setter
@ConfigurationProperties(prefix = "app.firebase")
public class FirebaseProperties {

    /** Ruta absoluta o de classpath al service account JSON. */
    private String credentials = "";

    /** ID del proyecto Firebase (opcional, se deduce del JSON). */
    private String projectId = "";

    public boolean configurado() {
        return credentials != null && !credentials.isBlank();
    }
}
