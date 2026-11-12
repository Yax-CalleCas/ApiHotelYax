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
    <div class="flex min-h-screen flex-col bg-white">
      <header class="sticky top-0 z-40 border-b border-ink-950/90 bg-ink-950">
        <div class="container-page flex h-20 items-center justify-between gap-4">
          <a routerLink="/" class="flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center border border-gold-500/60 text-[13px] font-semibold tracking-[0.08em] text-gold-400">
              HP
            </span>
            <span class="leading-none">
              <span class="block font-display text-[19px] font-normal tracking-wide text-white">Hotel PMS</span>
              <span class="mt-1 block text-[8px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                Piura · Trujillo · Lima
              </span>
            </span>
          </a>

          <nav class="hidden items-center gap-1 md:flex">
            <a routerLink="/" routerLinkActive="text-white" [routerLinkActiveOptions]="{ exact: true }"
               class="rounded px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65 transition hover:text-white">
              Inicio
            </a>
            <a routerLink="/" fragment="sedes"
               class="rounded px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65 transition hover:text-white">
              Sedes
            </a>
            <a routerLink="/" fragment="habitaciones"
               class="rounded px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65 transition hover:text-white">
              Habitaciones
            </a>
            @if (auth.autenticado()) {
              <a routerLink="/reservas" routerLinkActive="text-white"
                 class="rounded px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65 transition hover:text-white">
                Mis reservas
              </a>
            }
            @if (auth.puedeOperar() || auth.esHousekeeping()) {
              <a routerLink="/admin" class="rounded px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-400 transition hover:text-gold-300">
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
                <span class="block text-[9px] font-bold uppercase tracking-[0.18em] text-gold-400">
                  {{ auth.roles()[0] | rol }}
                </span>
              </span>

              <button
                type="button"
                class="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/50 text-[11px] font-bold text-gold-400 transition hover:border-gold-400"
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
              <a routerLink="/auth/login" class="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70 transition hover:text-white">
                Iniciar sesión
              </a>
              <a routerLink="/auth/registro" class="btn-gold btn-sm">Registrarse</a>
            }
          </div>
        </div>
      </header>

      <main class="flex-1">
        <router-outlet />
      </main>

      <footer class="border-t border-ink-200 bg-ink-950">
        <div class="container-page py-12">
          <div class="flex flex-wrap items-start justify-between gap-8">
            <div>
              <p class="font-display text-[24px] font-normal tracking-wide text-white">Hotel PMS</p>
              <p class="mt-2 max-w-xs text-[12px] leading-relaxed text-white/45">
                Sistema de gestión hotelera multi-sede con reserva directa,
                depósito del 50 % y check-in digital.
              </p>
            </div>

            <div>
              <p class="text-[9px] font-bold uppercase tracking-[0.24em] text-gold-400">Sedes</p>
              <p class="mt-3 text-[12px] leading-relaxed text-white/45">
                Piura<br />Trujillo<br />Lima
              </p>
            </div>

            <div>
              <p class="text-[9px] font-bold uppercase tracking-[0.24em] text-gold-400">Reservas</p>
              <p class="mt-3 text-[12px] leading-relaxed text-white/45">
                Atención 24 horas<br />
                Depósito del 50 %<br />
                Cancelación flexible
              </p>
            </div>
          </div>

          <div class="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[10px] uppercase tracking-[0.14em] text-white/30">
            <span>© {{ anio }} Hotel PMS</span>
            <span>Piura · Trujillo · Lima</span>
          </div>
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
