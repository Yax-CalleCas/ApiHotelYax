import { Component, Input } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

/**
 * Estado vacío consistente.
 *
 * El icono es de Lucide y se indica por nombre en kebab-case:
 *   <app-empty-state icono="bed-double" titulo="Sin habitaciones" />
 *
 * Sin icono se pinta un marcador geométrico neutro, nunca un emoji.
 */
@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    <div class="flex flex-col items-center justify-center border border-dashed border-ink-200 bg-white px-6 py-14 text-center">
      <span class="flex h-12 w-12 items-center justify-center rounded-full bg-ink-50 text-ink-300">
        @if (icono) {
          <lucide-icon [name]="icono" class="h-5 w-5" [strokeWidth]="1.6" />
        } @else {
          <span class="h-4 w-4 rounded-sm border border-current"></span>
        }
      </span>

      <h3 class="mt-4 font-display text-[18px] font-normal text-ink-950">{{ titulo }}</h3>
      <p class="mt-1.5 max-w-md text-[13px] leading-relaxed text-ink-500">{{ mensaje }}</p>
      <div class="mt-5"><ng-content /></div>
    </div>
  `,
})
export class EmptyStateComponent {
  @Input() titulo = 'Sin datos';
  @Input() mensaje = '';
  /** Nombre del icono Lucide en kebab-case (`bed-double`, `bell`...). */
  @Input() icono = '';
}
