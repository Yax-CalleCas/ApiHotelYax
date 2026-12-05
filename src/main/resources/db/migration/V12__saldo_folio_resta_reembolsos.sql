-- V12: el saldo del folio trata el reembolso como dinero devuelto.
--
-- recalcular_saldo_folio() restaba TODOS los pagos COMPLETADO, tambien los
-- REEMBOLSO. Un reembolso es dinero que sale hacia el huesped: aumenta lo que
-- el folio debe, no lo reduce. Con un deposito de 160 y su reembolso de 160 el
-- saldo quedaba en -320 en lugar de 0, y FolioService (que si resta bien) daba
-- otro numero.
--
--   saldo = cargos no anulados - (pagos completados - reembolsos completados)

CREATE OR REPLACE FUNCTION recalcular_saldo_folio()
RETURNS trigger AS $$
DECLARE
    v_folio_id bigint;
BEGIN
    v_folio_id := COALESCE(NEW.folio_id, OLD.folio_id);

    UPDATE folios f
    SET saldo = COALESCE((
            SELECT SUM(c.monto) FROM cargos_folio c
            WHERE c.folio_id = f.id AND c.anulado = false
        ), 0)
        - COALESCE((
            SELECT SUM(CASE WHEN p.tipo = 'REEMBOLSO' THEN -p.monto ELSE p.monto END)
            FROM pagos p
            WHERE p.folio_id = f.id
              AND p.estado = 'COMPLETADO'
        ), 0)
    WHERE f.id = v_folio_id;

    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Los saldos guardados con la formula anterior se recalculan todos.
UPDATE folios f
SET saldo = COALESCE((
        SELECT SUM(c.monto) FROM cargos_folio c
        WHERE c.folio_id = f.id AND c.anulado = false
    ), 0)
    - COALESCE((
        SELECT SUM(CASE WHEN p.tipo = 'REEMBOLSO' THEN -p.monto ELSE p.monto END)
        FROM pagos p
        WHERE p.folio_id = f.id
          AND p.estado = 'COMPLETADO'
    ), 0);
