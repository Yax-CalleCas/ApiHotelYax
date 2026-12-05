# Diseño de Base de Datos — Sistema Hotelero

Documento de análisis y diseño previo a la implementación.
Acompaña al backend en `hotel/`.

---

## Las 5 decisiones que definen el modelo

### 1. `Reserva` ≠ `Estadia`

| Concepto | Qué es | Cuándo existe |
|---|---|---|
| **Reserva** | Compromiso comercial a futuro | Desde que el cliente reserva |
| **Estadía** | Ocupación real de una habitación | Desde el check-in |

Si se unen: no se puede vender para dentro de un mes ni detectar sobreventa
antes de que el huésped llegue. **Son entidades separadas.**

### 2. Se vende un TIPO, no una HABITACIÓN

El cliente no reserva "la 304". Reserva "Matrimonial, 3 noches". La habitación
física se asigna al reservar (si hay disponibilidad) o al check-in.

**Por qué:** si se bloquea la 304 y esa habitación tiene una avería, se pierde
la venta. Vendiendo por categoría, se mueve al huésped a la 306 sin problema.

### 3. El dinero no es un campo `total`

Un folio hotelero es una **cuenta corriente**: cargos que suman, pagos que
restan. Guardar `total` en la reserva impide registrar un minibar consumido a
las 2 AM o explicar por qué el huésped pagó S/ 850 cuando el total era S/ 800.

**Cargos y pagos son dos tablas separadas.** El saldo se calcula con un trigger.

### 4. Los roles son datos, no un `enum`

`rol` + `permiso` + `rol_permiso` permite crear un rol "CAJERO" mañana sin
recompilar. Con `enum Rol {ADMIN, RECEPCIONISTA}`, cualquier rol nuevo requiere
un despliegue.

### 5. La anti-sobreventa va en PostgreSQL, no en Java

Dos recepcionistas haciendo check-in al mismo segundo con
`if (habitacion.estaLibre())` producen doble reserva. La única garantía real es
una restricción `EXCLUDE` con rango de fechas, atómica por definición.

---

## Mapa de módulos

```
┌─────────────────┐  ┌──────────────────┐  ┌─────────────────┐
│  ORGANIZACIÓN   │  │    INVENTARIO    │  │     TARIFAS     │
│  Sede           │  │  Piso            │  │  Temporada      │
│  Usuario        │  │  CategoriaHab.   │  │  Tarifa         │
│  Rol / Permiso  │  │  Habitacion      │  │                 │
└─────────────────┘  └──────────────────┘  └─────────────────┘
         │                    │                     │
         └────────────┬───────┴─────────────────────┘
                      ▼
         ┌────────────────────────┐
         │      RESERVAS          │
         │  Reserva               │
         │  ReservaHabitacion     │
         └────────────────────────┘
                      │
         ┌────────────┴────────────┐
         ▼                         ▼
┌─────────────────┐      ┌──────────────────┐
│    ESTADÍA      │      │     CUENTA       │
│  Estadia        │      │  Folio           │
│  EstadiaHuesped │      │  CargoFolio      │
│                 │      │  Pago            │
└─────────────────┘      │  PagoEvento      │
         │               └──────────────────┘
         ▼
┌─────────────────┐      ┌──────────────────┐
│  HOUSEKEEPING   │      │   NOTIFICACIÓN   │
│  TareaLimpieza  │      │  Notificacion    │
│  Incidencia     │      │  DispositivoPush │
└─────────────────┘      └──────────────────┘
```

---

## Entidades por módulo

### Módulo 1 — Organización y seguridad

#### `Sede`
| Campo | Tipo | Por qué |
|---|---|---|
| id | bigint PK | |
| nombre | varchar(100) | "Piura Centro", "Trujillo" |
| codigo | varchar(20) UNIQUE | Identificador corto para reportes |
| direccion, ciudad, pais | varchar | |
| telefono, email | varchar | |
| **zonaHoraria** | varchar(50) | Crítico si la cadena crece a otro país |
| **horaCheckIn / horaCheckOut** | time | Estándar 15:00 / 12:00. Afecta disponibilidad |
| activo | boolean | Cierre temporal sin borrar historial |

