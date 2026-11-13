import { Component, OnInit, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventarioService } from '../../core/services/inventario.service';
import { AdminService } from '../../core/services/admin.service';
import { NotificationService } from '../../core/services/notification.service';
import {
  CategoriaHabitacion,
  Sede,
  Tarifa,
  Temporada,
} from '../../core/models/api.models';
import { SolesPipe, FechaCortaPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';
import { ModalComponent } from '../../shared/ui/modal.component';

/**
 * Tarifas por temporada.
 *
 * El precio de una habitación no es fijo: depende de la categoría y de la
 * temporada vigente. Al reservar se congela el precio en la línea, por lo que
 * cambiar una tarifa no altera reservas pasadas.
 */
@Component({
  selector: 'app-admin-tarifas',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule, SolesPipe, FechaCortaPipe, EmptyStateComponent, ModalComponent],
  template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Ingresos</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Tarifas</h1>
          <p class="mt-1 text-[13px] text-ink-500">
            Precio por noche según categoría y temporada.
          </p>
        </div>

        <select class="field !w-auto !min-h-0 !py-2 text-[12px]" [(ngModel)]="sedeId" (change)="cargar()">
          @for (sede of sedes(); track sede.id) {
            <option [ngValue]="sede.id">{{ sede.nombre }}</option>
          }
        </select>
      </div>

      <div class="flex gap-1.5">
        @for (t of tabs; track t.valor) {
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition"
            [class]="tab() === t.valor
              ? 'bg-ink-900 text-white shadow-sm'
              : 'bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50'"
            (click)="tab.set(t.valor)"
          >
            {{ t.etiqueta }}
          </button>
        }
      </div>

      <!-- TEMPORADAS -->
      @if (tab() === 'temporadas') {
        <div class="flex justify-end">
          <button type="button" class="btn-primary btn-sm" (click)="abrirTemporada()">
            <lucide-icon name="plus" class="h-3.5 w-3.5" [strokeWidth]="2.2" />Nueva temporada
          </button>
        </div>

        @if (temporadas().length === 0) {
          <app-empty-state titulo="Sin temporadas"
            mensaje="Crea temporadas (alta, baja, feriados) para definir precios diferenciados." />
        } @else {
          <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            @for (t of temporadas(); track t.id) {
              <article class="card p-5">
                <div class="flex items-start justify-between">
                  <p class="font-display text-[17px] font-semibold text-ink-900">{{ t.nombre }}</p>
                  <span class="badge-neutral text-[10px]">Prioridad {{ t.prioridad }}</span>
                </div>
                <p class="mt-2 text-[12px] text-ink-600">
                  {{ t.fechaInicio | fechaCorta }} → {{ t.fechaFin | fechaCorta }}
                </p>
                <p class="mt-1 text-[10px] text-ink-400">
                  Si dos temporadas se solapan, gana la de mayor prioridad.
                </p>
              </article>
            }
          </div>
        }
      }

      <!-- TARIFAS -->
      @if (tab() === 'tarifas') {
        <div class="grid gap-5 lg:grid-cols-[280px_1fr]">
          <!-- Selector de categoría -->
          <div class="card overflow-hidden self-start">
            <div class="border-b border-ink-100 px-4 py-3">
              <h2 class="text-[11px] font-bold uppercase tracking-wider text-ink-900">Categorías</h2>
            </div>
            <ul class="divide-y divide-ink-100">
              @for (c of categorias(); track c.id) {
                <li>
                  <button
                    type="button"
                    class="w-full px-4 py-3 text-left text-[12px] transition"
                    [class]="categoriaSeleccionada()?.id === c.id
                      ? 'bg-brand-50 font-semibold text-brand-800'
                      : 'text-ink-700 hover:bg-ink-50'"
                    (click)="seleccionarCategoria(c)"
                  >
                    {{ c.nombre }}
                  </button>
                </li>
              }
            </ul>
          </div>

          <!-- Tarifas de la categoría -->
          <div class="space-y-4">
            @if (!categoriaSeleccionada()) {
              <app-empty-state icono="coins" titulo="Selecciona una categoría"
                mensaje="Elige una categoría para ver y editar sus tarifas por temporada." />
            } @else {
              <div class="card overflow-hidden">
                <div class="flex items-center justify-between border-b border-ink-100 px-5 py-4">
                  <div>
                    <h2 class="text-[13px] font-semibold text-ink-900">
                      {{ categoriaSeleccionada()!.nombre }}
                    </h2>
                    <p class="text-[10px] text-ink-400">
                      Una tarifa por temporada
                    </p>
                  </div>
                  <button type="button" class="btn-primary btn-sm" (click)="abrirTarifa()">
                    <lucide-icon name="plus" class="h-3.5 w-3.5" [strokeWidth]="2.2" />Tarifa
                  </button>
                </div>

                @if (tarifas().length === 0) {
                  <p class="px-5 py-8 text-center text-[12px] text-ink-400">
                    Esta categoría no tiene tarifas. Sin tarifa no se puede reservar.
                  </p>
                } @else {
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Temporada</th>
                        <th>Vigencia</th>
                        <th class="text-right">Precio/noche</th>
                        <th class="text-right">Mín. noches</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (t of tarifas(); track t.id) {
                        <tr>
                          <td class="font-medium">{{ t.temporadaNombre }}</td>
                          <td class="text-[11px] text-ink-500">
                            {{ vigenciaDe(t.temporadaId) }}
                          </td>
                          <td class="text-right font-semibold tabular-nums">
                            {{ t.precioNoche | soles }}
                          </td>
                          <td class="text-right tabular-nums">{{ t.minimoNoches }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                }
              </div>

              <div class="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3">
                <p class="text-[11px] leading-relaxed text-sky-800">
                  <strong>Cómo funciona:</strong> al crear una reserva, el servidor busca la
                  tarifa de la temporada que cubre la fecha de entrada. Ese precio se
                  <strong>congela</strong> en la reserva: si luego cambias la tarifa, el historial
                  no se altera.
                </p>
              </div>
            }
          </div>
        </div>
      }
    </div>

    <!-- Modal temporada -->
    <app-modal [abierto]="modalTemporada()" titulo="Nueva temporada" (cerrar)="modalTemporada.set(false)">
      <div class="space-y-4">
        <div>
          <label for="nombreTemp" class="label">Nombre</label>
          <input id="nombreTemp" class="field" [(ngModel)]="formTemporada.nombre"
                 placeholder="Temporada alta, Feriados Patrios..." />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="inicio" class="label">Inicio</label>
            <input id="inicio" type="date" class="field" [(ngModel)]="formTemporada.fechaInicio" />
          </div>
          <div>
            <label for="fin" class="label">Fin</label>
            <input id="fin" type="date" class="field" [(ngModel)]="formTemporada.fechaFin" />
          </div>
        </div>
        <div>
          <label for="prioridad" class="label">Prioridad</label>
          <input id="prioridad" type="number" min="0" class="field"
                 [(ngModel)]="formTemporada.prioridad" />
          <p class="hint">Mayor número gana si dos temporadas se solapan.</p>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalTemporada.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarTemporada()">
            Crear
          </button>
        </div>
      </div>
    </app-modal>

    <!-- Modal tarifa -->
    <app-modal [abierto]="modalTarifa()" titulo="Nueva tarifa" (cerrar)="modalTarifa.set(false)">
      <div class="space-y-4">
        <div>
          <label for="temporada" class="label">Temporada</label>
          <select id="temporada" class="field" [(ngModel)]="formTarifa.temporadaId">
            @for (t of temporadas(); track t.id) {
              <option [ngValue]="t.id">{{ t.nombre }}</option>
            }
          </select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="precio" class="label">Precio por noche</label>
            <input id="precio" type="number" min="0.01" step="0.01" class="field"
                   [(ngModel)]="formTarifa.precioNoche" />
          </div>
          <div>
            <label for="minimo" class="label">Mínimo de noches</label>
            <input id="minimo" type="number" min="1" class="field"
                   [(ngModel)]="formTarifa.minimoNoches" />
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalTarifa.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarTarifa()">
            Guardar
          </button>
        </div>
      </div>
    </app-modal>
  `,
})
export class AdminTarifasPage implements OnInit {
  private readonly inventario = inject(InventarioService);
  private readonly admin = inject(AdminService);
  private readonly notify = inject(NotificationService);

  readonly sedes = signal<Sede[]>([]);
  readonly categorias = signal<CategoriaHabitacion[]>([]);
  readonly temporadas = signal<Temporada[]>([]);
  readonly tarifas = signal<Tarifa[]>([]);
  readonly categoriaSeleccionada = signal<CategoriaHabitacion | null>(null);
  readonly tab = signal('temporadas');

  readonly modalTemporada = signal(false);
  readonly modalTarifa = signal(false);
  readonly guardando = signal(false);

  sedeId = 1;

  formTemporada = { nombre: '', fechaInicio: '', fechaFin: '', prioridad: 0 };
  formTarifa = { temporadaId: 0, precioNoche: 0, minimoNoches: 1 };

  readonly tabs = [
    { valor: 'temporadas', etiqueta: 'Temporadas' },
    { valor: 'tarifas', etiqueta: 'Tarifas' },
  ];

  ngOnInit(): void {
    this.admin.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0) this.sedeId = data[0].id;
      this.cargar();
    });
  }

  cargar(): void {
    this.inventario.temporadas(this.sedeId).subscribe((t) => {
      this.temporadas.set(t);
      if (t.length > 0) this.formTarifa.temporadaId = t[0].id;
    });

    this.inventario.categorias(this.sedeId).subscribe((c) => {
      this.categorias.set(c);
      if (this.categoriaSeleccionada()) {
        const misma = c.find((x) => x.id === this.categoriaSeleccionada()!.id);
        this.categoriaSeleccionada.set(misma ?? null);
        if (misma) this.cargarTarifas(misma.id);
      }
    });
  }

  seleccionarCategoria(categoria: CategoriaHabitacion): void {
    this.categoriaSeleccionada.set(categoria);
    this.cargarTarifas(categoria.id);
  }

  vigenciaDe(temporadaId: number): string {
    const t = this.temporadas().find((x) => x.id === temporadaId);
    if (!t) return '—';
    return `${t.fechaInicio} → ${t.fechaFin}`;
  }

  abrirTemporada(): void {
    const anio = new Date().getFullYear();
    this.formTemporada = {
      nombre: '',
      fechaInicio: `${anio}-01-01`,
      fechaFin: `${anio}-12-31`,
      prioridad: 0,
    };
    this.modalTemporada.set(true);
  }

  guardarTemporada(): void {
    if (this.guardando()) return;

    if (!this.formTemporada.nombre.trim() || !this.formTemporada.fechaInicio
        || !this.formTemporada.fechaFin) {
      this.notify.error('Completa nombre y fechas.');
      return;
    }

    if (this.formTemporada.fechaFin < this.formTemporada.fechaInicio) {
      this.notify.error('La fecha fin no puede ser anterior al inicio.');
      return;
    }

    this.guardando.set(true);

    this.inventario
      .crearTemporada({
        sedeId: this.sedeId,
        nombre: this.formTemporada.nombre.trim(),
        fechaInicio: this.formTemporada.fechaInicio,
        fechaFin: this.formTemporada.fechaFin,
        prioridad: this.formTemporada.prioridad,
      })
      .subscribe({
        next: () => {
          this.guardando.set(false);
          this.modalTemporada.set(false);
          this.notify.exito('Temporada creada.');
          this.cargar();
        },
        error: (err: { error?: { message?: string } }) => {
          this.guardando.set(false);
          this.notify.error(err?.error?.message ?? 'No se pudo crear la temporada.');
        },
      });
  }

  abrirTarifa(): void {
    if (!this.categoriaSeleccionada()) {
      this.notify.error('Selecciona una categoría primero.');
      return;
    }
    if (this.temporadas().length === 0) {
      this.notify.error('Crea una temporada primero.');
      return;
    }

    this.formTarifa = {
      temporadaId: this.temporadas()[0].id,
      precioNoche: 0,
      minimoNoches: 1,
    };
    this.modalTarifa.set(true);
  }

  guardarTarifa(): void {
    if (this.guardando()) return;

    if (this.formTarifa.precioNoche <= 0) {
      this.notify.error('El precio debe ser mayor a cero.');
      return;
    }

    this.guardando.set(true);

    this.inventario
      .crearTarifa({
        categoriaId: this.categoriaSeleccionada()!.id,
        temporadaId: this.formTarifa.temporadaId,
        precioNoche: this.formTarifa.precioNoche,
        minimoNoches: this.formTarifa.minimoNoches,
      })
      .subscribe({
        next: () => {
          this.guardando.set(false);
          this.modalTarifa.set(false);
          this.notify.exito('Tarifa guardada.');
          this.cargarTarifas(this.categoriaSeleccionada()!.id);
        },
        error: (err: { error?: { message?: string } }) => {
          this.guardando.set(false);
          this.notify.error(err?.error?.message ?? 'No se pudo guardar la tarifa.');
        },
      });
  }

  private cargarTarifas(categoriaId: number): void {
    this.inventario.tarifas(categoriaId).subscribe((t) => this.tarifas.set(t));
  }
}
