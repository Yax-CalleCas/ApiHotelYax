import { Component, OnInit, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OperacionesService } from '../../core/services/admin.service';
import { InventarioService } from '../../core/services/inventario.service';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { Habitacion, TareaLimpieza } from '../../core/models/api.models';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';
import { FechaPipe } from '../../shared/pipes/formato.pipes';

/** Tablero de housekeeping: tareas y transiciones. */
@Component({
  selector: 'app-admin-tareas',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule, EmptyStateComponent, FechaPipe],
  template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Operación</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Housekeeping</h1>
          <p class="mt-1 text-[13px] text-ink-500">
            Una habitación solo pasa a disponible cuando la tarea está verificada.
          </p>
        </div>

        @if (auth.esAdmin() || auth.esRecepcionista()) {
          <button type="button" class="btn-primary btn-sm" (click)="abrirCrear()"><lucide-icon name="plus" class="h-3.5 w-3.5" [strokeWidth]="2.2" />Nueva tarea</button>
        }
      </div>

      <!-- Tabs -->
      <div class="flex flex-wrap gap-1.5">
        @for (f of filtros; track f.valor) {
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition"
            [class]="filtro() === f.valor
              ? 'bg-ink-900 text-white shadow-sm'
              : 'bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50'"
            (click)="cambiarFiltro(f.valor)"
          >
            {{ f.etiqueta }}
          </button>
        }
      </div>

      @if (cargando()) {
        <div class="space-y-3">
          @for (n of [1, 2, 3]; track n) { <div class="card h-20 animate-pulse"></div> }
        </div>
      } @else if (tareas().length === 0) {
        <app-empty-state icono="sparkles" titulo="Sin tareas" mensaje="No hay tareas de limpieza en este estado." />
      } @else {
        <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          @for (t of tareas(); track t.id) {
            <article class="card overflow-hidden" [class]="t.prioridad === 'URGENTE' ? 'border-l-4 border-l-amber-500' : ''">
              <div class="p-4">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <p class="font-display text-[20px] font-semibold leading-none text-ink-900">
                      Hab. {{ t.habitacionNumero }}
                    </p>
                    <p class="mt-1 text-[11px] text-ink-500">{{ t.tipo }}</p>
                  </div>
                  <span [class]="claseEstado(t.estado)">{{ t.estado }}</span>
                </div>

                @if (t.prioridad === 'URGENTE') {
                  <p class="mt-2 text-[10px] font-semibold text-warn-700"> URGENTE — llega huésped</p>
                }

                @if (t.inicioEn) {
                  <p class="mt-2 text-[10px] text-ink-400">Inicio: {{ t.inicioEn | fecha }}</p>
                }

                <div class="mt-3 flex flex-wrap gap-1.5 border-t border-ink-100 pt-3">
                  @if (t.estado === 'PENDIENTE') {
                    <button type="button" class="btn-primary btn-sm" (click)="avanzar(t, 'EN_PROCESO')">
                      Iniciar limpieza
                    </button>
                  }
                  @if (t.estado === 'EN_PROCESO') {
                    <button type="button" class="btn-primary btn-sm" (click)="avanzar(t, 'COMPLETADA')">
                      Marcar completada
                    </button>
                  }
                  @if (t.estado === 'COMPLETADA' && (auth.esAdmin() || auth.esGerente())) {
                    <button type="button" class="btn-primary btn-sm" (click)="avanzar(t, 'VERIFICADA')">
                      ✓ Verificar y liberar
                    </button>
                  }
                  @if (t.estado === 'COMPLETADA' && !auth.esAdmin() && !auth.esGerente()) {
                    <p class="text-[10px] text-ink-400">Pendiente de verificación del supervisor</p>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      }
    </div>

    <!-- Modal crear tarea -->
    @if (modalCrear()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <button type="button" class="absolute inset-0 bg-ink-950/45" (click)="modalCrear.set(false)"></button>
        <div class="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
          <h2 class="font-display text-[17px] font-semibold">Nueva tarea de limpieza</h2>

          <div class="mt-4 space-y-3">
            <div>
              <label for="hab" class="label">Habitación</label>
              <select id="hab" class="field" [(ngModel)]="nueva.habitacionId">
                @for (h of habitaciones(); track h.id) {
                  <option [ngValue]="h.id">Hab. {{ h.numero }} · {{ h.estado }}</option>
                }
              </select>
            </div>
            <div>
              <label for="tipo" class="label">Tipo</label>
              <select id="tipo" class="field" [(ngModel)]="nueva.tipo">
                <option value="SALIDA">Salida (check-out)</option>
                <option value="ESTANCIA">Estancia (cambio de toallas)</option>
                <option value="PROFUNDA">Profunda</option>
              </select>
            </div>
            <div>
              <label for="prio" class="label">Prioridad</label>
              <select id="prio" class="field" [(ngModel)]="nueva.prioridad">
                <option value="NORMAL">Normal</option>
                <option value="URGENTE">Urgente</option>
              </select>
            </div>
          </div>

          <div class="mt-5 flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="modalCrear.set(false)">Cancelar</button>
            <button type="button" class="btn-primary" (click)="crear()">Crear tarea</button>
          </div>
        </div>
      </div>
    }
  `,
})
export class AdminTareasPage implements OnInit {
  readonly auth = inject(AuthService);
  private readonly operaciones = inject(OperacionesService);
  private readonly inventario = inject(InventarioService);
  private readonly notify = inject(NotificationService);

  readonly tareas = signal<TareaLimpieza[]>([]);
  readonly habitaciones = signal<Habitacion[]>([]);
  readonly cargando = signal(true);
  readonly filtro = signal<string | null>('PENDIENTE');
  readonly modalCrear = signal(false);

  nueva = { habitacionId: 0, tipo: 'SALIDA', prioridad: 'NORMAL' };

  readonly filtros = [
    { valor: null, etiqueta: 'Todas' },
    { valor: 'PENDIENTE', etiqueta: 'Pendientes' },
    { valor: 'EN_PROCESO', etiqueta: 'En proceso' },
    { valor: 'COMPLETADA', etiqueta: 'Completadas' },
  ];

  ngOnInit(): void {
    this.cargar();
    this.inventario.habitaciones(this.auth.sedePrincipal()?.id ?? 1).subscribe((l) => {
      this.habitaciones.set(l.habitaciones);
      this.nueva.habitacionId = l.habitaciones[0]?.id ?? 0;
    });
  }

  cambiarFiltro(valor: string | null): void {
    this.filtro.set(valor);
    this.cargar();
  }

  claseEstado(estado: string): string {
    switch (estado) {
      case 'PENDIENTE': return 'badge-warn';
      case 'EN_PROCESO': return 'badge-info';
      case 'COMPLETADA': return 'badge-brand';
      case 'VERIFICADA': return 'badge-neutral';
      default: return 'badge-neutral';
    }
  }

  avanzar(t: TareaLimpieza, estado: string): void {
    this.operaciones.actualizarTarea(t.id, estado).subscribe({
      next: () => {
        this.notify.exito(estado === 'VERIFICADA' ? 'Habitación liberada.' : 'Tarea actualizada.');
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) =>
        this.notify.error(err?.error?.message ?? 'No se pudo actualizar la tarea.'),
    });
  }

  abrirCrear(): void {
    this.modalCrear.set(true);
  }

  crear(): void {
    this.operaciones
      .crearTarea({
        habitacionId: this.nueva.habitacionId,
        tipo: this.nueva.tipo,
        prioridad: this.nueva.prioridad,
      })
      .subscribe({
        next: () => {
          this.modalCrear.set(false);
          this.notify.exito('Tarea creada.');
          this.cargar();
        },
        error: (err: { error?: { message?: string } }) =>
          this.notify.error(err?.error?.message ?? 'No se pudo crear la tarea.'),
      });
  }

  private cargar(): void {
    this.cargando.set(true);
    this.operaciones.tareas(this.filtro() ?? undefined).subscribe({
      next: (data) => {
        this.tareas.set(data);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }
}
