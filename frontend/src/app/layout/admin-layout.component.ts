import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { AuthService } from '../core/services/auth.service';
import { OperacionesService } from '../core/services/admin.service';
import { ToastHostComponent } from '../shared/ui/toast-host.component';
import { RolPipe } from '../shared/pipes/formato.pipes';
import { LucideAngularModule } from 'lucide-angular';

interface EnlaceSidebar {
  ruta: string;
  etiqueta: string;
  /** Nombre del icono de Lucide (kebab-case). */
  icono: string;
  descripcion: string;
  roles?: string[];
}

/** Layout del panel de administración con sidebar. */
@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, ToastHostComponent, RolPipe, LucideAngularModule],
  host: { '(document:keydown.escape)': 'menuAbierto.set(false)' },
  template: `
    <div class="min-h-screen bg-ink-50 lg:flex">
      @if (menuAbierto()) {
        <button
          type="button"
          class="fixed inset-0 z-40 bg-ink-950/50 lg:hidden"
          (click)="menuAbierto.set(false)"
          aria-label="Cerrar menú"
        ></button>
      }

      <aside
        class="fixed inset-y-0 left-0 z-50 flex w-[268px] flex-col border-r border-white/5 bg-ink-950 text-white transition-transform duration-300 lg:translate-x-0"
        [class.-translate-x-full]="!menuAbierto()"
      ><div class="flex h-[68px] items-center gap-3 border-b border-white/[0.07] px-5">
          <span class="flex h-9 w-9 items-center justify-center rounded-[11px] border border-gold-500/50 bg-white/[0.06] text-gold-400 ring-1 ring-inset ring-white/10">
            <lucide-icon name="building-2" class="h-[18px] w-[18px]" [strokeWidth]="1.9" />
          </span>
          <div class="leading-none">
            <p class="font-display text-[15px] font-semibold">Hotel PMS</p>
            <p class="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-400">Administración</p>
          </div>
        </div>

        <nav class="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p class="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">Operación</p>

          @for (e of enlacesVisibles(); track e.ruta) {
            <a
              [routerLink]="e.ruta"
              routerLinkActive="bg-white/[0.08] text-white"
              [routerLinkActiveOptions]="{ exact: e.ruta === '/admin' }"
              class="group flex items-start gap-3 rounded-xl px-3 py-2.5 text-ink-400 transition hover:bg-white/[0.05] hover:text-white"
              (click)="menuAbierto.set(false)"
            ><span class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-ink-400 transition group-hover:text-white">
                <lucide-icon [name]="e.icono" class="h-4 w-4" [strokeWidth]="1.75" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block text-[13px] font-semibold leading-tight">{{ e.etiqueta }}</span>
                <span class="mt-1 block truncate text-[11px] leading-tight text-ink-500">{{ e.descripcion }}</span>
              </span>
            </a>
          }
        </nav>

        <div class="border-t border-white/[0.07] p-3">
          <a routerLink="/" class="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[12px] text-ink-400 transition hover:bg-white/[0.05] hover:text-white">
            <lucide-icon name="arrow-left" class="h-4 w-4" [strokeWidth]="1.75" />
            Volver al sitio público
          </a>
          <div class="mt-2 flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2.5">
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span class="text-[11px] text-ink-400">Sistema operativo</span>
          </div>
        </div>
      </aside>

      <div class="flex min-w-0 flex-1 flex-col lg:pl-[268px]">
        <header class="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-3 border-b border-ink-200/70 bg-white/80 px-4 backdrop-blur-xl sm:px-6">
          <div class="flex min-w-0 items-center gap-3">
            <button
              type="button"
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-600 transition hover:bg-ink-100 lg:hidden"
              (click)="menuAbierto.set(!menuAbierto())"
              aria-label="Abrir menú"
            >
              ☰
            </button>

            <div class="min-w-0">
              <div class="flex items-center gap-2 text-[11px] text-ink-400">
                <span>Administración</span>
                <span>›</span>
                <span class="truncate text-brand-700">{{ tituloPagina() }}</span>
              </div>
              <p class="truncate font-display text-[15px] font-semibold text-ink-900">{{ tituloPagina() }}</p>
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-2">
            <a routerLink="/" class="btn-ghost btn-sm hidden sm:inline-flex">Ver tienda</a>

            <div class="relative">
              <button
                type="button"
                class="relative flex h-9 w-9 items-center justify-center rounded-xl text-ink-500 transition hover:bg-ink-100"
                (click)="mostrarNotifs.set(!mostrarNotifs())"
                aria-label="Notificaciones"
              >
                <lucide-icon name="bell" class="h-4 w-4" [strokeWidth]="1.8" />
                @if (noLeidas() > 0) {
                  <span class="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-600 px-1 text-[9px] font-bold text-white">
                    {{ noLeidas() > 9 ? '9+' : noLeidas() }}
                  </span>
                }
              </button>

              @if (mostrarNotifs()) {
                <div class="absolute right-0 top-11 z-50 w-80 overflow-hidden rounded-xl border border-ink-200 bg-white shadow-xl">
                  <div class="border-b border-ink-100 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-ink-500">
                    Notificaciones
                  </div>
                  @if (notificaciones().length === 0) {
                    <p class="px-4 py-6 text-center text-[12px] text-ink-400">Sin notificaciones</p>
                  } @else {
                    <ul class="max-h-80 divide-y divide-ink-100 overflow-y-auto">
                      @for (n of notificaciones(); track n.id) {
                        <li class="px-4 py-3" [class.bg-brand-50/50]="!n.leida">
                          <p class="text-[12px] font-semibold text-ink-900">{{ n.titulo }}</p>
                          <p class="mt-0.5 text-[11px] text-ink-500">{{ n.mensaje }}</p>
                        </li>
                      }
                    </ul>
                  }
                </div>
              }
            </div>

            <div class="hidden text-right sm:block">
              <span class="block max-w-40 truncate text-[12px] font-semibold text-ink-900">
                {{ auth.usuario()?.nombre }}
              </span>
              <span class="block text-[10px] font-bold uppercase tracking-wider text-brand-700">
                {{ auth.roles()[0] | rol }}
              </span>
            </div>

            <a
              routerLink="/perfil"
              class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-100 to-brand-200 text-[12px] font-bold text-brand-900"
              [attr.aria-label]="'Perfil de ' + (auth.usuario()?.nombre ?? '')"
            >
              {{ auth.iniciales() }}
            </a>

            <button
              type="button"
              class="flex h-9 w-9 items-center justify-center rounded-xl text-ink-500 transition hover:bg-danger-50 hover:text-danger-700"
              (click)="auth.cerrarSesion()"
              aria-label="Cerrar sesión"
            >
              ⏻
            </button>
          </div>
        </header>

        <main class="flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <router-outlet />
        </main>

        <footer class="border-t border-ink-200/70 bg-white px-6 py-4 text-[11px] text-ink-400">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span>Hotel PMS · Consola de administración</span>
            <span>Piura, Perú · {{ anio }}</span>
          </div>
        </footer>
      </div>
    </div>

    <app-toast-host />
  `,
})
export class AdminLayoutComponent {
  readonly auth = inject(AuthService);
  private readonly operaciones = inject(OperacionesService);
  private readonly router = inject(Router);

