-- V4: Los cargos de alojamiento de reservas canceladas deben estar anulados.
--
-- Antes, cancelar una reserva dejaba los cargos activos y la web seguia
-- mostrando "Saldo pendiente" en reservas que ya no se van a cobrar.
-- El servicio ya lo hace al cancelar; esto corrige el historico.

UPDATE cargos_folio c
SET anulado = true,
    motivo_anulacion = COALESCE(c.motivo_anulacion, 'Reserva cancelada'),
    anulado_en = COALESCE(c.anulado_en, now())
FROM folios f
JOIN reservas r ON r.id = f.reserva_id
WHERE c.folio_id = f.id
  AND r.estado = 'CANCELADA'
  AND c.concepto = 'ALOJAMIENTO'
  AND c.anulado = false;

-- Los triggers de saldo del folio recalculan totales al actualizar cargos.
