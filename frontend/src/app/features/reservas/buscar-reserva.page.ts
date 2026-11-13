import { Component, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservaService } from '../../core/services/reserva.service';
import { NotificationService } from '../../core/services/notification.service';
import { Reserva } from '../../core/models/api.models';
import {
  SolesPipe,
  EstadoReservaPipe,
  FechaCortaPipe,
} from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';

/**
 * Búsqueda de reserva por código.
 *
 * Útil en recepción cuando el huésped llega y dicta su código de reserva
 * sin haber instalado la app.
 */
@Component({
  selector: 'app-buscar-reserva',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule, SolesPipe, EstadoReservaPipe, FechaCortaPipe, EmptyStateComponent],
  template: `
    <div class="container-page py-10">
      <div class="mx-auto max-w-2xl">
        <span class="eyebrow">Recepción</span>
        <h1 class="section-title mt-2">Buscar reserva</h1>
        <p class="section-subtitle">
          Ingresa el código de reserva que el huésped recibió al reservar.
        </p>

        <div class="mt-6 card p-5">
          <form (ngSubmit)="buscar()" class="flex flex-col gap-3 sm:flex-row">
            <input
              class="field flex-1 font-mono uppercase"
              [(ngModel)]="codigo"
              name="codigo"
              placeholder="RES-2026-00001"
              autocomplete="off"
            />
            <button type="submit" class="btn-primary" [disabled]="buscando() || !codigo.trim()">
              @if (buscando()) {
                <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
              } @else {
                 Buscar
              }
            </button>
          </form>

          @if (error()) {
            <p class="mt-3 text-[12px] text-danger-700">{{ error() }}</p>
          }
        </div>

        @if (reserva(); as r) {
          <div class="mt-6 card overflow-hidden animate-fade-in">
            <div class="flex flex-wrap items-start justify-between gap-3 border-b border-ink-100 bg-ink-50/50 px-5 py-4">
              <div>
                <p class="font-mono text-[11px] font-bold text-ink-400">{{ r.codigo }}</p>
                <p class="mt-0.5 text-[15px] font-semibold text-ink-900">
                  {{ r.huespedTitular.nombres }} {{ r.huespedTitular.apellidos }}
                </p>
                <p class="text-[11px] text-ink-500">
                  {{ r.huespedTitular.tipoDocumento }} {{ r.huespedTitular.numeroDocumento }}
                </p>
              </div>

              <div class="text-right">
                <span [class]="claseEstado(r.estado)">{{ r.estado | estadoReserva }}</span>
                <p class="mt-1.5 font-display text-[20px] font-semibold text-ink-900">
                  {{ r.montoTotal | soles }}
                </p>
              </div>
            </div>

            <div class="p-5">
              <dl class="grid gap-3 text-[12px] sm:grid-cols-2">
                <div>
                  <dt class="text-[10px] uppercase tracking-wider text-ink-400">Sede</dt>
                  <dd class="font-medium">{{ r.sedeNombre }}</dd>
                </div>
                <div>
                  <dt class="text-[10px] uppercase tracking-wider text-ink-400">Estadía</dt>
                  <dd class="font-medium">
                    {{ r.checkIn | fechaCorta }} → {{ r.checkOut | fechaCorta }}
                    ({{ r.noches }} noches)
                  </dd>
                </div>
                <div>
                  <dt class="text-[10px] uppercase tracking-wider text-ink-400">Huéspedes</dt>
                  <dd class="font-medium">{{ r.adultos }} adulto(s), {{ r.ninos }} niño(s)</dd>
                </div>
                <div>
                  <dt class="text-[10px] uppercase tracking-wider text-ink-400">Saldo</dt>
                  <dd class="font-semibold" [class.text-danger-700]="(r.folio?.saldo ?? 0) > 0">
                    {{ r.folio?.saldo ?? r.montoTotal | soles }}
                  </dd>
                </div>
              </dl>

              @if (r.lineas.length > 0) {
                <div class="mt-4 border-t border-ink-100 pt-3">
                  <p class="mb-2 text-[10px] uppercase tracking-wider text-ink-400">Habitaciones</p>
                  @for (l of r.lineas; track l.id) {
                    <div class="flex justify-between py-1 text-[12px]">
                      <span>{{ l.categoriaNombre }} · {{ l.habitacionNumero ?? 'por asignar' }}</span>
                      <span class="font-medium">{{ l.subtotal | soles }}</span>
                    </div>
                  }
                </div>
              }

              <a [href]="'/reservas/' + r.id" class="btn-primary mt-4 w-full">
                Abrir reserva completa
              </a>
            </div>
          </div>
        } @else if (buscado() && !buscando()) {
          <div class="mt-6">
            <app-empty-state icono="search" titulo="Reserva no encontrada"
              mensaje="Verifica el código. El formato es RES-YYYY-NNNNN." />
          </div>
        }
      </div>
    </div>
  `,
})
export class BuscarReservaPage {
  private readonly reservas = inject(ReservaService);
  private readonly notify = inject(NotificationService);

  readonly reserva = signal<Reserva | null>(null);
  readonly buscando = signal(false);
  readonly buscado = signal(false);
  readonly error = signal('');

  codigo = '';

  buscar(): void {
    const valor = this.codigo.trim().toUpperCase();
    if (!valor || this.buscando()) return;

    this.buscando.set(true);
    this.buscado.set(false);
    this.error.set('');
    this.reserva.set(null);

    this.reservas.porCodigo(valor).subscribe({
      next: (r) => {
        this.reserva.set(r);
        this.buscando.set(false);
        this.buscado.set(true);
      },
      error: (err: { status?: number; error?: { message?: string } }) => {
        this.buscando.set(false);
        this.buscado.set(true);
        this.error.set(
          err?.status === 404
            ? 'No existe una reserva con ese código.'
            : err?.error?.message ?? 'No se pudo buscar la reserva.',
        );
        this.notify.error(this.error());
      },
    });
  }

  claseEstado(estado: string): string {
    switch (estado) {
      case 'PENDIENTE': return 'badge-warn';
      case 'CONFIRMADA': return 'badge-brand';
      case 'EN_CURSO': return 'badge-info';
      case 'COMPLETADA': return 'badge-neutral';
      case 'CANCELADA': return 'badge-danger';
      default: return 'badge-neutral';
    }
  }
}
