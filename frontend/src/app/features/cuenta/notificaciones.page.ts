import { Component, OnInit, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OperacionesService } from '../../core/services/admin.service';
import { NotificationService } from '../../core/services/notification.service';
import { Notificacion } from '../../core/models/api.models';
import { FechaPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';

/**
 * Bandeja de notificaciones del usuario.
 *
 * Cada notificación enlaza al objeto relacionado (reserva, pago, habitación).
 */
@Component({
  selector: 'app-notificaciones',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FechaPipe, EmptyStateComponent],
  template: `
    <div class="container-page py-10">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span class="eyebrow">Mi cuenta</span>
          <h1 class="section-title mt-2">Notificaciones</h1>
          <p class="section-subtitle">
            {{ noLeidas() }} sin leer de {{ notificaciones().length }} en total.
          </p>
        </div>

        @if (noLeidas() > 0) {
          <button type="button" class="btn-secondary btn-sm" (click)="marcarTodas()">
            Marcar todas como leídas
          </button>
        }
      </div>

      @if (cargando()) {
        <div class="mt-8 space-y-3">
          @for (n of [1, 2, 3]; track n) { <div class="card h-20 animate-pulse"></div> }
        </div>
      } @else if (notificaciones().length === 0) {
        <div class="mt-8">
          <app-empty-state titulo="Sin notificaciones"
            mensaje="Aquí verás cambios de reserva, pagos y alertas de operación." />
        </div>
      } @else {
        <div class="mt-8 space-y-2">
          @for (n of notificaciones(); track n.id) {
            <article
              class="card cursor-pointer p-4 transition hover:border-ink-300"
              [class.border-l-4]="!n.leida"
              [class.border-l-brand-500]="!n.leida"
              (click)="abrir(n)"
            ><div class="flex items-start gap-3">
                <span class="mt-0.5 text-lg">{{ icono(n.tipo) }}</span>

                <div class="min-w-0 flex-1">
                  <div class="flex items-start justify-between gap-3">
                    <p class="text-[13px] font-semibold text-ink-900">{{ n.titulo }}</p>
                    @if (!n.leida) {
                      <span class="h-2 w-2 shrink-0 rounded-full bg-brand-500"></span>
                    }
                  </div>
                  <p class="mt-1 text-[12px] leading-relaxed text-ink-600">{{ n.mensaje }}</p>
                  <p class="mt-1.5 text-[10px] text-ink-400">{{ n.creadoEn | fecha }}</p>
                </div>
              </div>
            </article>
          }
        </div>
      }
    </div>
  `,
})
export class NotificacionesPage implements OnInit {
  private readonly operaciones = inject(OperacionesService);
  private readonly notify = inject(NotificationService);
  private readonly router = inject(Router);

  readonly notificaciones = signal<Notificacion[]>([]);
  readonly cargando = signal(true);
  readonly noLeidas = signal(0);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);

    this.operaciones.notificaciones().subscribe({
      next: (data) => {
        this.notificaciones.set(data);
        this.noLeidas.set(data.filter((n) => !n.leida).length);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  icono(tipo: string): string {
    switch (tipo) {
      case 'RESERVA_CREADA': return 'calendar-check';
      case 'CHECK_IN': return '';
      case 'CHECK_OUT': return 'door-open';
      case 'CANCELACION': return '';
      case 'PAGO_RECIBIDO': return '';
      case 'HABITACION_PENDIENTE': return '';
      default: return 'bell';
    }
  }

  abrir(n: Notificacion): void {
    if (!n.leida) {
      this.operaciones.marcarLeida(n.id).subscribe({
        next: () => {
          this.notificaciones.update((lista) =>
            lista.map((x) => (x.id === n.id ? { ...x, leida: true } : x)));
          this.noLeidas.update((c) => Math.max(0, c - 1));
        },
      });
    }

    // Navegación contextual según el tipo de referencia.
    if (n.referenciaTipo === 'RESERVA' && n.referenciaId) {
      void this.router.navigate(['/reservas', n.referenciaId]);
    } else if (n.referenciaTipo === 'HABITACION') {
      void this.router.navigate(['/admin/habitaciones']);
    } else if (n.referenciaTipo === 'PAGO') {
      void this.router.navigate(['/admin/pagos']);
    }
  }

  marcarTodas(): void {
    const pendientes = this.notificaciones().filter((n) => !n.leida);

    for (const n of pendientes) {
      this.operaciones.marcarLeida(n.id).subscribe();
    }

    this.notificaciones.update((lista) => lista.map((n) => ({ ...n, leida: true })));
    this.noLeidas.set(0);
    this.notify.info('Notificaciones marcadas como leídas.');
  }
}
