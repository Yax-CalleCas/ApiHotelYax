# Contexto del proyecto — Hotel PMS

> Archivo leído automáticamente por el agente al abrir este repositorio.
> Actualizado: 2026-11-08.

## Qué es

Sistema de administración hotelera multi-sede (reservas, check-in/out, folio,
pagos, reportes). **No es un proyecto nuevo**: ya existe y funciona.

| Capa | Ubicación | Stack |
|---|---|---|
| Backend | raíz (`src/`, `pom.xml`) | Java 25 · Spring Boot 4.1.2 · PostgreSQL 18 · Flyway · JWT · Testcontainers |
| Frontend web | `frontend/` | Angular (standalone components, `.page.ts`) |
| App iOS | `ios-hotel/` | SwiftUI · XcodeGen (`project.yml`) · iOS 17+ |
| Docs | `docs/` | `DISENO-BASE-DATOS.md` |

Puerto del backend: **8082**. Usuarios demo en `README.md`, contraseña `Hotel2026`.

## Estado del código

Última sesión de desarrollo (2026-11-07): se completó la **app iOS** y se
ajustaron `ReservaService`, `FolioService` y la migración
`V4__anular_cargos_reservas_canceladas.sql`.

Vistas iOS existentes:

```
ios-hotel/HotelApp/
  App/HotelApp.swift
  Core/{Networking,Services,Session,Security,Persistence,Models,Config,Notifications}
  Features/Auth/{LoginView,RegistroView}
  Features/Cliente/{BuscarView,MisReservasView}
  Features/Operacion/
    OperacionHomeView, HabitacionesView, DetalleReservaOperacionView,
    PagosPendientesView, TareasView, ReportesView, NotificacionesView,
    SedesAdminView, UsuariosAdminView, PerfilView
```

No hay `git` disponible en el PATH de este equipo (solo el repo `.git` creado
con 1 commit inicial). No ejecutes comandos `git` esperando que funcionen.

## Tarea actual (en curso)

**Montar un entorno macOS virtual en Windows para compilar y probar la app iOS**
(el usuario no tiene un Mac físico).

Equipo: Windows 11 Home Single Language, build 26300.
CPU Intel i5-13420H (8C/12T), 23.7 GB RAM, Intel (no AMD).
Discos: C: NVMe 475 GB (~89 GB libres), E: 238 GB (~56 GB libres).

### Trabajo cerrado: flujo de pago del 50 % + QR simulado

Corregido el "todo figura como pendiente" y añadido cobro con QR.
Detalle en `docs/FLUJO-PAGO.md`.

- `FolioService`: el depósito debe ser el monto **exacto** (antes se podía
  pagar S/ 1 y quedar CONFIRMADA), un solo pago abierto por reserva, no se
  cobra dos veces, montos en revisión descuentan saldo, aprobación con lock
  pesimista y revalidación de reserva cancelada.
- `ReservaService.expirarPendientes()`: ya **no** cancela reservas con pago
  en revisión; rechaza los pagos abiertos al liberar.
- `ReservaResumenDto`: nuevos campos `depositoPagado` y `pagoEnRevision`,
  resueltos en una sola consulta.
- `NotificacionService`: avisa al cliente al aprobar o rechazar un pago.
- `V7__un_deposito_por_reserva.sql`: índice único parcial en PostgreSQL.
- Claves de idempotencia con número de intento (iOS, web, recepción).
- Etiquetas: `PENDIENTE` → "Esperando depósito"; pago → "Por validar".
- iOS: Core Data guarda ambos campos con migración ligera y recreación de
  caché como último recurso (`NSNumber?`, nunca `Bool` no opcional).

**Pago con QR simulado** (`PagoQrService`, `PagoQrTokens`, `PagoQrController`):

- Token HMAC-SHA256 con `pagoId` + expiración; opaco (sin datos del huésped).
- Endpoints públicos `/pago/qr/**` (se abren desde la cámara, sin sesión);
  la seguridad es el token, no el login.
- La confirmación ocurre **en el servidor** y reutiliza `aprobarPago()`.
- Interruptor `app.pago-qr.habilitado`, **apagado en `application-prod.yaml`**.
- `GET /api/reservas/{id}/pago/qr` valida propiedad vía `reservaService.obtener()`.
- UI: QR en Angular y en iOS, con "Abrir pasarela" y recarga al volver de Safari.