**Por qué `zonaHoraria`:** un hotel en Lima y otro en Bogotá no pueden compartir
`LocalDateTime` sin zona. Se usa `timestamptz` en toda la base.

#### `Usuario`
| Campo | Tipo | Por qué |
|---|---|---|
| id | bigint PK | |
| nombre, email UNIQUE, password (BCrypt) | | |
| telefono, fotoUrl | | |
| activo | boolean | Desactivar sin borrar |
| **motivoDesactivacion** | varchar(255) | Auditoría de por qué se desactivó |
| intentosFallidos, nivelBloqueo, bloqueadoHasta | | Bloqueo progresivo |
| ultimoLogin | timestamptz | |
| version | bigint | `@Version` para concurrencia |

**Por qué no se borra:** un recepcionista que renunció sigue siendo el actor de
miles de check-ins históricos. `DELETE` rompe la auditoría.

#### `Rol`
| Campo | Tipo | Por qué |
|---|---|---|
| id, nombre UNIQUE, descripcion | | |
| **esSistema** | boolean | Protege ADMIN de ser borrado |
| activo | boolean | |

Roles iniciales: `ADMIN`, `GERENTE`, `RECEPCIONISTA`, `HOUSEKEEPING`, `CLIENTE`.

#### `Permiso`
| Campo | Tipo | Por qué |
|---|---|---|
| id | | |
| **codigo** | varchar(60) UNIQUE | `reserva.crear`, `pago.aprobar` |
| modulo | varchar(40) | Agrupa para la UI: RESERVAS, PAGOS, INVENTARIO |
| descripcion | | |

#### `RolPermiso`
`rolId, permisoId` — PK compuesta.

#### `UsuarioSede`
| Campo | Por qué |
|---|---|
| usuarioId, sedeId | PK compuesta |
| **esPrincipal** | Su sede por defecto al entrar |

**Por qué existe:** sin ella, o todos ven todo (fallo de seguridad) o un usuario
solo puede pertenecer a una sede (no se puede rotar personal en vacaciones).

#### `IntentoLogin`
`emailHash`, `ip`, `userAgent`, `exito`, `motivo`, `creadoEn`.
**Solo INSERT**, con trigger que bloquea UPDATE/DELETE.

#### `DispositivoPush`
| Campo | Por qué |
|---|---|
| usuarioId | |
| **token** varchar(255) UNIQUE | Token APNs del iPhone |
| plataforma | IOS |
| activo, ultimaConexion | Purgar tokens muertos |

### Módulo 2 — Inventario físico

#### `Piso`
| Campo | Por qué |
|---|---|
| sedeId, numero, nombre | "Piso 3", "Penthouse" |
| UNIQUE(sedeId, numero) | |

**Por qué entidad y no un `int` en habitación:** permite ponerle nombre y
desactivar un piso en reforma.

#### `CategoriaHabitacion`
| Campo | Tipo | Por qué |
|---|---|---|
| sedeId | FK | Las categorías pueden variar por sede |
| nombre, descripcion | | "Matrimonial", "Suite", "VIP" |
| **capacidadAdultos / capacidadNinos** | int | Validar huéspedes por habitación |
| **camas** | int | |
| **metrosCuadrados** | decimal | Argumento de venta |
| UNIQUE(sedeId, nombre) | | |

**Por qué capacidad separada adultos/niños:** un niño de 3 años no ocupa cama.
Con `capacidad = 2` no se puede modelar "2 adultos + 1 bebé".

#### `Habitacion`
| Campo | Por qué |
|---|---|
| sedeId, pisoId, categoriaId | |
| **numero** varchar(10) | "304", "PH-1" — no es int, hay "304A" |
| estado | DISPONIBLE / OCUPADA / LIMPIEZA / MANTENIMIENTO / FUERA_SERVICIO |
| **motivoBloqueo** varchar(255) | Por qué está fuera de servicio |
| activo, version | |
| UNIQUE(sedeId, numero) | |

**Máquina de estados:**

