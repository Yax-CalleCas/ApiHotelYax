import { Component, Input } from '@angular/core';

/** Estado vacío consistente. */
@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-14 text-center">
      <span class="text-3xl">{{ icono }}</span>
      <h3 class="mt-3 font-display text-[16px] font-semibold text-ink-900">{{ titulo }}</h3>
      <p class="mt-1.5 max-w-md text-[13px] leading-relaxed text-ink-500">{{ mensaje }}</p>
      <div class="mt-4"><ng-content /></div>
    </div>
  `,
})
export class EmptyStateComponent {
  @Input() titulo = 'Sin datos';
  @Input() mensaje = '';
  @Input() icono = '📋';
}
