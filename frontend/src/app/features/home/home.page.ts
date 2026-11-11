import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { InventarioService } from '../../core/services/inventario.service';
import { ReservationSearchService } from '../../core/services/reservation-search.service';
import {
  CategoriaHabitacion,
  Disponibilidad,
  Sede,
} from '../../core/models/api.models';
import { SolesPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';
import { ModalComponent } from '../../shared/ui/modal.component';
import { NotificationService } from '../../core/services/notification.service';
import { ImagenService } from '../../core/services/imagen.service';

/** Landing pública: presentación del hotel, sedes y buscador de disponibilidad. */
@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, SolesPipe, EmptyStateComponent, ModalComponent],
  template: `
    <!-- Hero -->
    <section class="relative overflow-hidden bg-ink-950 text-white">
      <img
        [src]="imagenHero()"
        alt=""
        class="absolute inset-0 h-full w-full object-cover opacity-45"
        aria-hidden="true"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30" aria-hidden="true"></div>
      <div class="absolute inset-0 opacity-25 surface-grid" aria-hidden="true"></div>
      <div class="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true"></div>

      <div class="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-200">
          3 sedes · Piura · Trujillo · Lima
        </span>

        <h1 class="mt-6 max-w-2xl !text-white font-display text-[38px] font-semibold leading-[1.05] tracking-tight sm:text-[52px]">
          Tu descanso,<br />
          <span class="text-brand-300">perfectamente gestionado.</span>
        </h1>

        <p class="mt-5 max-w-lg text-[14px] leading-relaxed text-brand-100/65">
          Reserva directa con el mejor precio garantizado. Elige tu sede, mira cada
          habitación en fotos y paga solo el 50 % para confirmar.
        </p>

        <!-- Buscador -->
        <div class="mt-10 rounded-2xl bg-white p-4 shadow-2xl sm:p-5">
          <div class="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
            <div>
              <label for="sede" class="label text-[11px]">Sede</label>
              <select id="sede" class="field" [ngModel]="sedeId" (ngModelChange)="cambiarSede($event)">
                @for (sede of sedes(); track sede.id) {
                  <option [ngValue]="sede.id">{{ sede.nombre }}</option>
                }
              </select>
            </div>

            <div>
              <label for="checkIn" class="label text-[11px]">Entrada</label>
              <input id="checkIn" type="date" class="field" [(ngModel)]="checkIn" [min]="hoy" />
            </div>

            <div>
              <label for="checkOut" class="label text-[11px]">Salida</label>
              <input id="checkOut" type="date" class="field" [(ngModel)]="checkOut" [min]="checkIn" />
            </div>

            <div class="flex items-end">
              <button type="button" class="btn-primary w-full sm:w-auto" [disabled]="buscando()" (click)="buscar()">
                @if (buscando()) {
                  <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                } @else {
                  🔍 Buscar
                }
              </button>
            </div>
          </div>

          @if (errorBusqueda()) {
            <p class="mt-3 text-[12px] text-danger-700">{{ errorBusqueda() }}</p>
          }
        </div>
      </div>
    </section>

    <!-- Sedes -->
    <section id="sedes" class="container-page py-14">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="eyebrow">Nuestras sedes</p>
          <h2 class="section-title mt-2">Elige dónde quieres hospedarte</h2>
          <p class="section-subtitle">
            Tres destinos, la misma calidad de servicio. Haz clic en una sede para ver
            sus habitaciones.
          </p>
        </div>
      </div>

      <div class="mt-7 grid gap-5 md:grid-cols-3">
        @for (sede of sedes(); track sede.id) {
          <article
            class="group card card-hover overflow-hidden"
            [class.ring-2]="sede.id === sedeId"
            [class.ring-brand-500]="sede.id === sedeId"
          >
            <button type="button" class="block w-full text-left" (click)="seleccionarSede(sede)">
              <div class="relative h-44 overflow-hidden bg-gradient-to-br from-brand-100 to-brand-50">
                @if (imagenSede(sede); as foto) {
                  <img
                    [src]="foto"
                    [alt]="sede.nombre"
                    loading="lazy"
                    class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                } @else {
                  <div class="flex h-full items-center justify-center text-4xl">🏨</div>
                }

                <span class="absolute left-3 top-3 rounded-full bg-ink-950/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                  {{ sede.ciudad ?? sede.pais }}
                </span>

                @if (sede.id === sedeId) {
                  <span class="absolute right-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-[10px] font-bold text-white">
                    Seleccionada
                  </span>
                }
              </div>

              <div class="p-5">
                <h3 class="font-display text-[17px] font-semibold text-ink-900">{{ sede.nombre }}</h3>
                <p class="mt-1 text-[12px] text-ink-500">
                  📍 {{ sede.direccion ?? 'Dirección por confirmar' }}
                </p>
                @if (sede.telefono) {
                  <p class="mt-1 text-[12px] text-ink-500">📞 {{ sede.telefono }}</p>
                }

                <div class="mt-4 flex items-center justify-between border-t border-ink-100 pt-3">
                  <span class="text-[11px] text-ink-400">
                    Check-in {{ sede.horaCheckIn.slice(0, 5) }} · Check-out {{ sede.horaCheckOut.slice(0, 5) }}
                  </span>
                  <span class="text-[12px] font-semibold text-brand-700 group-hover:underline">
                    Ver habitaciones →
                  </span>
                </div>
              </div>
            </button>
          </article>
        }
      </div>
    </section>

    <!-- Resultados de búsqueda -->
    @if (resultados() !== null) {
      <section class="container-page pb-4">
        <div class="rounded-2xl border border-brand-200 bg-brand-50/60 px-5 py-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="font-display text-[18px] font-semibold text-ink-900">
                Disponibles para tus fechas
              </h2>
              <p class="mt-0.5 text-[12px] text-ink-500">
                {{ noches() }} noche{{ noches() === 1 ? '' : 's' }} · {{ rangoTexto() }} ·
                {{ nombreSedeActual() }}
              </p>
            </div>
            <button type="button" class="btn-ghost btn-sm" (click)="limpiarResultados()">
              ✕ Quitar filtro
            </button>
          </div>
        </div>
      </section>
    }

    <!-- Habitaciones -->
    <section id="habitaciones" class="container-page pb-14">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="eyebrow">Catálogo</p>
          <h2 class="section-title mt-2">
            @if (resultados() !== null) {
              Habitaciones disponibles
            } @else {
              Conoce nuestras habitaciones
            }
          </h2>
          <p class="section-subtitle">
            @if (resultados() !== null) {
              Estas son las categorías con habitaciones libres en {{ nombreSedeActual() }}.
            } @else {
              Fotos reales de cada categoría en {{ nombreSedeActual() }}. Elige la que más
              te guste y reserva en segundos.
            }
          </p>
        </div>
        @if (auth.autenticado()) {
          <a routerLink="/reservas" class="btn-secondary btn-sm">Mis reservas</a>
        }
      </div>

      @if (cargandoCatalogo()) {
        <div class="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          @for (n of [1, 2, 3]; track n) {
            <div class="card h-80 animate-pulse"></div>
          }
        </div>
      } @else if (habitaciones().length === 0) {
        <div class="mt-7">
          <app-empty-state
            icono="🏨"
            titulo="Aún no hay habitaciones publicadas"
            mensaje="Esta sede todavía no tiene categorías configuradas. Prueba con otra sede."
          />
        </div>
      } @else {
        <div class="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          @for (item of habitaciones(); track item.categoriaId) {
            <article class="card card-hover overflow-hidden">
              <div class="relative h-48 overflow-hidden bg-gradient-to-br from-brand-100 to-brand-50">
                @if (fotoHabitacion(item); as foto) {
                  <img
                    [src]="foto"
                    [alt]="item.categoriaNombre"
                    loading="lazy"
                    class="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                } @else {
                  <div class="flex h-full items-center justify-center text-5xl">
                    {{ iconoCategoria(item.categoriaNombre) }}
                  </div>
                }

                @if (item.habitacionesDisponibles !== null) {
                  <span
                    class="absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur"
                    [class]="item.habitacionesDisponibles > 0
                      ? 'bg-brand-600/90 text-white'
                      : 'bg-ink-950/75 text-white'"
                  >
                    @if (item.habitacionesDisponibles > 0) {
                      {{ item.habitacionesDisponibles }} libre{{ item.habitacionesDisponibles === 1 ? '' : 's' }}
                    } @else {
                      Sin disponibilidad
                    }
                  </span>
                }
              </div>

              <div class="p-5">
                <div class="flex items-start justify-between gap-2">
                  <h3 class="font-display text-[18px] font-semibold text-ink-900">
                    {{ item.categoriaNombre }}
                  </h3>
                </div>

                <p class="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-ink-500">
                  {{ item.descripcion ?? 'Habitación cómoda y equipada para tu descanso.' }}
                </p>

                <div class="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                  <span class="rounded-full bg-ink-50 px-2.5 py-1 text-ink-600">
                    👤 {{ item.capacidadAdultos }} adulto{{ item.capacidadAdultos === 1 ? '' : 's' }}
                  </span>
                  @if (item.capacidadNinos > 0) {
                    <span class="rounded-full bg-ink-50 px-2.5 py-1 text-ink-600">
                      🧒 {{ item.capacidadNinos }}
                    </span>
                  }
                  <span class="rounded-full bg-ink-50 px-2.5 py-1 text-ink-600">
                    🛏 {{ item.camas }} cama{{ item.camas === 1 ? '' : 's' }}
                  </span>
                  @if (item.metrosCuadrados) {
                    <span class="rounded-full bg-ink-50 px-2.5 py-1 text-ink-600">
                      📐 {{ item.metrosCuadrados }} m²
                    </span>
                  }
                </div>

                <div class="mt-4 flex items-end justify-between border-t border-ink-100 pt-4">
                  <div>
                    <p class="text-[10px] uppercase tracking-wider text-ink-400">Desde</p>
                    <p class="font-display text-[24px] font-semibold leading-none text-ink-900">
                      @if (item.precioDesde > 0) {
                        {{ item.precioDesde | soles }}
                      } @else {
                        Consultar
                      }
                    </p>
                    <p class="text-[10px] text-ink-400">por noche</p>
                  </div>

                  <button
                    type="button"
                    class="btn-primary btn-sm"
                    [disabled]="item.habitacionesDisponibles === 0"
                    (click)="abrirReserva(item)"
                  >
                    Reservar
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      }
    </section>

    <!-- Características -->
    <section class="container-page pb-16">
      <div class="grid gap-4 sm:grid-cols-3">
        @for (f of beneficios; track f.titulo) {
          <div class="card p-6">
            <span class="text-2xl">{{ f.icono }}</span>
            <h3 class="mt-3 text-[14px] font-semibold text-ink-900">{{ f.titulo }}</h3>
            <p class="mt-1.5 text-[12px] leading-relaxed text-ink-500">{{ f.detalle }}</p>
          </div>
        }
      </div>
    </section>

    <!-- Modal de reserva -->
    <app-modal
      [abierto]="categoriaSeleccionada() !== null"
      titulo="Confirmar reserva"
      [subtitulo]="categoriaSeleccionada()?.categoriaNombre ?? ''"
      (cerrar)="cerrarModal()"
    >
      @if (categoriaSeleccionada(); as cat) {
        <div class="space-y-5">
          @if (fotoHabitacion(cat); as foto) {
            <img
              [src]="foto"
              [alt]="cat.categoriaNombre"
              class="h-40 w-full rounded-xl object-cover"
            />
          }

          <div class="rounded-xl bg-ink-50 px-4 py-3">
            <div class="flex justify-between text-[12px]">
              <span class="text-ink-500">Sede</span>
              <strong>{{ nombreSedeActual() }}</strong>
            </div>
            <div class="mt-1.5 flex justify-between text-[12px]">
              <span class="text-ink-500">Entrada</span>
              <strong>{{ checkIn }}</strong>
            </div>
            <div class="mt-1.5 flex justify-between text-[12px]">
              <span class="text-ink-500">Salida</span>
              <strong>{{ checkOut }}</strong>
            </div>
            <div class="mt-1.5 flex justify-between text-[12px]">
              <span class="text-ink-500">Noches</span>
              <strong>{{ noches() }}</strong>
            </div>
          </div>

          <div class="grid gap-3 sm:grid-cols-2">
            <div>
              <label for="adultos" class="label">Adultos</label>
              <select id="adultos" class="field" [(ngModel)]="adultos">
                @for (n of rangoAdultos(cat); track n) {
                  <option [ngValue]="n">{{ n }}</option>
                }
              </select>
            </div>
            <div>
              <label for="ninos" class="label">Niños</label>
              <select id="ninos" class="field" [(ngModel)]="ninos">
                @for (n of rangoNinos(cat); track n) {
                  <option [ngValue]="n">{{ n }}</option>
                }
              </select>
            </div>
          </div>

          @if (!auth.autenticado()) {
            <div class="rounded-xl border border-warn-200 bg-warn-50 px-3.5 py-3">
              <p class="text-[12px] text-warn-800">
                Necesitas una cuenta para reservar.
                <a routerLink="/auth/login" class="font-semibold underline">Inicia sesión</a> o
                <a routerLink="/auth/registro" class="font-semibold underline">regístrate</a>.
              </p>
            </div>
          }

          <div class="rounded-xl border border-ink-200 px-4 py-3">
            <div class="flex justify-between text-[13px]">
              <span class="text-ink-500">{{ noches() }} × {{ cat.precioDesde | soles }}</span>
              <strong>{{ totalEstimado(cat) | soles }}</strong>
            </div>
            <div class="mt-2 flex justify-between border-t border-ink-100 pt-2 text-[12px]">
              <span class="text-ink-500">Depósito (50 %)</span>
              <strong class="text-brand-700">{{ depositoEstimado(cat) | soles }}</strong>
            </div>
          </div>

          @if (verificando()) {
            <p class="flex items-center gap-2 text-[12px] text-ink-500">
              <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-200 border-t-brand-600"></span>
              Verificando disponibilidad para tus fechas...
            </p>
          }

          @if (errorReserva()) {
            <div class="rounded-xl border border-danger-200 bg-danger-50 px-3.5 py-3 text-[12px] text-danger-700">
              {{ errorReserva() }}
            </div>
          }

          <div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" class="btn-secondary" (click)="cerrarModal()">Cancelar</button>
            <button
              type="button"
              class="btn-primary"
              [disabled]="creando() || verificando() || !auth.autenticado() || errorReserva() !== ''"
              (click)="crearReserva()"
            >
              @if (creando()) {
                <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                Registrando...
              } @else {
                Reservar y pagar depósito
              }
            </button>
          </div>
        </div>
      }
    </app-modal>
  `,
})
export class HomePage implements OnInit {
  readonly auth = inject(AuthService);
  private readonly imagenes = inject(ImagenService);
  private readonly inventario = inject(InventarioService);
  private readonly search = inject(ReservationSearchService);
  private readonly notify = inject(NotificationService);

