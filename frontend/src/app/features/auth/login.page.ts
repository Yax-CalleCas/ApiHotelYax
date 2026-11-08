import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { ApiError } from '../../core/models/api.models';
import { CuentaRegresivaPipe } from '../../shared/pipes/formato.pipes';

/**
 * Login con bloqueo progresivo.
 * Fallos 1-N muestran intentos restantes; el bloqueo muestra countdown.
 */
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CuentaRegresivaPipe],
  template: `
    <div class="grid min-h-screen lg:grid-cols-2">
      <!-- Panel de marca -->
      <aside class="relative hidden overflow-hidden bg-ink-950 p-12 text-white lg:flex lg:flex-col">
        <div class="absolute inset-0 opacity-40 surface-grid" aria-hidden="true"></div>
        <div class="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true"></div>

        <div class="relative z-10 flex items-center gap-3">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-xl ring-1 ring-inset ring-white/20">
            🏨
          </span>
          <div>
            <p class="font-display text-[17px] font-semibold leading-none">Hotel PMS</p>
            <p class="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-400">Piura · Perú</p>
          </div>
        </div>

        <div class="relative z-10 mt-auto">
          <h2 class="font-display text-[34px] font-semibold leading-[1.08] tracking-tight">
            Toda la operación<br />
            <span class="text-brand-300">en un solo lugar.</span>
          </h2>
          <p class="mt-5 max-w-sm text-[13px] leading-relaxed text-brand-100/60">
            Reservas, check-in, housekeeping, folios y reportes.
            Multi-sede, con control de acceso por rol y auditoría completa.
          </p>

          <ul class="mt-9 space-y-3">
            @for (f of caracteristicas; track f) {
              <li class="flex items-center gap-2.5 text-[12px] text-brand-100/75">
                <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-[10px] text-brand-300">✓</span>
                {{ f }}
              </li>
            }
          </ul>
        </div>
      </aside>

      <!-- Formulario -->
      <div class="flex items-center justify-center bg-white px-6 py-12">
        <div class="w-full max-w-sm">
          <div class="mb-8 lg:hidden">
            <span class="text-3xl">🏨</span>
          </div>

          <h1 class="font-display text-[27px] font-semibold tracking-tight text-ink-900">
            Bienvenido de vuelta
          </h1>
          <p class="mt-2 text-[13px] text-ink-500">
            Accede para gestionar reservas y operación.
          </p>

          <form class="mt-8 space-y-4" [formGroup]="form" (ngSubmit)="enviar()" novalidate>
            <div>
              <label for="email" class="label">Correo electrónico</label>
              <input
                id="email"
                type="email"
                class="field"
                [class.field-invalid]="invalido('email')"
                formControlName="email"
                autocomplete="email"
                placeholder="admin@hotel.com"
              />
              @if (invalido('email')) {
                <p class="hint-error">{{ mensajeError('email') }}</p>
              }
            </div>

            <div>
              <label for="password" class="label">Contraseña</label>
              <div class="relative">
                <input
                  id="password"
                  [type]="verPassword() ? 'text' : 'password'"
                  class="field pr-11"
                  [class.field-invalid]="invalido('password')"
                  formControlName="password"
                  autocomplete="current-password"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  class="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-400 transition hover:text-ink-700"
                  (click)="verPassword.set(!verPassword())"
                  [attr.aria-label]="verPassword() ? 'Ocultar' : 'Mostrar'"
                >
                  {{ verPassword() ? '🙈' : '👁' }}
                </button>
              </div>
              @if (invalido('password')) {
                <p class="hint-error">{{ mensajeError('password') }}</p>
              }
            </div>

            @if (errorServidor()) {
              <div class="rounded-xl border border-danger-200 bg-danger-50 px-3.5 py-3">
                <div class="flex items-start gap-2.5">
                  <span class="mt-0.5 text-danger-700">⚠</span>
                  <div class="min-w-0 flex-1">
                    <p class="text-[12px] leading-relaxed text-danger-700">{{ errorServidor() }}</p>

                    @if (intentosRestantes() !== null && intentosRestantes()! > 0) {
                      <p class="mt-1 text-[11px] font-semibold text-danger-800">
                        Te queda{{ intentosRestantes() === 1 ? '' : 'n' }}
                        {{ intentosRestantes() }} intento{{ intentosRestantes() === 1 ? '' : 's' }}
                        antes del bloqueo temporal.
                      </p>
                    }

                    @if (segundosBloqueo() > 0) {
                      <p class="mt-1.5 text-[11px] text-danger-800">
                        Podrás reintentar en
                        <strong class="tabular-nums">{{ segundosBloqueo() | cuentaRegresiva }}</strong>
                      </p>
                    }
                  </div>
                </div>
              </div>
            }

            <button
              type="submit"
              class="btn-primary mt-2 w-full"
              [disabled]="cargando() || segundosBloqueo() > 0"
            >
              @if (cargando()) {
                <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                Ingresando...
              } @else if (segundosBloqueo() > 0) {
                🔒 Cuenta bloqueada
              } @else {
                Iniciar sesión →
              }
            </button>

            <p class="pt-2 text-center text-[12px] text-ink-500">
              ¿No tienes cuenta?
              <a routerLink="/auth/registro" class="font-semibold text-brand-700 hover:underline">Regístrate</a>
            </p>
          </form>

          <div class="mt-8 rounded-xl border border-ink-200 bg-ink-50/70 px-3.5 py-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-ink-400">Acceso demo</p>
            <div class="mt-2 space-y-1 text-[11px] text-ink-600">
              <p><strong>admin&#64;hotel.com</strong> · Hotel2026</p>
              <p><strong>recepcion&#64;hotel.com</strong> · Hotel2026</p>
              <p><strong>cliente&#64;hotel.com</strong> · Hotel2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly notify = inject(NotificationService);

  readonly verPassword = signal(false);
  readonly cargando = signal(false);
  readonly errorServidor = signal('');
  readonly intentosRestantes = signal<number | null>(null);
  readonly segundosBloqueo = signal(0);

  readonly caracteristicas = [
    'Multi-sede con inventario independiente',
    'Anti-sobreventa verificado en base de datos',
    'Housekeeping con doble control',
    'Folio con cargos y pagos auditados',
  ];

  private intervalo?: ReturnType<typeof setInterval>;

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  invalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  mensajeError(campo: string): string {
    const control = this.form.get(campo);
    if (!control?.errors) return '';
    if (control.errors['required']) return 'Este campo es obligatorio.';
    if (control.errors['email']) return 'Ingresa un correo válido.';
    if (control.errors['minlength']) return 'La contraseña debe tener al menos 6 caracteres.';
    return 'Valor inválido.';
  }

  enviar(): void {
    if (this.cargando() || this.segundosBloqueo() > 0) return;

    this.errorServidor.set('');
    this.intentosRestantes.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.notify.exito('Sesión iniciada.');
        const redirect = this.route.snapshot.queryParamMap.get('redirect');
        void this.router.navigateByUrl(redirect ?? this.rutaInicio());
      },
      error: (err: { status?: number; error?: ApiError }) => {
        this.cargando.set(false);
        const detalle = err?.error ?? null;

        this.intentosRestantes.set(detalle?.intentosRestantes ?? null);

        if (err?.status === 429) {
          this.errorServidor.set('Cuenta bloqueada temporalmente por demasiados intentos.');
          this.iniciarCountdown(detalle?.reintentarEnSegundos ?? 60);
          return;
        }

        this.errorServidor.set(detalle?.message ?? 'No se pudo iniciar sesión.');
      },
    });
  }

  private rutaInicio(): string {
    const roles = this.auth.roles();
    if (roles.includes('ADMIN') || roles.includes('GERENTE') || roles.includes('RECEPCIONISTA')) {
      return '/admin';
    }
    if (roles.includes('HOUSEKEEPING')) {
      return '/admin/tareas';
    }
    return '/';
  }

  private iniciarCountdown(segundos: number): void {
    if (this.intervalo) clearInterval(this.intervalo);
    this.segundosBloqueo.set(Math.max(0, Math.floor(segundos)));

    this.intervalo = setInterval(() => {
      const restante = this.segundosBloqueo() - 1;
      this.segundosBloqueo.set(Math.max(0, restante));

      if (restante <= 0 && this.intervalo) {
        clearInterval(this.intervalo);
        this.intervalo = undefined;
        this.errorServidor.set('Ya puedes intentar iniciar sesión nuevamente.');
      }
    }, 1000);
  }
}