```
DISPONIBLE ──check-in──────────► OCUPADA
OCUPADA ──check-out───────────► LIMPIEZA
LIMPIEZA ──housekeeping───────► DISPONIBLE
DISPONIBLE ──admin────────────► MANTENIMIENTO
MANTENIMIENTO ──admin─────────► DISPONIBLE
cualquiera ──admin────────────► FUERA_SERVICIO
```

**Corrección al diseño inicial:** tras el check-out la habitación pasa a
**LIMPIEZA**, no a mantenimiento. Si cada salida bloquea la habitación en
mantenimiento, se pierde inventario todo el día.

#### `HabitacionEstadoLog` (inmutable)
`habitacionId, estadoAnterior, estadoNuevo, motivo, actorId, actorRol, creadoEn`

**Por qué:** cuando el huésped reclama "mi habitación estaba sucia", se necesita
saber quién la marcó como limpia y cuándo.

### Módulo 3 — Tarifas

#### `Temporada`
| Campo | Por qué |
|---|---|
| sedeId, nombre | "Alta", "Baja", "Feriados Patrios" |
| fechaInicio, fechaFin | |
| **prioridad** | Si dos temporadas se solapan, cuál gana |
| activo | |

**Por qué:** un hotel no tiene precio fijo. Cobra distinto en Semana Santa.

#### `Tarifa`
| Campo | Por qué |
|---|---|
| categoriaId, temporadaId | |
| **precioNoche** decimal(10,2) | |
| **moneda** | PEN |
| **minimoNoches** | Evitar reservas de 1 noche en temporada alta |
| UNIQUE(categoriaId, temporadaId) | |

**Por qué la tarifa no está en `Habitacion`:** si el precio viviera en la
habitación, cambiar la tarifa de temporada alta modificaría el historial de
reservas pasadas. El precio histórico se congela en
`ReservaHabitacion.precioNoche`.

### Módulo 4 — Huéspedes

#### `Huesped`
| Campo | Tipo | Por qué |
|---|---|---|
| **usuarioId** | FK nullable | Si tiene cuenta en la app |
| tipoDocumento | DNI / PASAPORTE / CE / RUC | Obligatorio legalmente en Perú |
| numeroDocumento | UNIQUE(tipo, numero) | |
| nombres, apellidos | | |
| email, telefono | | |
| fechaNacimiento, nacionalidad | | |
| **notas** | text | "Alérgico a plumas", "Cliente recurrente" |

**Por qué `Huesped` separado de `Usuario`:** un huésped que llega al mostrador
sin app no tiene cuenta, pero sí necesita ficha. Y un usuario puede reservar
para su esposa, que es otro huésped.

#### `EstadiaHuesped`
| Campo | Por qué |
|---|---|
| estadiaId, huespedId | PK compuesta |
| **esTitular** | Quién responde por el pago |
| rol | TITULAR / ACOMPANANTE |
| fechaEntrada, fechaSalida | Sostienen la restricción anti-duplicidad |

### Módulo 5 — Reservas (el núcleo)

#### `Reserva`
| Campo | Tipo | Por qué |
|---|---|---|
| **codigo** varchar(20) UNIQUE | `RES-2026-00123` — el cliente lo cita por teléfono |
| sedeId | | |
| huespedTitularId | | |
| **canal** | WEB / APP / MOSTRADOR / TELEFONO / OTA | De dónde vino |
| estado | ver máquina | |
| **checkIn / checkOut** date | | Fechas globales |
| adultos, ninos | int | |
| **montoTotal** decimal(12,2) | Snapshot del cálculo | |
| **depositoRequerido** decimal(12,2) | 50 % por política | |
| **politicaCancelacionId** | FK | Congelada al reservar |
| **expiraEn** | timestamptz | Libera inventario si no paga |
| creadoPor | FK Usuario | Cliente o recepcionista |
| version | | |

**Por qué `canal`:** el reporte "reservas por canal" decide dónde invertir en
marketing. Sin este campo no se puede generar.

**Por qué `expiraEn`:** sin esto, un cliente bloquea una habitación para
siempre con una reserva que nunca paga.

**Por qué `politicaCancelacionId` congelada:** si mañana cambia la política a
"sin reembolso", las reservas antiguas deben conservar la suya.