  readonly sedes = signal<Sede[]>([]);
  readonly catalogo = signal<CategoriaHabitacion[]>([]);
  readonly resultados = signal<Disponibilidad[] | null>(null);
  readonly buscando = signal(false);
  readonly cargandoCatalogo = signal(false);
  readonly errorBusqueda = signal('');

  readonly categoriaSeleccionada = signal<Disponibilidad | null>(null);
  readonly creando = signal(false);
  readonly verificando = signal(false);
  readonly errorReserva = signal('');

  sedeId = 1;
  checkIn = this.fechaFutura(1);
  checkOut = this.fechaFutura(3);
  adultos = 2;
  ninos = 0;

  readonly hoy = this.fechaFutura(0);

  readonly imagenHero = computed(() => {
    const sede = this.sedes().find((s) => s.id === this.sedeId);
    return (
      this.imagenes.urlAbsoluta(sede?.imagenUrl) ??
      (sede ? this.fotoSedePorCiudad(sede) : null) ??
      this.imagenes.urlAbsoluta(this.sedes()[0]?.imagenUrl) ??
      '/img/sedes/lima.jpg'
    );
  });

  readonly nombreSedeActual = computed(
    () => this.sedes().find((s) => s.id === this.sedeId)?.nombre ?? 'la sede',
  );

