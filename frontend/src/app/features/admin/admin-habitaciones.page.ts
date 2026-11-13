import { Component, OnInit, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventarioService } from '../../core/services/inventario.service';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import {
  CategoriaHabitacion,
  EstadoHabitacion,
  Habitacion,
  ListaHabitaciones,
  Piso,
  ResumenEstados,
  Sede,
} from '../../core/models/api.models';
import { SolesPipe, EstadoHabitacionPipe } from '../../shared/pipes/formato.pipes';
import { ModalComponent } from '../../shared/ui/modal.component';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';

/** Tablero de habitaciones y CRUD de inventario. */
@Component({
  selector: 'app-admin-habitaciones',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule, EstadoHabitacionPipe, ModalComponent, EmptyStateComponent],
  template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Inventario</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Habitaciones</h1>
          <p class="mt-1 text-[13px] text-ink-500">Tablero operativo y gestión del inventario.</p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <select class="field !w-auto !min-h-0 !py-2 text-[12px]" [ngModel]="sedeId" (ngModelChange)="cambiarSede($event)">
            @for (sede of sedes(); track sede.id) {
              <option [ngValue]="sede.id">{{ sede.nombre }}</option>
            }
          </select>
          @if (auth.esAdmin()) {
            <button type="button" class="btn-primary btn-sm" (click)="abrirCrear()"><lucide-icon name="plus" class="h-3.5 w-3.5" [strokeWidth]="2.2" />Nueva habitación</button>
          }
        </div>
      </div>

      <!-- Resumen -->
      @if (resumen(); as r) {
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Total</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-ink-900">{{ r.total }}</p>
          </div>
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Disponibles</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-brand-700">{{ r.disponibles }}</p>
          </div>
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Ocupadas</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-ink-900">{{ r.ocupadas }}</p>
          </div>
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Limpieza</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-info-700">{{ r.limpieza }}</p>
          </div>
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Mantenimiento</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-danger-700">{{ r.mantenimiento }}</p>
          </div>
        </div>
      }

      <!-- Filtros -->
      <div class="flex flex-wrap gap-1.5">
        @for (f of filtros; track f.valor) {
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition"
            [class]="estadoFiltro() === f.valor
              ? 'bg-ink-900 text-white shadow-sm'
              : 'bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50'"
            (click)="filtrar(f.valor)"
          >
            {{ f.etiqueta }}
          </button>
        }
      </div>

      @if (cargando()) {
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          @for (n of [1, 2, 3, 4, 5, 6]; track n) {
            <div class="card h-24 animate-pulse"></div>
          }
        </div>
      } @else if (habitaciones().length === 0) {
        <app-empty-state icono="bed-double" titulo="Sin habitaciones" mensaje="Crea la primera habitación para esta sede." />
      } @else {
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          @for (h of habitaciones(); track h.id) {
            <article class="card overflow-hidden transition hover:shadow-md" [class]="bordePorEstado(h.estado)">
              <button type="button" class="w-full p-4 text-left" (click)="abrirDetalle(h)">
                <p class="font-display text-[20px] font-semibold leading-none text-ink-900">{{ h.numero }}</p>
                <p class="mt-1 text-[10px] text-ink-400">{{ h.categoriaNombre }}</p>
                <p class="mt-1 text-[10px] text-ink-400">Piso {{ h.pisoNumero }}</p>

                <span class="mt-2.5 inline-block" [class]="badgePorEstado(h.estado)">
                  {{ h.estado | estadoHabitacion }}
                </span>
              </button>
            </article>
          }
        </div>
      }
    </div>

    <!-- Modal detalle / acciones -->
    <app-modal [abierto]="seleccionada() !== null" [titulo]="'Habitación ' + (seleccionada()?.numero ?? '')" (cerrar)="seleccionada.set(null)">
      @if (seleccionada(); as h) {
        <div class="space-y-4">
          @if (fotoDe(h); as foto) {
            <img [src]="foto" [alt]="h.categoriaNombre"
                 class="h-40 w-full rounded-xl border border-ink-200 object-cover" />
          }

          <div class="grid grid-cols-2 gap-3 text-[12px]">
            <div class="rounded-lg bg-ink-50 px-3 py-2">
              <p class="text-[10px] text-ink-400">Categoría</p>
              <p class="font-medium">{{ h.categoriaNombre }}</p>
            </div>
            <div class="rounded-lg bg-ink-50 px-3 py-2">
              <p class="text-[10px] text-ink-400">Piso</p>
              <p class="font-medium">{{ h.pisoNumero }}</p>
            </div>
            <div class="rounded-lg bg-ink-50 px-3 py-2">
              <p class="text-[10px] text-ink-400">Capacidad</p>
              <p class="font-medium">{{ h.capacidadAdultos }} adulto(s) + {{ h.capacidadNinos }} niño(s)</p>
            </div>
            <div class="rounded-lg bg-ink-50 px-3 py-2">
              <p class="text-[10px] text-ink-400">Estado</p>
              <p class="font-medium">{{ h.estado | estadoHabitacion }}</p>
            </div>
          </div>

          @if (h.estado === 'OCUPADA') {
            <div class="rounded-lg border border-warn-200 bg-warn-50 px-3.5 py-3">
              <p class="text-[11px] text-warn-800">
                La habitación está ocupada. Solo el check-out del huésped puede liberarla.
              </p>
            </div>
          }

          @if (h.estado === 'LIMPIEZA') {
            <div class="rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-3">
              <p class="text-[11px] text-sky-800">
                Está en limpieza. Solo housekeeping puede liberarla al verificar la tarea.
              </p>
            </div>
          }

          @if (auth.esAdmin() && h.estado !== 'OCUPADA' && h.estado !== 'LIMPIEZA') {
            <div class="border-t border-ink-100 pt-4">
              <p class="mb-2 text-[11px] font-semibold">Cambiar estado</p>
              <div class="flex flex-wrap gap-2">
                @if (h.estado !== 'DISPONIBLE') {
                  <button type="button" class="btn-primary btn-sm" (click)="cambiarEstado(h, 'DISPONIBLE')">
                    Marcar disponible
                  </button>
                }
                @if (h.estado === 'DISPONIBLE') {
                  <button type="button" class="btn-secondary btn-sm" (click)="abrirBloqueo(h, 'MANTENIMIENTO')">
                    Mantenimiento
                  </button>
                  <button type="button" class="btn-secondary btn-sm !text-danger-700" (click)="abrirBloqueo(h, 'FUERA_SERVICIO')">
                    Fuera de servicio
                  </button>
                }
              </div>
            </div>
          }

          @if (auth.esAdmin() && h.estado !== 'OCUPADA') {
            <button type="button" class="btn-secondary btn-sm w-full" (click)="abrirEditar(h)">
              Editar datos de la habitación
            </button>
          }
        </div>
      }
    </app-modal>

    <!-- Modal bloqueo -->
    <app-modal [abierto]="bloqueando() !== null" titulo="Bloquear habitación" (cerrar)="bloqueando.set(null)">
      <div class="space-y-4">
        <p class="text-[12px] text-ink-500">
          Indica el motivo. La habitación no estará disponible para reservas.
        </p>
        <input class="field" [(ngModel)]="motivoBloqueo" placeholder="Aire acondicionado averiado" />
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="bloqueando.set(null)">Cancelar</button>
          <button type="button" class="btn-primary" (click)="confirmarBloqueo()">Confirmar</button>
        </div>
      </div>
    </app-modal>

    <!-- Modal crear / editar -->
    <app-modal [abierto]="modalForm()" [titulo]="editando() ? 'Editar habitación' : 'Nueva habitación'" (cerrar)="cerrarForm()">
      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="piso" class="label">Piso</label>
            <select id="piso" class="field" [(ngModel)]="form.pisoId">
              @for (p of pisos(); track p.id) {
                <option [ngValue]="p.id">Piso {{ p.numero }}</option>
              }
            </select>
          </div>
          <div>
            <label for="cat" class="label">Categoría</label>
            <select id="cat" class="field" [(ngModel)]="form.categoriaId">
              @for (c of categorias(); track c.id) {
                <option [ngValue]="c.id">{{ c.nombre }}</option>
              }
            </select>
          </div>
        </div>

        <div>
          <label for="numero" class="label">Número</label>
          <input id="numero" class="field" [(ngModel)]="form.numero" placeholder="301" />
        </div>

        @if (editando()) {
          <label class="flex items-center gap-2 text-[12px]">
            <input type="checkbox" [(ngModel)]="form.activo" class="h-4 w-4 rounded" />
            Habitación activa
          </label>
        }

        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="cerrarForm()">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardar()">
            {{ editando() ? 'Actualizar' : 'Crear' }}
          </button>
        </div>
      </div>
    </app-modal>
  `,
})
export class AdminHabitacionesPage implements OnInit {
  readonly auth = inject(AuthService);
  private readonly inventario = inject(InventarioService);
  private readonly notify = inject(NotificationService);

  readonly sedes = signal<Sede[]>([]);
  readonly habitaciones = signal<Habitacion[]>([]);
  readonly resumen = signal<ResumenEstados | null>(null);
  readonly pisos = signal<Piso[]>([]);
  readonly categorias = signal<CategoriaHabitacion[]>([]);
  readonly cargando = signal(true);

  readonly seleccionada = signal<Habitacion | null>(null);
  readonly bloqueando = signal<Habitacion | null>(null);
  readonly modalForm = signal(false);
  readonly editando = signal<Habitacion | null>(null);
  readonly guardando = signal(false);

  sedeId = 1;
  estadoFiltro = signal<string | null>(null);
  motivoBloqueo = '';
  estadoBloquear: EstadoHabitacion = 'MANTENIMIENTO';

  form = { pisoId: 0, categoriaId: 0, numero: '', activo: true };

  readonly filtros = [
    { valor: null, etiqueta: 'Todas' },
    { valor: 'DISPONIBLE', etiqueta: 'Disponibles' },
    { valor: 'OCUPADA', etiqueta: 'Ocupadas' },
    { valor: 'LIMPIEZA', etiqueta: 'Limpieza' },
    { valor: 'MANTENIMIENTO', etiqueta: 'Mantenimiento' },
  ];

  ngOnInit(): void {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0) this.sedeId = data[0].id;
      this.cargar();
      this.cargarAuxiliares();
    });
  }

  cargar(): void {
    this.cargando.set(true);
    this.inventario.habitaciones(this.sedeId, this.estadoFiltro() ?? undefined).subscribe({
      next: (lista) => {
        this.habitaciones.set(lista.habitaciones);
        this.resumen.set(lista.resumen);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  /** Cambio de sede: recarga tablero y auxiliares (pisos/categorias de esa sede). */
  cambiarSede(id: number): void {
    this.sedeId = id;
    this.estadoFiltro.set(null);
    this.cargar();
    this.cargarAuxiliares();
  }

  filtrar(estado: string | null): void {
    this.estadoFiltro.set(estado);
    this.cargar();
  }

  /** Foto de la categoría de la habitación; respaldo local por nombre. */
  fotoDe(h: Habitacion): string | null {
    const categoria = this.categorias().find((c) => c.id === h.categoriaId);
    if (categoria?.imagenUrl) return categoria.imagenUrl;

    const n = h.categoriaNombre.toLowerCase();
    if (n.includes('suite') || n.includes('presidencial')) return '/img/habitaciones/suite.jpg';
    if (n.includes('matrimonial')) return '/img/habitaciones/matrimonial.jpg';
    if (n.includes('doble')) return '/img/habitaciones/doble.jpg';
    if (n.includes('simple') || n.includes('individual') || n.includes('estándar') || n.includes('estandar')) {
      return '/img/habitaciones/simple.jpg';
    }

    return null;
  }

  bordePorEstado(estado: string): string {
    switch (estado) {
      case 'DISPONIBLE': return 'border-l-4 border-l-emerald-500';
      case 'OCUPADA': return 'border-l-4 border-l-ink-800';
      case 'LIMPIEZA': return 'border-l-4 border-l-sky-500';
      case 'MANTENIMIENTO': return 'border-l-4 border-l-amber-500';
      default: return 'border-l-4 border-l-red-500';
    }
  }

  badgePorEstado(estado: string): string {
    switch (estado) {
      case 'DISPONIBLE': return 'badge-brand';
      case 'OCUPADA': return 'badge-neutral';
      case 'LIMPIEZA': return 'badge-info';
      case 'MANTENIMIENTO': return 'badge-warn';
      default: return 'badge-danger';
    }
  }

  abrirDetalle(h: Habitacion): void {
    this.seleccionada.set(h);
  }

  abrirBloqueo(h: Habitacion, estado: EstadoHabitacion): void {
    this.estadoBloquear = estado;
    this.motivoBloqueo = '';
    this.bloqueando.set(h);
  }

  confirmarBloqueo(): void {
    const h = this.bloqueando();
    if (!h) return;

    if (!this.motivoBloqueo.trim()) {
      this.notify.error('Indica el motivo del bloqueo.');
      return;
    }

    this.inventario.cambiarEstadoHabitacion(h.id, { estado: this.estadoBloquear, motivo: this.motivoBloqueo }).subscribe({
      next: () => {
        this.notify.exito('Estado actualizado.');
        this.bloqueando.set(null);
        this.seleccionada.set(null);
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) =>
        this.notify.error(err?.error?.message ?? 'No se pudo cambiar el estado.'),
    });
  }

  cambiarEstado(h: Habitacion, estado: EstadoHabitacion): void {
    this.inventario.cambiarEstadoHabitacion(h.id, { estado }).subscribe({
      next: () => {
        this.notify.exito('Estado actualizado.');
        this.seleccionada.set(null);
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) =>
        this.notify.error(err?.error?.message ?? 'No se pudo cambiar el estado.'),
    });
  }

  abrirCrear(): void {
    if (this.pisos().length === 0) {
      this.notify.error('Primero crea un piso en Estructura → Pisos para esta sede.');
      return;
    }
    if (this.categorias().length === 0) {
      this.notify.error('Primero crea una categoría en Estructura → Categorías para esta sede.');
      return;
    }

    this.editando.set(null);
    this.form = {
      pisoId: this.pisos()[0].id,
      categoriaId: this.categorias()[0].id,
      numero: '',
      activo: true,
    };
    this.modalForm.set(true);
  }

  abrirEditar(h: Habitacion): void {
    this.editando.set(h);
    this.form = {
      pisoId: h.pisoId,
      categoriaId: h.categoriaId,
      numero: h.numero,
      activo: h.activo,
    };
    this.modalForm.set(true);
  }

  cerrarForm(): void {
    this.modalForm.set(false);
    this.editando.set(null);
  }

  guardar(): void {
    if (this.guardando()) return;

    if (!this.form.numero.trim()) {
      this.notify.error('El número es obligatorio.');
      return;
    }

    if (!this.form.pisoId) {
      this.notify.error('Selecciona un piso para esta sede.');
      return;
    }

    if (!this.form.categoriaId) {
      this.notify.error('Selecciona una categoría para esta sede.');
      return;
    }

    this.guardando.set(true);
    const existente = this.editando();

    const peticion = existente
      ? this.inventario.actualizarHabitacion(existente.id, {
          pisoId: this.form.pisoId,
          categoriaId: this.form.categoriaId,
          numero: this.form.numero.trim(),
          activo: this.form.activo,
        })
      : this.inventario.crearHabitacion({
          sedeId: this.sedeId,
          pisoId: this.form.pisoId,
          categoriaId: this.form.categoriaId,
          numero: this.form.numero.trim(),
        });

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.cerrarForm();
        this.notify.exito(existente ? 'Habitación actualizada.' : 'Habitación creada.');
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) => {
        this.guardando.set(false);
        this.notify.error(err?.error?.message ?? 'No se pudo guardar.');
      },
    });
  }

  private cargarAuxiliares(): void {
    this.inventario.pisos(this.sedeId).subscribe((p) => this.pisos.set(p));
    this.inventario.categorias(this.sedeId).subscribe((c) => this.categorias.set(c));
  }
}
