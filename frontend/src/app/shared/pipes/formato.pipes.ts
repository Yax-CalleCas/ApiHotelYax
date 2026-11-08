import { Pipe, PipeTransform } from '@angular/core';

/**
 * Convierte una fecha del backend a `Date` sin desplazamiento de zona.
 *
 * El backend envia `yyyy-MM-dd` (sin hora). `new Date('2027-06-10')` lo
 * interpreta como medianoche UTC, que en Peru (UTC-5) cae el dia anterior:
 * la reserva del 10 se mostraba como 09. Por eso las fechas sin hora se
 * construyen como fecha local.
 */
function aFechaLocal(value: string | Date | null | undefined): Date | null {
  if (!value) return null;

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  // ISO sin hora: yyyy-MM-dd
  const soloFecha = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (soloFecha) {
    const [, anio, mes, dia] = soloFecha;
    return new Date(Number(anio), Number(mes) - 1, Number(dia));
  }

  const fecha = new Date(value);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
}

/** Importe en soles peruanos: 45.9 -> S/ 45.90 */
@Pipe({ name: 'soles' })
export class SolesPipe implements PipeTransform {
  private readonly formatter = new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  });

  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return 'S/ 0.00';
    }
    return this.formatter.format(value);
  }
}

/** Fecha y hora legible. */
@Pipe({ name: 'fecha' })
export class FechaPipe implements PipeTransform {
  transform(value: string | Date | null | undefined): string {
    const fecha = aFechaLocal(value);
    if (!fecha) return '—';
    return new Intl.DateTimeFormat('es-PE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(fecha);
  }
}

/** Solo fecha. */
@Pipe({ name: 'fechaCorta' })
export class FechaCortaPipe implements PipeTransform {
  transform(value: string | Date | null | undefined): string {
    const fecha = aFechaLocal(value);
    if (!fecha) return '—';
    return new Intl.DateTimeFormat('es-PE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(fecha);
  }
}

/** Texto legible de estado de reserva. */
@Pipe({ name: 'estadoReserva' })
export class EstadoReservaPipe implements PipeTransform {
  private readonly etiquetas: Record<string, string> = {
    PENDIENTE: 'Pendiente de pago',
    CONFIRMADA: 'Confirmada',
    EN_CURSO: 'En curso',
    COMPLETADA: 'Completada',
    CANCELADA: 'Cancelada',
    NO_SHOW: 'No se presentó',
  };

  transform(value: string | null | undefined): string {
    return value ? (this.etiquetas[value] ?? value) : '—';
  }
}

/** Texto legible de estado de habitación. */
@Pipe({ name: 'estadoHabitacion' })
export class EstadoHabitacionPipe implements PipeTransform {
  private readonly etiquetas: Record<string, string> = {
    DISPONIBLE: 'Disponible',
    OCUPADA: 'Ocupada',
    LIMPIEZA: 'En limpieza',
    MANTENIMIENTO: 'Mantenimiento',
    FUERA_SERVICIO: 'Fuera de servicio',
  };

  transform(value: string | null | undefined): string {
    return value ? (this.etiquetas[value] ?? value) : '—';
  }
}

/** Texto legible de estado de pago. */
@Pipe({ name: 'estadoPago' })
export class EstadoPagoPipe implements PipeTransform {
  private readonly etiquetas: Record<string, string> = {
    PENDIENTE: 'Pendiente',
    EN_VERIFICACION: 'En verificación',
    COMPLETADO: 'Completado',
    RECHAZADO: 'Rechazado',
    REEMBOLSADO: 'Reembolsado',
  };

  transform(value: string | null | undefined): string {
    return value ? (this.etiquetas[value] ?? value) : '—';
  }
}

/** Texto legible de concepto de cargo. */
@Pipe({ name: 'concepto' })
export class ConceptoPipe implements PipeTransform {
  private readonly etiquetas: Record<string, string> = {
    ALOJAMIENTO: 'Alojamiento',
    MINIBAR: 'Minibar',
    RESTAURANTE: 'Restaurante',
    LAVANDERIA: 'Lavandería',
    SERVICIO: 'Servicio',
    AJUSTE: 'Ajuste',
    PENALIDAD: 'Penalidad',
  };

  transform(value: string | null | undefined): string {
    return value ? (this.etiquetas[value] ?? value) : '—';
  }
}

/** Cuenta regresiva mm:ss. */
@Pipe({ name: 'cuentaRegresiva' })
export class CuentaRegresivaPipe implements PipeTransform {
  transform(segundos: number | null | undefined): string {
    const total = Math.max(0, Math.floor(segundos ?? 0));
    return `${Math.floor(total / 60)
      .toString()
      .padStart(2, '0')}:${(total % 60).toString().padStart(2, '0')}`;
  }
}

/** Texto legible de rol. */
@Pipe({ name: 'rol' })
export class RolPipe implements PipeTransform {
  private readonly etiquetas: Record<string, string> = {
    ADMIN: 'Administrador',
    GERENTE: 'Gerente',
    RECEPCIONISTA: 'Recepcionista',
    HOUSEKEEPING: 'Housekeeping',
    CLIENTE: 'Cliente',
  };

  transform(value: string | null | undefined): string {
    return value ? (this.etiquetas[value.toUpperCase()] ?? value) : '—';
  }
}
