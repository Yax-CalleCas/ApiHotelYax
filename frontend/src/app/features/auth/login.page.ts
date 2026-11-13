import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { ApiError } from '../../core/models/api.models';
import { CuentaRegresivaPipe } from '../../shared/pipes/formato.pipes';
import { redirectSeguro } from '../../core/guards/auth.guards';

/**
 * Login.
 *
 * Mismo lenguaje visual que la landing pública: fondo oscuro, acentos
 * dorados y títulos en serif. El formulario vive en una tarjeta clara para
 * que los campos tengan contraste suficiente.
 *
 * Comportamiento (sin cambios respecto a la versión anterior):
 *  - bloqueo progresivo con cuenta atrás;
 *  - validación al salir del campo, no mientras se escribe;
 *  - redirect seguro tras autenticarse.
 */
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CuentaRegresivaPipe, LucideAngularModule],
  template: `
    <div class="acceso">
      <!-- Panel de marca -->
      <aside class="acceso-marca">
        <a routerLink="/" class="marca">
          <span class="marca-sello">HP</span>
          <span class="marca-texto">
            <span class="marca-nombre">Hotel PMS</span>
            <span class="marca-sedes">Piura · Trujillo · Lima</span>
          </span>
        </a>

        <div class="marca-cuerpo">
          <span class="marca-linea" aria-hidden="true"></span>
          <p class="marca-eyebrow">Gestión hotelera</p>

          <h2 class="marca-titulo">
            Toda la operación<br />
            <em>en un solo lugar</em>
          </h2>

          <p class="marca-nota">
            Reservas, check-in, housekeeping, folios y reportes. Multi-sede, con
            control de acceso por rol y auditoría completa.
          </p>

          <ul class="marca-lista">
            @for (f of caracteristicas; track f) {
              <li>{{ f }}</li>
            }
          </ul>
        </div>

        <p class="marca-pie">Acceso restringido al personal autorizado</p>
      </aside>

      <!-- Formulario -->
      <main class="acceso-panel">
        <div class="acceso-caja">
          <div class="caja-cabecera">
            <span class="caja-sello">HP</span>
          </div>

          <p class="acceso-eyebrow">Acceso</p>
          <h1 class="acceso-titulo">Bienvenido de vuelta</h1>
          <p class="acceso-sub">Ingresa con tu cuenta corporativa.</p>

          <form [formGroup]="form" (ngSubmit)="enviar()" novalidate class="acceso-form">
            <div class="campo">
              <label for="email">Correo electrónico</label>
              <div class="campo-caja">
                <lucide-icon name="mail" class="campo-icono" [strokeWidth]="1.7" />
                <input
                  id="email"
                  type="email"
                  formControlName="email"
                  autocomplete="email"
                  inputmode="email"
                  maxlength="150"
                  placeholder="tucorreo@ejemplo.com"
                  [class.invalido]="invalido('email')"
                  (blur)="marcarTocado('email')"
                />
              </div>
              @if (invalido('email')) {
                <p class="campo-error">{{ mensajeError('email') }}</p>
              }
            </div>

            <div class="campo">
              <div class="campo-fila">
                <label for="password">Contraseña</label>
                <span class="campo-ayuda">Mínimo 6 caracteres</span>
              </div>
              <div class="campo-caja">
                <lucide-icon name="lock" class="campo-icono" [strokeWidth]="1.7" />
                <input
                  id="password"
                  [type]="verPassword() ? 'text' : 'password'"
                  formControlName="password"
                  autocomplete="current-password"
                  maxlength="72"
                  placeholder="Tu contraseña"
                  [class.invalido]="invalido('password')"
                  (blur)="marcarTocado('password')"
                />
                <button
                  type="button"
                  class="campo-ojo"
                  (click)="verPassword.set(!verPassword())"
                  [attr.aria-label]="verPassword() ? 'Ocultar contraseña' : 'Mostrar contraseña'"
                  [attr.aria-pressed]="verPassword()"
                >
                  <lucide-icon [name]="verPassword() ? 'eye-off' : 'eye'"
                               class="h-4 w-4" [strokeWidth]="1.7" />
                </button>
              </div>
              @if (invalido('password')) {
                <p class="campo-error">{{ mensajeError('password') }}</p>
              }
            </div>

            @if (errorServidor()) {
              <div class="acceso-alerta" role="alert" aria-live="polite">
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
                    <strong class="tabular-nums">{{ segundosBloqueo() | cuentaRegresiva }}</strong>
                  </p>
                }
              </div>
            }

            <button type="submit" class="acceso-btn" [disabled]="cargando() || segundosBloqueo() > 0">
              @if (cargando()) {
                <span class="acceso-spinner" aria-hidden="true"></span>
                Ingresando
              } @else if (segundosBloqueo() > 0) {
                Cuenta bloqueada
              } @else {
                Iniciar sesión
                <lucide-icon name="chevron-right" class="h-4 w-4" [strokeWidth]="2" />
              }
            </button>

            <div class="acceso-separador"><span>o</span></div>

            <div class="acceso-enlaces">
              <a routerLink="/auth/registro">Crear una cuenta</a>
              <a routerLink="/">Volver al inicio</a>
            </div>
          </form>
        </div>
      </main>
    </div>
  `,
  styles: [
    `
      /* ---------- Estructura ---------- */
      .acceso {
        display: grid;
        min-height: 100vh;
        background: #f7f5f1;
        font-family: var(--font-sans);
      }
      @media (min-width: 1024px) {
        .acceso {
          grid-template-columns: 1fr 1fr;
        }
      }

      /* ---------- Panel de marca (oscuro) ---------- */
      .acceso-marca {
        display: none;
        flex-direction: column;
        justify-content: space-between;
        padding: 3.5rem 3rem;
        background:
          radial-gradient(circle at 22% 16%, rgba(201, 162, 39, 0.16), transparent 55%),
          #0b1220;
        color: #fff;
      }
      @media (min-width: 1024px) {
        .acceso-marca { display: flex; }
      }

      .marca {
        display: flex;
        align-items: center;
        gap: 0.9rem;
        text-decoration: none;
      }
      .marca-sello {
        display: grid;
        place-items: center;
        width: 2.75rem;
        height: 2.75rem;
        border: 1px solid rgba(201, 162, 39, 0.6);
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: #d4af6a;
      }
      .marca-nombre {
        display: block;
        font-family: var(--font-display);
        font-size: 1.15rem;
        letter-spacing: 0.02em;
        color: #fff;
      }
      .marca-sedes {
        display: block;
        margin-top: 0.3rem;
        font-size: 0.5rem;
        font-weight: 600;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: #d4af6a;
      }

      .marca-cuerpo { margin: auto 0; max-width: 26rem; }

      .marca-linea {
        display: block;
        width: 2.5rem;
        height: 1px;
        margin-bottom: 1.75rem;
        background: rgba(201, 162, 39, 0.7);
      }
      .marca-eyebrow {
        margin: 0;
        font-size: 0.55rem;
        font-weight: 700;
        letter-spacing: 0.3em;
        text-transform: uppercase;
        color: #d4af6a;
      }
      .marca-titulo {
        margin: 1.15rem 0 0;
        font-family: var(--font-display);
        font-size: 2.9rem;
        font-weight: 400;
        line-height: 1.08;
        letter-spacing: -0.015em;
        color: #fff;
      }
      .marca-titulo em {
        font-style: italic;
        color: #d4af6a;
      }
      .marca-nota {
        margin: 1.4rem 0 0;
        font-size: 0.82rem;
        line-height: 1.75;
        color: rgba(255, 255, 255, 0.5);
      }
      .marca-lista {
        margin: 2.25rem 0 0;
        padding: 1.6rem 0 0;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        list-style: none;
        font-size: 0.74rem;
        line-height: 2.1;
        color: rgba(255, 255, 255, 0.45);
      }
      .marca-lista li {
        position: relative;
        padding-left: 1.15rem;
      }
      .marca-lista li::before {
        content: '';
        position: absolute;
        top: 0.95em;
        left: 0;
        width: 0.4rem;
        height: 1px;
        background: rgba(201, 162, 39, 0.85);
      }
      .marca-pie {
        margin: 0;
        font-size: 0.55rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.28);
      }

      /* ---------- Panel del formulario ---------- */
      .acceso-panel {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 3rem 1.5rem;
      }

      .acceso-caja {
        width: 100%;
        max-width: 23.5rem;
      }

      /* El sello solo se ve en móvil, donde no hay panel de marca. */
      .caja-cabecera { margin-bottom: 2rem; }
      @media (min-width: 1024px) {
        .caja-cabecera { display: none; }
      }
      .caja-sello {
        display: grid;
        place-items: center;
        width: 2.75rem;
        height: 2.75rem;
        border: 1px solid rgba(11, 18, 32, 0.2);
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: #0b1220;
      }

      .acceso-eyebrow {
        margin: 0;
        font-size: 0.55rem;
        font-weight: 700;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: #a8851c;
      }
      .acceso-titulo {
        margin: 1rem 0 0;
        font-family: var(--font-display);
        font-size: 2.15rem;
        font-weight: 400;
        line-height: 1.15;
        letter-spacing: -0.025em;
        color: #0b1220;
      }
      .acceso-sub {
        margin: 0.7rem 0 0;
        font-size: 0.82rem;
        color: #64748b;
      }

      .acceso-form {
        display: flex;
        flex-direction: column;
        gap: 1.2rem;
        margin-top: 2.25rem;
      }

      /* ---------- Campos ---------- */
      .campo { display: flex; flex-direction: column; }

      .campo-fila {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
      }

      .campo label {
        margin-bottom: 0.45rem;
        font-size: 0.7rem;
        font-weight: 600;
        color: #334155;
      }

      .campo-ayuda {
        font-size: 0.58rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #94a3b8;
      }

      .campo-caja { position: relative; }

      .campo-icono {
        position: absolute;
        top: 50%;
        left: 0.85rem;
        transform: translateY(-50%);
        width: 1rem;
        height: 1rem;
        color: #94a3b8;
        pointer-events: none;
      }

      .campo input {
        width: 100%;
        height: 2.9rem;
        padding: 0 2.6rem 0 2.6rem;
        border: 1px solid #e2e8f0;
        border-radius: 0.5rem;
        background: #fcfcfb;
        font-size: 0.85rem;
        color: #0b1220;
        outline: none;
        transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
      }
      .campo input::placeholder { color: #b3bfd0; }
      .campo input:focus {
        background: #fff;
        border-color: #c9a227;
        box-shadow: 0 0 0 3px rgba(201, 162, 39, 0.16);
      }
      .campo input.invalido {
        border-color: #dc2626;
        box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
      }

      .campo-ojo {
        position: absolute;
        top: 50%;
        right: 0.6rem;
        transform: translateY(-50%);
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border: 0;
        border-radius: 0.4rem;
        background: transparent;
        color: #94a3b8;
        cursor: pointer;
      }
      .campo-ojo:hover { color: #0b1220; }

      .campo-error {
        margin: 0.4rem 0 0;
        font-size: 0.7rem;
        font-weight: 500;
        color: #dc2626;
      }

      /* ---------- Alerta ---------- */
      .acceso-alerta {
        padding: 0.8rem 0.95rem;
        border-left: 2px solid #dc2626;
        background: #fef2f2;
        font-size: 0.76rem;
        line-height: 1.55;
        color: #b91c1c;
      }
      .alerta-nota {
        margin: 0.4rem 0 0;
        font-weight: 600;
      }

      /* ---------- Botón ---------- */
      .acceso-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        height: 3rem;
        margin-top: 0.25rem;
        border: 0;
        border-radius: 0.5rem;
        background: #0b1220;
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: #fff;
        cursor: pointer;
        transition: background 0.18s, transform 0.12s;
      }
      .acceso-btn:hover:not(:disabled) { background: #1c2438; }
      .acceso-btn:active:not(:disabled) { transform: translateY(1px); }
      .acceso-btn:disabled { opacity: 0.6; cursor: not-allowed; }

      .acceso-spinner {
        width: 0.95rem;
        height: 0.95rem;
        border-radius: 9999px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: #fff;
        animation: girar-acceso 0.7s linear infinite;
      }
      @keyframes girar-acceso { to { transform: rotate(360deg); } }

      /* ---------- Separador y enlaces ---------- */
      .acceso-separador {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin: 0.35rem 0;
        font-size: 0.6rem;
        text-transform: uppercase;
        letter-spacing: 0.16em;
        color: #94a3b8;
      }
      .acceso-separador::before,
      .acceso-separador::after {
        content: '';
        flex: 1;
        height: 1px;
        background: #e5eaf0;
      }

      .acceso-enlaces {
        display: flex;
        justify-content: space-between;
        font-size: 0.74rem;
      }
      .acceso-enlaces a {
        color: #64748b;
        text-decoration: none;
      }
      .acceso-enlaces a:hover {
        color: #0b1220;
        text-decoration: underline;
        text-underline-offset: 3px;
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

  readonly caracteristicas = [
    'Multi-sede con inventario independiente',
    'Anti-sobreventa verificado en base de datos',
    'Housekeeping con doble control',
    'Folio con cargos y pagos auditados',
  ];

  private intervalo?: ReturnType<typeof setInterval>;

  /**
   * Patrón de correo estricto: el `Validators.email` de Angular acepta cosas
   * como `a@b`, que el backend rechaza con un error genérico.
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
