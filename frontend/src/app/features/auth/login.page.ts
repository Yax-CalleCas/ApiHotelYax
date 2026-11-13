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
    <div class="login-fondo">
      <!-- Burbujas decorativas: dan profundidad sin recargar -->
      <span class="burbuja burbuja-1" aria-hidden="true"></span>
      <span class="burbuja burbuja-2" aria-hidden="true"></span>
      <span class="burbuja burbuja-3" aria-hidden="true"></span>
      <span class="burbuja burbuja-4" aria-hidden="true"></span>
      <span class="burbuja burbuja-5" aria-hidden="true"></span>
      <span class="burbuja burbuja-6" aria-hidden="true"></span>

      <div class="login-tarjeta">
        <!-- Avatar elevado sobre el borde de la tarjeta -->
        <div class="avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
               stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="8" r="3.6" />
            <path d="M4.5 20c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6" />
          </svg>
        </div>

        <h1 class="titulo">Iniciar sesión</h1>
        <p class="subtitulo">Bienvenido de nuevo. Ingresa para continuar.</p>

        <form [formGroup]="form" (ngSubmit)="enviar()" novalidate>
          <div class="campo">
            <span class="campo-icono" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
                   stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="3.4" />
                <path d="M5 20c0-3.4 3.1-5.6 7-5.6s7 2.2 7 5.6" />
              </svg>
            </span>
            <input
              id="email"
              type="email"
              formControlName="email"
              autocomplete="email"
              inputmode="email"
              maxlength="150"
              placeholder="Correo electrónico"
              [class.campo-error]="invalido('email')"
              (blur)="marcarTocado('email')"
            />
          </div>
          @if (invalido('email')) {
            <p class="error-campo">{{ mensajeError('email') }}</p>
          }

          <div class="campo">
            <span class="campo-icono" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
                   stroke-linecap="round" stroke-linejoin="round">
                <rect x="5" y="10.5" width="14" height="10" rx="2.4" />
                <path d="M8.4 10.5V7.8a3.6 3.6 0 0 1 7.2 0v2.7" />
              </svg>
            </span>
            <input
              id="password"
              [type]="verPassword() ? 'text' : 'password'"
              formControlName="password"
              autocomplete="current-password"
              maxlength="72"
              placeholder="Contraseña"
              [class.campo-error]="invalido('password')"
              (blur)="marcarTocado('password')"
            />
            <button
              type="button"
              class="btn-ojo"
              (click)="verPassword.set(!verPassword())"
              [attr.aria-label]="verPassword() ? 'Ocultar contraseña' : 'Mostrar contraseña'"
              [attr.aria-pressed]="verPassword()"
            >
              @if (verPassword()) {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
                     stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 3l18 18" />
                  <path d="M10.6 6.3A9.7 9.7 0 0 1 12 6.2c5 0 9 5.8 9 5.8a16 16 0 0 1-3.2 3.6" />
                  <path d="M6.2 8.1A16.6 16.6 0 0 0 3 12s4 5.8 9 5.8a9.3 9.3 0 0 0 3.6-.7" />
                </svg>
              } @else {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
                     stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 12s4-5.8 9-5.8S21 12 21 12s-4 5.8-9 5.8S3 12 3 12z" />
                  <circle cx="12" cy="12" r="2.6" />
                </svg>
              }
            </button>
          </div>
          @if (invalido('password')) {
            <p class="error-campo">{{ mensajeError('password') }}</p>
          }

          @if (errorServidor()) {
            <div class="alerta" role="alert" aria-live="polite">
              <p>{{ errorServidor() }}</p>

              @if (intentosRestantes() !== null && intentosRestantes()! > 0) {
                <p class="alerta-nota">
                  Te queda{{ intentosRestantes() === 1 ? '' : 'n' }}
                  {{ intentosRestantes() }} intento{{ intentosRestantes() === 1 ? '' : 's' }}
                  antes del bloqueo temporal.
                </p>
              }

              @if (segundosBloqueo() > 0) {
                <p class="alerta-nota">
                  Podrás reintentar en
                  <strong>{{ segundosBloqueo() | cuentaRegresiva }}</strong>
                </p>
              }
            </div>
          }

          <button type="submit" class="btn-login" [disabled]="cargando() || segundosBloqueo() > 0">
            @if (cargando()) {
              <span class="spinner" aria-hidden="true"></span>
              Ingresando
            } @else if (segundosBloqueo() > 0) {
              Cuenta bloqueada
            } @else {
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                   stroke-linecap="round" stroke-linejoin="round" class="icono-entrar" aria-hidden="true">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
              </svg>
              Ingresar
            }
          </button>
        </form>

        <div class="separador"><span>O continúa con</span></div>

        <div class="social">
          <button type="button" class="social-btn" (click)="avisoSocial()" aria-label="Continuar con Google">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" />
              <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.5l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" />
              <path fill="#FBBC05" d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9l3.3-2.6z" />
              <path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 6 12 6z" />
            </svg>
          </button>

          <button type="button" class="social-btn" (click)="avisoSocial()" aria-label="Continuar con Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#1877F2" d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
            </svg>
          </button>

          <button type="button" class="social-btn" (click)="avisoSocial()" aria-label="Continuar con Apple">
            <svg viewBox="0 0 24 24" fill="#111" aria-hidden="true">
              <path d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.7-1.4 0-2.7.8-3.4 2-1.4 2.5-.4 6.2 1 8.2.7 1 1.5 2.1 2.6 2 1-.1 1.4-.7 2.7-.7s1.6.7 2.7.7 1.8-1 2.5-2c.8-1.2 1.1-2.3 1.2-2.4-.1 0-2.3-.9-2.3-3z" />
              <path d="M14.4 6.3c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.6 1.3-.6.6-1.1 1.7-.9 2.6 1 .1 2-.5 2.6-1.2z" />
            </svg>
          </button>
        </div>

        <p class="pie">
          ¿No tienes cuenta?
          <a routerLink="/auth/registro">Regístrate</a>
        </p>
      </div>
    </div>
  `,
  styles: [
    `
      /* Fondo con degradado azul muy claro y halos de color. */
      .login-fondo {
        position: relative;
        display: flex;
        min-height: 100vh;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        padding: 2.5rem 1.25rem;
        background:
          radial-gradient(60rem 40rem at 70% 10%, #dbeafe 0%, transparent 55%),
          radial-gradient(50rem 40rem at 10% 90%, #c7e0fb 0%, transparent 55%),
          linear-gradient(160deg, #eef5fd 0%, #dbe9fa 100%);
        font-family: var(--font-sans);
      }

      /* Burbujas de vidrio: gradiente + brillo interior. */
      .burbuja {
        position: absolute;
        border-radius: 9999px;
        background: linear-gradient(150deg, rgba(255, 255, 255, 0.95), rgba(96, 165, 250, 0.45));
        box-shadow:
          inset 0 -6px 14px rgba(37, 99, 235, 0.25),
          inset 0 6px 12px rgba(255, 255, 255, 0.95),
          0 10px 24px rgba(37, 99, 235, 0.18);
        pointer-events: none;
      }
      .burbuja-1 { width: 90px; height: 90px; top: 8%; left: 12%; }
      .burbuja-2 { width: 46px; height: 46px; top: 28%; left: 22%; }
      .burbuja-3 { width: 130px; height: 130px; bottom: 10%; left: 8%; opacity: 0.85; }
      .burbuja-4 { width: 74px; height: 74px; top: 14%; right: 14%; }
      .burbuja-5 { width: 38px; height: 38px; bottom: 26%; right: 20%; }
      .burbuja-6 { width: 108px; height: 108px; bottom: 6%; right: 9%; opacity: 0.8; }

      /* Tarjeta translúcida con borde claro. */
      .login-tarjeta {
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 24rem;
        padding: 3.25rem 2rem 2rem;
        border-radius: 1.75rem;
        border: 1px solid rgba(255, 255, 255, 0.9);
        background: linear-gradient(165deg, rgba(255, 255, 255, 0.92), rgba(240, 247, 255, 0.82));
        backdrop-filter: blur(12px);
        box-shadow:
          0 30px 60px -25px rgba(30, 64, 175, 0.45),
          inset 0 1px 0 rgba(255, 255, 255, 0.95);
      }

      /* Avatar que sobresale por arriba. */
      .avatar {
        position: absolute;
        top: -2.4rem;
        left: 50%;
        transform: translateX(-50%);
        display: grid;
        place-items: center;
        width: 5rem;
        height: 5rem;
        border-radius: 9999px;
        color: #fff;
        background: linear-gradient(160deg, #93c5fd, #2563eb 60%, #1d4ed8);
        border: 3px solid rgba(255, 255, 255, 0.95);
        box-shadow:
          0 14px 28px -10px rgba(29, 78, 216, 0.65),
          inset 0 -5px 12px rgba(15, 23, 42, 0.25),
          inset 0 5px 12px rgba(255, 255, 255, 0.55);
      }
      .avatar svg { width: 2.1rem; height: 2.1rem; }

      .titulo {
        margin: 0;
        text-align: center;
        font-size: 1.85rem;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #0f2a5c;
      }
      .subtitulo {
        margin: 0.4rem 0 1.75rem;
        text-align: center;
        font-size: 0.78rem;
        color: #64748b;
      }

      /* Campos con icono dentro. */
      .campo {
        position: relative;
        margin-bottom: 0.85rem;
      }
      .campo-icono {
        position: absolute;
        top: 50%;
        left: 0.95rem;
        transform: translateY(-50%);
        display: grid;
        place-items: center;
        color: #7c93b5;
        pointer-events: none;
      }
      .campo-icono svg { width: 1.1rem; height: 1.1rem; }

      .campo input {
        width: 100%;
        height: 3.1rem;
        padding: 0 2.8rem 0 2.9rem;
        border-radius: 0.85rem;
        border: 1px solid rgba(147, 180, 220, 0.5);
        background: rgba(255, 255, 255, 0.85);
        font-size: 0.85rem;
        color: #0f2a5c;
        outline: none;
        transition: border-color 0.18s, box-shadow 0.18s;
      }
      .campo input::placeholder { color: #94a9c4; }
      .campo input:focus {
        border-color: #3b82f6;
        box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
      }
      .campo input.campo-error {
        border-color: #ef4444;
        box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.12);
      }

      .btn-ojo {
        position: absolute;
        top: 50%;
        right: 0.75rem;
        transform: translateY(-50%);
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border: 0;
        background: transparent;
        color: #7c93b5;
        cursor: pointer;
        border-radius: 0.5rem;
      }
      .btn-ojo:hover { color: #1d4ed8; }
      .btn-ojo svg { width: 1.15rem; height: 1.15rem; }

      .error-campo {
        margin: -0.5rem 0 0.7rem;
        font-size: 0.72rem;
        font-weight: 500;
        color: #dc2626;
      }

      .alerta {
        margin-bottom: 0.9rem;
        padding: 0.7rem 0.85rem;
        border-radius: 0.7rem;
        border-left: 3px solid #ef4444;
        background: rgba(254, 226, 226, 0.85);
        font-size: 0.75rem;
        line-height: 1.45;
        color: #b91c1c;
      }
      .alerta-nota { margin-top: 0.35rem; font-weight: 600; }

      /* Botón principal con degradado azul y brillo. */
      .btn-login {
        display: flex;
        width: 100%;
        height: 3.1rem;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin-top: 0.35rem;
        border: 0;
        border-radius: 9999px;
        font-size: 0.9rem;
        font-weight: 600;
        color: #fff;
        cursor: pointer;
        background: linear-gradient(100deg, #3b82f6, #2563eb 55%, #1e40af);
        box-shadow:
          0 14px 26px -12px rgba(37, 99, 235, 0.85),
          inset 0 2px 0 rgba(255, 255, 255, 0.35);
        transition: transform 0.15s, box-shadow 0.15s;
      }
      .btn-login:hover:not(:disabled) {
        box-shadow:
          0 18px 30px -12px rgba(37, 99, 235, 0.9),
          inset 0 2px 0 rgba(255, 255, 255, 0.4);
      }
      .btn-login:active:not(:disabled) { transform: translateY(1px); }
      .btn-login:disabled { opacity: 0.55; cursor: not-allowed; }
      .icono-entrar { width: 1.05rem; height: 1.05rem; }

      .spinner {
        width: 1rem;
        height: 1rem;
        border-radius: 9999px;
        border: 2px solid rgba(255, 255, 255, 0.35);
        border-top-color: #fff;
        animation: girar 0.7s linear infinite;
      }
      @keyframes girar { to { transform: rotate(360deg); } }

      /* Separador con líneas. */
      .separador {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        margin: 1.5rem 0 1rem;
        font-size: 0.66rem;
        text-transform: uppercase;
        letter-spacing: 0.14em;
        color: #94a9c4;
      }
      .separador::before,
      .separador::after {
        content: '';
        flex: 1;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(148, 169, 196, 0.55), transparent);
      }

      .social {
        display: flex;
        justify-content: center;
        gap: 0.85rem;
      }
      .social-btn {
        display: grid;
        place-items: center;
        width: 3rem;
        height: 3rem;
        border-radius: 9999px;
        border: 1px solid rgba(255, 255, 255, 0.9);
        background: rgba(255, 255, 255, 0.95);
        cursor: pointer;
        box-shadow: 0 8px 18px -10px rgba(30, 64, 175, 0.55);
        transition: transform 0.15s, box-shadow 0.15s;
      }
      .social-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 22px -10px rgba(30, 64, 175, 0.7);
      }
      .social-btn svg { width: 1.35rem; height: 1.35rem; }

      .pie {
        margin: 1.5rem 0 0;
        text-align: center;
        font-size: 0.76rem;
        color: #64748b;
      }
      .pie a {
        font-weight: 600;
        color: #1d4ed8;
        text-decoration: none;
      }
      .pie a:hover { text-decoration: underline; }

      @media (max-width: 420px) {
        .burbuja-3, .burbuja-6 { display: none; }
        .login-tarjeta { padding: 3rem 1.25rem 1.5rem; }
      }
    `,
  ],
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
    if (this.auth.autenticado()) {
      void this.router.navigateByUrl(this.rutaInicio());
      return;
    }

    if (this.route.snapshot.queryParamMap.get('expirado') === '1') {
      this.errorServidor.set('Tu sesión expiró. Ingresa de nuevo.');
    }
  }

  ngOnDestroy(): void {
    this.detenerCountdown();
  }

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
      return campo === 'email' ? 'Ingresa tu correo.' : 'Este campo es obligatorio.';
    }
    if (errores['pattern']) return 'Ingresa un correo válido, por ejemplo nombre@hotel.com';
    if (errores['maxlength']) return 'El texto es demasiado largo.';
    if (errores['minlength']) return 'La contraseña debe tener al menos 6 caracteres.';
    return 'Valor inválido.';
  }

  avisoSocial(): void {
    this.errorServidor.set(
      'El acceso social estará disponible próximamente. Por ahora usa tu correo y contraseña.',
    );
  }

  enviar(): void {
    if (this.cargando() || this.segundosBloqueo() > 0) return;

    this.errorServidor.set('');
    this.intentosRestantes.set(null);

    const email = String(this.form.controls.email.value ?? '').trim();
    this.form.controls.email.setValue(email);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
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
