import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

/** Modal reutilizable con backdrop y cierre por ESC. */
@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  host: { '(document:keydown.escape)': 'cerrar.emit()' },
  template: `
    @if (abierto) {
      <div class="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
        <button
          type="button"
          class="absolute inset-0 bg-ink-950/45 backdrop-blur-[2px] animate-fade-in"
          (click)="cerrar.emit()"
          aria-label="Cerrar"
        ></button>

        <div
          class="relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl animate-scale-in sm:rounded-2xl"
          [class]="anchoClase"
          role="dialog"
          aria-modal="true"
        ><header class="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ink-100 bg-white/95 px-5 py-4 backdrop-blur">
            <div class="min-w-0">
              <h2 class="font-display text-[17px] font-semibold tracking-tight text-ink-900">
                {{ titulo }}
              </h2>
              @if (subtitulo) {
                <p class="mt-0.5 text-[12px] text-ink-500">{{ subtitulo }}</p>
              }
            </div>
            <button
              type="button"
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
              (click)="cerrar.emit()"
              aria-label="Cerrar"
            >
              <lucide-icon name="x" class="h-4 w-4" [strokeWidth]="2" />
            </button>
          </header>

          <div class="px-5 py-5">
            <ng-content />
          </div>
        </div>
      </div>
    }
  `,
})
export class ModalComponent {
  @Input() abierto = false;
  @Input() titulo = '';
  @Input() subtitulo = '';
  @Input() ancho: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Output() cerrar = new EventEmitter<void>();

  get anchoClase(): string {
    switch (this.ancho) {
      case 'sm':
        return 'sm:max-w-md';
      case 'lg':
        return 'sm:max-w-2xl';
      case 'xl':
        return 'sm:max-w-4xl';
      default:
        return 'sm:max-w-xl';
    }
  }
}
