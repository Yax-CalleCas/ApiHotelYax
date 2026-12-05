# Flujo de pago y depósito del 50 %

Documento de sustento del flujo de reserva y cobro del depósito.
Última actualización: 2026-11-11.

---

## 1. El problema

Antes de este cambio, el cliente reservaba, pulsaba «Pagar depósito» y la
pantalla seguía diciendo **«Pendiente de pago»** para siempre. Tres causas
distintas, ninguna relacionada con una pasarela de pagos:

| # | Causa | Consecuencia |
|---|---|---|
| 1 | El pago quedaba en `PENDIENTE` hasta que un recepcionista pulsaba «Aprobar» | El cliente no sabía si había pagado |
| 2 | El panel de pago desaparecía al registrar el pago (`pagos.length === 0`) | No había ningún botón ni mensaje de «en revisión» |
| 3 | El job de expiración cancelaba la reserva a los 30 min sin mirar los pagos | Un cliente que sí pagó perdía la reserva |

A eso se sumaban tres agujeros de negocio:

- Se podía pagar **S/ 1** como depósito y la reserva quedaba confirmada.
- Cada clic generaba una clave distinta: **cobros duplicados**.
- Un pago **rechazado** bloqueaba para siempre el reintento en iOS (clave fija).

---

## 2. Modelo de estados

### Reserva

```
                 crear
                   │
                   ▼
            ┌──────────────┐  aprueba depósito   ┌─────────────┐
            │  PENDIENTE   │────────────────────▶│ CONFIRMADA  │
            │ (bloquea 30' │                     └──────┬──────┘
            │  inventario) │                            │ check-in
            └──────┬───────┘                            ▼
                   │ no paga                     ┌─────────────┐
                   │ (o pago rechazado)          │  EN_CURSO   │
                   ▼                             └──────┬──────┘
            ┌──────────────┐                            │ check-out
            │  CANCELADA   │                            ▼
            └──────────────┘                     ┌─────────────┐
                                                  │ COMPLETADA  │
                                                  └─────────────┘
```

`NO_SHOW` es la salida lateral de `CONFIRMADA` cuando el huésped no llega;
la política de cancelación decide si retiene el depósito.

### Pago

```
   registrarPago                aprobarPago
        │                            │
        ▼                            ▼
   ┌─────────────┐            ┌─────────────┐
   │  PENDIENTE  │───────────▶│ COMPLETADO  │
   └──────┬──────┘            └─────────────┘
          │ rechazarPago
          ▼
   ┌─────────────┐
   │  RECHAZADO  │  ── el cliente puede reintentar (nuevo intento)
   └─────────────┘
```

**Por qué no se añadió `RESERVADO_50_PAGADO`.** `CONFIRMADA` ya significa
«depósito pagado y habitación garantizada». Un estado nuevo obligaría a
tocar `EstadoReserva.BLOQUEANTES`, la exclusión de disponibilidad, el job de
expiración, la unión `EstadoReserva` de Angular, los modelos de iOS y todos
los `switch` de etiquetas: riesgo alto y ningún beneficio.

**Por qué no se añadió `montoPagado` / `saldoPendiente` a `Reserva`.** El
saldo ya lo calcula un trigger de PostgreSQL sobre `folios.saldo`
(`recalcular_saldo_folio`), y `FolioService.saldoPendiente()` lo deriva de
cargos y pagos. Duplicarlo en la reserva garantiza que se desincronice.

---

## 3. Reglas implementadas

### 3.1 El depósito es un monto exacto

`FolioService.validarDeposito()`:

1. El monto debe ser **exactamente** `depositoRequerido` → si no,
   `400 DEPOSITO_MONTO_INCORRECTO`.
2. Ya existe un depósito `COMPLETADO` → `409 DEPOSITO_YA_PAGADO`.
3. Ya existe un depósito `PENDIENTE`/`EN_VERIFICACION` → `409 PAGO_EN_REVISION`.

La regla 1 es la que impide confirmar una reserva pagando un sol.
La regla 3 es la que impide el doble cobro por doble clic.

Refuerzo en base de datos (`V7__un_deposito_por_reserva.sql`):

```sql
CREATE UNIQUE INDEX uk_pago_deposito_completado
    ON pagos (folio_id)
    WHERE tipo = 'DEPOSITO' AND estado = 'COMPLETADO';
```

