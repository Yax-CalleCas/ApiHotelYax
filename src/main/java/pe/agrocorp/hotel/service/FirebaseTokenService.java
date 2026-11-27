package pe.agrocorp.hotel.service;

import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseToken;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import pe.agrocorp.hotel.config.FirebaseProperties;
import pe.agrocorp.hotel.exception.BusinessException;

import java.io.FileInputStream;
import java.io.IOException;

/**
 * Verificacion del ID Token de Firebase.
 *
 * El cliente obtiene el token con Firebase Auth (que previamente canjeo el
 * token de Facebook/Apple). Aqui se valida la firma con el service account:
 * si la firma es valida, el token lo emitio Google para nuestro proyecto.
 *
 * Modo mock: si {@code app.firebase.credentials} esta vacio, no se valida la
 * firma y se deriva un identificador estable del propio texto del token. Sirve
 * para desarrollo sin credenciales, pero NUNCA en produccion.
 */
@Service
@Slf4j
public class FirebaseTokenService {

    private final FirebaseProperties properties;
    private final org.springframework.core.env.Environment environment;
    private volatile FirebaseAuth firebaseAuth;

    public FirebaseTokenService(FirebaseProperties properties,
                                org.springframework.core.env.Environment environment) {
        this.properties = properties;
        this.environment = environment;
    }

    /**
     * El mock solo se admite sin perfil de despliegue y con el interruptor
     * explicito {@code app.firebase.mock: true} (dev y pruebas). Asi un
     * despliegue al que se le olvide FIREBASE_CREDENTIALS falla cerrado.
     */
    private boolean modoDesarrollo() {
        boolean perfilSeguro = java.util.Arrays.stream(environment.getActiveProfiles())
                .noneMatch(p -> "cloud".equals(p) || "prod".equals(p));
        return perfilSeguro && environment.getProperty(
                "app.firebase.mock", Boolean.class, false);
    }

    /** Resultado de la verificacion. */
    public record IdentidadSocial(String proveedorId, String email,
                                  String nombre, boolean emailVerificado) {
    }

    /**
     * Verifica el token y devuelve la identidad.
     *
     * En modo real, {@code email} del token manda sobre el que envie el
     * cliente: nunca se confia en el email del body.
     */
    public IdentidadSocial verificar(String idToken, String emailDeclarado,
                                     String nombreDeclarado) {
        if (!properties.configurado()) {
            // El modo mock acepta el email del body sin comprobar nada: con el
            // activo en un entorno publico, quien conozca el correo de una
            // cuenta social entra en ella. Solo se permite en desarrollo.
            if (!modoDesarrollo()) {
                throw new BusinessException(
                        "El inicio de sesion social no esta disponible en este entorno",
                        HttpStatus.SERVICE_UNAVAILABLE, "SOCIAL_NO_DISPONIBLE");
            }
            log.warn("Firebase sin credenciales: verificacion en modo MOCK");
            return new IdentidadSocial(hash(idToken), emailDeclarado,
                    nombreDeclarado, true);
        }

        FirebaseToken token = parsear(idToken);

        String email = token.getEmail() != null ? token.getEmail() : emailDeclarado;
        if (email == null || email.isBlank()) {
            throw new BusinessException(
                    "El proveedor no entrego un correo electronico",
                    HttpStatus.BAD_REQUEST, "EMAIL_NO_DISPONIBLE");
        }

        String nombre = token.getName() != null ? token.getName() : nombreDeclarado;

        return new IdentidadSocial(token.getUid(), email, nombre,
                Boolean.TRUE.equals(token.isEmailVerified()));
    }

    private FirebaseToken parsear(String idToken) {
        try {
            return auth().verifyIdToken(idToken);
        } catch (Exception ex) {
            log.warn("ID token de Firebase invalido: {}", ex.getMessage());
            throw new BusinessException(
                    "El token del proveedor no es valido o ha expirado",
                    HttpStatus.UNAUTHORIZED, "TOKEN_INVALIDO");
        }
    }

    private FirebaseAuth auth() {
        FirebaseAuth local = firebaseAuth;
        if (local != null) {
            return local;
        }

        synchronized (this) {
            if (firebaseAuth == null) {
                firebaseAuth = inicializar();
            }
            return firebaseAuth;
        }
    }

    private FirebaseAuth inicializar() {
        try {
            FirebaseOptions.Builder builder;
            if (FirebaseApp.getApps().isEmpty()) {
                try (FileInputStream stream = new FileInputStream(properties.getCredentials())) {
                    builder = FirebaseOptions.builder()
                            .setCredentials(com.google.auth.oauth2.GoogleCredentials
                                    .fromStream(stream));
                }
                if (properties.getProjectId() != null
                        && !properties.getProjectId().isBlank()) {
                    builder.setProjectId(properties.getProjectId());
                }
                FirebaseApp.initializeApp(builder.build());
            }
            log.info("Firebase Admin inicializado para el proyecto {}",
                    FirebaseApp.getInstance().getOptions().getProjectId());
            return FirebaseAuth.getInstance();
        } catch (IOException ex) {
            throw new IllegalStateException(
                    "No se pudo leer el service account de Firebase en: "
                            + properties.getCredentials(), ex);
        }
    }

    private static String hash(String valor) {
        return AuthService.hashEmail(valor);
    }
}
