-- V7: Un solo deposito aprobado por reserva.
--
-- La regla se validaba solo en Java. Si dos peticiones concurrentes
-- registraban y aprobaban un deposito cada una, el huesped pagaba el 50 %
-- dos veces. El indice parcial lo impide en la base de datos, que es el
-- ultimo punto donde se puede garantizar.
--
-- No se toca el historico: si ya hubiera duplicados reales, la creacion del
-- indice fallaria y seria visible al desplegar (mejor enterarse ahi que en
-- produccion con un cobro doble).

CREATE UNIQUE INDEX IF NOT EXISTS uk_pago_deposito_completado
    ON pagos (folio_id)
    WHERE tipo = 'DEPOSITO' AND estado = 'COMPLETADO';
