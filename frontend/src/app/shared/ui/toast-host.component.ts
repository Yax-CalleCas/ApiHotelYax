import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { NotificationService } from '../../core/services/notification.service';

/** Contenedor de notificaciones flotantes. */
@Component({
  selector: 'app-toast-host',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[min(92vw,380px)] flex-col gap-2">
      @for (toast of notify.toasts(); track toast.id) {
        <div
          class="pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg animate-fade-in"
          [class]="clase(toast.tipo)"
        ><span class="mt-0.5 text-base">{{ icono(toast.tipo) }}</span>
          <p class="min-w-0 flex-1 text-[13px] leading-snug">{{ toast.mensaje }}</p>
          <button
            type="button"
            class="shrink-0 text-xs opacity-60 transition hover:opacity-100"
            (click)="notify.cerrar(toast.id)"
            aria-label="Cerrar"
          >
            <lucide-icon name="x" class="h-3.5 w-3.5" [strokeWidth]="2" />
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastHostComponent {
  readonly notify = inject(NotificationService);

  clase(tipo: string): string {
    switch (tipo) {
      case 'exito':
        return 'border-emerald-200 bg-emerald-50 text-emerald-900';
      case 'error':
        return 'border-red-200 bg-red-50 text-red-900';
      default:
        return 'border-sky-200 bg-sky-50 text-sky-900';
    }
  }

  icono(tipo: string): string {
    switch (tipo) {
      case 'exito':
        return '✓';
      case 'error':
        return '';
      default:
        return 'ℹ';
    }
  }
}
