import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReporteService } from '../../core/services/admin.service';
import { InventarioService } from '../../core/services/inventario.service';
import {
  IngresoPorCategoria,
  IngresoPorConcepto,
  Kpi,
  OcupacionDiaria,
  ReporteOcupacion,
  Sede,
} from '../../core/models/api.models';
import { SolesPipe, FechaCortaPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';

/** Reportes financieros y de ocupación (ADMIN / GERENTE). */
@Component({
  selector: 'app-admin-reportes',
  standalone: true,
  imports: [CommonModule, FormsModule, SolesPipe, FechaCortaPipe],
  template: `
    <div class="space-y-6">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Análisis</p>
        <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Reportes</h1>
        <p class="mt-1 text-[13px] text-ink-500">KPIs de industria: ocupación, ADR y RevPAR.</p>
      </div>

      <!-- Filtros -->
      <div class="card p-4">
        <div class="grid gap-3 sm:grid-cols-3">
          <div>
            <label for="sede" class="label text-[11px]">Sede</label>
            <select id="sede" class="field" [(ngModel)]="sedeId" (change)="cargar()">
              @for (s of sedes(); track s.id) {
                <option [ngValue]="s.id">{{ s.nombre }}</option>
              }
            </select>
          </div>
          <div>
            <label for="desde" class="label text-[11px]">Desde</label>
            <input id="desde" type="date" class="field" [(ngModel)]="desde" (change)="cargar()" />
          </div>
          <div>
            <label for="hasta" class="label text-[11px]">Hasta</label>
            <input id="hasta" type="date" class="field" [(ngModel)]="hasta" (change)="cargar()" />
          </div>
        </div>
      </div>

      @if (cargando()) {
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          @for (n of [1, 2, 3, 4]; track n) { <div class="card h-28 animate-pulse"></div> }
        </div>
      } @else {
        <!-- KPIs -->
        @if (kpi(); as k) {
          <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div class="card p-5">
              <p class="text-[11px] uppercase tracking-wider text-ink-400">Ocupación</p>
              <p class="mt-1 font-display text-[30px] font-semibold leading-none text-ink-900">
                {{ k.porcentajeOcupacion }}%
              </p>
              <p class="mt-1 text-[11px] text-ink-500">
                {{ k.habitacionesOcupadas }} / {{ k.habitacionesDisponibles }} noches-habitación
              </p>
            </div>
            <div class="card p-5">
              <p class="text-[11px] uppercase tracking-wider text-ink-400">Ingresos alojamiento</p>
              <p class="mt-1 font-display text-[24px] font-semibold leading-none text-brand-700">
                {{ k.ingresos | soles }}
              </p>
            </div>
            <div class="card p-5">
              <p class="text-[11px] uppercase tracking-wider text-ink-400">ADR</p>
              <p class="mt-1 font-display text-[24px] font-semibold leading-none text-ink-900">
                {{ k.adr | soles }}
              </p>
              <p class="mt-1 text-[10px] text-ink-400">Tarifa promedio por noche vendida</p>
            </div>
            <div class="card p-5">
              <p class="text-[11px] uppercase tracking-wider text-ink-400">RevPAR</p>
              <p class="mt-1 font-display text-[24px] font-semibold leading-none text-ink-900">
                {{ k.revpar | soles }}
              </p>
              <p class="mt-1 text-[10px] text-ink-400">Ingreso por habitación disponible</p>
            </div>
          </div>
        }

        <!-- Ocupación diaria -->
        @if (ocupacion() && ocupacion()!.dias.length > 0) {
          <div class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Ocupación diaria</h2>
            </div>
            <div class="p-5">
              <div class="flex h-40 items-end gap-1">
                @for (d of ocupacion()!.dias; track d.fecha) {
                  <div class="group relative flex-1">
                    <div
                      class="w-full rounded-t bg-brand-600 transition-all hover:bg-brand-700"
                      [style.height.px]="Math.max(2, (d.porcentaje / 100) * 150)"
                      [attr.title]="d.fecha + ': ' + d.porcentaje + '%'"
                    ></div>
                  </div>
                }
              </div>
              <div class="mt-2 flex justify-between text-[10px] text-ink-400">
                <span>{{ ocupacion()!.desde | fechaCorta }}</span>
                <span>{{ ocupacion()!.hasta | fechaCorta }}</span>
              </div>
            </div>
          </div>
        }

        <div class="grid gap-5 lg:grid-cols-2">
          <!-- Ingresos por categoría -->
          <div class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Ingresos por categoría</h2>
            </div>
            @if (porCategoria().length === 0) {
              <p class="p-5 text-[12px] text-ink-400">Sin reservas en el periodo.</p>
            } @else {
              <table class="data-table">
                <thead><tr><th>Categoría</th><th>Reservas</th><th class="text-right">Ingresos</th></tr></thead>
                <tbody>
                  @for (c of porCategoria(); track c.categoriaId) {
                    <tr>
                      <td class="font-medium">{{ c.categoriaNombre }}</td>
                      <td class="tabular-nums">{{ c.reservas }}</td>
                      <td class="text-right font-medium tabular-nums">{{ c.ingresos | soles }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            }
          </div>

          <!-- Ingresos por concepto -->
          <div class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Ingresos por concepto</h2>
            </div>
            @if (porConcepto().length === 0) {
              <p class="p-5 text-[12px] text-ink-400">Sin cargos en el periodo.</p>
            } @else {
              <table class="data-table">
                <thead><tr><th>Concepto</th><th class="text-right">Monto</th></tr></thead>
                <tbody>
                  @for (c of porConcepto(); track c.concepto) {
                    <tr>
                      <td class="font-medium">{{ c.concepto }}</td>
                      <td class="text-right font-medium tabular-nums">{{ c.monto | soles }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminReportesPage implements OnInit {
  private readonly reportes = inject(ReporteService);
  private readonly inventario = inject(InventarioService);

  readonly sedes = signal<Sede[]>([]);
  readonly kpi = signal<Kpi | null>(null);
  readonly ocupacion = signal<ReporteOcupacion | null>(null);
  readonly porCategoria = signal<IngresoPorCategoria[]>([]);
  readonly porConcepto = signal<IngresoPorConcepto[]>([]);
  readonly cargando = signal(true);

  readonly Math = Math;

  sedeId = 1;
  desde = this.fecha(-30);
  hasta = this.hoy();

  ngOnInit(): void {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0) this.sedeId = data[0].id;
      this.cargar();
    });
  }

  cargar(): void {
    this.cargando.set(true);

    this.reportes.kpis(this.sedeId, this.desde, this.hasta).subscribe({
      next: (k) => {
        this.kpi.set(k);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });

    this.reportes.ocupacion(this.sedeId, this.desde, this.hasta).subscribe({
      next: (o) => this.ocupacion.set(o),
      error: () => this.ocupacion.set(null),
    });

    this.reportes.ingresosPorCategoria(this.sedeId, this.desde, this.hasta).subscribe({
      next: (c) => this.porCategoria.set(c),
      error: () => this.porCategoria.set([]),
    });

    this.reportes.ingresosPorConcepto(this.sedeId, this.desde, this.hasta).subscribe({
      next: (c) => this.porConcepto.set(c),
      error: () => this.porConcepto.set([]),
    });
  }

  private hoy(): string {
    return new Date().toISOString().split('T')[0];
  }

  private fecha(dias: number): string {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    return d.toISOString().split('T')[0];
  }
}