#### `ReservaHabitacion` (línea)
| Campo | Por qué |
|---|---|
| reservaId | |
| categoriaId | Lo que se vendió |
| **habitacionId** nullable | Se asigna al check-in o antes |
| checkIn, checkOut date | Puede diferir del global (grupos) |
| **precioNoche** decimal(10,2) | **Congelado**: el historial no cambia |
| adultos, ninos | |
| estado | ACTIVA / CANCELADA / NO_SHOW |

**Por qué la tabla existe:** un grupo de 10 personas = 1 reserva + 5
habitaciones. Con `reserva.habitacionId` no se puede.

**Aquí va la restricción anti-sobreventa:**

```sql
ALTER TABLE reserva_habitaciones
ADD CONSTRAINT excl_reserva_sin_solapamiento
EXCLUDE USING gist (
    habitacion_id WITH =,
    daterange(check_in, check_out, '[)') WITH &&
)
WHERE (estado = 'ACTIVA' AND habitacion_id IS NOT NULL);
```

**El `[)` es la clave:** si A sale el 15 y B entra el 15, **no hay conflicto**.
Es la misma mañana de limpieza.

#### `PoliticaCancelacion`
| Campo | Por qué |
|---|---|
| nombre | "Flexible", "No reembolsable" |
| **horasLimiteReembolsoTotal** | 48 h antes → 100 % |
| **horasLimiteReembolsoParcial** | 24 h antes → 50 % |
| **porcentajeParcial** | 50 |
| **cargoNoShow** | % del total |

**Por qué es entidad y no constantes:** el gerente debe poder crear "Política
Grupos" sin que un programador toque el sistema.

### Módulo 6 — Estancia

#### `Estadia`
| Campo | Por qué |
|---|---|
| **reservaHabitacionId** UNIQUE | Una línea de reserva = una estadía |
| habitacionId | La física real |
| checkInReal, checkOutReal | timestamptz |
| **estado** | ACTIVA / FINALIZADA |
| recibidoPor | FK Usuario (quién hizo el check-in) |
| observacionesCheckIn | Estado de la habitación al entregar |

**Por qué separada de la reserva:** la reserva dice "llegará el 15". La estadía
dice "llegó el 15 a las 16:40, con la habitación en buen estado".

**Walk-in:** el recepcionista crea Reserva + ReservaHabitacion + Estadia en una
sola transacción. El modelo lo soporta sin casos especiales.

### Módulo 7 — Cuenta (el dinero)

#### `Folio`
| Campo | Por qué |
|---|---|
| **reservaId** UNIQUE | Una cuenta por reserva |
| estado | ABIERTO / CERRADO / EN_COBRANZA |
| **saldo** decimal(12,2) | Calculado por trigger: cargos no anulados − (pagos − reembolsos) completados |

**Por qué `saldo` persistido si es calculable:** el reporte de "cuentas por
cobrar" consulta miles de folios. Calcular la suma en cada uno es lento. Se
recalcula en cada movimiento mediante trigger. El reembolso resta de lo pagado
(V12), y JPA mapea la columna como solo lectura para no pisar el valor del trigger.

#### `CargoFolio`
| Campo | Por qué |
|---|---|
| folioId | |
| **concepto** | ALOJAMIENTO / MINIBAR / RESTAURANTE / LAVANDERIA / SERVICIO / AJUSTE / PENALIDAD |
| descripcion | "2 cervezas", "Noche 15 nov" |
| cantidad, precioUnitario, monto | |
| **fechaCargo** date | Para el reporte diario |
| **anulado** + motivoAnulacion | **Nunca se borra**; se anula |

**Por qué `ALOJAMIENTO` se genera por noche:** el *night audit* postea la tarifa
de cada habitación ocupada. Es el estándar de la industria y da el ingreso
diario real.

#### `Pago`
| Campo | Por qué |
|---|---|
| folioId | |
| **tipo** | DEPOSITO / SALDO / REEMBOLSO |
| metodo | EFECTIVO / TARJETA / TRANSFERENCIA / YAPE / PLIN |
| monto decimal(12,2) | |
| estado | PENDIENTE / EN_VERIFICACION / COMPLETADO / RECHAZADO / REEMBOLSADO |
| **idempotencyKey** varchar(64) UNIQUE | **Evita el doble cobro** |
| codigoOperacion UNIQUE nullable | N° de voucher |
| verificadoPor, verificadoEn | Quién lo aprobó |

