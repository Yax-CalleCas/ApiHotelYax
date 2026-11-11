/**
 * Contratos de la API hotelera (Spring Boot :8082).
 * Cada interfaz refleja un DTO real del backend.
 */

export type RolNombre = 'ADMIN' | 'GERENTE' | 'RECEPCIONISTA' | 'HOUSEKEEPING' | 'CLIENTE';

export type EstadoHabitacion =
  | 'DISPONIBLE'
  | 'OCUPADA'
  | 'LIMPIEZA'
  | 'MANTENIMIENTO'
  | 'FUERA_SERVICIO';

export type EstadoReserva =
  | 'PENDIENTE'
  | 'CONFIRMADA'
  | 'EN_CURSO'
  | 'COMPLETADA'
  | 'CANCELADA'
  | 'NO_SHOW';

export type EstadoPago =
  | 'PENDIENTE'
  | 'EN_VERIFICACION'
  | 'COMPLETADO'
  | 'RECHAZADO'
  | 'REEMBOLSADO';

export type TipoPago = 'DEPOSITO' | 'SALDO' | 'REEMBOLSO';

export type MetodoPago = 'EFECTIVO' | 'TARJETA' | 'TRANSFERENCIA' | 'YAPE' | 'PLIN';

export type CanalReserva = 'APP' | 'WEB' | 'MOSTRADOR' | 'TELEFONO' | 'OTA';

export type ConceptoCargo =
  | 'ALOJAMIENTO'
  | 'MINIBAR'
  | 'RESTAURANTE'
  | 'LAVANDERIA'
  | 'SERVICIO'
  | 'AJUSTE'
  | 'PENALIDAD';

/* ---------------- Autenticación ---------------- */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nombre: string;
  email: string;
  password: string;
  telefono?: string;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  usuario: Usuario;
}

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  telefono: string | null;
  fotoUrl: string | null;
  activo: boolean;
  motivoDesactivacion: string | null;
  ultimoLogin: string | null;
  roles: Rol[];
  sedes: Sede[];
  permisos: string[];
}

export interface Rol {
  id: number;
  nombre: string;
  descripcion: string | null;
  esSistema: boolean;
  activo: boolean;
  permisos: string[];
}

export interface Sede {
  id: number;
  nombre: string;
  codigo: string;
  direccion: string | null;
  ciudad: string | null;
  pais: string;
  telefono: string | null;
  email: string | null;
  zonaHoraria: string;
  horaCheckIn: string;
  horaCheckOut: string;
  activo: boolean;
  imagenUrl: string | null;
}

export interface CrearUsuarioRequest {
  nombre: string;
  email: string;
  password: string;
  telefono?: string;
  roles: string[];
  sedes?: number[];
}

export interface ActualizarUsuarioRequest {
  nombre: string;
  telefono?: string;
  fotoUrl?: string;
  roles?: string[];
  sedes?: number[];
}

export interface BloqueoCuenta {
  usuarioId: number;
  email: string;
  nombre: string;
  intentosFallidos: number;
  nivelBloqueo: number;
  bloqueado: boolean;
  bloqueadoHasta: string | null;
  reintentarEnSegundos: number | null;
}

export interface CrearSedeRequest {
  nombre: string;
  codigo: string;
  direccion?: string;
  ciudad?: string;
  telefono?: string;
  email?: string;
  horaCheckIn?: string;
  horaCheckOut?: string;
  imagenUrl?: string;
}

export interface CrearRolRequest {
  nombre: string;
  descripcion?: string;
  permisos?: string[];
}

/* ---------------- Inventario ---------------- */

export interface Piso {
  id: number;
  sedeId: number;
  numero: number;
  nombre: string | null;
  activo: boolean;
}

export interface CategoriaHabitacion {
  id: number;
  sedeId: number;
  nombre: string;
  descripcion: string | null;
  capacidadAdultos: number;
  capacidadNinos: number;
  camas: number;
  metrosCuadrados: number | null;
  activo: boolean;
  precioBase: number | null;
  imagenUrl: string | null;
}

export interface CrearCategoriaRequest {
  sedeId: number;
  nombre: string;
  descripcion?: string;
  capacidadAdultos: number;
  capacidadNinos: number;
  camas: number;
  metrosCuadrados?: number;
  imagenUrl?: string;
}

