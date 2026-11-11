-- Datos de demostración: estancia activa para el cliente demo.
--
-- La app muestra "Necesitas estar alojado" porque la BD se recreó y no hay
-- ninguna estadía ACTIVA. Esto crea una reserva confirmada, su folio, el
-- check-in y deja la habitación ocupada, para poder probar el servicio a la
-- habitación desde el iPhone.
--
-- Ejecutar con:
--   psql -U postgres -d hotelmg -f demo-estancia.sql
--
-- No duplica: si ya hay una estadía activa del cliente demo, no hace nada.

DO $$
DECLARE
    v_usuario_id   bigint;
    v_huesped_id   bigint;
    v_sede_id      bigint;
    v_categoria_id bigint;
    v_habitacion   bigint;
    v_reserva_id   bigint;
    v_linea_id     bigint;
    v_folio_id     bigint;
    v_estadia_id   bigint;
    v_politica_id  bigint;
    v_precio       numeric(10,2);
BEGIN
    SELECT id INTO v_usuario_id FROM usuarios WHERE lower(email) = 'cliente@hotel.com';
    IF v_usuario_id IS NULL THEN
        RAISE NOTICE 'No existe cliente@hotel.com';
        RETURN;
    END IF;

    SELECT id INTO v_huesped_id FROM huespedes WHERE usuario_id = v_usuario_id LIMIT 1;

    -- Ya hay una estancia activa: nada que hacer.
    IF EXISTS (
        SELECT 1 FROM estadias e
        JOIN estadia_huespedes eh ON eh.estadia_id = e.id
        WHERE eh.huesped_id = v_huesped_id AND e.estado = 'ACTIVA'
    ) THEN
        RAISE NOTICE 'El cliente demo ya tiene una estancia activa.';
        RETURN;
    END IF;

    SELECT id INTO v_sede_id FROM sedes WHERE activo ORDER BY id LIMIT 1;

    -- Categoria con tarifa > 0 y alguna habitacion DISPONIBLE.
    SELECT c.id, h.id, t.precio_noche
      INTO v_categoria_id, v_habitacion, v_precio
      FROM categorias_habitacion c
      JOIN tarifas t ON t.categoria_id = c.id AND t.activo
      JOIN habitaciones h ON h.categoria_id = c.id AND h.estado = 'DISPONIBLE'
                          AND h.activo AND h.sede_id = c.sede_id
     WHERE c.sede_id = v_sede_id AND c.activo AND t.precio_noche > 0
     ORDER BY t.precio_noche
     LIMIT 1;

    IF v_habitacion IS NULL THEN
        RAISE NOTICE 'No hay habitacion disponible con tarifa > 0';
        RETURN;
    END IF;

    SELECT id INTO v_politica_id FROM politicas_cancelacion WHERE activo ORDER BY id LIMIT 1;

    INSERT INTO reservas (codigo, sede_id, huesped_titular_id, canal, estado,
                          check_in, check_out, adultos, ninos,
                          monto_total, deposito_requerido,
                          politica_cancelacion_id, creado_por)
    VALUES ('RES-DEMO-0001', v_sede_id, v_huesped_id, 'MOSTRADOR', 'EN_CURSO',
            CURRENT_DATE, CURRENT_DATE + 2, 1, 0,
            v_precio * 2, v_precio, v_politica_id, v_usuario_id)
    RETURNING id INTO v_reserva_id;

    INSERT INTO reserva_habitaciones (reserva_id, categoria_id, habitacion_id,
                                      check_in, check_out, precio_noche,
                                      adultos, ninos, estado)
    VALUES (v_reserva_id, v_categoria_id, v_habitacion,
            CURRENT_DATE, CURRENT_DATE + 2, v_precio, 1, 0, 'ACTIVA')
    RETURNING id INTO v_linea_id;

    INSERT INTO folios (reserva_id, estado, saldo)
    VALUES (v_reserva_id, 'ABIERTO', 0)
    RETURNING id INTO v_folio_id;

    -- Cargos de alojamiento (noche por noche).
    INSERT INTO cargos_folio (folio_id, concepto, descripcion, cantidad,
                              precio_unitario, monto, fecha_cargo, creado_por)
    SELECT v_folio_id, 'ALOJAMIENTO',
           'Noche ' || d || ' - Habitacion ' || v_habitacion,
           1, v_precio, v_precio, d, v_usuario_id
      FROM generate_series(CURRENT_DATE, CURRENT_DATE + 1, '1 day') AS d;

    INSERT INTO estadias (reserva_habitacion_id, habitacion_id, check_in_real,
                          estado, recibido_por, observaciones_check_in)
    VALUES (v_linea_id, v_habitacion, now(), 'ACTIVA', v_usuario_id,
            'Demo para probar servicio a la habitacion')
    RETURNING id INTO v_estadia_id;

    INSERT INTO estadia_huespedes (estadia_id, huesped_id, es_titular, rol,
                                   fecha_entrada, fecha_salida)
    VALUES (v_estadia_id, v_huesped_id, true, 'TITULAR',
            CURRENT_DATE, DATE '9999-12-31');

    UPDATE habitaciones SET estado = 'OCUPADA' WHERE id = v_habitacion;

    RAISE NOTICE 'OK: reserva=% estadia=% habitacion=% precio=%',
        v_reserva_id, v_estadia_id, v_habitacion, v_precio;
END $$;

SELECT r.codigo, r.estado AS reserva, e.id AS estadia, h.numero AS habitacion,
       h.estado AS estado_hab, f.saldo
  FROM reservas r
  JOIN reserva_habitaciones rh ON rh.reserva_id = r.id
  JOIN estadias e ON e.reserva_habitacion_id = rh.id AND e.estado = 'ACTIVA'
  JOIN habitaciones h ON h.id = e.habitacion_id
  JOIN folios f ON f.reserva_id = r.id
 WHERE r.codigo = 'RES-DEMO-0001';
