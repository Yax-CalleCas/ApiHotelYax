-- V11: como maximo un deposito ABIERTO por reserva.
--
-- V7 cubrio el caso del deposito ya COMPLETADO. Quedaba el hueco de dos
-- peticiones concurrentes registrando un deposito PENDIENTE cada una: la
-- validacion en Java ("ya existe un pago en revision") se ejecuta antes del
-- INSERT, asi que dos transacciones pueden pasarla a la vez.
--
-- El bloqueo pesimista del folio en FolioService.registrarPago lo evita en la
-- aplicacion; este indice lo garantiza aunque en el futuro alguien inserte un
-- pago por otro camino. Es la misma filosofia que V7: la regla vive en la
-- base de datos, que es el ultimo punto donde se puede garantizar.
--
-- Si ya hubiera duplicados reales, la creacion del indice falla y se ve al
-- desplegar, que es mejor que descubrirlo con un cobro doble en produccion.

CREATE UNIQUE INDEX IF NOT EXISTS uk_pago_deposito_abierto
    ON pagos (folio_id)
    WHERE tipo = 'DEPOSITO' AND estado IN ('PENDIENTE', 'EN_VERIFICACION');
