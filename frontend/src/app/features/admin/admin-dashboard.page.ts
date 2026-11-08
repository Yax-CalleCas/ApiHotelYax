import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { ReporteService } from '../../core/services/admin.service';
import { InventarioService } from '../../core/services/inventario.service';
import { OperacionesService } from '../../core/services/admin.service';
import { Dashboard, Sede, TareaLimpieza } from '../../core/models/api.models';
import { SolesPipe } from '../../shared/pipes/formato.pipes';

/** Panel principal con KPIs operativos. */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, SolesPipe],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Operación</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Dashboard</h1>
          <p class="mt-1 text-[13px] text-ink-500">
            {{ auth.usuario()?.nombre }} · {{ auth.roles().join(' / ') }}
          </p>
        </div>

        <select class="field !w-auto !min-h-0 !py-2 text-[12px]" [(ngModel)]="sedeId" (change)="cargar()">
          @for (sede of sedes(); track sede.id) {
            <option [ngValue]="sede.id">{{ sede.nombre }}</option>
          }
        </select>
      </div>

      @if (cargando()) {
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          @for (n of [1, 2, 3, 4]; track n) {
            <div class="card h-28 animate-pulse"></div>
          }
        </div>
      } @else if (dashboard(); as d) {
        <!-- KPIs -->
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div class="card p-5">
            <p class="text-[11px] uppercase tracking-wider text-ink-400">Ocupación</p>
            <p class="mt-1 font-display text-[30px] font-semibold leading-none text-ink-900">
              {{ d.porcentajeOcupacion }}%
            </p>
            <p class="mt-1 text-[11px] text-ink-500">
              {{ d.habitacionesOcupadas }} de {{ d.totalHabitaciones }} habitaciones
            </p>
            <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-100">
              <div class="h-full rounded-full bg-brand-600 transition-all"
                   [style.width.%]="d.porcentajeOcupacion"></div>
            </div>
          </div>

          <div class="card p-5">
            <p class="text-[11px] uppercase tracking-wider text-ink-400">Llegadas hoy</p>
            <p class="mt-1 font-display text-[30px] font-semibold leading-none text-ink-900">{{ d.llegadasHoy }}</p>
            <p class="mt-1 text-[11px] text-ink-500">Salidas: {{ d.salidasHoy }}</p>
            <a routerLink="/admin/reservas" class="mt-3 inline-block text-[11px] font-semibold text-brand-700 hover:underline">
              Ver reservas →
            </a>
          </div>

          <div class="card p-5">
            <p class="text-[11px] uppercase tracking-wider text-ink-400">Por cobrar</p>
            <p class="mt-1 font-display text-[24px] font-semibold leading-none text-warn-700">
              {{ d.cuentasPorCobrar | soles }}
            </p>
            <p class="mt-1 text-[11px] text-ink-500">{{ d.reservasPendientes }} reservas pendientes</p>
            <a routerLink="/admin/reservas" class="mt-3 inline-block text-[11px] font-semibold text-brand-700 hover:underline">
              Gestionar →
            </a>
          </div>

          <div class="card p-5">
            <p class="text-[11px] uppercase tracking-wider text-ink-400">Ingresos del mes</p>
            <p class="mt-1 font-display text-[24px] font-semibold leading-none text-brand-700">
              {{ d.ingresosMes | soles }}
            </p>
            <p class="mt-1 text-[11px] text-ink-500">{{ d.tareasPendientes }} tareas de limpieza</p>
            @if (auth.esAdmin() || auth.esGerente()) {
              <a routerLink="/admin/reportes" class="mt-3 inline-block text-[11px] font-semibold text-brand-700 hover:underline">
                Ver reportes →
              </a>
            }
          </div>
        </div>

        <!-- Ocupación por sede -->
        @if (d.porSede.length > 1) {
          <div class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Ocupación por sede</h2>
            </div>
            <table class="data-table">
              <thead>
                <tr><th>Sede</th><th>Habitaciones</th><th>Ocupadas</th><th>Ocupación</th></tr>
              </thead>
              <tbody>
                @for (s of d.porSede; track s.sedeId) {
                  <tr>
                    <td class="font-medium">{{ s.sedeNombre }}</td>
                    <td class="tabular-nums">{{ s.habitaciones }}</td>
                    <td class="tabular-nums">{{ s.ocupadas }}</td>
                    <td>
                      <span [class]="s.porcentaje > 70 ? 'badge-brand' : s.porcentaje > 30 ? 'badge-warn' : 'badge-neutral'">
                        {{ s.porcentaje }}%
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        <!-- Tareas pendientes -->
        @if (tareas().length > 0) {
          <div class="card overflow-hidden">
            <div class="flex items-center justify-between border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Limpieza pendiente</h2>
              <a routerLink="/admin/tareas" class="text-[11px] font-semibold text-brand-700 hover:underline">Ver todas</a>
            </div>
            <ul class="divide-y divide-ink-100">
              @for (t of tareas().slice(0, 5); track t.id) {
                <li class="flex items-center justify-between px-5 py-3">
                  <div>
                    <p class="text-[12px] font-semibold text-ink-900">Habitación {{ t.habitacionNumero }}</p>
                    <p class="text-[10px] text-ink-400">{{ t.tipo }} · {{ t.prioridad }}</p>
                  </div>
                  <span [class]="t.prioridad === 'URGENTE' ? 'badge-danger' : 'badge-neutral'">{{ t.estado }}</span>
                </li>
              }
            </ul>
          </div>
        }
      } @else {
        <div class="card p-8 text-center text-[13px] text-ink-500">
          No se pudo cargar el dashboard.
        </div>
      }
    </div>
  `,
})
export class AdminDashboardPage implements OnInit {
  readonly auth = inject(AuthService);
  private readonly reportes = inject(ReporteService);
  private readonly inventario = inject(InventarioService);
  private readonly operaciones = inject(OperacionesService);

  readonly dashboard = signal<Dashboard | null>(null);
  readonly sedes = signal<Sede[]>([]);
  readonly tareas = signal<TareaLimpieza[]>([]);
  readonly cargando = signal(true);

  sedeId = 1;

  ngOnInit(): void {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0) {
        this.sedeId = this.auth.sedePrincipal()?.id ?? data[0].id;
      }
      this.cargar();
    });
  }

  cargar(): void {
    this.cargando.set(true);

    this.reportes.dashboard(this.sedeId).subscribe({
      next: (d) => {
        this.dashboard.set(d);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });

    this.operaciones.tareas('PENDIENTE').subscribe({
      next: (t) => this.tareas.set(t),
      error: () => this.tareas.set([]),
    });
  }
}