export interface Habitacion {
  id: number;
  sedeId: number;
  sedeNombre: string;
  pisoId: number;
  pisoNumero: number;
  categoriaId: number;
  categoriaNombre: string;
  numero: string;
  estado: EstadoHabitacion;
  motivoBloqueo: string | null;
  activo: boolean;
  capacidadAdultos: number;
  capacidadNinos: number;
}

export interface ResumenEstados {
  total: number;
  disponibles: number;
  ocupadas: number;
  limpieza: number;
  mantenimiento: number;
  fueraServicio: number;
}

export interface ListaHabitaciones {
  habitaciones: Habitacion[];
  resumen: ResumenEstados;
}

export interface CrearHabitacionRequest {
  sedeId: number;
  pisoId: number;
  categoriaId: number;
  numero: string;
}

export interface ActualizarHabitacionRequest {
  pisoId: number;
  categoriaId: number;
  numero: string;
  activo: boolean;
}

export interface CambiarEstadoHabitacionRequest {
  estado: EstadoHabitacion;
  motivo?: string;
}

export interface Temporada {
  id: number;
  sedeId: number;
  nombre: string;
  fechaInicio: string;
  fechaFin: string;
  prioridad: number;
  activo: boolean;
}

export interface CrearTemporadaRequest {
  sedeId: number;
  nombre: string;
  fechaInicio: string;
  fechaFin: string;
  prioridad?: number;
}

export interface Tarifa {
  id: number;
  categoriaId: number;
  categoriaNombre: string;
  temporadaId: number;
  temporadaNombre: string;
  precioNoche: number;
  moneda: string;
  minimoNoches: number;
  activo: boolean;
}

export interface CrearTarifaRequest {
  categoriaId: number;
  temporadaId: number;
  precioNoche: number;
  minimoNoches?: number;
}

export interface Disponibilidad {
  categoriaId: number;
  categoriaNombre: string;
  descripcion: string | null;
  imagenUrl: string | null;
  precioDesde: number;
  /** `null` cuando se muestra el catálogo sin consultar fechas. */
  habitacionesDisponibles: number | null;
  capacidadAdultos: number;
  capacidadNinos: number;
  camas: number;
  metrosCuadrados: number | null;
}

export interface HabitacionEstadoLog {
  id: number;
  estadoAnterior: string | null;
  estadoNuevo: string;
  motivo: string | null;
  actorId: number | null;
  actorRol: string | null;
  creadoEn: string;
}

/* ---------------- Reservas ---------------- */

export interface Huesped {
  id: number;
  usuarioId: number | null;
  tipoDocumento: string;
  numeroDocumento: string;
  nombres: string;
  apellidos: string;
  email: string | null;
  telefono: string | null;
  nacionalidad: string | null;
  notas: string | null;
}

export interface CrearHuespedRequest {
  tipoDocumento: string;
  numeroDocumento: string;
  nombres: string;
  apellidos: string;
  email?: string;
  telefono?: string;
  nacionalidad?: string;
  notas?: string;
}

export interface LineaReservaRequest {
  categoriaId: number;
  habitacionId?: number;
  checkIn: string;
  checkOut: string;
  adultos: number;
  ninos?: number;
}

export interface CrearReservaRequest {
  sedeId: number;
  huespedId?: number;
  huespedNuevo?: CrearHuespedRequest;
  lineas: LineaReservaRequest[];
  observaciones?: string;
  canal?: CanalReserva;
}

export interface ReservaHabitacion {
  id: number;
  categoriaId: number;
  categoriaNombre: string;
  habitacionId: number | null;
  habitacionNumero: string | null;
  checkIn: string;
  checkOut: string;
  precioNoche: number;
  adultos: number;
  ninos: number;
  subtotal: number;
  noches: number;
  estado: string;
}

export interface Reserva {
  id: number;
  codigo: string;
  sedeId: number;
  sedeNombre: string;
  estado: EstadoReserva;
  canal: CanalReserva;
  checkIn: string;
  checkOut: string;
  noches: number;
  adultos: number;
  ninos: number;
  montoTotal: number;
  depositoRequerido: number;
  expiraEn: string | null;
  huespedTitular: Huesped;
  lineas: ReservaHabitacion[];
  observaciones: string | null;
  folio: Folio | null;
  creadoEn: string | null;
}