### 3.2 Los montos en revisión reservan saldo

`validarMontoContraSaldo()` resta los pagos abiertos antes de comparar. Sin
esto, dos pagos de saldo podían registrarse por el importe completo y al
aprobarse ambos el huésped pagaba el 150 %.

### 3.3 Aprobación serializada

`aprobarPago()` y `rechazarPago()` usan `findByIdForUpdate` (lock
pesimista). Al aprobar un depósito se **revalida** que la reserva no haya
sido cancelada mientras el pago esperaba.

### 3.4 Idempotencia con intento

La clave incluye el número de intento, leído del servidor:

| Cliente | Clave |
|---|---|
| iOS | `ios-dep-{reservaId}-{intento}` |
| Web | `web-dep-{reservaId}-{intento}` |

Doble toque → misma clave → un solo cobro. Rechazo → intento nuevo →
reintento posible.

### 3.5 El job respeta los pagos en revisión

`expirarPendientes()` omite las reservas con un pago abierto y les concede
el mismo plazo otra vez. Si el pago sigue sin validarse tras ese margen, se
libera la reserva y se **rechazan** sus pagos abiertos para que no queden
en la cola de recepción.

### 3.6 El resumen dice la verdad

`ReservaResumenDto` incorpora `depositoPagado` y `pagoEnRevision`, resueltos
en **una sola consulta** para todo el listado. Así la lista muestra:

- «Falta el depósito del 50 %» → nunca pagó.
- «Pago en revisión por recepción» → pagó y espera validación.
- «Confirmada» → depósito aprobado.

---

## 4. Anti no-show sin dinero real

El depósito no existe por el dinero: existe para que reservar tenga coste
para quien no aparece. Las reglas que lo consiguen:

| Mecanismo | Dónde | Efecto |
|---|---|---|
| Sin depósito no hay reserva | `PENDIENTE` + `expiraEn` | La habitación se libera en 30 min |
| Política de reembolso por tramos | `PoliticaCancelacion` | Cancelar tarde devuelve menos (0 % en el tramo final) |
| `NO_SHOW` | `EstadoReserva` | La habitación vuelve a `DISPONIBLE` y se retiene el depósito |
| Recordatorios | `Notificacion` + aviso local | Reduce el no-show más que el propio cobro |
| Check-in exige depósito | `EstadiaService.checkIn` | `DEPOSITO_PENDIENTE` |

---

## 5. Pago con QR simulado (implementado)

No mueve dinero real, pero **el flujo es el de una pasarela de verdad**: el
pago lo aprueba quien puede ver que el dinero llegó, nunca quien paga.

### 5.1 Los cinco pasos

| Paso | Quién actúa | Endpoint |
|---|---|---|
| 1. Intención | El cliente pide pagar | `GET /api/reservas/{id}/pago/qr` (requiere sesión) |
| 2. Prueba | El servidor entrega un QR firmado | El mismo endpoint devuelve `url` + PNG en base64 |
| 3. Declaración | El cliente abre el enlace y pulsa "ya pagué" | `POST /pago/qr/{token}/confirmar` → pago `EN_VERIFICACION` |
| 4. Cola | Recepción ve el pago pendiente | `GET /api/pagos/pendientes` |
| 5. Confirmación | **Recepción** aprueba o rechaza | `POST /api/pagos/{id}/aprobar` → reserva `CONFIRMADA` |

Con Mercado Pago, el paso 5 lo haría su webhook firmado en lugar de recepción.

### 5.2 El token: por qué no se puede falsificar

`PagoQrTokens` firma `pagoId.expiracion` con **HMAC-SHA256** y devuelve
`base64url(id.expiracion.firma)`.

| Ataque | Por qué falla |
|---|---|
| Cambiar el id del pago | La firma ya no cuadra → `400 QR_INVALIDO` |
| Volver a pegar el enlace de ayer | La expiración va dentro de la firma → `410 QR_EXPIRADO` |
| Inventarse un token | No tiene el secreto → `400 QR_INVALIDO` |
| Leer datos del huésped | El token solo lleva id y expiración |
| Confirmar dos veces | El pago ya está `EN_VERIFICACION` o `COMPLETADO` → idempotente |
| El cliente se aprueba su propio pago | El botón solo declara; aprueba recepción |
| Otro sitio envía el formulario | `Sec-Fetch-Site` distinto de `same-origin` → `403` |
| Pedir el QR de una reserva ajena | `ReservaService.obtener()` valida la propiedad → `403` |