**Por qué `idempotencyKey`:** el cliente toca "Pagar" dos veces por mala señal.
Sin esta clave se cobra dos veces; con ella, el segundo request devuelve el
mismo pago.

#### `PagoEvento` (inmutable)
`pagoId, estadoAnterior, estadoNuevo, monto, motivo, actorId, actorRol, ip,
userAgent, creadoEn` — triggers que bloquean UPDATE y DELETE.

### Módulo 8 — Housekeeping

#### `TareaLimpieza`
| Campo | Por qué |
|---|---|
| habitacionId | |
| **tipo** | SALIDA / ESTANCIA / PROFUNDA |
| estado | PENDIENTE / EN_PROCESO / COMPLETADA / VERIFICADA |
| **prioridad** | URGENTE (llega huésped) / NORMAL |
| asignadaA | FK Usuario (rol HOUSEKEEPING) |
| inicioEn, finEn | Para medir productividad |
| **verificadaPor** | Supervisor |

**Por qué `tipo`:** limpiar una habitación ocupada (cambio de toallas) no es lo
mismo que limpiar tras un check-out. Sin distinguir, no se puede priorizar.

**Por qué `verificadaPor`:** el estándar hotelero es doble control. La camarera
limpia, el supervisor verifica, y solo entonces la habitación pasa a
`DISPONIBLE`.

#### `IncidenciaMantenimiento`
`habitacionId, descripcion, prioridad, estado, reportadoPor, asignadoA,
resueltoEn, costo`

### Módulo 9 — Notificaciones

#### `Notificacion`
| Campo | Por qué |
|---|---|
| usuarioId | Destinatario |
| **tipo** | RESERVA_CREADA / CHECK_IN / CHECK_OUT / CANCELACION / PAGO_RECIBIDO |
| titulo, mensaje | |
| **leida** boolean | Para el badge de la app |
| **referenciaId + referenciaTipo** | Enlace al objeto: reserva 123 |

**Por qué `referenciaId`:** cuando el recepcionista toca "Nueva reserva #123",
la app debe abrir esa reserva. Sin esta referencia, solo ve texto.

### Módulo 10 — Configuración y auditoría

#### `Parametro`
`sedeId nullable (null = global), clave UNIQUE(sedeId, clave), valor, tipo`

**Por qué:** el depósito del 50 % no debe estar hardcodeado. Mañana el dueño
quiere 30 %. Con `Parametro`, lo cambia desde el panel.

#### `AuditoriaEvento` (inmutable)
`entidad, entidadId, accion, actorId, actorRol, datosAnteriores jsonb,
datosNuevos jsonb, ip, creadoEn`

---

## Diagrama de relaciones

```
Sede ─1:N─ Piso ─1:N─ Habitacion ─N:1─ CategoriaHabitacion
 │                         │                    │
 │                         │                    └─1:N─ Tarifa ─N:1─ Temporada
 │                         │
 │                    (asignada en)
 │                         │
 ├─1:N─ CategoriaHabitacion │
 │                         │
 ├─1:N─ UsuarioSede        │
 │                         │
 └─1:N─ Reserva ─1:N─ ReservaHabitacion ─N:1──┘
           │                    │
           │                    └─1:0..1─ Estadia ─1:N─ EstadiaHuesped
           │
           ├─N:1─ Huesped ─0..1─ Usuario ─N:N─ Rol ─N:N─ Permiso
           │
           ├─1:1─ Folio ─1:N─ CargoFolio
           │          └─1:N─ Pago ─1:N─ PagoEvento
           │
           └─N:1─ PoliticaCancelacion

Habitacion ─1:N─ TareaLimpieza
          └─1:N─ IncidenciaMantenimiento
          └─1:N─ HabitacionEstadoLog

Reserva ─1:N─ Notificacion (vía referencia)
Usuario ─1:N─ DispositivoPush
Usuario ─1:N─ IntentoLogin
```