  readonly menuAbierto = signal(false);
  readonly mostrarNotifs = signal(false);
  readonly notificaciones = signal<any[]>([]);
  readonly noLeidas = signal(0);
  readonly anio = new Date().getFullYear();

  private readonly todos: EnlaceSidebar[] = [
    { ruta: '/admin', etiqueta: 'Dashboard', icono: 'layout-dashboard', descripcion: 'Métricas del negocio' },
    { ruta: '/admin/habitaciones', etiqueta: 'Habitaciones', icono: 'bed-double', descripcion: 'Tablero e inventario' },
    { ruta: '/admin/estructura', etiqueta: 'Estructura', icono: 'building-2', descripcion: 'Pisos y categorías', roles: ['ADMIN'] },
    { ruta: '/admin/tarifas', etiqueta: 'Tarifas', icono: 'coins', descripcion: 'Temporadas y precios', roles: ['ADMIN', 'GERENTE'] },
    { ruta: '/admin/reservas', etiqueta: 'Reservas', icono: 'calendar-check', descripcion: 'Llegadas y salidas' },
    { ruta: '/admin/pagos', etiqueta: 'Pagos', icono: 'credit-card', descripcion: 'Conciliación', roles: ['ADMIN', 'GERENTE', 'RECEPCIONISTA'] },
    { ruta: '/admin/tareas', etiqueta: 'Housekeeping', icono: 'sparkles', descripcion: 'Limpieza y verificación' },
    { ruta: '/admin/reportes', etiqueta: 'Reportes', icono: 'chart-bar', descripcion: 'Ocupación, ADR, RevPAR', roles: ['ADMIN', 'GERENTE'] },
    { ruta: '/admin/usuarios', etiqueta: 'Usuarios', icono: 'users', descripcion: 'Roles y accesos', roles: ['ADMIN'] },
  ];

  readonly enlacesVisibles = computed(() =>
    this.todos.filter((e) => !e.roles || e.roles.some((r) => this.auth.roles().includes(r))),
  );

  private readonly urlActual = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  readonly tituloPagina = computed(() => {
    const url = this.urlActual().split('?')[0];
    if (url === '/admin' || url === '/admin/') return 'Dashboard general';
    const enlace = this.todos.find((e) => e.ruta !== '/admin' && url.startsWith(e.ruta));
    return enlace?.etiqueta ?? 'Gestión';
  });

  constructor() {
    this.cargarNotificaciones();
    setInterval(() => this.cargarNotificaciones(), 30000);
  }

  private cargarNotificaciones(): void {
    this.operaciones.notificaciones().subscribe({
      next: (n) => this.notificaciones.set(n),
      error: () => {},
    });
    this.operaciones.noLeidas().subscribe({
      next: (r) => this.noLeidas.set(r.cantidad),
      error: () => {},
    });
  }
}
