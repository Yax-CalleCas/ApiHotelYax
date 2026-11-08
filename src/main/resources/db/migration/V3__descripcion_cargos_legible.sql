-- V3: Limpia descripciones de cargos generadas con el toString() de la entidad.
--
-- El formato anterior era:
--   "Noche 2027-06-10 - Habitacion(id=3, numero=103, estado=DISPONIBLE, ...)"
-- El nuevo es:
--   "Noche 2027-06-10 - Habitacion 103"
--
-- Solo se tocan los cargos de ALOJAMIENTO que siguen el patron viejo.

UPDATE cargos_folio
SET descripcion = 'Noche ' || fecha_cargo || ' - Habitacion ' ||
        (regexp_match(descripcion, 'numero=([^,)]+)'))[1]
WHERE concepto = 'ALOJAMIENTO'
  AND descripcion LIKE '%Habitacion(id=%'
  AND (regexp_match(descripcion, 'numero=([^,)]+)')) IS NOT NULL;

-- Cargos de alojamiento sin habitacion asignada todavia:
-- "Noche X - null" queda como "Noche X - Alojamiento".
UPDATE cargos_folio
SET descripcion = 'Noche ' || fecha_cargo || ' - Alojamiento'
WHERE concepto = 'ALOJAMIENTO'
  AND descripcion LIKE '% - null';