  /**
   * Vista unificada: si hay búsqueda activa, muestra solo lo disponible;
   * si no, muestra el catálogo completo de la sede con sus fotos.
   */
  readonly habitaciones = computed<Disponibilidad[]>(() => {
    const resultado = this.resultados();
    if (resultado !== null) {
      return resultado;
    }
    return this.catalogo().map((c) => ({
      categoriaId: c.id,
      categoriaNombre: c.nombre,
      descripcion: c.descripcion,
      imagenUrl: c.imagenUrl,
      precioDesde: c.precioBase ?? 0,
      habitacionesDisponibles: null,
      capacidadAdultos: c.capacidadAdultos,
      capacidadNinos: c.capacidadNinos,
      camas: c.camas,
      metrosCuadrados: c.metrosCuadrados,
    }));
  });

  readonly beneficios = [
    { icono: '🏨', titulo: '3 sedes', detalle: 'Piura, Trujillo y Lima con la misma calidad de servicio.' },
    { icono: '🔒', titulo: 'Pago seguro', detalle: 'Depósito del 50 % con tarjeta o transferencia. Saldo al check-out.' },
    { icono: '✨', titulo: 'Housekeeping verificado', detalle: 'Cada habitación se libera solo tras la inspección del supervisor.' },
  ];

  ngOnInit(): void {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0) {
        this.sedeId = data[0].id;
        this.cargarCatalogo();
      }
    });
  }

  /** Carga las categorías de la sede activa para mostrarlas como catálogo. */
  cargarCatalogo(): void {
    this.cargandoCatalogo.set(true);
    this.inventario.categorias(this.sedeId).subscribe({
      next: (data) => {
        this.catalogo.set(data);
        this.cargandoCatalogo.set(false);
      },
      error: () => {
        this.catalogo.set([]);
        this.cargandoCatalogo.set(false);
      },
    });
  }

  onCambiarSede(): void {
    this.resultados.set(null);
    this.errorBusqueda.set('');
    this.cargarCatalogo();
  }

  /** Cambio explícito de sede desde el buscador. */
  cambiarSede(id: number): void {
    this.sedeId = id;
    this.onCambiarSede();
  }

  seleccionarSede(sede: Sede): void {
    this.sedeId = sede.id;
    this.onCambiarSede();
    this.desplazarA('habitaciones');
  }

  limpiarResultados(): void {
    this.resultados.set(null);
    this.errorBusqueda.set('');
  }

  buscar(): void {
    if (!this.checkIn || !this.checkOut) {
      this.errorBusqueda.set('Selecciona las fechas de entrada y salida.');
      return;
    }
    if (this.checkOut <= this.checkIn) {
      this.errorBusqueda.set('La salida debe ser posterior a la entrada.');
      return;
    }

    this.buscando.set(true);
    this.errorBusqueda.set('');

    this.inventario.disponibilidad(this.sedeId, this.checkIn, this.checkOut).subscribe({
      next: (data) => {
        this.resultados.set(data);
        this.buscando.set(false);
        this.desplazarA('habitaciones');
      },
      error: () => {
        this.buscando.set(false);
        this.errorBusqueda.set('No se pudo consultar la disponibilidad.');
      },
    });
  }

  noches(): number {
    if (!this.checkIn || !this.checkOut) return 0;
    const ms = new Date(this.checkOut).getTime() - new Date(this.checkIn).getTime();
    return Math.max(0, Math.round(ms / 86400000));
  }

  rangoTexto(): string {
    return `${this.checkIn} → ${this.checkOut}`;
  }

  abrirReserva(item: Disponibilidad): void {
    this.categoriaSeleccionada.set(item);
    this.adultos = Math.min(2, item.capacidadAdultos);
    this.ninos = 0;
    this.errorReserva.set('');

    // En modo catálogo no conocemos la disponibilidad real: la consultamos
    // al abrir el modal para mostrar el aviso correcto antes de continuar.
    if (item.habitacionesDisponibles === null) {
      this.verificando.set(true);
      this.inventario.disponibilidad(this.sedeId, this.checkIn, this.checkOut).subscribe({
        next: (lista) => {
          this.verificando.set(false);
          const actualizada = lista.find((d) => d.categoriaId === item.categoriaId);
          if (actualizada) {
            this.categoriaSeleccionada.set(actualizada);
          } else {
            this.errorReserva.set(
              'No quedan habitaciones de esta categoría para las fechas elegidas. Prueba con otras fechas.',
            );
          }
        },
        error: () => {
          this.verificando.set(false);
          // Si falla la consulta se permite continuar: el backend validará
          // la disponibilidad al crear la reserva.
        },
      });
    }
  }

  cerrarModal(): void {
    this.categoriaSeleccionada.set(null);
  }

  totalEstimado(item: Disponibilidad): number {
    return item.precioDesde * this.noches();
  }

  depositoEstimado(item: Disponibilidad): number {
    return Math.round(this.totalEstimado(item) * 0.5 * 100) / 100;
  }

  rangoAdultos(item: Disponibilidad): number[] {
    return Array.from({ length: item.capacidadAdultos }, (_, i) => i + 1);
  }

  rangoNinos(item: Disponibilidad): number[] {
    return Array.from({ length: item.capacidadNinos + 1 }, (_, i) => i);
  }

  /** Foto de la sede; si el backend no la define, usa las fotos locales por ciudad. */
  imagenSede(sede: Sede): string | null {
    // Las fotos subidas se guardan como /api/imagenes/N y el backend vive en
    // otro dominio: hay que resolverlas o el navegador pediria al sitio web.
    return this.imagenes.urlAbsoluta(sede.imagenUrl) ?? this.fotoSedePorCiudad(sede);
  }

  private fotoSedePorCiudad(sede: Sede): string | null {
    const ciudad = (sede.ciudad ?? sede.nombre ?? '').toLowerCase();
    if (ciudad.includes('piura')) return '/img/sedes/piura.jpg';
    if (ciudad.includes('trujillo')) return '/img/sedes/trujillo.jpg';
    if (ciudad.includes('lima')) return '/img/sedes/lima.jpg';
    return null;
  }

  /** Foto de la habitación; respaldo local según el nombre de la categoría. */
  fotoHabitacion(item: Disponibilidad): string | null {
    if (item.imagenUrl) {
      return this.imagenes.urlAbsoluta(item.imagenUrl) ?? this.fotoHabitacionLocal(item);
    }
    return this.fotoHabitacionLocal(item);
  }

  private fotoHabitacionLocal(item: Disponibilidad): string | null {
    const n = item.categoriaNombre.toLowerCase();
    if (n.includes('suite') || n.includes('presidencial')) return '/img/habitaciones/suite.jpg';
    if (n.includes('matrimonial')) return '/img/habitaciones/matrimonial.jpg';
    if (n.includes('doble')) return '/img/habitaciones/doble.jpg';
    if (n.includes('simple') || n.includes('individual') || n.includes('estándar') || n.includes('estandar')) {
      return '/img/habitaciones/simple.jpg';
    }

    return null;
  }

  iconoCategoria(nombre: string): string {
    const n = nombre.toLowerCase();
    if (n.includes('suite')) return '👑';
    if (n.includes('matrimonial')) return '💑';
    return '🛏';
  }

  crearReserva(): void {
    const item = this.categoriaSeleccionada();
    if (!item || this.creando()) return;

    this.creando.set(true);
    this.errorReserva.set('');

    this.search
      .crearReserva({
        sedeId: this.sedeId,
        lineas: [
          {
            categoriaId: item.categoriaId,
            checkIn: this.checkIn,
            checkOut: this.checkOut,
            adultos: this.adultos,
            ninos: this.ninos,
          },
        ],
      })
      .subscribe({
        next: (reserva) => {
          this.creando.set(false);
          this.cerrarModal();
          this.notify.exito(`Reserva ${reserva.codigo} creada. Paga el depósito para confirmarla.`);
          void this.search.irAPago(reserva.id);
        },
        error: (err: { error?: { message?: string } }) => {
          this.creando.set(false);
          this.errorReserva.set(err?.error?.message ?? 'No se pudo crear la reserva.');
        },
      });
  }

  private desplazarA(id: string): void {
    globalThis.setTimeout(() => {
      globalThis.document?.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  private fechaFutura(dias: number): string {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    return d.toISOString().split('T')[0];
  }
}
