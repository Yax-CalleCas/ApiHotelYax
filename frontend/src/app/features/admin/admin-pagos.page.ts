import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservaService } from '../../core/services/reserva.service';
import { NotificationService } from '../../core/services/notification.service';
import { Pago } from '../../core/models/api.models';
import { SolesPipe, FechaPipe, EstadoPagoPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';
import { ModalComponent } from '../../shared/ui/modal.component';

/**
 * Conciliación de pagos: aprobar o rechazar depósitos y saldos.
 *
 * Recuerda: aprobar un pago lo marca COMPLETADO y, si es el depósito,
 * confirma la reserva automáticamente. No aprobar sin verificar el abono.
 */
@Component({
  selector: 'app-admin-pagos',
  standalone: true,
  imports: [CommonModule, FormsModule, SolesPipe, FechaPipe, EstadoPagoPipe, EmptyStateComponent, ModalComponent],
  template: `
    <div class="space-y-5">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Finanzas</p>
        <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">
          Conciliación de pagos
        </h1>
        <p class="mt-1 text-[13px] text-ink-500">
          {{ pagos().length }} pago(s) pendiente(s) de aprobación.
        </p>
      </div>

      <div class="rounded-xl border border-warn-200 bg-warn-50 px-4 py-3">
        <p class="text-[11px] leading-relaxed text-warn-800">
          <strong>Importante:</strong> aprueba solo después de verificar el abono en la cuenta
          del hotel. El monto aprobado debe coincidir exactamente con el monto del pago.
        </p>
      </div>

      @if (cargando()) {
        <div class="space-y-3">
          @for (n of [1, 2, 3]; track n) { <div class="card h-24 animate-pulse"></div> }
        </div>
      } @else if (pagos().length === 0) {
        <app-empty-state icono="credit-card" titulo="Sin pagos pendientes"
          mensaje="Todos los pagos están conciliados." />
      } @else {
        <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          @for (pago of pagos(); track pago.id) {
            <article class="card p-5">
              <div class="flex items-start justify-between">
                <div>
                  <p class="text-[10px] uppercase tracking-wider text-ink-400">
                    {{ pago.tipo }}
                  </p>
                  <p class="mt-0.5 font-display text-[24px] font-semibold leading-none text-ink-900">
                    {{ pago.monto | soles }}
                  </p>
                </div>
                <span [class]="pago.estado === 'COMPLETADO' ? 'badge-brand'
                  : pago.estado === 'RECHAZADO' ? 'badge-danger' : 'badge-warn'">
                  {{ pago.estado | estadoPago }}
                </span>
              </div>

              <div class="mt-3 space-y-1 text-[11px] text-ink-500">
                <p>Método: <strong class="text-ink-700">{{ pago.metodo }}</strong></p>
                @if (pago.codigoOperacion) {
                  <p class="font-mono">Op: {{ pago.codigoOperacion }}</p>
                }
                <p>{{ pago.creadoEn | fecha }}</p>
              </div>

              @if (pago.estado === 'PENDIENTE' || pago.estado === 'EN_VERIFICACION') {
                <div class="mt-4 flex gap-2">
                  <button type="button" class="btn-primary btn-sm flex-1" (click)="abrirAprobar(pago)">
                    Aprobar
                  </button>
                  <button type="button" class="btn-secondary btn-sm flex-1 !text-danger-700"
                          (click)="abrirRechazar(pago)">
                    Rechazar
                  </button>
                </div>
              }
            </article>
          }
        </div>
      }
    </div>

    <!-- Modal aprobar -->
    <app-modal [abierto]="pagoAprobar() !== null" titulo="Aprobar pago" (cerrar)="pagoAprobar.set(null)">
      @if (pagoAprobar(); as pago) {
        <div class="space-y-4">
          <div class="rounded-xl bg-ink-50 px-4 py-3 text-center">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Monto del pago</p>
            <p class="font-display text-[30px] font-semibold text-brand-700">
              {{ pago.monto | soles }}
            </p>
          </div>

          <div class="rounded-xl border border-warn-200 bg-warn-50 px-3.5 py-3">
            <p class="text-[11px] text-warn-800">
              Confirma que el abono de {{ pago.monto | soles }} figura en la cuenta del hotel.
            </p>
          </div>

          <div>
            <label for="codigo" class="label">Código de operación (opcional)</label>
            <input id="codigo" class="field" [(ngModel)]="codigoOperacion"
                   placeholder="N° de voucher o referencia bancaria" />
          </div>

          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="pagoAprobar.set(null)">Cancelar</button>
            <button type="button" class="btn-primary" [disabled]="procesando()" (click)="aprobar()">
              Confirmar aprobación
            </button>
          </div>
        </div>
      }
    </app-modal>

    <!-- Modal rechazar -->
    <app-modal [abierto]="pagoRechazar() !== null" titulo="Rechazar pago" (cerrar)="pagoRechazar.set(null)">
      @if (pagoRechazar(); as pago) {
        <div class="space-y-4">
          <p class="text-[13px] text-ink-600">
            Rechazarás el pago de <strong>{{ pago.monto | soles }}</strong>.
            La reserva seguirá pendiente y el cliente podrá reintentar.
          </p>

          <div>
            <label for="motivo" class="label">Motivo</label>
            <select id="motivo" class="field" [(ngModel)]="motivoRechazo">
              <option value="NO_VERIFICABLE">No se encontró el abono</option>
              <option value="MONTO_INCORRECTO">El monto no coincide</option>
              <option value="CODIGO_DUPLICADO">Código de operación duplicado</option>
              <option value="COMPROBANTE_INVALIDO">Comprobante inválido</option>
            </select>
          </div>

          <div>
            <label for="obs" class="label">Observación (opcional)</label>
            <input id="obs" class="field" [(ngModel)]="observacionRechazo" />
          </div>

          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="pagoRechazar.set(null)">Cancelar</button>
            <button type="button" class="btn-primary !bg-danger-700" [disabled]="procesando()" (click)="rechazar()">
              Rechazar pago
            </button>
          </div>
        </div>
      }
    </app-modal>
  `,
})
export class AdminPagosPage implements OnInit {
  private readonly reservas = inject(ReservaService);
  private readonly notify = inject(NotificationService);

  readonly pagos = signal<Pago[]>([]);
  readonly cargando = signal(true);
  readonly pagoAprobar = signal<Pago | null>(null);
  readonly pagoRechazar = signal<Pago | null>(null);
  readonly procesando = signal(false);

  codigoOperacion = '';
  motivoRechazo = 'NO_VERIFICABLE';
  observacionRechazo = '';

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.reservas.pagosPendientes().subscribe({
      next: (data) => {
        this.pagos.set(data);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  abrirAprobar(pago: Pago): void {
    this.codigoOperacion = pago.codigoOperacion ?? '';
    this.pagoAprobar.set(pago);
  }

  abrirRechazar(pago: Pago): void {
    this.motivoRechazo = 'NO_VERIFICABLE';
    this.observacionRechazo = '';
    this.pagoRechazar.set(pago);
  }

  aprobar(): void {
    const pago = this.pagoAprobar();
    if (!pago || this.procesando()) return;

    this.procesando.set(true);

    this.reservas.aprobarPago(pago.id, this.codigoOperacion || undefined).subscribe({
      next: () => {
        this.procesando.set(false);
        this.pagoAprobar.set(null);
        this.notify.exito('Pago aprobado. Si era el depósito, la reserva quedó confirmada.');
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) => {
        this.procesando.set(false);
        this.notify.error(err?.error?.message ?? 'No se pudo aprobar el pago.');
      },
    });
  }

  rechazar(): void {
    const pago = this.pagoRechazar();
    if (!pago || this.procesando()) return;

    this.procesando.set(true);

    this.reservas.rechazarPago(pago.id, this.motivoRechazo, this.observacionRechazo || undefined).subscribe({
      next: () => {
        this.procesando.set(false);
        this.pagoRechazar.set(null);
        this.notify.info('Pago rechazado. La reserva sigue pendiente.');
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) => {
        this.procesando.set(false);
        this.notify.error(err?.error?.message ?? 'No se pudo rechazar el pago.');
      },
    });
  }
}
