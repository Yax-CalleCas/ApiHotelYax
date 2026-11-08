package pe.agrocorp.hotel;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;

/**
 * Base de pruebas de integracion con PostgreSQL real.
 *
 * Patron singleton: el contenedor arranca una sola vez para toda la suite.
 * Con @Container, JUnit lo detendria al terminar cada clase.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public abstract class AbstractIntegrationTest {

    @SuppressWarnings("resource")
    private static final PostgreSQLContainer<?> POSTGRES =
            new PostgreSQLContainer<>("postgres:18")
                    .withDatabaseName("hotel_it")
                    .withUsername("postgres")
                    .withPassword("postgres");

    static {
        POSTGRES.start();
    }

    @DynamicPropertySource
    static void propiedades(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", POSTGRES::getJdbcUrl);
        registry.add("spring.datasource.username", POSTGRES::getUsername);
        registry.add("spring.datasource.password", POSTGRES::getPassword);
        registry.add("app.seed.enabled", () -> "true");
        registry.add("app.jwt.secret",
                () -> "clave-de-pruebas-integracion-hotel-2026-suficiente");
        registry.add("app.negocio.expiracion-job-ms", () -> "3600000");
    }
}
