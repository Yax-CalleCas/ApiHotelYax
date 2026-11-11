package pe.agrocorp.hotel;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.DockerClientFactory;

/**
 * Base de pruebas de integracion con PostgreSQL real.
 *
 * Patron singleton: el contenedor arranca una sola vez para toda la suite.
 * Con @Container, JUnit lo detendria al terminar cada clase.
 *
 * Si no hay Docker disponible (por ejemplo un equipo arrancado sin
 * hipervisor), se usa el PostgreSQL local indicado por las variables
 * {@code TEST_PG_URL}, {@code TEST_PG_USER} y {@code TEST_PG_PASSWORD}.
 * Asi la suite se puede ejecutar en cualquier maquina sin Testcontainers.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public abstract class AbstractIntegrationTest {

    private static final String URL_LOCAL = System.getenv("TEST_PG_URL");

    @SuppressWarnings("resource")
    private static final PostgreSQLContainer<?> POSTGRES = dockerDisponible()
            ? new PostgreSQLContainer<>("postgres:18")
                    .withDatabaseName("hotel_it")
                    .withUsername("postgres")
                    .withPassword("postgres")
            : null;

    private static boolean dockerDisponible() {
        if (URL_LOCAL != null && !URL_LOCAL.isBlank()) {
            return false;
        }
        try {
            return DockerClientFactory.instance().isDockerAvailable();
        } catch (Throwable ex) {
            return false;
        }
    }

    static {
        if (POSTGRES != null) {
            POSTGRES.start();
        }
    }

    @DynamicPropertySource
    static void propiedades(DynamicPropertyRegistry registry) {
        if (POSTGRES != null) {
            registry.add("spring.datasource.url", POSTGRES::getJdbcUrl);
            registry.add("spring.datasource.username", POSTGRES::getUsername);
            registry.add("spring.datasource.password", POSTGRES::getPassword);
        } else {
            registry.add("spring.datasource.url", () -> URL_LOCAL);
            registry.add("spring.datasource.username",
                    () -> System.getenv().getOrDefault("TEST_PG_USER", "postgres"));
            registry.add("spring.datasource.password",
                    () -> System.getenv().getOrDefault("TEST_PG_PASSWORD", ""));
        }
        registry.add("app.seed.enabled", () -> "true");
        registry.add("app.jwt.secret",
                () -> "clave-de-pruebas-integracion-hotel-2026-suficiente");
        registry.add("app.negocio.expiracion-job-ms", () -> "3600000");
    }
}
