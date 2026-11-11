import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImagenService } from '../../core/services/imagen.service';
import { ApiError } from '../../core/models/api.models';

/**
 * Selector de imagen con vista previa y subida.
 *
 * Uso:
 *   <app-selector-imagen [(url)]="categoria.imagenUrl" etiqueta="Foto de la habitación" />
 *
 * Emite la ruta relativa (`/api/imagenes/42`) que el formulario guarda en el
 * campo `imagenUrl` del recurso.
 */
@Component({
  selector: 'app-selector-imagen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      @if (etiqueta) {
        <label class="label">{{ etiqueta }}</label>
      }

      <div class="flex items-start gap-3">
        <!-- Vista previa -->
        <div class="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg border border-ink-200 bg-ink-50">
          @if (previsualizacion()) {
            <img [src]="previsualizacion()!" alt="Vista previa" class="h-full w-full object-cover" />
          } @else {
            <div class="flex h-full w-full items-center justify-center text-ink-300">
              <span class="text-[10px]">Sin foto</span>
            </div>
          }

          @if (subiendo()) {
            <div class="absolute inset-0 flex items-center justify-center bg-black/55">
              <span class="text-[11px] font-semibold text-white">{{ progreso() }}%</span>
            </div>
          }
        </div>

        <div class="min-w-0 flex-1">
          <input
            #archivo
            type="file"
            accept="image/jpeg,image/png,image/webp"
            class="hidden"
            (change)="elegir($event)"
          />

          <button type="button" class="btn-secondary btn-sm" [disabled]="subiendo()" (click)="archivo.click()">
            {{ subiendo() ? 'Subiendo...' : (previsualizacion() ? 'Cambiar foto' : 'Elegir foto') }}
          </button>

          @if (previsualizacion()) {
            <button type="button" class="btn-secondary btn-sm ml-2 !text-danger-700" [disabled]="subiendo()" (click)="quitar()">
              Quitar
            </button>
          }

          <p class="mt-2 text-[10px] text-ink-400">
            JPG, PNG o WEBP. Se optimiza automáticamente.
          </p>

          @if (error()) {
            <p class="mt-1 text-[11px] text-danger-700">{{ error() }}</p>
          }
        </div>
      </div>
    </div>
  `,
})
export class SelectorImagenComponent {
  private readonly imagenes = inject(ImagenService);

  /** Ruta guardada en el recurso (`/api/imagenes/42` o `/img/...`). */
  @Input() set url(valor: string | null | undefined) {
    this.cargarPrevisualizacion(valor);
  }

  @Input() etiqueta = '';

  @Output() urlChange = new EventEmitter<string | null>();

  readonly previsualizacion = signal<string | null>(null);
  readonly subiendo = signal(false);
  readonly progreso = signal(0);
  readonly error = signal<string | null>(null);

  private cargarPrevisualizacion(valor: string | null | undefined): void {
    this.previsualizacion.set(this.imagenes.urlAbsoluta(valor));
  }

  elegir(evento: Event): void {
    const entrada = evento.target as HTMLInputElement;
    const archivo = entrada.files?.[0];

    // Se limpia siempre: si no, elegir el mismo archivo otra vez no dispara.
    entrada.value = '';

    if (!archivo) return;

    this.error.set(null);
    this.subiendo.set(true);
    this.progreso.set(0);

    this.imagenes.subir(archivo).subscribe({
      next: ({ progreso, resultado }) => {
        this.progreso.set(progreso);

        if (resultado) {
          this.subiendo.set(false);
          this.previsualizacion.set(this.imagenes.urlAbsoluta(resultado.url));
          this.urlChange.emit(resultado.url);
        }
      },
      error: (err: { error?: ApiError }) => {
        this.subiendo.set(false);
        this.error.set(err?.error?.message ?? 'No se pudo subir la imagen.');
      },
    });
  }

  quitar(): void {
    this.previsualizacion.set(null);
    this.urlChange.emit(null);
  }
}