**Escáner AVFoundation** (`EscanerQR.swift`, `EscanerQrView.swift`,
`CheckInQrView.swift`):

- `UIViewControllerRepresentable` sobre `AVCaptureSession` + metadatos: nativo.
- Dos modos: pago (cliente) y check-in (recepción).
- `GET /api/reservas/{id}/qr` devuelve un PNG con solo el código de reserva.
- `NSCameraUsageDescription` en `Info.plist`; `AVFoundation.framework` en
  `project.yml`.
- Verificado: PNG 480×480 que decodifica a `RES-2026-00001`; sin sesión, 401.

Verificado en ejecución real (backend + PostgreSQL, sin mocks): página sin
sesión 200, confirmación 200, reserva `CONFIRMADA`, `expiraEn: null`, saldo
672−336=336, token manipulado 400, idempotente (no duplica el cobro).

Pruebas: **65/65 en verde** contra PostgreSQL 18 local.

```bash
export TEST_PG_URL="jdbc:postgresql://localhost:5432/hotel_it_verify?sslmode=disable"
export TEST_PG_USER=postgres TEST_PG_PASSWORD=p12345
export JAVA_HOME="C:/Program Files/Java/jdk-26"
./mvnw test
```

> `JAVA_HOME` global apunta a jdk-17 y el proyecto exige 25: hay que exportar
> jdk-26 antes de compilar.
> Docker no arranca: el equipo está en la entrada BCD "macOS - sin
> hipervisor". `AbstractIntegrationTest` detecta Docker y cae a PostgreSQL
> local si no lo hay.

### Siguiente avance

**Compilar y probar en la VM macOS.** Todo el código está listo; falta la
verificación con Xcode.

Pasos allí:

1. `cd ios-hotel && xcodegen generate` (el `project.yml` ya incluye
   `AVFoundation.framework`).
2. Compilar en el simulador y en un iPhone real (la cámara NO funciona en el
   simulador; el escáner exige dispositivo físico).
3. Probar: reservar → pagar con QR → "Escanear con la cámara" → abrir
   pasarela → confirmar → reserva confirmada → "Tu código de check-in".
4. Probar en recepción: "Check-in QR" → escanear el QR del huésped → folio.

Si algo no compila, lo más probable está en `EscanerQR.swift` o
`EscanerQrView.swift`: son los únicos archivos que no he podido verificar con
un compilador de Swift.

### Despliegue en Render (verificado 2026-11-11)
Commits `a94aeb1` y `e0276e4` en `main`, desplegados y **probados en
producción** contra `https://hotel-pms-api-1som.onrender.com`:

| Comprobación | Resultado |
|---|---|
| `depositoPagado` / `pagoEnRevision` en `/reservas/mias` | ✅ llegan |
| Pagar S/ 1 como depósito | `400 DEPOSITO_MONTO_INCORRECTO` |
| Generar QR | `200`, monto 224.00 |
| Página del QR sin sesión | `200` |
| Confirmar desde la página | `200`, reserva `CONFIRMADA` |
| `expiraEn` tras pagar | `null` |
| Folio: 448.00 − 224.00 | `saldo 224.00` |
| `codigoOperacion` | `QR-4` |

`PAGO_QR_HABILITADO` y `PAGO_QR_SECRETO` ya están configuradas en el panel de
Render. Ojo: las envVars del `render.yaml` **no** se aplican con un simple
push; hacen falta Blueprint Sync o crearlas a mano.

> El plan free duerme el servicio: la primera petición tras inactividad puede
> tardar ~100 s. No es un fallo.

### Auditoría de seguridad (cerrada 2026-11-13)

Endurecimiento de `security/*`, `AuthController` y `SecurityConfig`. Tests:
**65/65 en verde** contra PostgreSQL 18 local (`SeguridadTest` cubre 8 casos).