La comparación de firmas usa `MessageDigest.isEqual` (tiempo constante).

### 5.3 Interruptor de seguridad

```yaml
app.pago-qr.habilitado: false     # application-prod.yaml
app.pago-qr.auto-aprobar: true    # solo application-dev.yaml
```

- `habilitado` enciende la pasarela simulada (en Render está activa como demo).
  Aun encendida, el botón del QR solo declara el pago: no lo aprueba.
- `auto-aprobar` existe solo para demos locales: el botón aprueba al instante.
  En los perfiles `cloud`/`prod` se ignora aunque se active por error
  (`PagoQrProperties.autoAprobacionPermitida`).

### 5.4 Qué se reutiliza (y qué no se duplicó)

- El pago sigue siendo una fila de `pagos`, no una entidad paralela.
- La aprobación usa `aprobarPago()`, con su lock y su auditoría en
  `pago_eventos`.
- El monto lo calcula el servidor (`depositoRequerido`), nunca el cliente.
- El QR no crea un pago nuevo si ya hay uno abierto: es idempotente.

### 5.5 Cómo probarlo a mano

```bash
# 1. Reservar y pedir el QR (con sesión de cliente)
curl -H "Authorization: Bearer $TOKEN" \
     http://localhost:8082/api/reservas/1/pago/qr

# 2. Abrir la URL devuelta en el navegador del celular o en el PC
# 3. Pulsar "Confirmar pago"
# 4. La reserva pasa a CONFIRMADA y expiraEn queda en null
```

### 5.6 Verificado en ejecución real

Probado contra el backend levantado, no solo en pruebas unitarias:

| Comprobación | Resultado |
|---|---|
| Página del QR sin sesión (como la cámara) | `200` |
| Confirmar desde la página | `200`, reserva `CONFIRMADA` |
| `expiraEn` tras pagar | `null` |
| Saldo del folio | `672.00 − 336.00 = 336.00` |
| `codigoOperacion` del pago | `QR-1` |
| Confirmar dos veces | `totalPagado` sigue en `336.00` |
| Token con un carácter añadido | `400` |
| Pedir QR sin sesión | `401` |

### 5.7 Escáner de QR en iOS (AVFoundation)

`EscanerQR` es un `UIViewControllerRepresentable` sobre `AVCaptureSession` +
`AVCaptureMetadataOutput`. Nativo, sin dependencias y sin red.

Dos usos, un solo componente:

| Modo | Quién | Qué hace |
|---|---|---|
| `pagoCliente` | Cliente | Lee el QR de la pasarela y lo abre |
| `checkIn` | Recepción | Lee el QR de la reserva y abre el folio |

Detalles de implementación:

- `startRunning()` va en **cola de fondo**: bloquea y congelaría la UI.
- `metadataObjectTypes = [.qr]` reduce trabajo y falsos positivos.
- **Un solo disparo** por código (`yaDetectado`): el escáner entrega
  metadatos muchas veces por segundo.
- Feedback háptico + vibración: en un mostrador no siempre se mira la pantalla.
- Si el QR no corresponde, se recrea el controlador (`.id(generacion)`) para
  que la cámara vuelva a aceptar lecturas. Sin eso, un error la dejaba
  bloqueada.
- Permiso denegado → pantalla con botón a Ajustes (nunca un fallo silencioso).

**QR de la reserva** (`GET /api/reservas/{id}/qr`): devuelve un PNG con solo
el código `RES-2026-00001`. Sin datos del huésped, sin folio, sin monto.
Requiere sesión y valida la propiedad de la reserva.

`Info.plist` necesitó `NSCameraUsageDescription`; `project.yml`, el framework
`AVFoundation`.

### 5.8 Verificado

| Comprobación | Resultado |
|---|---|
| `GET /reservas/{id}/qr` con sesión | `200`, PNG 480×480 |
| Contenido decodificado con ZXing | `RES-2026-00001` |
| Sin sesión | `401` |
| Prueba automatizada que decodifica el PNG | ✅ |

---

## 6. Cómo se conecta una pasarela real (fase 3)

El flujo actual **ya tiene la forma** de una pasarela. Sustituir el paso de
verificación manual por Mercado Pago significa reemplazar **una sola pieza**:

