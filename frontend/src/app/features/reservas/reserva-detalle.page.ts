import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ReservaService } from '../../core/services/reserva.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertaService } from '../../core/services/alerta.service';
import { AuthService } from '../../core/services/auth.service';
import {
  ApiError,
  Folio,
  MetodoPago,
  PagoQr,
  Reserva,
  TipoPago,
} from '../../core/models/api.models';
import {
  SolesPipe,
  FechaCortaPipe,
  EstadoReservaPipe,
  EstadoPagoPipe,
  ConceptoPipe,
  CuentaRegresivaPipe,
  FechaPipe,
} from '../../shared/pipes/formato.pipes';
import { ModalComponent } from '../../shared/ui/modal.component';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';

/**
 * Detalle de reserva con folio, pagos y acciones.
 *
 * El cliente paga el depósito; el recepcionista ve los mismos datos y puede
 * aprobar pagos, agregar cargos y hacer check-in/out.
 */
@Component({
  selector: 'app-reserva-detalle-page',
  standalone: true,
  imports: [LucideAngularModule, 
    CommonModule,
    RouterLink,
    FormsModule,
    SolesPipe,
    FechaCortaPipe,
    FechaPipe,
    EstadoReservaPipe,
    EstadoPagoPipe,
    ConceptoPipe,
    CuentaRegresivaPipe,
    ModalComponent,
    EmptyStateComponent,
  ],
  template: `
    <div class="container-page py-10">
      <a routerLink="/reservas" class="mb-6 inline-flex items-center gap-1.5 text-[13px] text-ink-500 hover:text-ink-800">
        ← Volver
      </a>

      @if (cargando()) {
        <div class="card h-64 animate-pulse"></div>
      } @else if (!reserva()) {
        <app-empty-state icono="search" titulo="Reserva no encontrada" mensaje="Verifica el enlace o vuelve al listado." />
      } @else {
        @if (reserva(); as r) {
          <!-- Cabecera -->
          <div class="card overflow-hidden">
            <div class="flex flex-wrap items-start justify-between gap-4 border-b border-ink-100 bg-ink-50/50 px-6 py-5">
              <div>
                <p class="text-[11px] uppercase tracking-wider text-ink-400">Reserva</p>
                <h1 class="font-display text-[26px] font-semibold text-ink-900">{{ r.codigo }}</h1>
                <p class="mt-1 text-[12px] text-ink-500">
                  {{ r.sedeNombre }} · {{ r.checkIn | fechaCorta }} → {{ r.checkOut | fechaCorta }}
                  · {{ r.noches }} noche{{ r.noches === 1 ? '' : 's' }}
                </p>
              </div>

              <div class="text-right">
                <span [class]="claseEstado(r.estado)">{{ r.estado | estadoReserva }}</span>
                <p class="mt-2 font-display text-[28px] font-semibold leading-none text-ink-900">
                  {{ r.montoTotal | soles }}
                </p>
                <p class="text-[11px] text-ink-400">Total</p>
              </div>
            </div>

            @if (r.estado === 'PENDIENTE') {
              <div class="flex items-stretch gap-2 border-b border-warn-200 bg-warn-50/70 px-6 py-3">
                <span class="text-warn-700">⏳</span>
                <p class="text-[12px] leading-relaxed text-warn-800">
                  @if (pagoEnRevision()) {
                    Registramos tu depósito de
                    <strong>{{ pagoEnRevision()!.monto | soles }}</strong>.
                    Recepción lo está validando: la reserva se confirma sola y no necesitas volver a pagar.
                  } @else {
                    Esta reserva expira si no pagas el depósito de
                    <strong>{{ r.depositoRequerido | soles }}</strong>.
                    @if (r.expiraEn) {
                      Tiempo restante: <strong class="tabular-nums">{{ segundosRestantes() | cuentaRegresiva }}</strong>
                    }
                  }
                </p>
              </div>
            }
          </div>

          <div class="mt-5 grid gap-5 lg:grid-cols-[1fr_380px]">
            <!-- Izquierda: habitaciones y folio -->
            <div class="space-y-5">
              <!-- Habitaciones -->
              <div class="card overflow-hidden">
                <div class="border-b border-ink-100 px-5 py-4">
                  <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Habitaciones</h2>
                </div>
                <ul class="divide-y divide-ink-100">
                  @for (linea of r.lineas; track linea.id) {
                    <li class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                      <div>
                        <p class="text-[13px] font-semibold text-ink-900">{{ linea.categoriaNombre }}</p>
                        <p class="mt-0.5 text-[11px] text-ink-500">
                          {{ linea.checkIn | fechaCorta }} → {{ linea.checkOut | fechaCorta }}
                          · {{ linea.noches }} noche{{ linea.noches === 1 ? '' : 's' }}
                          · {{ linea.adultos }} adulto{{ linea.adultos === 1 ? '' : 's' }}
                          @if (linea.ninos > 0) { · {{ linea.ninos }} niño{{ linea.ninos === 1 ? '' : 's' }} }
                        </p>
                        <p class="mt-1 text-[11px] text-ink-400">
                          @if (linea.habitacionNumero) {
                            Habitación <strong class="text-ink-700">{{ linea.habitacionNumero }}</strong>
                          } @else {
                            Se asigna al confirmar
                          }
                        </p>
                      </div>
                      <div class="text-right">
                        <p class="text-[11px] text-ink-400">{{ linea.noches }} × {{ linea.precioNoche | soles }}</p>
                        <p class="text-[14px] font-semibold text-ink-900">{{ linea.subtotal | soles }}</p>
                      </div>
                    </li>
                  }
                </ul>
              </div>

              <!-- Folio -->
              @if (folio(); as f) {
                <div class="card overflow-hidden">
                  <div class="flex items-center justify-between border-b border-ink-100 px-5 py-4">
                    <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Cuenta</h2>
                    <span [class]="f.saldo > 0 ? 'badge-warn' : 'badge-brand'">
                      {{ f.saldo > 0 ? 'Saldo pendiente' : 'Pagado' }}
                    </span>
                  </div>

                  <div class="p-5">
                    @if (f.cargos.length > 0) {
                      <table class="w-full text-[12px]">
                        <thead>
                          <tr class="text-left text-[10px] uppercase tracking-wider text-ink-400">
                            <th class="pb-2 font-medium">Concepto</th>
                            <th class="pb-2 font-medium">Descripción</th>
                            <th class="pb-2 text-right font-medium">Monto</th>
                            @if (auth.puedeOperar()) {
                              <th class="pb-2"></th>
                            }
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-ink-100">
                          @for (cargo of f.cargos; track cargo.id) {
                            <tr [class.opacity-40]="cargo.anulado">
                              <td class="py-2">{{ cargo.concepto | concepto }}</td>
                              <td class="py-2 text-ink-500">
                                {{ cargo.descripcion }}
                                @if (cargo.anulado) {
                                  <span class="text-[10px] text-danger-600">(anulado)</span>
                                }
                              </td>
                              <td class="py-2 text-right font-medium tabular-nums">{{ cargo.monto | soles }}</td>
                              @if (auth.puedeOperar() && !cargo.anulado) {
                                <td class="py-2 pl-2 text-right">
                                  <button type="button" class="text-[10px] text-danger-700 hover:underline" (click)="anularCargo(cargo.id)">
                                    Anular
                                  </button>
                                </td>
                              }
                            </tr>
                          }
                        </tbody>
                      </table>
                    } @else {
                      <p class="text-[12px] text-ink-400">Sin cargos registrados.</p>
                    }

                    <div class="mt-4 space-y-1.5 border-t border-ink-200 pt-4 text-[12px]">
                      <div class="flex justify-between">
                        <span class="text-ink-500">Total cargos</span>
                        <span class="font-medium tabular-nums">{{ f.totalCargos | soles }}</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-ink-500">Pagado</span>
                        <span class="font-medium tabular-nums text-brand-700">− {{ f.totalPagado | soles }}</span>
                      </div>
                      <div class="flex justify-between border-t border-ink-100 pt-1.5 text-[14px] font-semibold">
                        <span>Saldo</span>
                        <span class="tabular-nums" [class.text-danger-700]="f.saldo > 0">{{ f.saldo | soles }}</span>
                      </div>
                    </div>

                    @if (f.pagos.length > 0) {
                      <div class="mt-4 border-t border-ink-100 pt-4">
                        <p class="mb-2 text-[10px] font-bold uppercase tracking-wider text-ink-400">Pagos</p>
                        <ul class="space-y-1.5">
                          @for (pago of f.pagos; track pago.id) {
                            <li class="flex items-center justify-between text-[11px]">
                              <span class="text-ink-600">
                                {{ pago.tipo }} · {{ pago.metodo }}
                                @if (pago.codigoOperacion) { · {{ pago.codigoOperacion }} }
                              </span>
                              <span class="flex items-center gap-2">
                                <span [class]="clasePago(pago.estado)">{{ pago.estado | estadoPago }}</span>
                                <span class="font-medium tabular-nums">{{ pago.monto | soles }}</span>
                              </span>
                            </li>
                          }
                        </ul>
                      </div>
                    }

                    @if (auth.puedeOperar()) {
                      <button type="button" class="btn-secondary btn-sm mt-4" (click)="abrirCargo()">
                        + Agregar cargo
                      </button>
                    }
                  </div>
                </div>
              }
            </div>

            <!-- Derecha: acciones -->
            <aside class="space-y-4">
              <!-- Pago del depósito (cliente) -->
              @if (r.estado === 'PENDIENTE' && auth.esCliente()) {
                <div class="card p-5">
                  @if (pagoEnRevision(); as enRevision) {
                    <!-- Ya hay un pago esperando validación: no se ofrece pagar otra vez. -->
                    <h3 class="text-[13px] font-semibold text-ink-900">Pago en revisión</h3>
                    <p class="mt-1 text-[11px] text-ink-500">
                      Registramos tu pago. Recepción lo está validando y tu reserva se
                      confirmará automáticamente.
                    </p>
                    <p class="mt-3 font-display text-[28px] font-semibold text-brand-700">
                      {{ enRevision.monto | soles }}
                    </p>
                    <p class="mt-1 text-[10px] text-ink-400">
                      {{ enRevision.metodo }} · en espera de confirmación
                    </p>
                    <p class="mt-3 rounded-lg bg-ink-50 px-3 py-2.5 text-[10px] text-ink-600">
                      No necesitas volver a pagar. Guardamos tu reserva mientras se valida.
                    </p>
                  } @else {
                    <h3 class="text-[13px] font-semibold text-ink-900">Depósito requerido</h3>
                    <p class="mt-1 text-[11px] text-ink-500">
                      Paga el {{ porcentajeDeposito() }} % para confirmar tu reserva.
                    </p>
                    <p class="mt-3 font-display text-[28px] font-semibold text-brand-700">
                      {{ r.depositoRequerido | soles }}
                    </p>

                    <!-- Pago con QR: pasarela simulada, se confirma en el servidor. -->
                    <button type="button" class="btn-primary mt-4 w-full" [disabled]="generandoQr()" (click)="generarQr()">
                      @if (generandoQr()) {
                        <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                        Generando QR...
                      } @else {
                        Pagar con QR
                      }
                    </button>

                    @if (qr(); as codigo) {
                      <div class="mt-4 rounded-xl border border-ink-200 p-3">
                        <img [src]="'data:image/png;base64,' + codigo.imagenBase64"
                             alt="Código QR para pagar el depósito"
                             class="mx-auto block h-[190px] w-[190px]" />
                        <p class="mt-2 text-center text-[10px] text-ink-500">
                          Escanea este código con la cámara del celular, o
                          <a [href]="codigo.url" target="_blank" rel="noopener" class="underline">
                            abre la pasarela
                          </a>.
                        </p>
                      </div>
                    }

                    <details class="mt-4 border-t border-ink-100 pt-3">
                      <summary class="cursor-pointer text-[11px] text-ink-500">
                        Registrar el pago de otra forma
                      </summary>

                      <label for="metodo" class="label mt-3">Método de pago</label>
                      <select id="metodo" class="field" [(ngModel)]="metodo">
                        @for (m of metodos; track m.valor) {
                          <option [ngValue]="m.valor">{{ m.etiqueta }}</option>
                        }
                      </select>

                      <button type="button" class="btn-secondary mt-3 w-full" [disabled]="procesando()" (click)="pagarDeposito()">
                        @if (procesando()) {
                          Procesando...
                        } @else {
                          Registrar {{ r.depositoRequerido | soles }}
                        }
                      </button>
                    </details>

                    <p class="mt-3 text-[10px] text-ink-400">
                      Se cobra el monto exacto del depósito. El saldo restante se paga al llegar.
                    </p>
                  }
                </div>
              }

              <!-- Aprobación de pagos (recepción) -->
              @if (auth.puedeOperar() && pagosPendientes().length > 0) {
                <div class="card p-5">
                  <h3 class="text-[13px] font-semibold text-ink-900">Pagos por aprobar</h3>
                  <ul class="mt-3 space-y-2">
                    @for (pago of pagosPendientes(); track pago.id) {
                      <li class="rounded-lg border border-ink-200 px-3 py-2.5">
                        <div class="flex justify-between text-[12px]">
                          <span class="font-medium">{{ pago.tipo }}</span>
                          <span class="font-semibold">{{ pago.monto | soles }}</span>
                        </div>
                        <p class="text-[10px] text-ink-400">{{ pago.metodo }}</p>
                        <div class="mt-2 flex gap-1.5">
                          <button type="button" class="btn-primary btn-sm flex-1" (click)="aprobar(pago.id)">Aprobar</button>
                          <button type="button" class="btn-secondary btn-sm flex-1" (click)="rechazar(pago.id)">Rechazar</button>
                        </div>
                      </li>
                    }
                  </ul>
                </div>
              }

              <!-- Check-in / Check-out -->
              @if (auth.puedeOperar()) {
                <div class="card p-5">
                  <h3 class="text-[13px] font-semibold text-ink-900">Operación</h3>

                  @if (r.estado === 'CONFIRMADA') {
                    <p class="mt-1 text-[11px] text-ink-500">
                      Depósito pagado. Puedes hacer el check-in asignando habitación.
                    </p>
                    <button type="button" class="btn-primary mt-3 w-full" (click)="abrirCheckIn()">
                      Hacer check-in
                    </button>
                  } @else if (r.estado === 'EN_CURSO' && estadia()) {
                    <p class="mt-1 text-[11px] text-ink-500">
                      Huésped en habitación <strong>{{ estadia()!.habitacionNumero }}</strong>
                      desde {{ estadia()!.checkInReal | fecha }}.
                    </p>
                    <button type="button" class="btn-primary mt-3 w-full" (click)="hacerCheckOut()">
                      Hacer check-out
                    </button>
                  } @else {
                    <p class="mt-1 text-[11px] text-ink-400">
                      Sin acciones disponibles para el estado {{ r.estado | estadoReserva }}.
                    </p>
                  }
                </div>
              }

              <!-- Cancelar (cliente) -->
              @if (auth.esCliente() && (r.estado === 'PENDIENTE' || r.estado === 'CONFIRMADA')) {
                <button type="button" class="btn-secondary w-full !text-danger-700" (click)="cancelar()">
                  Cancelar reserva
                </button>
              }
            </aside>
          </div>
        }
      }
    </div>

    <!-- Modal: agregar cargo -->
    <app-modal [abierto]="modalCargo()" titulo="Agregar cargo" (cerrar)="modalCargo.set(false)">
      <div class="space-y-4">
        <div>
          <label for="concepto" class="label">Concepto</label>
          <select id="concepto" class="field" [(ngModel)]="nuevoCargo.concepto">
            @for (c of conceptos; track c) {
              <option [ngValue]="c">{{ c }}</option>
            }
          </select>
        </div>
        <div>
          <label for="descripcion" class="label">Descripción</label>
          <input id="descripcion" class="field" [(ngModel)]="nuevoCargo.descripcion" placeholder="2 cervezas, lavandería..." />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="cantidad" class="label">Cantidad</label>
            <input id="cantidad" type="number" min="1" step="0.01" class="field" [(ngModel)]="nuevoCargo.cantidad" />
          </div>
          <div>
            <label for="precio" class="label">Precio unitario</label>
            <input id="precio" type="number" min="0.01" step="0.01" class="field" [(ngModel)]="nuevoCargo.precioUnitario" />
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalCargo.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="procesando()" (click)="guardarCargo()">Agregar</button>
        </div>
      </div>
    </app-modal>

    <!-- Modal: check-in -->
    <app-modal [abierto]="modalCheckIn()" titulo="Check-in" (cerrar)="modalCheckIn.set(false)">
      @if (reserva(); as r) {
        <div class="space-y-4">
          <div>
            <label for="linea" class="label">Habitación de la reserva</label>
            <select id="linea" class="field" [(ngModel)]="lineaCheckInId">
              @for (l of r.lineas; track l.id) {
                <option [ngValue]="l.id">
                  {{ l.categoriaNombre }}
                  @if (l.habitacionNumero) { · Hab. {{ l.habitacionNumero }} }
                </option>
              }
            </select>
          </div>

          <div>
            <label for="obs" class="label">Observaciones del check-in</label>
            <input id="obs" class="field" [(ngModel)]="observacionesCheckIn" placeholder="Estado de la habitación al entregar" />
          </div>

          <div class="rounded-lg bg-ink-50 px-3.5 py-3 text-[11px] text-ink-600">
            El sistema valida que el depósito esté pagado y que la habitación esté disponible.
            Al confirmar, la habitación pasa a <strong>OCUPADA</strong>.
          </div>

          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="modalCheckIn.set(false)">Cancelar</button>
            <button type="button" class="btn-primary" [disabled]="procesando()" (click)="confirmarCheckIn()">
              Confirmar check-in
            </button>
          </div>
        </div>
      }
    </app-modal>
  `,
})
export class ReservaDetallePage implements OnInit, OnDestroy {
  readonly auth = inject(AuthService);
  private readonly reservasService = inject(ReservaService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly notify = inject(NotificationService);
  private readonly alerta = inject(AlertaService);

  readonly reserva = signal<Reserva | null>(null);
  readonly folio = signal<Folio | null>(null);
  readonly estadia = signal<any | null>(null);
  readonly pagosPendientes = signal<any[]>([]);
  readonly cargando = signal(true);
  readonly procesando = signal(false);

  readonly modalCargo = signal(false);
  readonly modalCheckIn = signal(false);

  readonly segundosRestantes = signal(0);
  readonly intentoPago = signal(0);
  readonly qr = signal<PagoQr | null>(null);
  readonly generandoQr = signal(false);

  metodo: MetodoPago = 'TARJETA';
  nuevoCargo = { concepto: 'MINIBAR', descripcion: '', cantidad: 1, precioUnitario: 0 };
  lineaCheckInId = 0;
  observacionesCheckIn = '';

  readonly metodos = [
    { valor: 'TARJETA' as MetodoPago, etiqueta: 'Tarjeta' },
    { valor: 'EFECTIVO' as MetodoPago, etiqueta: 'Efectivo' },
    { valor: 'TRANSFERENCIA' as MetodoPago, etiqueta: 'Transferencia' },
    { valor: 'YAPE' as MetodoPago, etiqueta: 'Yape' },
    { valor: 'PLIN' as MetodoPago, etiqueta: 'Plin' },
  ];

  readonly conceptos = ['MINIBAR', 'RESTAURANTE', 'LAVANDERIA', 'SERVICIO', 'AJUSTE'];

  private intervalo?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.cargar(id);

    this.intervalo = setInterval(() => {
      const r = this.reserva();
      if (r?.expiraEn) {
        const restantes = Math.floor((new Date(r.expiraEn).getTime() - Date.now()) / 1000);
        this.segundosRestantes.set(Math.max(0, restantes));
      }
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalo) clearInterval(this.intervalo);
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

  /** Pago registrado que aún espera validación de recepción. */
  readonly pagoEnRevision = computed(() => {
    const pagos = this.folio()?.pagos ?? [];
    return pagos.find(
      (p) => p.tipo === 'DEPOSITO' && (p.estado === 'PENDIENTE' || p.estado === 'EN_VERIFICACION'),
    );
  });

  /** Porcentaje del depósito respecto al total, redondeado. */
  porcentajeDeposito(): number {
    const r = this.reserva();
    if (!r || !r.montoTotal) return 50;
    return Math.round((r.depositoRequerido / r.montoTotal) * 100);
  }

  clasePago(estado: string): string {
    switch (estado) {
      case 'COMPLETADO': return 'badge-brand';
      case 'PENDIENTE': return 'badge-warn';
      case 'RECHAZADO': return 'badge-danger';
      default: return 'badge-neutral';
    }
  }

  /**
   * Genera el QR del depósito. La confirmación ocurre en el servidor cuando el
   * cliente abre el enlace y pulsa "Confirmar" en la pasarela: el dispositivo
   * nunca marca un pago como pagado.
   */
  generarQr(): void {
    const r = this.reserva();
    if (!r || this.generandoQr()) return;

    this.generandoQr.set(true);

    this.reservasService.qrDeposito(r.id).subscribe({
      next: (codigo) => {
        this.generandoQr.set(false);
        this.qr.set(codigo);
      },
      error: (err: { error?: ApiError }) => {
        this.generandoQr.set(false);
        this.notify.error(err?.error?.message ?? 'No se pudo generar el QR.');
      },
    });
  }

  pagarDeposito(): void {
    const r = this.reserva();
    if (!r || this.procesando()) return;

    this.procesando.set(true);

    // La clave es estable por reserva e intento: un doble clic no crea dos
    // cobros, pero un reintento tras un rechazo si puede generar uno nuevo
    // (el backend rechaza el segundo pago si ya hay uno en revision).
    const idempotencyKey = `web-dep-${r.id}-${this.intentoPago()}`;

    this.reservasService
      .registrarPago(r.id, {
        tipo: 'DEPOSITO',
        metodo: this.metodo,
        monto: r.depositoRequerido,
        idempotencyKey,
      })
      .subscribe({
        next: () => {
          this.procesando.set(false);
          this.intentoPago.update((n) => n + 1);
          this.notify.exito('Depósito enviado. Recepción lo validará y tu reserva se confirmará.');
          this.cargar(r.id);
        },
        error: (err: { error?: ApiError }) => {
          this.procesando.set(false);
          this.notify.error(err?.error?.message ?? 'No se pudo registrar el pago.');
          this.cargar(r.id);
        },
      });
  }

  aprobar(pagoId: number): void {
    const r = this.reserva();
    if (!r) return;

    this.reservasService.aprobarPago(pagoId).subscribe({
      next: () => {
        this.notify.exito('Pago aprobado. Reserva confirmada.');
        this.cargar(r.id);
      },
      error: (err: { error?: ApiError }) => this.notify.error(err?.error?.message ?? 'Error al aprobar.'),
    });
  }

  rechazar(pagoId: number): void {
    const r = this.reserva();
    if (!r) return;

    this.reservasService.rechazarPago(pagoId, 'NO_VERIFICABLE', 'Revisado por recepción').subscribe({
      next: () => {
        this.notify.info('Pago rechazado.');
        this.cargar(r.id);
      },
      error: (err: { error?: ApiError }) => this.notify.error(err?.error?.message ?? 'Error al rechazar.'),
    });
  }

  abrirCargo(): void {
    this.nuevoCargo = { concepto: 'MINIBAR', descripcion: '', cantidad: 1, precioUnitario: 0 };
    this.modalCargo.set(true);
  }

  guardarCargo(): void {
    const r = this.reserva();
    if (!r || this.procesando()) return;

    if (!this.nuevoCargo.descripcion.trim() || this.nuevoCargo.precioUnitario <= 0) {
      this.notify.error('Completa la descripción y el precio.');
      return;
    }

    this.procesando.set(true);
    this.reservasService
      .agregarCargo(r.id, {
        concepto: this.nuevoCargo.concepto as never,
        descripcion: this.nuevoCargo.descripcion.trim(),
        cantidad: this.nuevoCargo.cantidad,
        precioUnitario: this.nuevoCargo.precioUnitario,
      })
      .subscribe({
        next: () => {
          this.procesando.set(false);
          this.modalCargo.set(false);
          this.notify.exito('Cargo agregado.');
          this.cargar(r.id);
        },
        error: (err: { error?: ApiError }) => {
          this.procesando.set(false);
          this.notify.error(err?.error?.message ?? 'No se pudo agregar el cargo.');
        },
      });
  }

  anularCargo(cargoId: number): void {
    const r = this.reserva();
    if (!r) return;

    this.reservasService.anularCargo(cargoId, 'Anulado desde el panel').subscribe({
      next: () => {
        this.notify.info('Cargo anulado.');
        this.cargar(r.id);
      },
      error: () => this.notify.error('No se pudo anular el cargo.'),
    });
  }

  abrirCheckIn(): void {
    const r = this.reserva();
    if (!r) return;
    this.lineaCheckInId = r.lineas[0]?.id ?? 0;
    this.observacionesCheckIn = '';
    this.modalCheckIn.set(true);
  }

  confirmarCheckIn(): void {
    const r = this.reserva();
    if (!r || this.procesando()) return;

    this.procesando.set(true);
    this.reservasService
      .checkIn(r.id, {
        lineaId: this.lineaCheckInId,
        observaciones: this.observacionesCheckIn || undefined,
      })
      .subscribe({
        next: () => {
          this.procesando.set(false);
          this.modalCheckIn.set(false);
          this.notify.exito('Check-in realizado. Habitación ocupada.');
          this.cargar(r.id);
        },
        error: (err: { error?: ApiError }) => {
          this.procesando.set(false);
          this.notify.error(err?.error?.message ?? 'No se pudo hacer check-in.');
        },
      });
  }

  hacerCheckOut(): void {
    const r = this.reserva();
    const e = this.estadia();
    if (!r || !e) return;

    this.procesando.set(true);
    this.reservasService.checkOut(e.id, 'Check-out desde el panel').subscribe({
      next: () => {
        this.procesando.set(false);
        this.notify.exito('Check-out realizado. Habitación pasa a limpieza.');
        this.cargar(r.id);
      },
      error: (err: { error?: ApiError }) => {
        this.procesando.set(false);
        this.notify.error(err?.error?.message ?? 'No se pudo hacer check-out.');
      },
    });
  }

  /**
   * Cancela la reserva.
   *
   * Antes se cancelaba con un clic y sin motivo. Ahora se confirma y se pide
   * el motivo: la cancelación aplica la política de reembolso y queda en la
   * auditoría, así que conviene registrar por qué se hizo.
   */
  async cancelar(): Promise<void> {
    const r = this.reserva();
    if (!r) return;

    const ok = await this.alerta.confirmarPeligro(
      '¿Cancelar esta reserva?',
      'Se aplicará la política de cancelación y, si corresponde, se registrará un reembolso. Esta acción no se puede deshacer.',
      'Sí, cancelar reserva',
    );
    if (!ok) return;

    const motivo = await this.alerta.pedirTexto(
      'Motivo de la cancelación',
      'Ej.: cambio de planes, emergencia...',
    );
    if (motivo === null) return;

    this.reservasService.cancelar(r.id, motivo).subscribe({
      next: () => {
        this.notify.info('Reserva cancelada.');
        this.cargar(r.id);
      },
      error: (err: { error?: ApiError }) => this.notify.error(err?.error?.message ?? 'No se pudo cancelar.'),
    });
  }

  private cargar(id: number): void {
    this.cargando.set(true);

    this.reservasService.obtener(id).subscribe({
      next: (reserva) => {
        this.reserva.set(reserva);
        this.folio.set(reserva.folio);
        this.cargando.set(false);

        if (reserva.expiraEn) {
          const restantes = Math.floor((new Date(reserva.expiraEn).getTime() - Date.now()) / 1000);
          this.segundosRestantes.set(Math.max(0, restantes));
        }

        this.cargarEstadia(id);
        this.cargarPagosPendientes(id);
      },
      error: () => {
        this.cargando.set(false);
        this.notify.error('No se pudo cargar la reserva.');
      },
    });
  }

  private cargarEstadia(reservaId: number): void {
    this.reservasService.estadiasActivas().subscribe({
      next: (estadias) => {
        const propia = estadias.find((e) => e.reservaId === reservaId);
        this.estadia.set(propia ?? null);
      },
      error: () => this.estadia.set(null),
    });
  }

  private cargarPagosPendientes(reservaId: number): void {
    if (!this.auth.puedeOperar()) return;

    this.reservasService.pagosPendientes().subscribe({
      next: (pagos) => {
        this.pagosPendientes.set(
          pagos.filter((p) => {
            const f = this.folio();
            return f !== null && f.pagos.some((fp) => fp.id === p.id);
          }),
        );
      },
      error: () => this.pagosPendientes.set([]),
    });
  }
}