| # | Hallazgo | Corrección |
|---|---|---|
| C1 | `cloud` no exigía `JWT_SECRET` y heredaba el secreto del repo → tokens `ADMIN` falsificables | `application-cloud.yaml` y `application-prod.yaml` declaran `${JWT_SECRET}` sin default; `JwtProperties` con `@NotBlank @Size(min=32)`; `JwtTokenProvider` aborta si detecta el secreto de desarrollo en `cloud`/`prod` |
| C2 | `/api/auth/social` público con Firebase en modo mock aceptaba el email del body → account takeover | `FirebaseTokenService` solo permite el mock sin perfil de despliegue **y** con `app.firebase.mock: true`; en nube responde `503 SOCIAL_NO_DISPONIBLE` |
| C3 | IDOR: `GET /reservas/{id}/folio`, `POST /reservas/{id}/pagos` y `POST /notificaciones/{id}/leer` no comprobaban propiedad | Nueva clase `security/ControlAccesoReserva`; se aplica en `FolioService.construirFolioPorReserva`, `FolioService.registrarPago`, `PagoQrService.generarParaReserva` y `NotificacionService.marcarLeida` (servicio, no solo controlador) |
| C4 | JWT de 24 h sin revocación; `logout` no hacía nada | Claim `ver` + columna `usuarios.credenciales_version` (migración `V10__credenciales_version.sql`). Se incrementa en `cambiarPassword`, `resetearPassword`, `cerrarTodasLasSesiones` (nuevo `POST /api/auth/cerrar-sesiones`) y al desactivar la cuenta. El filtro rechaza el token si no coincide |
| C5 | El filtro resolvía el usuario por `sub` (email mutable) | Resuelve por `uid` con `findByIdConRoles` |
| C6 | `render.yaml` desplegaba con `APP_CORS_ORIGINS: "*"` | `allowedOrigins` explícitos; `*` aborta el arranque en `cloud`/`prod`; `allowedHeaders` pasó de `*` a lista blanca |
| C7 | `POST /pago/qr/{token}/confirmar` público y sin CSRF | Se exige `Sec-Fetch-Site: same-origin`; `Referrer-Policy: no-referrer` (el token va en la URL); `no-store` |

Pendiente / aceptado: `csrf.disable()` sigue siendo correcto (Bearer en header,
`allowCredentials=false`); `register` y `login` no tienen rate limit por IP, y el
bloqueo progresivo por cuenta permite un DoS dirigido.

### Transacciones y concurrencia en pagos (cerrada 2026-11-13)

Pruebas: **65/65 en verde**. `PagoConcurrenciaTest` lanza 8 hilos reales
contra PostgreSQL (cada uno con su transacción) y verifica que no se dupliquen
cobros. Se comprobó por mutación: quitando los locks aparecen **3 depósitos
duplicados**, con ellos 1.

**No se usó `Isolation.SERIALIZABLE`.** En PostgreSQL es SSI y aborta con
SQLState 40001 bajo contención; JPA no reintenta solo, así que habría que
envolver cada llamada en Spring Retry desde un bean exterior (la
autoinvocación no pasa por el proxy). Los locks pesimistas dan la misma
garantía sin tormenta de reintentos.

**Orden de bloqueo único y total: reserva → folio → pago.** Al no haber
ciclos, PostgreSQL no puede reportar deadlock (40P01) entre estos caminos.

| Método | Antes | Ahora |
|---|---|---|
| `FolioService.registrarPago` | `@Transactional` sin lock: validaba saldo y tipo sin serializar | `findByIdForUpdate(reserva)` + `findByReservaIdForUpdate(folio)` + **doble check de idempotencia tras el lock** |
| `FolioService.aprobarPago` / `rechazarPago` | bloqueaban el pago primero (ciclo de espera posible con un cobro concurrente) | reserva → folio → pago |
| `FolioService.registrarReembolso` | `System.currentTimeMillis()` en la clave: dos cancelaciones simultáneas generaban dos reembolsos | clave `REFUND-<reserva>-<n>` derivada de un contador + lock del folio |
| `PagoQrService.generarParaReserva` | `findByReservaId` sin lock | mismo orden de bloqueo; `crearDeposito` recibe el folio ya bloqueado |
| `PagoRepository` | — | `findReservaIdPorPagoId`, `findFolioIdPorPagoId`, `countByFolioReservaIdAndTipo` |
| `FolioRepository` | solo `findByReservaId` | + `findByReservaIdForUpdate`, `findByIdForUpdate` |

