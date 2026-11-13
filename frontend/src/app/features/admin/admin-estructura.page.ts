import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventarioService } from '../../core/services/inventario.service';
import { AdminService } from '../../core/services/admin.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertaService } from '../../core/services/alerta.service';
import { CategoriaHabitacion, Piso, Sede } from '../../core/models/api.models';
import { SolesPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';
import { ModalComponent } from '../../shared/ui/modal.component';
import { LucideAngularModule } from 'lucide-angular';
import { SelectorImagenComponent } from '../../shared/ui/selector-imagen.component';
import { ImagenUrlPipe } from '../../shared/pipes/imagen-url.pipe';

/**
 * Estructura física del hotel: pisos y categorías de habitación.
 *
 * Un piso agrupa habitaciones dentro de una sede. Una categoría define
 * capacidad, camas y metros cuadrados, y determina la tarifa.
 */
@Component({
  selector: 'app-admin-estructura',
  standalone: true,
  imports: [CommonModule, FormsModule, SolesPipe, EmptyStateComponent, ModalComponent,
            SelectorImagenComponent, ImagenUrlPipe, LucideAngularModule],
  template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Inventario</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">
            Estructura del hotel
          </h1>
          <p class="mt-1 text-[13px] text-ink-500">
            Pisos y categorías de habitación por sede.
          </p>
        </div>

        <select class="field !w-auto !min-h-0 !py-2 text-[12px]" [(ngModel)]="sedeId" (change)="cargar()">
          @for (sede of sedes(); track sede.id) {
            <option [ngValue]="sede.id">{{ sede.nombre }}</option>
          }
        </select>
      </div>

      <div class="flex gap-1.5">
        @for (t of tabs; track t.valor) {
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition"
            [class]="tab() === t.valor
              ? 'bg-ink-900 text-white shadow-sm'
              : 'bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50'"
            (click)="tab.set(t.valor)"
          >
            {{ t.etiqueta }}
          </button>
        }
      </div>

      <!-- SEDES -->
      @if (tab() === 'sedes') {
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          @for (s of sedes(); track s.id) {
            <article class="card overflow-hidden">
              @if (s.imagenUrl) {
                <img [src]="s.imagenUrl | imagenUrl" [alt]="s.nombre" class="h-36 w-full object-cover" loading="lazy" />
              } @else {
                <div class="flex h-24 items-center justify-center bg-gradient-to-br from-brand-100 to-brand-50 text-3xl"></div>
              }

              <div class="p-5">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <p class="font-display text-[17px] font-semibold text-ink-900">{{ s.nombre }}</p>
                    <p class="mt-1 flex items-center gap-1.5 text-[11px] text-ink-500">
                      <lucide-icon name="map-pin" class="h-3 w-3 shrink-0" [strokeWidth]="1.8" />
                      {{ s.direccion ?? 'Sin dirección' }} {{ s.ciudad ? '· ' + s.ciudad : '' }}
                    </p>
                  </div>
                  <span class="badge-brand">{{ s.codigo }}</span>
                </div>

                <p class="mt-2 text-[11px] text-ink-400">
                  Check-in {{ s.horaCheckIn.slice(0, 5) }} · Check-out {{ s.horaCheckOut.slice(0, 5) }}
                </p>

                <button type="button" class="btn-secondary btn-sm mt-4 w-full" (click)="abrirSede(s)">
                  Cambiar foto y datos
                </button>
              </div>
            </article>
          }
        </div>
      }

      <!-- PISOS -->
      @if (tab() === 'pisos') {
        <div class="flex justify-end">
          <button type="button" class="btn-primary btn-sm" (click)="abrirPiso(null)"><lucide-icon name="plus" class="h-3.5 w-3.5" [strokeWidth]="2.2" />Nuevo piso</button>
        </div>

        @if (pisos().length === 0) {
          <app-empty-state icono="building-2" titulo="Sin pisos"
            mensaje="Crea el primer piso para esta sede antes de agregar habitaciones." />
        } @else {
          <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            @for (p of pisos(); track p.id) {
              <article class="card p-5">
                <div class="flex items-start justify-between">
                  <div>
                    <p class="font-display text-[22px] font-semibold leading-none text-ink-900">
                      Piso {{ p.numero }}
                    </p>
                    <p class="mt-1 text-[12px] text-ink-500">{{ p.nombre ?? 'Sin nombre' }}</p>
                  </div>
                  <span [class]="p.activo ? 'badge-brand' : 'badge-danger'">
                    {{ p.activo ? 'Activo' : 'Inactivo' }}
                  </span>
                </div>

                <div class="mt-4 flex gap-2">
                  <button type="button" class="btn-secondary btn-sm flex-1" (click)="abrirPiso(p)">
                    Editar
                  </button>
                  <button type="button" class="btn-ghost btn-sm !text-danger-700"
                          (click)="eliminarPiso(p)">
                    Eliminar
                  </button>
                </div>
              </article>
            }
          </div>
        }
      }

      <!-- CATEGORIAS -->
      @if (tab() === 'categorias') {
        <div class="flex justify-end">
          <button type="button" class="btn-primary btn-sm" (click)="abrirCategoria(null)">
            <lucide-icon name="plus" class="h-3.5 w-3.5" [strokeWidth]="2.2" />Nueva categoría
          </button>
        </div>

        @if (categorias().length === 0) {
          <app-empty-state icono="bed-double" titulo="Sin categorías"
            mensaje="Crea categorías como Simple, Matrimonial o Suite." />
        } @else {
          <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            @for (c of categorias(); track c.id) {
              <article class="card overflow-hidden">
                @if (c.imagenUrl) {
                  <img [src]="c.imagenUrl | imagenUrl" [alt]="c.nombre" class="h-32 w-full object-cover" loading="lazy" />
                } @else {
                  <div class="flex h-20 items-center justify-center bg-gradient-to-br from-brand-100 to-brand-50 text-2xl"></div>
                }

                <div class="p-5">
                <div class="flex items-start justify-between">
                  <div class="min-w-0">
                    <p class="font-display text-[18px] font-semibold text-ink-900">{{ c.nombre }}</p>
                    <p class="mt-1 line-clamp-2 text-[11px] text-ink-500">
                      {{ c.descripcion ?? 'Sin descripción' }}
                    </p>
                  </div>
                </div>

                <dl class="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                  <div class="rounded-lg bg-ink-50 px-2.5 py-1.5">
                    <dt class="text-[9px] uppercase tracking-wider text-ink-400">Adultos</dt>
                    <dd class="font-semibold">{{ c.capacidadAdultos }}</dd>
                  </div>
                  <div class="rounded-lg bg-ink-50 px-2.5 py-1.5">
                    <dt class="text-[9px] uppercase tracking-wider text-ink-400">Niños</dt>
                    <dd class="font-semibold">{{ c.capacidadNinos }}</dd>
                  </div>
                  <div class="rounded-lg bg-ink-50 px-2.5 py-1.5">
                    <dt class="text-[9px] uppercase tracking-wider text-ink-400">Camas</dt>
                    <dd class="font-semibold">{{ c.camas }}</dd>
                  </div>
                  <div class="rounded-lg bg-ink-50 px-2.5 py-1.5">
                    <dt class="text-[9px] uppercase tracking-wider text-ink-400">m²</dt>
                    <dd class="font-semibold">{{ c.metrosCuadrados ?? '—' }}</dd>
                  </div>
                </dl>

                @if (c.precioBase) {
                  <p class="mt-2 text-[12px] text-ink-600">
                    Precio base: <strong class="text-brand-700">{{ c.precioBase | soles }}</strong>
                  </p>
                } @else {
                  <p class="mt-2 text-[11px] text-warn-700">Sin tarifa configurada</p>
                }

                <div class="mt-4 flex gap-2">
                  <button type="button" class="btn-secondary btn-sm flex-1" (click)="abrirCategoria(c)">
                    Editar
                  </button>
                  <button type="button" class="btn-ghost btn-sm !text-danger-700"
                          (click)="eliminarCategoria(c)">
                    Eliminar
                  </button>
                </div>
                </div>
              </article>
            }
          </div>
        }
      }
    </div>

    <!-- Modal sede -->
    <app-modal [abierto]="sedeEditando() !== null"
               [titulo]="'Editar ' + (sedeEditando()?.nombre ?? 'sede')"
               (cerrar)="sedeEditando.set(null)">
      @if (sedeEditando(); as s) {
        <div class="space-y-4">
          <div>
            <label for="nombreSede" class="label">Nombre</label>
            <input id="nombreSede" class="field" [(ngModel)]="formSede.nombre" />
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <div>
              <label for="ciudadSede" class="label">Ciudad</label>
              <input id="ciudadSede" class="field" [(ngModel)]="formSede.ciudad" />
            </div>
            <div>
              <label for="telefonoSede" class="label">Teléfono</label>
              <input id="telefonoSede" class="field" [(ngModel)]="formSede.telefono" />
            </div>
          </div>
          <div>
            <label for="direccionSede" class="label">Dirección</label>
            <input id="direccionSede" class="field" [(ngModel)]="formSede.direccion" />
          </div>
          <div>
            <app-selector-imagen
              etiqueta="Foto de la sede"
              [url]="formSede.imagenUrl"
              (urlChange)="formSede.imagenUrl = $event ?? ''" />
            <p class="hint">Sube una foto desde tu dispositivo. Se usa en la portada del sitio.</p>

            <div class="mt-2 flex flex-wrap gap-1.5">
              @for (foto of fotosSedes; track foto.ruta) {
                <button type="button"
                        class="rounded-lg border border-ink-200 px-2.5 py-1 text-[11px] text-ink-600 transition hover:border-brand-300 hover:bg-brand-50"
                        (click)="formSede.imagenUrl = foto.ruta">
                  {{ foto.etiqueta }}
                </button>
              }
            </div>
          </div>
          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="sedeEditando.set(null)">Cancelar</button>
            <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarSede()">
              Guardar
            </button>
          </div>
        </div>
      }
    </app-modal>

    <!-- Modal piso -->
    <app-modal [abierto]="modalPiso()" [titulo]="pisoEditando() ? 'Editar piso' : 'Nuevo piso'"
               (cerrar)="modalPiso.set(false)">
      <div class="space-y-4">
        <div>
          <label for="numero" class="label">Número de piso</label>
          <input id="numero" type="number" min="0" class="field" [(ngModel)]="formPiso.numero" />
        </div>
        <div>
          <label for="nombrePiso" class="label">Nombre (opcional)</label>
          <input id="nombrePiso" class="field" [(ngModel)]="formPiso.nombre"
                 placeholder="Primer piso, Penthouse..." />
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalPiso.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarPiso()">
            Guardar
          </button>
        </div>
      </div>
    </app-modal>

    <!-- Modal categoria -->
    <app-modal [abierto]="modalCategoria()"
               [titulo]="categoriaEditando() ? 'Editar categoría' : 'Nueva categoría'"
               (cerrar)="modalCategoria.set(false)">
      <div class="space-y-4">
        <div>
          <label for="nombreCat" class="label">Nombre</label>
          <input id="nombreCat" class="field" [(ngModel)]="formCategoria.nombre"
                 placeholder="Simple, Matrimonial, Suite" />
        </div>
        <div>
          <label for="descCat" class="label">Descripción</label>
          <textarea id="descCat" rows="2" class="field resize-none"
                    [(ngModel)]="formCategoria.descripcion"
                    placeholder="Cama de dos plazas, vista al jardín..."></textarea>
        </div>
        <div class="grid gap-3 sm:grid-cols-3">
          <div>
            <label for="adultos" class="label">Adultos</label>
            <input id="adultos" type="number" min="1" max="20" class="field"
                   [(ngModel)]="formCategoria.capacidadAdultos" />
          </div>
          <div>
            <label for="ninos" class="label">Niños</label>
            <input id="ninos" type="number" min="0" max="20" class="field"
                   [(ngModel)]="formCategoria.capacidadNinos" />
          </div>
          <div>
            <label for="camas" class="label">Camas</label>
            <input id="camas" type="number" min="1" class="field"
                   [(ngModel)]="formCategoria.camas" />
          </div>
        </div>
        <div>
          <label for="metros" class="label">Metros cuadrados (opcional)</label>
          <input id="metros" type="number" min="0" step="0.01" class="field"
                 [(ngModel)]="formCategoria.metrosCuadrados" />
        </div>
        <div>
          <app-selector-imagen
            etiqueta="Foto de la habitación"
            [url]="formCategoria.imagenUrl"
            (urlChange)="formCategoria.imagenUrl = $event ?? ''" />
          <p class="hint">Sube una foto desde tu dispositivo. Si la dejas vacía se mostrará un ícono.</p>

          <div class="mt-2 flex flex-wrap gap-1.5">
            @for (sug of fotosSugeridas; track sug.ruta) {
              <button
                type="button"
                class="rounded-lg border border-ink-200 px-2.5 py-1 text-[11px] text-ink-600 transition hover:border-brand-300 hover:bg-brand-50"
                (click)="formCategoria.imagenUrl = sug.ruta"
              >
                {{ sug.etiqueta }}
              </button>
            }
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalCategoria.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarCategoria()">
            Guardar
          </button>
        </div>
      </div>
    </app-modal>
  `,
})
export class AdminEstructuraPage implements OnInit {
  private readonly inventario = inject(InventarioService);
  private readonly admin = inject(AdminService);
  private readonly notify = inject(NotificationService);
  private readonly alerta = inject(AlertaService);

  readonly sedes = signal<Sede[]>([]);
  readonly pisos = signal<Piso[]>([]);
  readonly categorias = signal<CategoriaHabitacion[]>([]);
  readonly tab = signal('sedes');

  readonly modalPiso = signal(false);
  readonly modalCategoria = signal(false);
  readonly pisoEditando = signal<Piso | null>(null);
  readonly categoriaEditando = signal<CategoriaHabitacion | null>(null);
  readonly sedeEditando = signal<Sede | null>(null);
  readonly guardando = signal(false);

  sedeId = 1;

  formPiso = { numero: 1, nombre: '' };
  formSede = {
    nombre: '',
    direccion: '',
    ciudad: '',
    telefono: '',
    imagenUrl: '',
  };
  formCategoria = {
    nombre: '',
    descripcion: '',
    capacidadAdultos: 2,
    capacidadNinos: 0,
    camas: 1,
    metrosCuadrados: null as number | null,
    imagenUrl: '',
  };

  /** Fotos incluidas en el proyecto para asignar rápido. */
  readonly fotosSugeridas = [
    { etiqueta: 'Simple', ruta: '/img/habitaciones/simple.jpg' },
    { etiqueta: 'Matrimonial', ruta: '/img/habitaciones/matrimonial.jpg' },
    { etiqueta: 'Suite', ruta: '/img/habitaciones/suite.jpg' },
    { etiqueta: 'Doble', ruta: '/img/habitaciones/doble.jpg' },
  ];

  readonly fotosSedes = [
    { etiqueta: 'Piura', ruta: '/img/sedes/piura.jpg' },
    { etiqueta: 'Trujillo', ruta: '/img/sedes/trujillo.jpg' },
    { etiqueta: 'Lima', ruta: '/img/sedes/lima.jpg' },
  ];

  readonly tabs = [
    { valor: 'sedes', etiqueta: 'Sedes' },
    { valor: 'pisos', etiqueta: 'Pisos' },
    { valor: 'categorias', etiqueta: 'Categorías' },
  ];

  ngOnInit(): void {
    this.admin.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0) this.sedeId = data[0].id;
      this.cargar();
    });
  }

  cargar(): void {
    this.inventario.pisos(this.sedeId).subscribe((p) => this.pisos.set(p));
    this.inventario.categorias(this.sedeId).subscribe((c) => this.categorias.set(c));
  }

  // ---- Sedes ----

  abrirSede(sede: Sede): void {
    this.sedeEditando.set(sede);
    this.formSede = {
      nombre: sede.nombre,
      direccion: sede.direccion ?? '',
      ciudad: sede.ciudad ?? '',
      telefono: sede.telefono ?? '',
      imagenUrl: sede.imagenUrl ?? this.fotoSedePorCiudad(sede),
    };
  }

  guardarSede(): void {
    const sede = this.sedeEditando();
    if (!sede || this.guardando()) return;

    if (!this.formSede.nombre.trim()) {
      this.notify.error('El nombre es obligatorio.');
      return;
    }

    this.guardando.set(true);

    this.admin
      .actualizarSede(sede.id, {
        nombre: this.formSede.nombre.trim(),
        codigo: sede.codigo,
        direccion: this.formSede.direccion || undefined,
        ciudad: this.formSede.ciudad || undefined,
        telefono: this.formSede.telefono || undefined,
        email: sede.email ?? undefined,
        imagenUrl: this.formSede.imagenUrl || undefined,
      })
      .subscribe({
        next: (actualizada) => {
          this.guardando.set(false);
          this.sedeEditando.set(null);
          this.notify.exito('Sede actualizada.');
          this.sedes.update((lista) =>
            lista.map((s) => (s.id === actualizada.id ? actualizada : s)),
          );
        },
        error: (err: { error?: { message?: string } }) => {
          this.guardando.set(false);
          this.notify.error(err?.error?.message ?? 'No se pudo guardar la sede.');
        },
      });
  }

  private fotoSedePorCiudad(sede: Sede): string {
    const ciudad = (sede.ciudad ?? '').toLowerCase();
    if (ciudad.includes('piura')) return '/img/sedes/piura.jpg';
    if (ciudad.includes('trujillo')) return '/img/sedes/trujillo.jpg';
    if (ciudad.includes('lima')) return '/img/sedes/lima.jpg';
    return '';
  }

  // ---- Pisos ----

  abrirPiso(piso: Piso | null): void {
    this.pisoEditando.set(piso);
    this.formPiso = piso
      ? { numero: piso.numero, nombre: piso.nombre ?? '' }
      : { numero: this.pisos().length + 1, nombre: '' };
    this.modalPiso.set(true);
  }

  guardarPiso(): void {
    if (this.guardando()) return;

    if (!this.formPiso.numero || this.formPiso.numero < 0) {
      this.notify.error('El número de piso es obligatorio.');
      return;
    }

    this.guardando.set(true);
    const existente = this.pisoEditando();

    const request = {
      sedeId: this.sedeId,
      numero: this.formPiso.numero,
      nombre: this.formPiso.nombre || undefined,
    };

    const peticion = existente
      ? this.inventario.actualizarPiso(existente.id, request)
      : this.inventario.crearPiso(request);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.modalPiso.set(false);
        this.notify.exito(existente ? 'Piso actualizado.' : 'Piso creado.');
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) => {
        this.guardando.set(false);
        this.notify.error(err?.error?.message ?? 'No se pudo guardar el piso.');
      },
    });
  }

  /**
   * Elimina un piso pidiendo confirmación.
   *
   * Antes se ejecutaba con un solo clic: un roce borraba un piso de la sede.
   */
  async eliminarPiso(piso: Piso): Promise<void> {
    const ok = await this.alerta.confirmarPeligro(
      `¿Eliminar el piso ${piso.numero}?`,
      'Esta acción no se puede deshacer. Si el piso tiene habitaciones, el sistema lo impedirá.',
      'Sí, eliminar',
    );
    if (!ok) return;

    this.inventario.eliminarPiso(piso.id).subscribe({
      next: () => {
        this.notify.info('Piso eliminado.');
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) =>
        this.notify.error(err?.error?.message ?? 'No se puede eliminar: tiene habitaciones.'),
    });
  }

  // ---- Categorías ----

  abrirCategoria(categoria: CategoriaHabitacion | null): void {
    this.categoriaEditando.set(categoria);
    this.formCategoria = categoria
      ? {
          nombre: categoria.nombre,
          descripcion: categoria.descripcion ?? '',
          capacidadAdultos: categoria.capacidadAdultos,
          capacidadNinos: categoria.capacidadNinos,
          camas: categoria.camas,
          metrosCuadrados: categoria.metrosCuadrados,
          imagenUrl: categoria.imagenUrl ?? '',
        }
      : {
          nombre: '',
          descripcion: '',
          capacidadAdultos: 2,
          capacidadNinos: 0,
          camas: 1,
          metrosCuadrados: null,
          imagenUrl: '',
        };
    this.modalCategoria.set(true);
  }

  guardarCategoria(): void {
    if (this.guardando()) return;

    if (!this.formCategoria.nombre.trim()) {
      this.notify.error('El nombre es obligatorio.');
      return;
    }

    this.guardando.set(true);
    const existente = this.categoriaEditando();

    const request = {
      sedeId: this.sedeId,
      nombre: this.formCategoria.nombre.trim(),
      descripcion: this.formCategoria.descripcion || undefined,
      capacidadAdultos: this.formCategoria.capacidadAdultos,
      capacidadNinos: this.formCategoria.capacidadNinos,
      camas: this.formCategoria.camas,
      metrosCuadrados: this.formCategoria.metrosCuadrados ?? undefined,
      imagenUrl: this.formCategoria.imagenUrl || undefined,
    };

    const peticion = existente
      ? this.inventario.actualizarCategoria(existente.id, request)
      : this.inventario.crearCategoria(request);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.modalCategoria.set(false);
        this.notify.exito(existente ? 'Categoría actualizada.' : 'Categoría creada.');
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) => {
        this.guardando.set(false);
        this.notify.error(err?.error?.message ?? 'No se pudo guardar la categoría.');
      },
    });
  }

  /** Elimina una categoría pidiendo confirmación (acción irreversible). */
  async eliminarCategoria(categoria: CategoriaHabitacion): Promise<void> {
    const ok = await this.alerta.confirmarPeligro(
      `¿Eliminar "${categoria.nombre}"?`,
      'Se quitará esta categoría del catálogo. Si tiene habitaciones asignadas, el sistema lo impedirá.',
      'Sí, eliminar',
    );
    if (!ok) return;

    this.inventario.eliminarCategoria(categoria.id).subscribe({
      next: () => {
        this.notify.info('Categoría eliminada.');
        this.cargar();
      },
      error: (err: { error?: { message?: string } }) =>
        this.notify.error(err?.error?.message ?? 'No se puede eliminar: tiene habitaciones.'),
    });
  }
}
