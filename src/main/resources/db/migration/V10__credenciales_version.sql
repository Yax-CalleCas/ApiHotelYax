-- V10: revocacion de tokens JWT sin lista negra.
--
-- Cada token embebe el valor de credenciales_version. Al incrementarlo
-- (cambio o reseteo de contrasena, desactivacion de la cuenta, "cerrar
-- todas las sesiones") los tokens ya emitidos dejan de validar en el filtro.

ALTER TABLE usuarios
    ADD COLUMN credenciales_version integer NOT NULL DEFAULT 0;
