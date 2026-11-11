import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReservaService } from '../../core/services/reserva.service';
import { NotificationService } from '../../core/services/notification.service';
import { ReservaResumen } from '../../core/models/api.models';
import { SolesPipe, FechaCortaPipe, EstadoReservaPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';

/** Listado de reservas del cliente autenticado. */
@Component({
  selector: 'app-mis-reservas-page',
  standalone: true,
  imports: [CommonModule, RouterLink, SolesPipe, FechaCortaPipe, EstadoReservaPipe, EmptyStateComponent],
  template: `
    <div class="container-page py-10">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span class="eyebrow">Mi cuenta</span>
          <h1 class="section-title mt-2">Mis reservas</h1>
          <p class="section-subtitle">Historial completo con estado de pago y acciones disponibles.</p>
        </div>
        <a routerLink="/" class="btn-secondary">Buscar otra estadía</a>
      </div>

      @if (cargando()) {
        <div class="mt-8 space-y-3">
          @for (n of [1, 2, 3]; track n) {
            <div class="card h-28 animate-pulse"></div>
          }
        </div>
      } @else if (reservas().length === 0) {
        <div class="mt-8">
          <app-empty-state
            icono="📅"
            titulo="Aún no tienes reservas"
            mensaje="Busca disponibilidad en cualquiera de nuestras 3 sedes y reserva en minutos."
          >
            <a routerLink="/" class="btn-primary">Ver disponibilidad</a>
          </app-empty-state>
        </div>
      } @else {
        <div class="mt-8 space-y-3">
          @for (r of reservas(); track r.id) {
            <article class="card overflow-hidden transition hover:border-ink-300">
              <div class="flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 bg-ink-50/50 px-5 py-4">
                <div>
                  <p class="text-[13px] font-bold text-ink-900">{{ r.codigo }}</p>
                  <p class="mt-0.5 text-[11px] text-ink-500">
                    {{ r.checkIn | fechaCorta }} → {{ r.checkOut | fechaCorta }}
                  </p>
                </div>
                <div class="flex items-center gap-3">
                  <span [class]="claseEstado(r.estado)">{{ r.estado | estadoReserva }}</span>
                  <span class="font-display text-[17px] font-semibold tabular-nums text-ink-900">
                    {{ r.montoTotal | soles }}
                  </span>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-3 p-5">
                <p class="text-[12px] text-ink-600">
                  Huésped: <strong class="text-ink-800">{{ r.huespedNombre }}</strong>
                </p>

                <div class="flex gap-2">
                  @if (r.estado === 'PENDIENTE') {
                    @if (r.pagoEnRevision) {
                      <a [routerLink]="['/reservas', r.id]" class="btn-secondary btn-sm">
                        Pago en revisión
                      </a>
                    } @else {
                      <a [routerLink]="['/reservas', r.id]" class="btn-primary btn-sm">
                        Pagar depósito
                      </a>
                    }
                  } @else {
                    <a [routerLink]="['/reservas', r.id]" class="btn-secondary btn-sm">Ver detalle</a>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      }
    </div>
  `,
})
export class MisReservasPage implements OnInit {
  private readonly reservasService = inject(ReservaService);
  private readonly notify = inject(NotificationService);

  readonly reservas = signal<ReservaResumen[]>([]);
  readonly cargando = signal(true);

  ngOnInit(): void {
    this.cargar();
  }

  claseEstado(estado: string): string {
    switch (estado) {
      case 'PENDIENTE': return 'badge-warn';
      case 'CONFIRMADA': return 'badge-brand';
      case 'EN_CURSO': return 'badge-brand';
      case 'COMPLETADA': return 'badge-neutral';
      case 'CANCELADA': return 'badge-danger';
      default: return 'badge-neutral';
    }
  }

  private cargar(): void {
    this.cargando.set(true);
    this.reservasService.misReservas().subscribe({
      next: (data) => {
        this.reservas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
        this.notify.error('No se pudieron cargar tus reservas.');
      },
    });
  }
}
