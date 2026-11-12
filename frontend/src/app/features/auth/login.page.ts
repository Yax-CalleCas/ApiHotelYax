import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { ApiError } from '../../core/models/api.models';
import { CuentaRegresivaPipe } from '../../shared/pipes/formato.pipes';
import { redirectSeguro } from '../../core/guards/auth.guards';

/**
 * Login con bloqueo progresivo.
 *
 * Los fallos 1-N muestran los intentos restantes; el bloqueo muestra una
 * cuenta atrás. Las validaciones se muestran tras tocar el campo (no mientras
 * se escribe), para no regañar al usuario a media palabra.
 */
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CuentaRegresivaPipe],
  template: `
    <div class="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <!-- Panel de marca -->
      <aside class="relative hidden overflow-hidden bg-ink-950 p-14 text-white lg:flex lg:flex-col">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,162,39,0.16),transparent_55%)]" aria-hidden="true"></div>

        <div class="relative z-10 flex items-center gap-3.5">
          <span class="flex h-11 w-11 items-center justify-center border border-gold-500/60 text-[13px] font-semibold tracking-[0.06em] text-gold-400">
            HP
          </span>
          <div>
            <p class="font-display text-[19px] leading-none tracking-wide">Hotel PMS</p>
            <p class="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-400">
              Piura · Trujillo · Lima
            </p>
          </div>
        </div>

        <div class="relative z-10 mt-auto">
          <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-400">
            Gestión hotelera
          </p>

          <h2 class="mt-5 font-display text-[42px] font-normal leading-[1.06] tracking-tight">
            Toda la operación<br />
            <em class="text-gold-400">en un solo lugar</em>
          </h2>

          <p class="mt-5 max-w-sm text-[13px] leading-relaxed text-white/55">
            Reservas, check-in, housekeeping, folios y reportes. Multi-sede, con
            control de acceso por rol y auditoría completa.
          </p>

          <ul class="mt-10 space-y-3 border-t border-white/10 pt-8">
            @for (f of caracteristicas; track f) {
              <li class="flex items-start gap-3 text-[12px] leading-relaxed text-white/55">
                <span class="mt-1.5 h-px w-4 shrink-0 bg-gold-500/70"></span>
                {{ f }}
              </li>
            }
          </ul>
        </div>
      </aside>

      <!-- Formulario -->
      <div class="flex items-center justify-center bg-white px-6 py-14">
        <div class="w-full max-w-[360px]">
          <div class="mb-10 lg:hidden">
            <span class="flex h-11 w-11 items-center justify-center border border-ink-900/20 text-[13px] font-semibold tracking-[0.06em] text-ink-950">
              HP
            </span>
          </div>

          <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-600">
            Acceso
          </p>

          <h1 class="mt-4 font-display text-[34px] font-normal leading-tight tracking-tight text-ink-950">
            Bienvenido de vuelta
          </h1>
          <p class="mt-2.5 text-[13px] text-ink-500">
            Ingresa con tu cuenta corporativa.
          </p>

          <form class="mt-9 space-y-5" [formGroup]="form" (ngSubmit)="enviar()" novalidate>
            <div>
              <label for="email" class="label">Correo electrónico</label>
              <input
                id="email"
                type="email"
                class="field"
                [class.field-invalid]="invalido('email')"
                formControlName="email"
                autocomplete="email"
                inputmode="email"
                maxlength="150"
                placeholder="tucorreo@ejemplo.com"
                (blur)="marcarTocado('email')"
              />
              @if (invalido('email')) {
                <p class="hint-error">{{ mensajeError('email') }}</p>
              }
            </div>

            <div>
              <div class="flex items-baseline justify-between">
                <label for="password" class="label">Contraseña</label>
                <span class="text-[10px] uppercase tracking-[0.1em] text-ink-400">
                  Mínimo 6 caracteres
                </span>
              </div>

              <div class="relative">
                <input
                  id="password"
                  [type]="verPassword() ? 'text' : 'password'"
                  class="field pr-11"
                  [class.field-invalid]="invalido('password')"
                  formControlName="password"
                  autocomplete="current-password"
                  maxlength="72"
                  placeholder="Tu contraseña"
                  (blur)="marcarTocado('password')"
                />
                <button
                  type="button"
                  class="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-400 transition hover:text-ink-800"
                  (click)="verPassword.set(!verPassword())"
                  [attr.aria-label]="verPassword() ? 'Ocultar contraseña' : 'Mostrar contraseña'"
                  [attr.aria-pressed]="verPassword()"
                >
                  {{ verPassword() ? 'Ocultar' : 'Ver' }}
                </button>
              </div>
              @if (invalido('password')) {
                <p class="hint-error">{{ mensajeError('password') }}</p>
              }
            </div>

            @if (errorServidor()) {
              <div
                class="border-l-2 border-danger-500 bg-danger-50 px-4 py-3"
                role="alert"
                aria-live="polite"
              >
                <p class="text-[12px] leading-relaxed text-danger-700">{{ errorServidor() }}</p>

                @if (intentosRestantes() !== null && intentosRestantes()! > 0) {
                  <p class="mt-1.5 text-[11px] font-semibold text-danger-800">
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
            }

            <button
              type="submit"
              class="btn-dark w-full !text-[11px]"
              [disabled]="cargando() || segundosBloqueo() > 0"
            >
              @if (cargando()) {
                <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                Ingresando
              } @else if (segundosBloqueo() > 0) {
                Cuenta bloqueada
              } @else {
                Iniciar sesión
              }
            </button>

            <p class="pt-1 text-center text-[12px] text-ink-500">
              ¿No tienes cuenta?
              <a routerLink="/auth/registro" class="font-semibold text-ink-950 underline underline-offset-4 hover:text-gold-600">
                Regístrate
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class LoginPage implements OnInit, OnDestroy {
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

  /**
   * Patrón de correo deliberadamente estricto: el `Validators.email` de
   * Angular acepta cosas como `a@b`, que el backend rechaza con 400 y el
   * usuario ve un error genérico. Se exige dominio con punto y TLD de 2+.
   */
  private static readonly PATRON_EMAIL =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

  readonly form = this.fb.nonNullable.group({
    email: [
      '',
      [
        Validators.required,
        Validators.maxLength(150),
        Validators.pattern(LoginPage.PATRON_EMAIL),
      ],
    ],
    password: [
      '',
      [Validators.required, Validators.minLength(6), Validators.maxLength(72)],
    ],
  });

  ngOnInit(): void {
    // Si ya hay sesión, no tiene sentido mostrar el login.
    if (this.auth.autenticado()) {
      void this.router.navigateByUrl(this.rutaInicio());
      return;
    }

    // Aviso visible cuando la sesión expiró y el guard redirigió aquí.
    if (this.route.snapshot.queryParamMap.get('expirado') === '1') {
      this.errorServidor.set('Tu sesión expiró. Ingresa de nuevo.');
    }
  }

  ngOnDestroy(): void {
    // Sin esto, el intervalo sigue vivo tras navegar (fuga de memoria y
    // escrituras sobre un componente ya destruido).
    this.detenerCountdown();
  }

  /**
   * Un campo se marca inválido solo tras tocarlo, y se revalida mientras se
   * escribe: el usuario ve el error corregirse en vivo, no antes de escribir.
   */
  invalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && control.touched;
  }

  marcarTocado(campo: string): void {
    this.form.get(campo)?.markAsTouched();
  }

  mensajeError(campo: string): string {
    const control = this.form.get(campo);
    const errores = control?.errors;
    if (!errores) return '';

    if (errores['required']) {
      const vacio = String(control?.value ?? '').trim().length === 0;
      return vacio && campo === 'email'
        ? 'Ingresa tu correo.'
        : 'Este campo es obligatorio.';
    }
    if (errores['pattern']) return 'Ingresa un correo válido, por ejemplo nombre@hotel.com';
    if (errores['maxlength']) return 'El texto es demasiado largo.';
    if (errores['minlength']) return 'La contraseña debe tener al menos 6 caracteres.';
    return 'Valor inválido.';
  }

  enviar(): void {
    if (this.cargando() || this.segundosBloqueo() > 0) return;

    this.errorServidor.set('');
    this.intentosRestantes.set(null);

    // Se normaliza antes de validar: un espacio al final es un fallo de
    // tipeo, no un correo distinto.
    const email = String(this.form.controls.email.value ?? '').trim();
    this.form.controls.email.setValue(email);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.form.controls.password.markAsTouched();
      return;
    }

    this.cargando.set(true);

    this.auth.login({ email, password: this.form.controls.password.value }).subscribe({
      next: () => {
        this.notify.exito('Sesión iniciada.');
        const redirect = redirectSeguro(this.route.snapshot.queryParamMap.get('redirect'));
        void this.router.navigateByUrl(redirect ?? this.rutaInicio());
      },
      error: (err: { status?: number; error?: ApiError }) => {
        this.cargando.set(false);
        const detalle = err?.error ?? null;

        this.intentosRestantes.set(detalle?.intentosRestantes ?? null);

        if (err?.status === 429) {
          this.errorServidor.set(
            detalle?.message ?? 'Cuenta bloqueada temporalmente por demasiados intentos.',
          );
          this.iniciarCountdown(detalle?.reintentarEnSegundos ?? 60);
          return;
        }

        // 0 = sin conexión (el backend está en otro dominio y puede dormir).
        if (err?.status === 0) {
          this.errorServidor.set(
            'No se pudo conectar con el servidor. Revisa tu conexión e inténtalo otra vez.',
          );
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
    this.detenerCountdown();
    this.segundosBloqueo.set(Math.max(0, Math.floor(segundos)));

    this.intervalo = setInterval(() => {
      const restante = this.segundosBloqueo() - 1;
      this.segundosBloqueo.set(Math.max(0, restante));

      if (restante <= 0) {
        this.detenerCountdown();
        this.errorServidor.set('Ya puedes intentar iniciar sesión nuevamente.');
      }
    }, 1000);
  }

  private detenerCountdown(): void {
    if (this.intervalo) {
      clearInterval(this.intervalo);
      this.intervalo = undefined;
    }
  }
}