| Pieza | Hoy (QR simulado) | Con pasarela real |
|---|---|---|
| 1. Intención | `GET /reservas/{id}/pago/qr` → `PENDIENTE` | Igual |
| 2. Prueba | QR firmado + página de pasarela | `init_point` de Checkout Pro |
| 3. Verificación | `POST /pago/qr/{token}/confirmar` | Webhook `payment.approved` |
| 4. Confirmación | `aprobarPago()` | El webhook llama a `aprobarPago()` |

La ventaja de haber hecho el QR simulado: los pasos 1 y 4 **ya están hechos
y probados**. Solo cambia de dónde llega la verificación.

Pasos concretos cuando se decida implementar:

1. Dependencia `com.mercadopago:sdk-java:3.7.0`.
2. `MP_ACCESS_TOKEN` en Render (credenciales **de prueba**, prefijo `APP_USR-`;
   Mercado Pago ya no tiene sandbox separado).
3. Nuevo endpoint que, dado un pago `PENDIENTE`, cree la preferencia con
   `externalReference = pago.id` y devuelva **`init_point`** (nunca
   `sandbox_init_point`, que fue eliminado).
4. Webhook público (`permitAll` en `SecurityConfig`) que valide la firma
   `x-signature`, **reconsulte** el pago a la API (el cuerpo solo trae el id)
   y llame a `aprobarPago()`.
5. Devolver al usuario a una pantalla de resultado en Angular/iOS.

Advertencias específicas de este proyecto:

- **Render free duerme el servicio.** El webhook puede tardar minutos. Por
  eso el job de expiración debe seguir respetando pagos en revisión.
- **La app iOS necesita `SFSafariViewController`, no `window.location`.**
- **Añadir un método `MERCADOPAGO`** al `CHECK` de `pagos.metodo` (migración).

---

## 7. Estado de las pruebas

| Tipo | Herramienta | Estado |
|---|---|---|
| Compilación backend | `./mvnw compile` | ✅ |
| Compilación frontend | `ng build` | ✅ |
| Reglas de negocio (integración) | JUnit + PostgreSQL 18 | ✅ **34/34** |

```
Tests run: 34, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

Ejecutado contra PostgreSQL 18 local (base `hotel_it_verify`). Testcontainers
no pudo usarse porque el equipo arranca en la entrada BCD **«macOS - sin
hipervisor»** (`HypervisorPresent = False`) y Docker Desktop no inicia.
`AbstractIntegrationTest` ahora detecta Docker y, si no está disponible, usa
el PostgreSQL indicado por `TEST_PG_URL`:

```bash
# Sin Docker (equipo sin hipervisor)
export TEST_PG_URL="jdbc:postgresql://localhost:5432/hotel_it_verify?sslmode=disable"
export TEST_PG_USER=postgres TEST_PG_PASSWORD=...
./mvnw test

# Con Docker: no hace falta configurar nada
./mvnw test
```

Pruebas nuevas en `ReservaFlujoTest`:

| Prueba | Regla que protege |
|---|---|
| `depositoDebeSerElMontoExacto` | Pagar S/ 1 no confirma la reserva |
| `depositoNoSeDuplica` | Doble clic no genera dos cobros |
| `depositoYaPagadoNoSeRepite` | No se cobra el depósito dos veces |
| `reservaCanceladaNoAdmitePagos` | Una reserva cancelada no recibe pagos |
| `expiracionRespetaPagoEnRevision` | El job no libera una reserva ya pagada |
| `resumenDelClienteReflejaElDeposito` | La lista distingue "falta pagar" / "en revisión" / "pagado" |

Pruebas del QR:

| Prueba | Regla que protege |
|---|---|
| `tokenValido` | Un QR legítimo se acepta |
| `tokenManipulado` | Cambiar el id del pago rompe la firma |
| `tokenDeOtroSecreto` | Sin el secreto no se puede firmar |
| `tokenExpirado` | Un QR viejo no sirve |
| `tokenInvalido` | Basura en la URL se rechaza |
| `tokenNoFiltraDatos` | El QR no expone datos del huésped |
| `pagoConQrConfirmaLaReserva` | Flujo completo de punta a punta |
| `qrManipuladoNoConfirma` | Un intento fallido no cambia la reserva |
| `qrDeshabilitado` | El interruptor de producción funciona |
| `qrDeReservaContieneSoloElCodigo` | El QR de check-in no filtra datos |
