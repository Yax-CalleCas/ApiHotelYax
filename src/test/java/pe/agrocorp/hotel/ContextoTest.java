package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

/** Smoke test: el contexto arranca con Flyway + validate + seeder. */
class ContextoTest extends AbstractIntegrationTest {

    @Test
    void contextLoads() {
        // Si Flyway falla o el esquema no valida, este test no llega aqui.
    }
}