---

## Invariantes que la BD impide

| # | Regla | Cómo |
|---|---|---|
| 1 | Sin solapamiento de reservas activas por habitación | `EXCLUDE USING gist` |
| 2 | `check_out > check_in` | `CHECK` |
| 3 | Un huésped no puede estar en 2 estadías activas | `EXCLUDE` sobre `estadia_huespedes` |
| 4 | Código de reserva único | `UNIQUE` |
| 5 | Documento de huésped único | `UNIQUE(tipo, numero)` |
| 6 | Habitación única por sede | `UNIQUE(sedeId, numero)` |
| 7 | Idempotencia de pago | `UNIQUE(idempotencyKey)` |
| 8 | Auditoría inmutable | Triggers |
| 9 | Cargo anulado no suma al saldo | Lógica del trigger |
| 10 | No hay 2 check-ins simultáneos | Cubierto por #1 |

---

## Las 3 correcciones al diseño inicial

### 1. Check-out → LIMPIEZA, no MANTENIMIENTO
El diseño original decía que tras la salida la habitación pasa a mantenimiento.
Eso bloquea el inventario todo el día. Debe pasar a **LIMPIEZA**, y solo si
housekeeping reporta avería pasa a **MANTENIMIENTO**.

### 2. Falta la entidad `Reserva`
El diseño original hablaba solo de "recepción". Sin reserva no se puede vender
a futuro ni detectar sobreventa antes de la llegada del huésped.

### 3. El reembolso no lo dispara el cliente
El diseño original decía "si no llega el reembolso se le hace desde la
recepción". Correcto: el cliente **solicita**, recepción **aprueba**. Si el
cliente pudiera disparar reembolsos desde su panel, sería un agujero de
seguridad.

---

## Orden de implementación

| Fase | Entidades | Resultado |
|---|---|---|
| **1** | Sede, Usuario, Rol, Permiso, UsuarioSede, IntentoLogin | Login + RBAC |
| **2** | Piso, CategoriaHabitacion, Habitacion, HabitacionEstadoLog | Inventario |
| **3** | Temporada, Tarifa, PoliticaCancelacion | Precios |
| **4** | Huesped, Reserva, ReservaHabitacion | Reservas + anti-sobreventa |
| **5** | Estadia, EstadiaHuesped | Check-in / check-out |
| **6** | Folio, CargoFolio, Pago, PagoEvento | Dinero |
| **7** | TareaLimpieza, IncidenciaMantenimiento | Operación |
| **8** | Notificacion, DispositivoPush | Mensajería |
| **9** | Parametro, AuditoriaEvento | Configuración |

**Estado actual: fases 1–9 implementadas.**

---

## Lo que NO se modeló (y por qué)

| Tentación | Por qué no |
|---|---|
| Channel manager (Booking, Expedia) | Integración externa, fuera de alcance |
| Precios dinámicos con IA | Requiere histórico de años |
| Programa de puntos / fidelización | Otro dominio completo |
| Restaurante con mesas y comandas | Es otro PMS |
| Facturación electrónica SUNAT | Trámite legal, no técnico |
| Multi-moneda con tipo de cambio | Añade complejidad sin valor académico |

---

## Datos de prueba

```
1 cadena
├── Sede Piura Centro   (2 pisos, 8 habitaciones)
├── Sede Trujillo Plaza (0 habitaciones)
└── Sede Lima Miraflores (0 habitaciones)

Roles: ADMIN, GERENTE, RECEPCIONISTA, HOUSEKEEPING, CLIENTE
23 permisos distribuidos entre los roles

Categorías (sede Piura):
  Simple       1 adulto,  1 cama, 18 m²   S/ 120 (baja) / 160 (alta)
  Matrimonial  2 adultos, 1 bebé, 1 cama, 24 m²  S/ 180 / 240
  Suite        2 adultos, 2 niños, 2 camas, 38 m²  S/ 320 / 420

Habitaciones: 101-104 (piso 1), 201-204 (piso 2)
Temporadas: baja (ene-may), alta (jun-dic)
```
