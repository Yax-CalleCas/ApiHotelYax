-- V6: Origen de la cuenta (login social vs. local).
--
-- Necesario para impedir la auto-vinculacion por email (Account Takeover):
-- si una cuenta ya tiene contrasena (LOCAL) y alguien entra con Facebook
-- usando ese mismo email, se rechaza con 409 y el usuario debe iniciar
-- sesion normal y vincular desde su perfil.
--
-- Los usuarios existentes quedan LOCAL por el DEFAULT.

ALTER TABLE usuarios
    ADD COLUMN proveedor    varchar(20)  NOT NULL DEFAULT 'LOCAL',
    ADD COLUMN proveedor_id varchar(100);

ALTER TABLE usuarios
    ADD CONSTRAINT ck_usuario_proveedor CHECK (
        proveedor IN ('LOCAL', 'FACEBOOK', 'APPLE')
    );

-- Indice parcial: los LOCAL tienen proveedor_id NULL y no colisionan.
CREATE UNIQUE INDEX uk_usuario_proveedor
    ON usuarios (proveedor, proveedor_id)
    WHERE proveedor_id IS NOT NULL;

CREATE INDEX idx_usuario_proveedor ON usuarios (proveedor);
