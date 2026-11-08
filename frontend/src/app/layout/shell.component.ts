import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { ToastHostComponent } from '../shared/ui/toast-host.component';
import { RolPipe } from '../shared/pipes/formato.pipes';

/** Layout público: navbar + footer. */
@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, ToastHostComponent, RolPipe],
  template: `
    <div class="flex min-h-screen flex-col bg-ink-50">
      <header class="sticky top-0 z-40 border-b border-ink-200/70 bg-white/85 backdrop-blur-xl">
        <div class="container-page flex h-16 items-center justify-between gap-4">
          <a routerLink="/" class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white">
              🏨
            </span>
            <span class="leading-none">
              <span class="block font-display text-[15px] font-semibold text-ink-900">Hotel PMS</span>
              <span class="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.2em] text-brand-600">
                Piura · Perú
              </span>
            </span>
          </a>

          <nav class="hidden items-center gap-1 md:flex">
            <a routerLink="/" routerLinkActive="text-brand-800 bg-brand-50" [routerLinkActiveOptions]="{ exact: true }"
               class="rounded-lg px-3 py-2 text-[13px] font-medium text-ink-600 transition hover:bg-ink-50">
              Inicio
            </a>
            <a routerLink="/" fragment="sedes"
               class="rounded-lg px-3 py-2 text-[13px] font-medium text-ink-600 transition hover:bg-ink-50">
              Sedes
            </a>
            <a routerLink="/" fragment="habitaciones"
               class="rounded-lg px-3 py-2 text-[13px] font-medium text-ink-600 transition hover:bg-ink-50">
              Habitaciones
            </a>
            @if (auth.autenticado()) {
              <a routerLink="/reservas" routerLinkActive="text-brand-800 bg-brand-50"
                 class="rounded-lg px-3 py-2 text-[13px] font-medium text-ink-600 transition hover:bg-ink-50">
                Mis reservas
              </a>
            }
            @if (auth.puedeOperar() || auth.esHousekeeping()) {
              <a routerLink="/admin" class="rounded-lg px-3 py-2 text-[13px] font-medium text-brand-700 transition hover:bg-brand-50">
                Panel
              </a>
            }
          </nav>

          <div class="flex items-center gap-2">
            @if (auth.autenticado()) {
              <span class="hidden text-right sm:block">
                <span class="block max-w-40 truncate text-[12px] font-semibold text-ink-900">
                  {{ auth.usuario()?.nombre }}
                </span>
                <span class="block text-[9px] font-bold uppercase tracking-wider text-brand-700">
                  {{ auth.roles()[0] | rol }}
                </span>
              </span>

              <button
                type="button"
                class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-[12px] font-bold text-brand-900"
                (click)="menuAbierto.set(!menuAbierto())"
              >
                {{ auth.iniciales() }}
              </button>

              @if (menuAbierto()) {
                <div class="absolute right-4 top-16 z-50 w-56 overflow-hidden rounded-xl border border-ink-200 bg-white shadow-xl">
                  <a routerLink="/reservas" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                    Mis reservas
                  </a>
                  <a routerLink="/buscar-reserva" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                    Buscar por código
                  </a>
                  <a routerLink="/notificaciones" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                    Notificaciones
                  </a>
                  <a routerLink="/perfil" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                    Mi perfil
                  </a>
                  @if (auth.puedeOperar() || auth.esHousekeeping()) {
                    <a routerLink="/admin" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                      Panel de operación
                    </a>
                  }
                  <button
                    type="button"
                    class="block w-full px-4 py-2.5 text-left text-[12px] text-danger-700 hover:bg-danger-50"
                    (click)="menuAbierto.set(false); auth.cerrarSesion()"
                  >
                    Cerrar sesión
                  </button>
                </div>
              }
            } @else {
              <a routerLink="/auth/login" class="btn-ghost btn-sm">Iniciar sesión</a>
              <a routerLink="/auth/registro" class="btn-primary btn-sm">Registrarse</a>
            }
          </div>
        </div>
      </header>

      <main class="flex-1">
        <router-outlet />
      </main>

      <footer class="border-t border-ink-200/70 bg-white">
        <div class="container-page flex flex-wrap items-center justify-between gap-3 py-6 text-[11px] text-ink-400">
          <span>© {{ anio }} Hotel PMS · Piura, Trujillo y Lima</span>
          <span>Sistema de gestión hotelera multi-sede</span>
        </div>
      </footer>
    </div>

    <app-toast-host />
  `,
})
export class ShellComponent {
  readonly auth = inject(AuthService);
  readonly menuAbierto = signal(false);
  readonly anio = new Date().getFullYear();
}
