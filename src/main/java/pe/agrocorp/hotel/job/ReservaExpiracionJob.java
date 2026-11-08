package pe.agrocorp.hotel.job;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import pe.agrocorp.hotel.service.ReservaService;

/**
 * Libera reservas PENDIENTES cuyo plazo de deposito vencio.
 *
 * Se ejecuta cada 60 s. El metodo de servicio abre su propia transaccion;
 * si dos instancias coinciden, el lock pesimista sobre la reserva evita
 * que ambas la cancelen (la segunda ve el estado ya cambiado).
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ReservaExpiracionJob {

    private final ReservaService reservaService;

    @Scheduled(fixedDelayString = "${app.negocio.expiracion-job-ms:60000}")
    public void expirarReservasSinDeposito() {
        try {
            int expiradas = reservaService.expirarPendientes();
            if (expiradas > 0) {
                log.info("Job de expiracion: {} reservas liberadas", expiradas);
            }
        } catch (Exception ex) {
            log.error("Fallo el job de expiracion de reservas", ex);
        }
    }
}
