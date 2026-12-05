# Hotel PMS — Backend Spring Boot

Sistema de administración hotelera multi-sede con reservas, check-in/out,
folio, pagos, servicio a la habitación y reportes. Backend que consume la app
iOS (SwiftUI).

**Stack:** Java 25 · Spring Boot 4.1.2 · PostgreSQL 18 (Neon en la nube) ·
Flyway · JWT · Firebase Auth · Testcontainers · Docker

```
Backend Spring Boot  ←→  PostgreSQL 18 (Neon)
        ↕
   App iOS (SwiftUI)
```

> Este repositorio contiene **solo el backend**. El frontend Angular vive en
> su propio proyecto.

---

## Contenido

1. [Arranque](#1-arranque)
2. [Usuarios demo](#2-usuarios-demo)
3. [Roles y permisos](#3-roles-y-permisos-rbac)
4. [Modelo de datos](#4-modelo-de-datos-35-tablas)
5. [Reglas de negocio en PostgreSQL](#5-reglas-de-negocio-blindadas-en-postgresql)
6. [Flujo de reserva](#6-flujo-de-reserva)
7. [API](#7-api)
8. [App iOS](#8-cómo-consumir-desde-la-app-ios)
9. [Pruebas](#9-pruebas)
10. [Fotos del catálogo](#10-fotos-del-catálogo)
11. [Estructura](#11-estructura)
12. [Servicio a la habitación](#12-servicio-a-la-habitación)
13. [Registro walk-in](#13-registro-walk-in)
14. [Login social](#14-login-social)
15. [Pendiente](#15-pendiente--siguiente-fase)

---

## 1. Arranque

### Local

Necesitas **JDK 25** y un PostgreSQL (local o el mismo Neon). Con Docker es
lo más rápido:

```bash
# 1) Base de datos local
docker run -d --name hotel-db -p 5432:5432 \
  -e POSTGRES_DB=hotelmg -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=p12345 \
  postgres:18

# 2) Arrancar (Flyway crea el esquema; el seeder carga datos demo)
export JAVA_HOME=/ruta/al/jdk-25
./mvnw spring-boot:run

# API en http://localhost:8082
```

> Sin Docker: `createdb hotelmg` o
> `psql -U postgres -c "CREATE DATABASE hotelmg;"` y ajusta
> `SPRING_DATASOURCE_URL` si tu usuario/clave no son `postgres`/`p12345`.

Para usar Neon también en local (sin instalar PostgreSQL), define las variables
en tu entorno o en un archivo `.env` que no se versiona:

```bash
export PGHOST=<host-de-tu-proyecto>      # p. ej. ep-xxxx-xxxx.c-2.sa-east-1.aws.neon.tech
export PGUSER=<usuario>                   # p. ej. <REDACTED>
export PGPASSWORD=<tu-contraseña>         # nunca la escribas en el repositorio
./mvnw spring-boot:run
```

> Las credenciales se obtienen del panel de Neon (**Connect**). Este archivo no
> debe contener contraseñas: si ves una aquí, considérala comprometida y
> restablécala.

En ese caso `DatabaseUrl` traduce las variables `PG*` a JDBC y `sslmode=require`
automáticamente.

### Nube (Render + Neon)

El despliegue son **dos piezas**: el backend en Render (Docker) y la base de
datos en Neon. El repositorio ya trae todo configurado; solo hay que conectar
el servicio y, si se quiere, fijar los secretos en el panel.

**Paso a paso**

1. Render Dashboard → **New → Blueprint** → conecta `Yax-CalleCas/ApiHotelYax`.
2. Render lee `render.yaml` y crea el servicio web `hotel-pms-api` (plan free,
   región Oregon, health check en `/actuator/health`).
3. En **Environment** completa lo marcado como secreto (ver tabla).
4. **Manual Deploy → Deploy latest commit**.
5. Cuando el log muestre `Started HotelApplication` y el health check pase a
   verde, la API queda en `https://apihotelyax.onrender.com`.

> El plan free **duerme el servicio tras un rato sin tráfico**: la primera
> petición puede tardar 50 s o más. Es normal, no es un error del despliegue.

**La conexión a Neon**

Define `DATABASE_URL` (o `PGHOST`/`PGUSER`/`PGPASSWORD`) en el panel del
proveedor. La cadena tiene la forma:

```
jdbc:postgresql://<host>/<base>?sslmode=require
usuario: <usuario de Neon>
```

Si cambias de proyecto en Neon, actualiza esa URL en el panel. Al arrancar,
`config/DatabaseUrl` **prueba la conexión real** de cada variable: si una quedó
apuntando a una base ya eliminada, la descarta en vez de tumbar el arranque.

> Neon exige TLS (`sslmode=require`) y el pool está limitado a 5 conexiones con
> renovación a los 4 minutos, para no agotar el cupo del plan gratuito.

**Variables de entorno en Render**

| Variable | Obligatoria | Defecto / notas |
|---|---|---|
| `SPRING_PROFILES_ACTIVE` | Sí | `cloud` (ya viene en `render.yaml`) |
| `DATABASE_URL` | No | Cadena de Neon (`postgresql://…`). Tiene prioridad sobre la URL del YAML |
| `PGHOST` / `PGUSER` / `PGPASSWORD` | No | Formato de Neon; se traducen a JDBC al arrancar |
| `DB_USER` / `DB_PASSWORD` | No | Credenciales si la URL no las incluye. Defecto: `<REDACTED>` |
| `JWT_SECRET` | Recomendada | **≥32 caracteres**. Se genera en `render.yaml`; si falta, se usa un UUID aleatorio por arranque y los tokens caducan al reiniciar |
| `APP_CORS_ORIGINS` | No | Dominios separados por coma. **`*` aborta el arranque** en `cloud`/`prod` |
| `APP_SEED_ENABLED` | No | `true` carga los usuarios demo la primera vez |
| `PAGO_QR_HABILITADO` | No | `true` en `render.yaml` (pasarela simulada, sin dinero real) |
| `PAGO_QR_SECRETO` | No | Lo genera `render.yaml`; sin él no se pueden firmar QR |
| `PAGO_QR_AUTO_APROBAR` | No | Solo desarrollo (`true` en el perfil `dev`): el botón del QR aprueba sin recepción. **Ignorado en `cloud`/`prod`** |
| `FIREBASE_CREDENTIALS` | No | Ruta al service account; sin él el login social queda deshabilitado (no hay modo mock en nube) |
| `FIREBASE_PROJECT_ID` | No | ID del proyecto Firebase |

**Solución de problemas del deploy**

| Síntoma | Causa | Solución |
|---|---|---|
| El deploy falla a los ~3 min y el log no muestra `Started` | No conecta a la base (URL vieja o credenciales) | Revisa el log: `DatabaseUrl` indica qué conexión descartó y cuál usó |
| `FATAL: password authentication failed` | Clave de Neon rotada | Actualiza `DB_PASSWORD`/`PGPASSWORD` en Render |
| `too many connections` | Varias instancias o pool grande | El perfil cloud ya limita el pool a 5 |
| Health check en rojo pero el log dice `Started` | Seed inicial aún corriendo (tarda ~1 min la primera vez) | Espera el siguiente deploy o sube el margen del health check |
| `app.cors.origins debe listar dominios explícitos` | `APP_CORS_ORIGINS=*` | Usa los dominios reales |

### Variables de entorno (local)

| Variable | Defecto | Notas |
|---|---|---|
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://localhost:5432/hotelmg` | |
| `SPRING_DATASOURCE_USERNAME` | `postgres` | |
| `SPRING_DATASOURCE_PASSWORD` | `p12345` | Solo desarrollo |
| `JWT_SECRET` | valor de desarrollo | **≥32 caracteres** |
| `FIREBASE_MOCK` | `true` | Acepta tokens sin verificar: solo desarrollo |
| `APP_SEED_ENABLED` | `true` | `false` en producción |
| `HOTEL_DEPOSITO_PORCENTAJE` | `50` | |
| `HOTEL_RESERVA_EXPIRACION_MINUTOS` | `30` | Libera reservas sin depósito |
| `SERVER_PORT` / `PORT` | `8082` | `PORT` lo inyecta Render |
| `APP_CORS_ORIGINS` | localhost:4200 / 8100 | Dominios separados por coma |

### Docker

```bash
# Construir y ejecutar como en Render
docker build -t hotel-api .
docker run --rm -p 8082:8082 \
  -e SPRING_PROFILES_ACTIVE=cloud \
  -e DATABASE_URL="postgresql://<usuario>:<contraseña>@<host>/<base>" \
  hotel-api
```

La imagen es multi-etapa: `maven:3.9-eclipse-temurin-25` compila y
`eclipse-temurin:25-jre` ejecuta con usuario sin privilegios. El heap se
ajusta al 70% de la memoria del contenedor con SerialGC, pensado para el plan
free de Render (512 MB).

---

## 2. Usuarios demo

Los usuarios demo **solo existen si `APP_SEED_ENABLED=true`** (desarrollo).
La contraseña se define con la variable `DEMO_PASSWORD` del seeder y **nunca se
versiona**. En la nube el seed viene desactivado (`false`): crea el primer
administrador por API o desde el panel del proveedor.

| Rol | Alcance |
|---|---|
| ADMIN | Todo el sistema |
| GERENTE | Reportes, tarifas, supervisión |
| RECEPCIONISTA | Reservas, check-in/out, cobros de su sede |
| HOUSEKEEPING | Tareas de limpieza |
| CLIENTE | Reservas propias |

> En producción: `APP_SEED_ENABLED=false` y usuarios creados por API.

---

## 3. Roles y permisos (RBAC)

Los roles son **datos**, no un `enum`. El admin puede crear roles nuevos desde
`POST /api/admin/roles` sin recompilar.

### Permisos por rol (seeder)

| Módulo | ADMIN | GERENTE | RECEPCIONISTA | HOUSEKEEPING | CLIENTE |
|---|---|---|---|---|---|
| Usuarios | total | leer | leer | — | — |
| Roles | total | — | — | — | — |
| Sedes | total | — | — | — | — |
| Inventario | total | leer/editar | leer | leer | público |
| Reservas | total | leer | crear/checkin/out/cancelar | — | propias |
| Pagos | total | leer | registrar/aprobar | — | propios |
| Housekeeping | total | leer/verificar | leer | leer/actualizar | — |
| Reportes | total | total | dashboard y ocupación | — | — |

### Funciones por rol

**ADMIN**
- CRUD usuarios, roles, permisos, sedes
- CRUD pisos, categorías, habitaciones, temporadas, tarifas
- Ve y gestiona todas las reservas de todas las sedes
- Desbloquea cuentas

**GERENTE**
- Reportes financieros: KPIs (ADR, RevPAR), ingresos por categoría/concepto
- Gestión de tarifas y temporadas
- Verifica limpieza (control de calidad)
- No crea usuarios ni cambia roles

**RECEPCIONISTA**
- Tablero de habitaciones de su sede
- Llegadas y salidas del día
- Crear reserva walk-in
- Check-in: asigna habitación, registra acompañantes
- Check-out: cobra saldo, cierra folio
- Registra cargos (minibar, restaurante)
- Aprueba pagos
- Dashboard operativo
- **No** modifica tarifas ni ve reportes históricos de ingresos

**HOUSEKEEPING**
- Ve sus tareas asignadas
- Avanza `PENDIENTE → EN_PROCESO → COMPLETADA`
- Reporta incidencias de mantenimiento
- **No** ve datos de huéspedes ni pagos

**CLIENTE**
- Busca disponibilidad y tarifas
- Crea reservas propias
- Paga depósito
- Ve sus reservas y folio
- Recibe notificaciones

---

## 4. Modelo de datos (35 tablas)

```
ORGANIZACIÓN                    INVENTARIO
├─ sedes                        ├─ pisos
├─ usuarios                     ├─ categorias_habitacion
├─ roles                        ├─ habitaciones
├─ permisos                     ├─ habitacion_estado_log (inmutable)
├─ rol_permiso                  ├─ temporadas / tarifas
├─ usuario_sede                 └─ imagenes
├─ usuario_rol
├─ intento_login (inmutable)    RESERVAS
├─ dispositivo_push             ├─ reservas
└─ notificaciones               ├─ reserva_habitaciones ← EXCLUDE anti-sobreventa
                                ├─ huespedes
ESTADÍA                         └─ politicas_cancelacion
├─ estadias
└─ estadia_huespedes ← EXCLUDE   SERVICIOS
                                ├─ productos
CUENTA                          ├─ solicitudes_consumo
├─ folios                       └─ solicitud_consumo_items
├─ cargos_folio
├─ pagos                        OPERACIÓN
└─ pago_eventos (inmutable)     ├─ tareas_limpieza
                                ├─ incidencias_mantenimiento
                                ├─ resenas
                                ├─ parametros
                                └─ auditoria_eventos (inmutable)
```

### Decisiones clave

**`Reserva` ≠ `Estadia`.** La reserva es compromiso comercial; la estadía es
ocupación real. Separarlas permite vender a futuro y detectar sobreventa antes
de la llegada.

**Se vende categoría, no habitación.** El cliente reserva "Matrimonial, 3
noches". La habitación física se asigna al reservar (si hay) o al check-in. Si
la 103 tiene una avería, se mueve al huésped a la 104 sin cancelar la venta.

**El dinero es una cuenta corriente.** `cargos_folio` suma, `pagos` resta, y un
trigger mantiene `folios.saldo`. Guardar un `total` en la reserva impediría
registrar un minibar a las 2 AM.

**Los roles son datos.** `rol` + `permiso` + `rol_permiso` permite crear
"CAJERO" mañana sin tocar código.

---

## 5. Reglas de negocio blindadas en PostgreSQL

### 5.1 Anti-sobreventa (la más importante)

```sql
ALTER TABLE reserva_habitaciones
ADD CONSTRAINT excl_reserva_sin_solapamiento
EXCLUDE USING gist (
    habitacion_id WITH =,
    daterange(check_in, check_out, '[)') WITH &&
)
WHERE (estado = 'ACTIVA' AND habitacion_id IS NOT NULL);
```

**Por qué en la base de datos:** dos recepcionistas haciendo check-in al mismo
segundo con un `if (disponible)` en Java produce doble reserva. La restricción
es atómica y no se puede saltar con código con errores.

**El `[)` es crítico:** si A sale el 15 y B entra el 15, no hay conflicto. Es la
misma mañana de limpieza con dos huéspedes distintos.

### 5.2 Un huésped, una habitación a la vez

```sql
ALTER TABLE estadia_huespedes
ADD CONSTRAINT excl_huesped_sin_solapamiento
EXCLUDE USING gist (
    huesped_id WITH =,
    daterange(fecha_entrada, fecha_salida, '[)') WITH &&
);
```

### 5.3 Máquina de estados de habitación

```
DISPONIBLE ──check-in──► OCUPADA
OCUPADA ──check-out──► LIMPIEZA      (nunca directo a DISPONIBLE)
LIMPIEZA ──housekeeping VERIFICADA──► DISPONIBLE
DISPONIBLE ──admin──► MANTENIMIENTO
MANTENIMIENTO ──admin──► DISPONIBLE
cualquiera ──admin──► FUERA_SERVICIO
```

**Corrección al diseño inicial:** el check-out lleva a LIMPIEZA, no a
MANTENIMIENTO. Si cada salida bloquea la habitación en mantenimiento, se pierde
inventario todo el día.

### 5.4 Habitación ocupada no se edita

`PUT /api/habitaciones/{id}` devuelve **409** si la habitación está `OCUPADA`.
No se puede cambiar número, piso ni categoría mientras haya un huésped: la
estadía quedaría apuntando a una habitación incoherente.

### 5.5 Inmutabilidad de auditoría

Triggers bloquean `UPDATE` y `DELETE` en `pago_eventos`, `intento_login`,
`auditoria_eventos` y `habitacion_estado_log`. Un intento devuelve error SQL y
el handler lo traduce a **409 `AUDITORIA_INMUTABLE`**.

### 5.6 Saldo calculado por trigger

`cargos_folio` (no anulados) − (`pagos` COMPLETADO − reembolsos COMPLETADO) = `folios.saldo`.
Se recalcula en cada `INSERT/UPDATE/DELETE`. Un reembolso es dinero devuelto al
huésped: **aumenta** el saldo (V12). La columna es de solo lectura para JPA: solo
la escribe el trigger.

---

## 6. Flujo de reserva

```
1. Cliente busca disponibilidad
   GET /api/disponibilidad?sedeId=1&checkIn=...&checkOut=...

2. Crea reserva
   POST /api/reservas
   → estado PENDIENTE
   → expiraEn = now() + 30 min
   → folio creado + cargos de alojamiento (noche por noche)
   → notificación a recepción

3. Paga depósito (50%)
   POST /api/reservas/{id}/pagos  { idempotencyKey }
   → PENDIENTE

4. Recepción aprueba
   POST /api/pagos/{pagoId}/aprobar
   → COMPLETADO
   → reserva pasa a CONFIRMADA automáticamente

5. Check-in
   POST /api/reservas/{id}/check-in
   → valida depósito pagado
   → habitación pasa a OCUPADA
   → reserva EN_CURSO

6. Consumos
   POST /api/reservas/{id}/cargos  (minibar, restaurante)

7. Check-out
   POST /api/estadias/{id}/check-out
   → exige saldo cero
   → habitación a LIMPIEZA
   → tarea de housekeeping URGENTE
   → reserva COMPLETADA

8. Housekeeping verifica
   PATCH /api/housekeeping/tareas/{id}  VERIFICADA
   → habitación DISPONIBLE
```

**Reserva sin depósito:** el job `ReservaExpiracionJob` la cancela a los 30 min
y libera el inventario.

**Cancelación con reembolso:**
- `> 48 h` antes → 100 % de lo pagado
- `24–48 h` → 50 %
- `< 24 h` o no-show → sin reembolso

La política se **congela** en la reserva al crearla: cambiarla después no altera
reservas antiguas.

---

## 7. API

### Público

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/auth/login` | Login con bloqueo progresivo |
| POST | `/api/auth/register` | Registro de cliente |
| POST | `/api/auth/social` | Login social (ID Token de Firebase) |
| GET | `/api/sedes` | Sedes activas con foto |
| GET | `/api/categorias?sedeId=` | Categorías con precio base y foto |
| GET | `/api/disponibilidad?sedeId=&checkIn=&checkOut=` | Oferta por fechas (incluye foto y descripción) |
| GET | `/api/imagenes/{id}` | Foto del catálogo (binario, cacheable) |
| GET | `/api/resenas` | Reseñas visibles de la portada |
| GET | `/pago/qr/{token}` | Página de la pasarela simulada (se abre escaneando el QR) |
| POST | `/pago/qr/{token}/confirmar` | El cliente declara el pago: queda `EN_VERIFICACION` para recepción |

### Autenticado

| Método | Ruta |
|---|---|
| GET | `/api/auth/me` |
| POST | `/api/auth/cambiar-password` |
| GET | `/api/reservas/mias` |
| POST | `/api/reservas` |
| GET | `/api/reservas/{id}` |
| POST | `/api/reservas/{id}/cancelar` |
| GET | `/api/reservas/{id}/folio` |
| POST | `/api/reservas/{id}/pagos` |
| GET | `/api/reservas/{reservaId}/pago/qr` | Intención de pago con QR (JSON con URL) |
| GET | `/api/reservas/{reservaId}/qr` | PNG del QR para mostrar en la app |
| GET | `/api/reservas/{reservaId}/resena` | Estado: ¿puede opinar?, ¿ya lo hizo? |
| POST | `/api/reservas/{reservaId}/resena` | Publicar reseña de una estancia completada |
| GET | `/api/resenas/mias` | Mis reseñas |
| GET | `/api/notificaciones` |
| POST | `/api/notificaciones/{id}/leer` |
| POST | `/api/imagenes` | Subir foto (multipart, protegido) |
| DELETE | `/api/imagenes/{id}` | Borrar foto (protegido) |

### Servicio a la habitación (cliente)

| Método | Ruta |
|---|---|
| GET | `/api/productos?categoria=` |
| POST | `/api/servicio-habitacion` |
| GET | `/api/servicio-habitacion/mias` |
| POST | `/api/servicio-habitacion/{id}/cancelar` |

### Recepción

| Método | Ruta |
|---|---|
| GET | `/api/rooms?sedeId=&categoriaId=` |
| POST | `/api/reception/check-out/{reservationId}` |
| POST | `/api/reception/walk-in` |
| GET | `/api/reception/walk-in/buscar` |
| GET | `/api/habitaciones?sedeId=&estado=` |
| GET | `/api/habitaciones/{id}` |
| PATCH | `/api/habitaciones/{id}/estado` |
| GET | `/api/reservas?sedeId=&estado=&desde=&hasta=` |
| POST | `/api/reservas/{id}/check-in` |
| POST | `/api/estadias/{id}/check-out` |
| GET | `/api/estadias/activas` |
| POST | `/api/reservas/{id}/cargos` |
| POST | `/api/cargos/{id}/anular` |
| POST | `/api/pagos/{id}/aprobar` |
| POST | `/api/pagos/{id}/rechazar` |
| GET | `/api/pagos/pendientes` |
| GET | `/api/servicio-habitacion/pendientes` |
| GET | `/api/servicio-habitacion/estado/{estado}` |
| POST | `/api/servicio-habitacion/{id}/aprobar` |
| POST | `/api/servicio-habitacion/{id}/rechazar` |
| POST | `/api/servicio-habitacion/{id}/entregar` |
| GET | `/api/housekeeping/tareas` |
| PATCH | `/api/housekeeping/tareas/{id}` |
| GET | `/api/reportes/dashboard?sedeId=` |
| GET | `/api/reportes/ocupacion?...` |
| PATCH | `/api/resenas/{id}/visibilidad` | Moderar reseña (ocultar/mostrar) |

### Admin

| Método | Ruta |
|---|---|
| GET/POST/PUT | `/api/admin/usuarios` |
| PATCH | `/api/admin/usuarios/{id}/estado` |
| POST | `/api/admin/usuarios/{id}/reset-password` |
| GET/POST | `/api/admin/roles` |
| PUT/DELETE | `/api/admin/roles/{id}` |
| GET | `/api/admin/permisos` |
| GET/POST/PUT/DELETE | `/api/admin/sedes` |
| GET/POST/PUT | `/api/admin/productos` |
| GET | `/api/admin/usuarios/{id}/bloqueo` |
| POST | `/api/admin/usuarios/{id}/desbloquear` |
| GET | `/api/reportes/kpis` |
| GET | `/api/reportes/ingresos/categoria` |
| GET | `/api/reportes/ingresos/concepto` |

### Códigos

`400` validación · `401` credenciales · `403` sin permiso · `404` no existe ·
`409` conflicto (habitación ocupada, solapamiento, saldo pendiente) ·
`429` cuenta bloqueada · `500` error interno

---

## 8. Cómo consumir desde la app iOS

### Endpoints por pantalla

| Pantalla SwiftUI | Endpoints |
|---|---|
| Login | `POST /auth/login` |
| Buscar disponibilidad | `GET /sedes`, `GET /disponibilidad` |
| Detalle de categoría | `GET /categorias?sedeId=` |
| Crear reserva | `POST /reservas` |
| Pagar depósito | `POST /reservas/{id}/pagos` |
| Mis reservas | `GET /reservas/mias` |
| Detalle reserva | `GET /reservas/{id}` |
| Cancelar | `POST /reservas/{id}/cancelar` |
| Notificaciones | `GET /notificaciones`, `POST /notificaciones/{id}/leer` |
| Tablero recepción | `GET /habitaciones?sedeId=`, `GET /reservas?sedeId=` |
| Check-in | `POST /reservas/{id}/check-in` |
| Check-out | `POST /estadias/{id}/check-out` |
| Cargos | `POST /reservas/{id}/cargos` |
| Tareas limpieza | `GET /housekeeping/tareas` |
| Dashboard admin | `GET /reportes/dashboard` |

### Ejemplo de reserva (JSON)

```json
POST /api/reservas
Authorization: Bearer <jwt>

{
  "sedeId": 1,
  "lineas": [{
    "categoriaId": 2,
    "checkIn": "2027-02-10",
    "checkOut": "2027-02-12",
    "adultos": 2,
    "ninos": 0
  }]
}
```

Respuesta:

```json
{
  "id": 1,
  "codigo": "RES-2026-00001",
  "estado": "PENDIENTE",
  "montoTotal": 480.00,
  "depositoRequerido": 240.00,
  "expiraEn": "2026-11-06T21:36:21-05:00",
  "lineas": [{
    "categoriaNombre": "Matrimonial",
    "habitacionNumero": "103",
    "precioNoche": 240.00,
    "noches": 2,
    "subtotal": 480.00
  }]
}
```

### Pago con idempotencia

```json
POST /api/reservas/1/pagos
{
  "tipo": "DEPOSITO",
  "metodo": "TARJETA",
  "monto": 240.00,
  "idempotencyKey": "ios-<uuid>"
}
```

Si el cliente reintenta con la misma key, devuelve el pago original sin cobrar
dos veces. **La app debe generar la key una vez y conservarla.**

`tipo` admite `DEPOSITO` o `SALDO`; el pago queda pendiente hasta que recepción
lo aprueba. `REEMBOLSO` se rechaza (`400 REEMBOLSO_NO_PERMITIDO`): los reembolsos
solo los genera la cancelación según la política de la reserva.

---

## 9. Pruebas

```bash
./mvnw clean verify
```

| Clase | Qué prueba |
|---|---|
| `ContextoTest` | Arranque con Flyway + validate + seeder |
| `EsquemaIntegridadTest` | Anti-sobreventa, fechas invertidas, auditoría inmutable, saldo por trigger, unicidad |
| `ReservaFlujoTest` | Depósito 50%, check-in/out, saldo, idempotencia, disponibilidad, reembolso, QR, RBAC |
| `PagoConcurrenciaTest` | 8 cobros/aprobaciones simultáneas → un solo pago; QR concurrente reutiliza el pago |
| `PagoQrTokensTest` | Firma HMAC: token válido, manipulado, otro secreto, expirado, sin datos personales |
| `SeguridadTest` | Login, bloqueo por intentos, token inválido, rutas protegidas |
| `PasswordAdminTest` | Cambio de contraseña: largo, demo, repetida, libera bloqueo |
| `ImagenServiceTest` | Reducción de fotos, sin ampliar, deduplicación por contenido, archivos no válidos |
| `ResenaTest` | Solo estancias completadas, una por reserva, ajenas, moderación |
| `AbstractIntegrationTest` | Base común: Testcontainers PostgreSQL 18 o PostgreSQL local |

Las pruebas usan **Testcontainers con PostgreSQL 18 real**: las restricciones
de exclusión no existen en H2 y no se pueden simular con mocks.

Si no hay Docker disponible, la suite usa un PostgreSQL local indicado por
`TEST_PG_URL`, `TEST_PG_USER` y `TEST_PG_PASSWORD` (ver
`src/test/resources/application-test.yaml`).

---

## 10. Fotos del catálogo

Las sedes y las categorías de habitación tienen una columna `imagen_url`.
Las fotos se sirven desde el backend (`/api/imagenes/**`, lectura pública,
subida protegida para admin/gerente) y las rutas se guardan en esa columna:

```
/api/imagenes/...
├─ sedes/         piura.jpg · trujillo.jpg · lima.jpg
└─ habitaciones/  simple.jpg · matrimonial.jpg · suite.jpg · doble.jpg
```

- **Landing pública**: hero con la foto de la sede elegida, tarjetas de las
  3 sedes y catálogo de habitaciones con foto, capacidad, camas, m² y precio.
  Al buscar fechas se muestran solo las categorías con disponibilidad real.
- **Admin → Estructura → Sedes**: permite cambiar la foto y los datos de
  cada sede, con vista previa y botones de foto sugerida.
- **Admin → Estructura → Categorías**: permite asignar la foto de cada
  categoría (ruta local o URL externa).
- Si una sede o categoría no tiene foto, la UI usa un respaldo por
  ciudad o por nombre de categoría; nunca queda un hueco vacío.
- `CatalogoSedesSeeder` completa pisos, categorías, habitaciones, temporadas
  y tarifas en **todas** las sedes activas de forma idempotente, con precios
  ajustados por plaza (Lima ×1.40, Trujillo ×1.10, Piura ×1.00).

Para usar fotos propias basta con reemplazar los archivos en `public/img/`
o cambiar la ruta desde el panel de administración.

---

## 11. Estructura

```
src/main/java/pe/agrocorp/hotel/
├─ config/       SecurityConfig, DataSeeder, CatalogoSedesSeeder, DatabaseUrl,
│                AuthProperties, FirebaseProperties, NegocioProperties
├─ controller/   Auth, Admin, Inventario, Reserva, Operaciones, Reporte,
│                WalkIn, ServicioHabitacion, Rooms, Imagen, PagoQr
├─ dto/          AuthDtos, InventarioDtos, ReservaDtos, ReporteDtos,
│                WalkInDtos, ServicioHabitacionDtos, RoomsDtos, PagoQrDtos
├─ exception/    BusinessException + GlobalExceptionHandler
├─ job/          ReservaExpiracionJob
├─ mapper/       DtoMapper
├─ model/        entidades JPA (incluye Producto, SolicitudConsumo, Resena)
├─ repository/   repositorios Spring Data
├─ security/     JWT, UsuarioPrincipal, SecurityUtils
└─ service/      Auth, UsuarioAdmin, Inventario, Reserva, Folio,
                 Estadia, Housekeeping, Notificacion, Reporte,
                 WalkIn, ServicioHabitacion, Rooms, FirebaseToken,
                 PagoQr, Imagen, Resena

src/main/resources/
├─ application.yaml             configuracion local
├─ application-cloud.yaml       perfil para Render + Neon
├─ application-prod.yaml        perfil de produccion
└─ db/migration/
   ├─ V1__esquema_inicial.sql
   ├─ V2__imagenes_catalogo.sql
   ├─ V3__descripcion_cargos_legible.sql
   ├─ V4__anular_cargos_reservas_canceladas.sql
   ├─ V5__servicio_habitacion.sql
   ├─ V6__proveedor_social.sql
   ├─ V7__un_deposito_por_reserva.sql
   ├─ V8__imagenes.sql
   ├─ V9__resenas.sql
   ├─ V10__credenciales_version.sql
   └─ V11__un_pago_abierto_por_reserva.sql

Dockerfile           imagen de despliegue (Java 25, multi-etapa)
render.yaml          blueprint: servicio web en Render
```

---

## 12. Servicio a la habitación

El cliente pide productos desde la app; **recepción los aprueba y el importe
se carga al folio**, que se liquida en el check-out. No es una tienda: no hay
pago en línea ni carrito persistente.

```
Cliente pide  →  PENDIENTE
Recepción aprueba  →  APROBADA  (crea cargo CONSUMO en el folio)
Recepción rechaza  →  RECHAZADA (motivo obligatorio)
Recepción entrega  →  ENTREGADA
```

**Reglas:**

| Regla | Motivo |
|---|---|
| Solo con estadía ACTIVA (check-in hecho) | El cargo necesita un folio al que ir |
| El total lo calcula el servidor | El cliente nunca envía precios |
| Nombre y precio congelados en la línea | Si sube el producto, la solicitud antigua no cambia |
| Aprobar es idempotente | Reintentar no duplica el cargo |
| Se anula, nunca se borra | Trazabilidad contable |

### Pago con QR (pasarela simulada)

**No mueve dinero real.** Reproduce el flujo de una pasarela de verdad para
demostrar el ciclo completo sin depender de un proveedor externo:

```
1. Cliente pide pagar     → POST/GET /api/reservas/{id}/pago/qr
                            crea un pago PENDIENTE con el monto exacto
2. Recibe un enlace       → /pago/qr/{token}  (token firmado con HMAC)
3. Escanea y abre         → página servida por el backend
4. Pulsa "ya pagué"       → POST /pago/qr/{token}/confirmar
                            el pago queda EN_VERIFICACION
5. Recepción verifica     → POST /api/pagos/{id}/aprobar (o /rechazar)
                            al aprobar el depósito, la reserva queda CONFIRMADA
```

**Garantías del token:**

| Propiedad | Cómo |
|---|---|
| Opaco | Solo lleva `pagoId` y expiración; ni montos ni datos personales |
| Infalsificable | HMAC-SHA256 con `PAGO_QR_SECRETO` |
| Caducable | 30 min (`PAGO_QR_VALIDEZ_MINUTOS`) |
| De un solo uso | El pago aprobado no se puede volver a confirmar |
| Un pago abierto por reserva | Índice único a nivel de base de datos |

El cliente **nunca** aprueba su propio pago: la página es pública y la pulsa
quien paga, así que no prueba que el dinero llegó. Lo aprueba recepción (como
con Yape/Plin) y, al conectar Mercado Pago, el paso 5 lo haría su webhook firmado.
Los pagos en verificación aparecen en `GET /api/pagos/pendientes`.

> **Demo local:** con el perfil `dev`, `app.pago-qr.auto-aprobar: true` hace que
> el botón apruebe al instante. En `cloud`/`prod` se ignora siempre.

> En `cloud`/`prod` viene **deshabilitado** por defecto (`PAGO_QR_HABILITADO`).
> En el blueprint de Render se activa a propósito porque es una demo.

---

## 13. Registro walk-in

Alta en mostrador para huéspedes sin reserva. Pensado para que **el
recepcionista rellene todo**: el cliente no necesita usar la app.

| Caso | Resultado |
|---|---|
| Documento y email nuevos | Crea `Usuario` (rol CLIENTE) + `Huesped` + contraseña temporal |
| Documento ya existe | Reutiliza la ficha, sin contraseña nueva |
| Email ya existe | Reutiliza la cuenta, crea solo la ficha |

La contraseña temporal se genera con `SecureRandom` (10 caracteres, alfabeto
sin ambigüedades) y **se devuelve una única vez** en la respuesta.

---

## 14. Login social

El cliente entra con Facebook. El flujo real es:

```
SDK de Facebook → token  →  Firebase Auth  →  ID Token  →  POST /api/auth/social
```

El **token de Facebook nunca llega al backend**; lo que viaja es el ID Token
de Firebase, cuya firma se verifica con el service account.

**Protección contra Account Takeover** (lo importante):

| Caso | Respuesta |
|---|---|
| Email nuevo | Crea la cuenta como CLIENTE |
| Mismo proveedor y `proveedor_id` | Inicia sesión |
| Mismo email, distinto `proveedor_id` | `409 PROVEEDOR_ID_MISMATCH` |
| Email con contraseña (LOCAL) | **`409 ACCOUNT_LINK_REQUIRED`** |

El último caso es el crítico: **nunca se vincula automáticamente por email**.
Si existe una cuenta con contraseña, el usuario debe iniciar sesión normal y
vincular Facebook desde su perfil.

Si `app.firebase.credentials` está vacío, el login social **se deshabilita** en
los perfiles `cloud`/`prod` (falla cerrado, nunca acepta un token sin firmar).
En desarrollo, `FIREBASE_MOCK=true` permite probar el flujo con el email del
body sin verificar nada: **nunca en producción**.

---

## 15. Pendiente / siguiente fase

| Ítem | Nota |
|---|---|
| Envío real de push (APNs) | La tabla `dispositivo_push` está lista; falta el cliente APNs |
| Vincular Facebook desde perfil | Endpoint para convertir una cuenta LOCAL en social |
| Sign in with Apple real | Hoy es solo visual (regla 4.8 de App Store) |
| Facturación electrónica SUNAT | Fuera de alcance |
| Channel manager (Booking, Expedia) | Integración externa |
| Night audit automático | El cargo por noche ya existe; falta el cierre diario programado |
