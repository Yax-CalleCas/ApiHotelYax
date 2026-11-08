-- V2: Imagenes de catalogo para sedes y categorias de habitacion.
--
-- Las fotos viven en el frontend (public/img/...) y se referencian por ruta
-- relativa, de modo que funcionan sin conexion a servicios externos.
-- Si una sede o categoria no define imagen, la UI muestra un degradado.

ALTER TABLE sedes
    ADD COLUMN imagen_url varchar(500);

ALTER TABLE categorias_habitacion
    ADD COLUMN imagen_url varchar(500);

-- ----------------------------------------------------------------------------
-- Fotografias iniciales de las sedes demo
-- ----------------------------------------------------------------------------
UPDATE sedes SET imagen_url = '/img/sedes/piura.jpg'    WHERE codigo = 'PIU';
UPDATE sedes SET imagen_url = '/img/sedes/trujillo.jpg' WHERE codigo = 'TRU';
UPDATE sedes SET imagen_url = '/img/sedes/lima.jpg'     WHERE codigo = 'LIM';

-- ----------------------------------------------------------------------------
-- Fotografias iniciales por tipo de habitacion (aplica a todas las sedes)
-- ----------------------------------------------------------------------------
UPDATE categorias_habitacion SET imagen_url = '/img/habitaciones/simple.jpg'
WHERE lower(nombre) IN ('simple', 'individual', 'estandar');

UPDATE categorias_habitacion SET imagen_url = '/img/habitaciones/matrimonial.jpg'
WHERE lower(nombre) IN ('matrimonial', 'doble', 'doble matrimonial');

UPDATE categorias_habitacion SET imagen_url = '/img/habitaciones/suite.jpg'
WHERE lower(nombre) IN ('suite', 'suite junior', 'presidencial');

UPDATE categorias_habitacion SET imagen_url = '/img/habitaciones/doble.jpg'
WHERE imagen_url IS NULL AND lower(nombre) LIKE '%doble%';
