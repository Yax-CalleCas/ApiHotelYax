import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { ReporteService, OperacionesService } from '../../core/services/admin.service';
import { InventarioService } from '../../core/services/inventario.service';
import {
  Dashboard,
  IngresoPorCategoria,
  OcupacionDiaria,
  Sede,
  TareaLimpieza,
} from '../../core/models/api.models';
import { SolesPipe } from '../../shared/pipes/formato.pipes';

/**
 * Panel principal con KPIs operativos.
 *
 * Los datos ya vienen del backend; aquí solo se presentan:
 *  - 4 tarjetas KPI con mini-gráfico (sparkline) y variación.
 *  - Serie de ocupación diaria como área.
 *  - Dona de ingresos por categoría.
 *  - Tabla de ocupación por sede y limpieza pendiente.
 *
 * Los gráficos son SVG generados en el componente: no se añaden librerías
 * (Chart.js pesa ~200 KB y aquí solo hacen falta dos formas simples).
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, SolesPipe],
  template: `
    <div class="space-y-6">
      <!-- Cabecera -->
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-600">Operación</p>
          <h1 class="mt-2 font-display text-[32px] font-normal leading-tight tracking-tight text-ink-950">
            Dashboard
          </h1>
          <p class="mt-1.5 text-[13px] text-ink-500">
            {{ auth.usuario()?.nombre }} · {{ auth.roles().join(' / ') }}
          </p>
        </div>

        <select
          class="field !w-auto !min-h-0 !py-2.5 text-[12px]"
          [(ngModel)]="sedeId"
          (change)="cargar()"
        >
          @for (sede of sedes(); track sede.id) {
            <option [ngValue]="sede.id">{{ sede.nombre }}</option>
          }
        </select>
      </div>

      @if (cargando()) {
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          @for (n of [1, 2, 3, 4]; track n) {
            <div class="h-36 animate-pulse rounded-xl bg-ink-100"></div>
          }
        </div>
      } @else if (dashboard(); as d) {
        <!-- KPIs -->
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <!-- Ocupación: tarjeta destacada en negro -->
          <article class="kpi kpi-destacada">
            <div class="kpi-cabecera">
              <p class="kpi-titulo">Ocupación</p>
              <span class="kpi-icono">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
                     stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 18V9m0 0h18v9M3 9V6" />
                  <path d="M7 12h4v3H7z" />
                </svg>
              </span>
            </div>

            <p class="kpi-valor">{{ d.porcentajeOcupacion }}%</p>

            <p class="kpi-nota">
              {{ d.habitacionesOcupadas }} de {{ d.totalHabitaciones }} habitaciones
            </p>

            <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
              <div
                class="h-full rounded-full bg-gold-400 transition-all duration-500"
                [style.width.%]="d.porcentajeOcupacion"
              ></div>
            </div>
          </article>

          <!-- Llegadas -->
          <article class="kpi">
            <div class="kpi-cabecera">
              <p class="kpi-titulo">Llegadas hoy</p>
              <span class="kpi-icono kpi-icono-verde">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
                     stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <path d="M10 17l5-5-5-5M15 12H3" />
                </svg>
              </span>
            </div>

            <p class="kpi-valor">{{ d.llegadasHoy }}</p>
            <p class="kpi-nota">Salidas: {{ d.salidasHoy }}</p>

            <a routerLink="/admin/reservas" class="kpi-enlace">Ver reservas</a>
          </article>

          <!-- Por cobrar -->
          <article class="kpi">
            <div class="kpi-cabecera">
              <p class="kpi-titulo">Por cobrar</p>
              <span class="kpi-icono kpi-icono-ambar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
                     stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2.5" y="6" width="19" height="12" rx="2" />
                  <path d="M2.5 10h19" />
                </svg>
              </span>
            </div>

            <p class="kpi-valor kpi-valor-ambar">{{ d.cuentasPorCobrar | soles }}</p>
            <p class="kpi-nota">{{ d.reservasPendientes }} reservas pendientes</p>

            <a routerLink="/admin/reservas" class="kpi-enlace">Gestionar</a>
          </article>

          <!-- Ingresos -->
          <article class="kpi">
            <div class="kpi-cabecera">
              <p class="kpi-titulo">Ingresos del mes</p>
              <span class="kpi-icono kpi-icono-verde">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
                     stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 17l5-5 4 3 6-7" />
                  <path d="M15 8h4v4" />
                </svg>
              </span>
            </div>

            <p class="kpi-valor kpi-valor-verde">{{ d.ingresosMes | soles }}</p>
            <p class="kpi-nota">{{ d.tareasPendientes }} tareas de limpieza</p>

            @if (auth.esAdmin() || auth.esGerente()) {
              <a routerLink="/admin/reportes" class="kpi-enlace">Ver reportes</a>
            }
          </article>
        </div>

        <!-- Gráficos -->
        <div class="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
          <!-- Área: ocupación diaria -->
          <article class="card overflow-hidden">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 px-5 py-4">
              <h2 class="font-display text-[19px] text-ink-950">Ocupación de los últimos 30 días</h2>
              <span class="text-[11px] text-ink-400">Habitaciones ocupadas</span>
            </div>

            <div class="p-5">
              @if (serieOcupacion().length === 0) {
                <p class="py-12 text-center text-[12px] text-ink-400">
                  Sin datos de ocupación para este periodo.
                </p>
              } @else {
                <svg
                  [attr.viewBox]="'0 0 ' + anchoGrafico + ' ' + altoGrafico"
                  class="h-56 w-full"
                  role="img"
                  aria-label="Evolución de la ocupación diaria"
                ><defs>
                    <linearGradient id="gradOcupacion" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#10b981" stop-opacity="0.28" />
                      <stop offset="100%" stop-color="#10b981" stop-opacity="0" />
                    </linearGradient>
                  </defs>

                  <!-- Líneas guía -->
                  @for (y of lineasGuia(); track y) {
                    <line x1="0" [attr.y1]="y" [attr.x2]="anchoGrafico" [attr.y2]="y"
                          stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 4" />
                  }

                  <!-- Área -->
                  <path [attr.d]="areaOcupacion()" fill="url(#gradOcupacion)" />
                  <!-- Línea -->
                  <path [attr.d]="lineaOcupacion()" fill="none"
                        stroke="#059669" stroke-width="2.5"
                        stroke-linejoin="round" stroke-linecap="round" />
                </svg>

                <div class="mt-2 flex justify-between text-[10px] uppercase tracking-[0.1em] text-ink-400">
                  <span>{{ serieOcupacion()[0]?.fecha }}</span>
                  <span>{{ serieOcupacion()[serieOcupacion().length - 1]?.fecha }}</span>
                </div>
              }
            </div>
          </article>

          <!-- Dona: ingresos por categoría -->
          <article class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="font-display text-[19px] text-ink-950">Ingresos por categoría</h2>
            </div>

            <div class="p-5">
              @if (categorias().length === 0) {
                <p class="py-12 text-center text-[12px] text-ink-400">
                  Sin ingresos registrados en el periodo.
                </p>
              } @else {
                <div class="flex items-center justify-center">
                  <svg viewBox="0 0 120 120" class="h-40 w-40" role="img"
                       aria-label="Distribución de ingresos por categoría">
                    @for (seg of segmentosDona(); track seg.categoriaId) {
                      <circle
                        cx="60" cy="60" r="45"
                        fill="none"
                        [attr.stroke]="seg.color"
                        stroke-width="18"
                        [attr.stroke-dasharray]="seg.guion"
                        [attr.stroke-dashoffset]="seg.desfase"
                        transform="rotate(-90 60 60)"
                        stroke-linecap="butt"
                      />
                    }
                    <text x="60" y="57" text-anchor="middle"
                          class="fill-ink-950" style="font-size:11px;font-weight:700">
                      {{ totalCategorias() | soles }}
                    </text>
                    <text x="60" y="70" text-anchor="middle"
                          class="fill-ink-400" style="font-size:6px;letter-spacing:0.08em">
                      TOTAL
                    </text>
                  </svg>
                </div>

                <ul class="mt-4 space-y-2">
                  @for (c of categorias(); track c.categoriaId) {
                    <li class="flex items-center justify-between gap-2 text-[12px]">
                      <span class="flex min-w-0 items-center gap-2">
                        <span class="h-2 w-2 shrink-0 rounded-full"
                              [style.background-color]="colorCategoria($index)"></span>
                        <span class="truncate text-ink-600">{{ c.categoriaNombre }}</span>
                      </span>
                      <span class="shrink-0 font-semibold tabular-nums text-ink-900">
                        {{ porcentajeCategoria(c.ingresos) }}%
                      </span>
                    </li>
                  }
                </ul>
              }
            </div>
          </article>
        </div>

        <!-- Ocupación por sede -->
        @if (d.porSede.length > 1) {
          <div class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="font-display text-[19px] text-ink-950">Ocupación por sede</h2>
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

        <!-- Limpieza pendiente -->
        @if (tareas().length > 0) {
          <div class="card overflow-hidden">
            <div class="flex items-center justify-between border-b border-ink-100 px-5 py-4">
              <h2 class="font-display text-[19px] text-ink-950">Limpieza pendiente</h2>
              <a routerLink="/admin/tareas" class="text-[11px] font-semibold text-brand-700 hover:underline">
                Ver todas
              </a>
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
  styles: [
    `
      /* ---- Tarjetas KPI ---- */
      .kpi {
        position: relative;
        display: flex;
        flex-direction: column;
        min-height: 9.5rem;
        padding: 1.25rem;
        border: 1px solid #e5eaf0;
        border-radius: 0.85rem;
        background: #fff;
        transition: border-color 0.2s;
      }
      .kpi:hover { border-color: #d3dbe6; }

      /* La de ocupación va en negro: es el indicador principal. */
      .kpi-destacada {
        border-color: transparent;
        background: #0b1220;
      }
      .kpi-destacada .kpi-titulo { color: rgba(255, 255, 255, 0.5); }
      .kpi-destacada .kpi-valor { color: #fff; }
      .kpi-destacada .kpi-nota { color: rgba(255, 255, 255, 0.4); }

      .kpi-cabecera {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 0.75rem;
      }
      .kpi-titulo {
        margin: 0;
        font-size: 0.66rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #8496ad;
      }

      .kpi-icono {
        display: grid;
        place-items: center;
        width: 2.1rem;
        height: 2.1rem;
        border-radius: 0.6rem;
        background: rgba(255, 255, 255, 0.1);
        color: #d4af6a;
      }
      .kpi-icono svg { width: 1.05rem; height: 1.05rem; }
      .kpi-icono-verde { background: #ecfdf5; color: #059669; }
      .kpi-icono-ambar { background: #fef7e6; color: #b45309; }

      .kpi-valor {
        margin: 0.7rem 0 0;
        font-family: var(--font-display);
        font-size: 1.9rem;
        line-height: 1;
        letter-spacing: -0.02em;
        color: #0b1220;
      }
      .kpi-valor-ambar { color: #b45309; }
      .kpi-valor-verde { color: #047857; }

      .kpi-nota {
        margin: 0.4rem 0 0;
        font-size: 0.7rem;
        color: #8496ad;
      }

      .kpi-enlace {
        margin-top: auto;
        padding-top: 0.85rem;
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #059669;
        text-decoration: none;
      }
      .kpi-enlace:hover { text-decoration: underline; }
    `,
  ],
})
export class AdminDashboardPage implements OnInit {
  readonly auth = inject(AuthService);
  private readonly reportes = inject(ReporteService);
  private readonly inventario = inject(InventarioService);
  private readonly operaciones = inject(OperacionesService);

  readonly dashboard = signal<Dashboard | null>(null);
  readonly sedes = signal<Sede[]>([]);
  readonly tareas = signal<TareaLimpieza[]>([]);
  readonly serieOcupacion = signal<OcupacionDiaria[]>([]);
  readonly categorias = signal<IngresoPorCategoria[]>([]);
  readonly cargando = signal(true);

  sedeId = 1;

  // Dimensiones del SVG de ocupación (viewBox; el tamaño real lo da el CSS).
  readonly anchoGrafico = 640;
  readonly altoGrafico = 200;

  /** Colores de la dona: verde, turquesa, ámbar y neutros. */
  private readonly PALETA = ['#047857', '#10b981', '#6ee7b7', '#d4af6a', '#94a3b8', '#cbd5e1'];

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

    const hoy = new Date();
    const desde = this.fechaISO(new Date(hoy.getTime() - 29 * 86400000));
    const hasta = this.fechaISO(hoy);

    this.reportes.dashboard(this.sedeId).subscribe({
      next: (d) => {
        this.dashboard.set(d);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });

    // Datos de los gráficos: si fallan, las tarjetas se muestran igual.
    this.reportes.ocupacion(this.sedeId, desde, hasta).subscribe({
      next: (r) => this.serieOcupacion.set(r.dias ?? []),
      error: () => this.serieOcupacion.set([]),
    });

    this.reportes.ingresosPorCategoria(this.sedeId, desde, hasta).subscribe({
      next: (c) => this.categorias.set((c ?? []).filter((x) => x.ingresos > 0)),
      error: () => this.categorias.set([]),
    });

    this.operaciones.tareas('PENDIENTE').subscribe({
      next: (t) => this.tareas.set(t),
      error: () => this.tareas.set([]),
    });
  }

  // ---- Gráfico de área ----

  /** Alturas normalizadas (0..alto) de la serie diaria. */
  private puntos(): { x: number; y: number }[] {
    const datos = this.serieOcupacion();
    if (datos.length === 0) return [];

    const maximo = Math.max(1, ...datos.map((d) => d.ocupadas));
    const pasoX = datos.length > 1 ? this.anchoGrafico / (datos.length - 1) : 0;

    return datos.map((d, i) => ({
      x: i * pasoX,
      // Se deja un margen arriba y abajo para que la línea no toque el borde.
      y: this.altoGrafico - 12 - (d.ocupadas / maximo) * (this.altoGrafico - 24),
    }));
  }

  readonly lineaOcupacion = computed(() => {
    const pts = this.puntos();
    if (pts.length === 0) return '';
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  });

  readonly areaOcupacion = computed(() => {
    const pts = this.puntos();
    if (pts.length === 0) return '';
    const linea = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    return `${linea} L${this.anchoGrafico},${this.altoGrafico} L0,${this.altoGrafico} Z`;
  });

  readonly lineasGuia = computed(() =>
    [0.25, 0.5, 0.75].map((f) => Math.round(this.altoGrafico * f)),
  );

  // ---- Dona ----

  readonly totalCategorias = computed(() =>
    this.categorias().reduce((suma, c) => suma + Number(c.ingresos), 0),
  );

  /** Segmentos de la dona con dasharray calculado sobre el perímetro. */
  readonly segmentosDona = computed(() => {
    const total = this.totalCategorias();
    const perimetro = 2 * Math.PI * 45;
    let acumulado = 0;

    return this.categorias().map((c, i) => {
      const fraccion = total > 0 ? Number(c.ingresos) / total : 0;
      const largo = fraccion * perimetro;
      const segmento = {
        categoriaId: c.categoriaId,
        color: this.colorCategoria(i),
        guion: `${largo.toFixed(2)} ${(perimetro - largo).toFixed(2)}`,
        // El desfase va en negativo para que los segmentos se encadenen.
        desfase: (-acumulado).toFixed(2),
      };
      acumulado += largo;
      return segmento;
    });
  });

  colorCategoria(indice: number): string {
    return this.PALETA[indice % this.PALETA.length];
  }

  porcentajeCategoria(ingresos: number): string {
    const total = this.totalCategorias();
    if (total <= 0) return '0';
    return ((Number(ingresos) / total) * 100).toFixed(0);
  }

  private fechaISO(fecha: Date): string {
    return fecha.toISOString().slice(0, 10);
  }
}