export interface ReservaResumen {
  id: number;
  codigo: string;
  estado: EstadoReserva;
  huespedNombre: string;
  checkIn: string;
  checkOut: string;
  montoTotal: number;
  huespedTelefono: string | null;
  /** El depósito del 50 % ya fue aprobado. */
  depositoPagado: boolean;
  /** Hay un pago registrado esperando validación de recepción. */
  pagoEnRevision: boolean;
}

/* ---------------- Estancia ---------------- */

export interface Estadia {
  id: number;
  reservaId: number;
  reservaCodigo: string;
  habitacionId: number;
  habitacionNumero: string;
  checkInReal: string;
  checkOutReal: string | null;
  estado: string;
  huespedes: Huesped[];
}

export interface CheckInRequest {
  lineaId: number;
  habitacionId?: number;
  observaciones?: string;
  acompanantes?: { huespedId: number; esTitular?: boolean }[];
}

/* ---------------- Folio y pagos ---------------- */

export interface Cargo {
  id: number;
  concepto: ConceptoCargo;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  monto: number;
  fechaCargo: string;
  anulado: boolean;
  motivoAnulacion: string | null;
}

export interface Pago {
  id: number;
  tipo: TipoPago;
  metodo: MetodoPago;
  monto: number;
  moneda: string;
  estado: EstadoPago;
  codigoOperacion: string | null;
  motivoRechazo: string | null;
  creadoEn: string | null;
  verificadoEn: string | null;
}

export interface Folio {
  id: number;
  reservaId: number;
  estado: string;
  totalCargos: number;
  totalPagado: number;
  saldo: number;
  cargos: Cargo[];
  pagos: Pago[];
}

/* ---------------- Pago QR ---------------- */

export interface PagoQr {
  pagoId: number;
  monto: number;
  estado: EstadoPago;
  /** Enlace que contiene el QR (también se puede abrir directamente). */
  url: string;
  /** PNG en base64, listo para el atributo `src`. */
  imagenBase64: string;
  expiraEn: string | null;
}

export interface CrearCargoRequest {
  concepto: ConceptoCargo;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
}

export interface CrearPagoRequest {
  tipo: TipoPago;
  metodo: MetodoPago;
  monto: number;
  idempotencyKey: string;
  codigoOperacion?: string;
}

/* ---------------- Housekeeping ---------------- */

export interface TareaLimpieza {
  id: number;
  habitacionId: number;
  habitacionNumero: string;
  tipo: string;
  estado: string;
  prioridad: string;
  asignadaA: number | null;
  inicioEn: string | null;
  finEn: string | null;
}

export interface CrearTareaRequest {
  habitacionId: number;
  tipo: string;
  prioridad?: string;
  asignadaA?: number;
  observaciones?: string;
}

/* ---------------- Notificaciones ---------------- */

export interface Notificacion {
  id: number;
  tipo: string;
  titulo: string;
  mensaje: string;
  referenciaId: number | null;
  referenciaTipo: string | null;
  leida: boolean;
  creadoEn: string;
}

/* ---------------- Reportes ---------------- */

export interface OcupacionPorSede {
  sedeId: number;
  sedeNombre: string;
  habitaciones: number;
  ocupadas: number;
  porcentaje: number;
}

export interface Dashboard {
  totalHabitaciones: number;
  habitacionesOcupadas: number;
  porcentajeOcupacion: number;
  llegadasHoy: number;
  salidasHoy: number;
  reservasPendientes: number;
  tareasPendientes: number;
  ingresosMes: number;
  cuentasPorCobrar: number;
  porSede: OcupacionPorSede[];
}

export interface Kpi {
  desde: string;
  hasta: string;
  habitacionesDisponibles: number;
  habitacionesOcupadas: number;
  porcentajeOcupacion: number;
  ingresos: number;
  adr: number;
  revpar: number;
}

export interface IngresoPorCategoria {
  categoriaId: number;
  categoriaNombre: string;
  reservas: number;
  ingresos: number;
}

export interface IngresoPorConcepto {
  concepto: string;
  monto: number;
}

export interface OcupacionDiaria {
  fecha: string;
  ocupadas: number;
  disponibles: number;
  porcentaje: number;
}

export interface ReporteOcupacion {
  sedeId: number;
  desde: string;
  hasta: string;
  dias: OcupacionDiaria[];
}

/* ---------------- Errores ---------------- */

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  correlationId?: string;
  motivo?: string;
  intentosRestantes?: number;
  reintentarEnSegundos?: number;
  bloqueadoHasta?: string;
  nivel?: number;
  fieldErrors?: Record<string, string>;
}
