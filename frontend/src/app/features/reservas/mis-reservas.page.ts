import { Component, OnInit, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReservaService } from '../../core/services/reserva.service';
import { NotificationService } from '../../core/services/notification.service';
import { ResenaService } from '../../core/services/resena.service';
import { ReservaResumen } from '../../core/models/api.models';
import { SolesPipe, FechaCortaPipe, EstadoReservaPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';
import { ModalComponent } from '../../shared/ui/modal.component';

/** Listado de reservas del cliente autenticado. */
@Component({
  selector: 'app-mis-reservas-page',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule, RouterLink, SolesPipe, FechaCortaPipe,
            EstadoReservaPipe, EmptyStateComponent, ModalComponent],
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
            icono="calendar-check"
            titulo="Aún no tienes reservas"
            mensaje="Busca disponibilidad en cualquiera de nuestras 3 sedes y reserva en minutos."
          ><a routerLink="/" class="btn-primary">Ver disponibilidad</a>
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

                  @if (r.estado === 'COMPLETADA' && !resenasHechas().has(r.id)) {
                    <button type="button" class="btn-dark btn-sm" (click)="abrirResena(r)">
                      Calificar
                    </button>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      }
    </div>

    <!-- Modal: calificar estancia -->
    <app-modal
      [abierto]="resenaDe() !== null"
      titulo="Califica tu estancia"
      [subtitulo]="resenaDe()?.codigo ?? ''"
      (cerrar)="cerrarResena()"
    >
      @if (resenaDe(); as reserva) {
        <div class="space-y-5">
          <div>
            <p class="text-[12px] font-semibold text-ink-800">¿Cómo fue tu experiencia?</p>
            <p class="mt-1 text-[11px] text-ink-500">
              Tu opinión se publica en la portada con tu nombre abreviado.
            </p>

            <div class="mt-4 flex justify-center gap-2">
              @for (n of [1, 2, 3, 4, 5]; track n) {
                <button
                  type="button"
                  class="text-[32px] leading-none transition"
                  [class]="n <= estrellas() ? 'text-gold-500' : 'text-ink-200'"
                  [attr.aria-label]="n + ' estrellas'"
                  (click)="estrellas.set(n)"
                >
                  ★
                </button>
              }
            </div>

            <p class="mt-2 text-center text-[11px] text-ink-500">{{ textoEstrellas() }}</p>
          </div>

          <div>
            <label for="comentario" class="label">Comentario (opcional)</label>
            <textarea
              id="comentario"
              class="field min-h-24 resize-y"
              maxlength="1000"
              placeholder="Cuéntanos qué te gustó o qué podríamos mejorar..."
              [(ngModel)]="comentarioModel"
            ></textarea>
            <p class="mt-1 text-right text-[10px] text-ink-400">{{ comentario().length }}/1000</p>
          </div>

          @if (errorResena()) {
            <p class="text-[12px] text-danger-700">{{ errorResena() }}</p>
          }

          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="cerrarResena()">Cancelar</button>
            <button
              type="button"
              class="btn-dark"
              [disabled]="enviandoResena() || estrellas() === 0"
              (click)="enviarResena()"
            >
              @if (enviandoResena()) { Enviando... } @else { Publicar }
            </button>
          </div>
        </div>
      }
    </app-modal>
  `,
})
export class MisReservasPage implements OnInit {
  private readonly reservasService = inject(ReservaService);
  private readonly notify = inject(NotificationService);
  private readonly resenasService = inject(ResenaService);

  readonly reservas = signal<ReservaResumen[]>([]);
  readonly cargando = signal(true);

  // ---- Reseñas ----
  readonly resenaDe = signal<ReservaResumen | null>(null);
  readonly estrellas = signal(0);
  readonly comentario = signal('');

  /**
   * Puente para `[(ngModel)]`: un signal no se puede enlazar directamente con
   * two-way binding en plantillas con ngModel, así que se expone como
   * propiedad normal.
   */
  get comentarioModel(): string {
    return this.comentario();
  }
  set comentarioModel(valor: string) {
    this.comentario.set(valor ?? '');
  }
  readonly enviandoResena = signal(false);
  readonly errorResena = signal('');
  /** Reservas ya calificadas: se oculta el botón. */
  readonly resenasHechas = signal<Set<number>>(new Set());

  ngOnInit(): void {
    this.cargar();
    this.cargarResenasHechas();
  }

  /** Evita ofrecer "Calificar" en reservas donde ya se opinó. */
  private cargarResenasHechas(): void {
    this.resenasService.mias().subscribe({
      next: (lista) => {
        const ids = new Set<number>();
        lista.forEach((r) => {
          const codigo = r.reservaCodigo;
          if (!codigo) return;
          const reserva = this.reservas().find((x) => x.codigo === codigo);
          if (reserva) ids.add(reserva.id);
        });
        this.resenasHechas.set(ids);
      },
      // Sin reseñas o sin permiso: el botón simplemente no aparece.
      error: () => this.resenasHechas.set(new Set()),
    });
  }

  abrirResena(reserva: ReservaResumen): void {
    this.resenaDe.set(reserva);
    this.estrellas.set(0);
    this.comentario.set('');
    this.errorResena.set('');
  }

  cerrarResena(): void {
    this.resenaDe.set(null);
  }

  textoEstrellas(): string {
    const etiquetas = ['', 'Malo', 'Regular', 'Bueno', 'Muy bueno', 'Excelente'];
    return etiquetas[this.estrellas()] ?? '';
  }

  enviarResena(): void {
    const reserva = this.resenaDe();
    if (!reserva || this.estrellas() === 0 || this.enviandoResena()) return;

    this.enviandoResena.set(true);
    this.errorResena.set('');

    const texto = this.comentario().trim();

    this.resenasService
      .crear(reserva.id, this.estrellas(), texto.length > 0 ? texto : null)
      .subscribe({
        next: () => {
          this.enviandoResena.set(false);
          this.cerrarResena();
          this.resenasHechas.update((s) => new Set(s).add(reserva.id));
          this.notify.exito('¡Gracias! Tu calificación ya está publicada.');
        },
        error: (err: { error?: { message?: string } }) => {
          this.enviandoResena.set(false);
          this.errorResena.set(
            err?.error?.message ?? 'No se pudo publicar tu calificación.',
          );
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
