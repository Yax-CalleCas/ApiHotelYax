import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ReservaService } from '../../core/services/reserva.service';
import { InventarioService } from '../../core/services/inventario.service';
import { NotificationService } from '../../core/services/notification.service';
import { ReservaResumen, Sede } from '../../core/models/api.models';
import { SolesPipe, FechaCortaPipe, EstadoReservaPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';

/** Gestión de reservas para recepción y administración. */
@Component({
  selector: 'app-admin-reservas',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, SolesPipe, FechaCortaPipe, EstadoReservaPipe, EmptyStateComponent],
  template: `
    <div class="space-y-5">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Operación</p>
        <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Reservas</h1>
        <p class="mt-1 text-[13px] text-ink-500">Llegadas, salidas y gestión del ciclo de reserva.</p>
      </div>

      <!-- Filtros -->
      <div class="card p-4">
        <div class="grid gap-3 sm:grid-cols-4">
          <div>
            <label for="sede" class="label text-[11px]">Sede</label>
            <select id="sede" class="field" [(ngModel)]="sedeId" (change)="cargar()">
              @for (s of sedes(); track s.id) {
                <option [ngValue]="s.id">{{ s.nombre }}</option>
              }
            </select>
          </div>
          <div>
            <label for="estado" class="label text-[11px]">Estado</label>
            <select id="estado" class="field" [(ngModel)]="estado" (change)="cargar()">
              <option value="">Todos</option>
              <option value="PENDIENTE">Pendientes</option>
              <option value="CONFIRMADA">Confirmadas</option>
              <option value="EN_CURSO">En curso</option>
              <option value="COMPLETADA">Completadas</option>
              <option value="CANCELADA">Canceladas</option>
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
        <div class="space-y-3">
          @for (n of [1, 2, 3]; track n) {
            <div class="card h-24 animate-pulse"></div>
          }
        </div>
      } @else if (reservas().length === 0) {
        <app-empty-state icono="calendar-check" titulo="Sin reservas" mensaje="No hay reservas con los filtros seleccionados." />
      } @else {
        <div class="table-wrap">
          <table class="data-table min-w-[900px]">
            <thead>
              <tr>
                <th>Código</th>
                <th>Huésped</th>
                <th>Fechas</th>
                <th>Estado</th>
                <th class="text-right">Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              @for (r of reservas(); track r.id) {
                <tr>
                  <td class="font-mono text-[11px] font-semibold">{{ r.codigo }}</td>
                  <td>
                    <p class="text-[12px] font-medium text-ink-900">{{ r.huespedNombre }}</p>
                    @if (r.huespedTelefono) {
                      <p class="text-[10px] text-ink-400">{{ r.huespedTelefono }}</p>
                    }
                  </td>
                  <td class="whitespace-nowrap text-[11px] text-ink-600">
                    {{ r.checkIn | fechaCorta }} → {{ r.checkOut | fechaCorta }}
                  </td>
                  <td>
                    <span [class]="claseEstado(r.estado)">{{ r.estado | estadoReserva }}</span>
                  </td>
                  <td class="text-right font-medium tabular-nums">{{ r.montoTotal | soles }}</td>
                  <td class="text-right">
                    <a [routerLink]="['/reservas', r.id]" class="btn-ghost btn-sm">Ver</a>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class AdminReservasPage implements OnInit {
  private readonly reservasService = inject(ReservaService);
  private readonly inventario = inject(InventarioService);
  private readonly notify = inject(NotificationService);

  readonly reservas = signal<ReservaResumen[]>([]);
  readonly sedes = signal<Sede[]>([]);
  readonly cargando = signal(true);

  sedeId = 1;
  estado = '';
  desde = '';
  hasta = '';

  ngOnInit(): void {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0) this.sedeId = data[0].id;
      this.cargar();
    });
  }

  cargar(): void {
    this.cargando.set(true);
    this.reservasService
      .listar({
        sedeId: this.sedeId,
        estado: this.estado || undefined,
        desde: this.desde || undefined,
        hasta: this.hasta || undefined,
      })
      .subscribe({
        next: (data) => {
          this.reservas.set(data);
          this.cargando.set(false);
        },
        error: () => {
          this.cargando.set(false);
          this.notify.error('No se pudieron cargar las reservas.');
        },
      });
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
}