`V11__un_pago_abierto_por_reserva.sql`: índice único parcial
`(folio_id) WHERE tipo='DEPOSITO' AND estado IN ('PENDIENTE','EN_VERIFICACION')`.
Complementa a `V7`, que solo cubría el depósito ya `COMPLETADO`.

`PessimisticLockingFailureException` se traduce a `409 CONFLICTO_CONCURRENCIA`
en lugar de 500. Tras una violación de constraint PostgreSQL aborta la
transacción completa, así que **no** se reintenta la lectura dentro del
`catch`: el cliente reenvía con la misma clave de idempotencia.

### Entorno macOS (en pausa)

| Componente | Estado |
|---|---|
| VMware Workstation Pro 17.6.4 | ✅ Instalado en `C:\Program Files (x86)\VMware\VMware Workstation\` |
| OC4VM 3.0.1 (OpenCore for VMware) | ✅ En `C:\Users\Paul\Downloads\Entorno mac\mac L\oc4vm-3.0.1\` |
| qemu-img 10.2.50 | ✅ En `C:\qemu` y añadido al PATH de usuario |
| Imagen recoveryOS de Sonoma | ✅ `sonoma.vmdk` (2 GB, verificado con chunklist) |
| VM configurada | ✅ Lista para instalar |
| macOS instalado | ❌ **Pendiente** |

### VM: `C:\Users\Paul\Downloads\Entorno mac\mac L\HotelPMS\`

```
macos.vmx        configuración — memsize 6144, numvcpus 4, guestOS darwin24-64
macos.vmdk       disco APFS de 500 GB (delgado, template OC4VM)
macos.nvram      NVRAM preconfigurada
opencore.iso     bootloader OpenCore (50 MB)
opencore.vmdk    descriptor del bootloader
sonoma.vmdk      medio de instalación (añadido como sata0:2)
sonoma.dmg       original Apple, 790 MB — se puede borrar
sonoma.chunklist verificación — se puede borrar
GUIA-INSTALACION.md   guía paso a paso completa
macos.vmx.bak / macos.vmx.backup-*   respaldos
```

Cambios aplicados al `.vmx`:

```ini
memsize = "6144"                 # bajado de 8192 por RAM libre del host
sata0:2.present = "TRUE"
sata0:2.fileName = "sonoma.vmdk"
sata0:2.deviceType = "disk"
sata0:2.startConnected = "TRUE"
```

**No se instaló Unlocker y no hace falta**: OC4VM arranca vía OpenCore con
`smc.present = "FALSE"`, y `vmwarebase.dll` de 17.6.4 ya incluye `darwin24-64`.

### Arranque sin hipervisor (crítico)

Hyper-V/VBS impide que VMware use VT-x y macOS no arranca. Se creó una entrada
BCD alternativa:

| Entrada | `hypervisorlaunchtype` |
|---|---|
| `Windows 11` (`{current}`, por defecto) | Auto |
| `macOS - sin hipervisor` (`{287a1654-dbdc-11f1-905b-c03532cf9c98}`) | Off |

Timeout del menú de arranque: 10 s. Si no aparece, pulsar F8 al encender.

Script que la crea/ajusta: `C:\Users\Paul\AppData\Local\Temp\opencode\fix-bcd-macos.ps1`
(requiere UAC). Log: `...\opencode\bcd-fix-log.txt`.
`bcdedit` falla con "Acceso denegado" si la consola no es de administrador.

### Siguiente paso

1. Reiniciar Windows y elegir **"macOS - sin hipervisor"**.
2. Verificar: `(Get-CimInstance Win32_ComputerSystem).HypervisorPresent` → `False`.
3. Abrir la VM y arrancar con el menú de OpenCore → **macOS Base System**.
4. Instalar Sonoma, apagar el disco `sonoma.vmdk` y luego instalar Xcode 16.x.

Detalle completo en `HotelPMS\GUIA-INSTALACION.md`.

## Convenciones de trabajo

- El usuario escribe en **español**; responder en español, conciso y directo.
- No hay `git`, `node`, `npm` ni `mvn` globales garantizados en el PATH:
  usar `./mvnw` desde la raíz del proyecto.
- Antes de borrar o mover archivos de la VM, confirmar con el usuario.
- Los comandos que tocan arranque, servicios o sistema requieren UAC:
  lanzar con `Start-Process -Verb RunAs` y avisar al usuario para que apruebe.
