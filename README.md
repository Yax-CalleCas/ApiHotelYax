# Hotel PMS — Backend Spring Boot

Sistema de administración hotelera multi-sede con reservas, check-in/out,
folio, pagos y reportes. Backend que consume la app iOS y preparado para un
frontend Angular.

**Stack:** Java 25 · Spring Boot 4.1.2 · PostgreSQL 18 · Flyway · JWT ·
Testcontainers

---

## 1. Arranque

### Local

```bash
# Base de datos
createdb hotelmg
# o: psql -U postgres -c "CREATE DATABASE hotelmg;"

# Arrancar (Flyway crea el esquema; el seeder carga datos demo)
export JAVA_HOME=/ruta/al/jdk-25      # o jdk-26
./mvnw spring-boot:run

# API en http://localhost:8082
```

### Nube (Render)

El repositorio incluye `Dockerfile` y `render.yaml`. Para desplegar:

1. Render Dashboard → **New → Blueprint** → conecta este repositorio.
2. Render lee `render.yaml` y crea el servicio web y la base de datos.
3. Rellena las variables marcadas como secretas en el panel.

| Variable | Obligatoria en nube | Notas |
|---|---|---|
| `JDBC_DATABASE_URL` | Sí | `jdbc:postgresql://host:5432/base?sslmode=require` |
| `DB_USER` / `DB_PASSWORD` | Sí | Las entrega Render |
| `JWT_SECRET` | Sí | **≥32 caracteres**; se genera automáticamente |
| `APP_CORS_ORIGINS` | Sí | Dominios permitidos separados por coma |
| `FIREBASE_CREDENTIALS` | No | Ruta al service account; sin él, modo mock |
| `FIREBASE_PROJECT_ID` | No | ID del proyecto Firebase |
| `APP_SEED_ENABLED` | No | `true` para cargar datos demo la primera vez |

### Variables de entorno (local)

| Variable | Defecto | Notas |
|---|---|---|
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://localhost:5432/hotelmg` | |
| `SPRING_DATASOURCE_USERNAME` | `postgres` | |
| `SPRING_DATASOURCE_PASSWORD` | `p12345` | Solo desarrollo |
| `JWT_SECRET` | valor de desarrollo | **≥32 caracteres** |
| `APP_SEED_ENABLED` | `true` | `false` en producción |
| `HOTEL_DEPOSITO_PORCENTAJE` | `50` | |
| `HOTEL_RESERVA_EXPIRACION_MINUTOS` | `30` | Libera reservas sin depósito |
| `SERVER_PORT` | `8082` | |

---

## 2. Usuarios demo

Contraseña de todos: **`Hotel2026`**

| Email | Rol | Alcance |
|---|---|---|
| `admin@hotel.com` | ADMIN | Todo el sistema |
| `gerente@hotel.com` | GERENTE | Reportes, tarifas, supervisión |
| `recepcion@hotel.com` | RECEPCIONISTA | Reservas, check-in/out, cobros (sede Piura) |
| `recepcion2@hotel.com` | RECEPCIONISTA | Turno tarde |
| `limpieza@hotel.com` | HOUSEKEEPING | Tareas de limpieza |
| `cliente@hotel.com` | CLIENTE | Reservas propias |

> En producción: `APP_SEED_ENABLED=false` y crear usuarios por API.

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

## 4. Modelo de datos (30 tablas)

```
ORGANIZACIÓN                    INVENTARIO
├─ sedes                        ├─ pisos
├─ usuarios                     ├─ categorias_habitacion
├─ roles                        ├─ habitaciones
├─ permisos                     ├─ habitacion_estado_log (inmutable)
├─ rol_permiso                  └─ temporadas / tarifas
├─ usuario_sede
├─ usuario_rol                  RESERVAS
├─ intento_login (inmutable)    ├─ reservas
├─ dispositivo_push             ├─ reserva_habitaciones ← EXCLUDE anti-sobreventa
└─ notificaciones               └─ politicas_cancelacion

ESTADÍA                         CUENTA
├─ estadias                     ├─ folios
└─ estadia_huespedes ← EXCLUDE ├─ cargos_folio
                                ├─ pagos
OPERACIÓN                       └─ pago_eventos (inmutable)
├─ tareas_limpieza
├─ incidencias_mantenimiento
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

`cargos_folio` (no anulados) − `pagos` (COMPLETADO) = `folios.saldo`.
Se recalcula en cada `INSERT/UPDATE/DELETE`.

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
| GET | `/api/sedes` | Sedes activas con foto |
| GET | `/api/categorias?sedeId=` | Categorías con precio base y foto |
| GET | `/api/disponibilidad?sedeId=&checkIn=&checkOut=` | Oferta por fechas (incluye foto y descripción) |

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
| GET | `/api/notificaciones` |
| POST | `/api/notificaciones/{id}/leer` |

### Recepción

| Método | Ruta |
|---|---|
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
| GET | `/api/housekeeping/tareas` |
| PATCH | `/api/housekeeping/tareas/{id}` |
| GET | `/api/reportes/dashboard?sedeId=` |
| GET | `/api/reportes/ocupacion?...` |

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

---

## 9. Pruebas

```bash
./mvnw clean verify
```

| Clase | Qué prueba |
|---|---|
| `ContextoTest` | Arranque con Flyway + validate + seeder |
| `EsquemaIntegridadTest` | Anti-sobreventa, fechas, inmutabilidad, saldo, unicidad |
| `ReservaFlujoTest` | Depósito 50%, check-in sin pago, check-out con saldo, flujo completo, idempotencia, disponibilidad, reembolso, RBAC |

Las pruebas usan **Testcontainers con PostgreSQL 18 real**: las restricciones
de exclusión no existen en H2 y no se pueden simular con mocks.

---

## 10. Fotos del catálogo

Las sedes y las categorías de habitación tienen una columna `imagen_url`.
El frontend sirve las fotos desde `frontend/public/img/`:

```
frontend/public/img/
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
- Si una sede o categoría no tiene foto, la UI usa un respaldo local por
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
├─ config/       SecurityConfig, DataSeeder, CatalogoSedesSeeder,
│                properties, filtros
├─ controller/   Auth, Admin, Inventario, Reserva, Operaciones, Reporte
├─ dto/          AuthDtos, InventarioDtos, ReservaDtos, ReporteDtos
├─ exception/    BusinessException + GlobalExceptionHandler
├─ job/          ReservaExpiracionJob
├─ mapper/       DtoMapper
├─ model/        20 entidades
├─ repository/   18 repositorios
├─ security/     JWT, UsuarioPrincipal, SecurityUtils
└─ service/      Auth, UsuarioAdmin, Inventario, Reserva, Folio,
                 Estadia, Housekeeping, Notificacion, Reporte

src/main/resources/db/migration/
├─ V1__esquema_inicial.sql
└─ V2__imagenes_catalogo.sql      (imagen_url en sedes y categorias)
```

---

## 12. Pendiente / siguiente fase

| Ítem | Nota |
|---|---|
| Envío real de push (APNs) | La tabla `dispositivo_push` está lista; falta el cliente APNs |
| Facturación electrónica SUNAT | Fuera de alcance |
| Channel manager (Booking, Expedia) | Integración externa |
| Night audit automático | El cargo por noche ya existe; falta el cierre diario programado |
| Frontend Angular | El backend expone todo lo necesario |
