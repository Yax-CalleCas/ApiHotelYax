import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { ApiError } from '../../core/models/api.models';

/**
 * Registro de cliente (los demás roles los crea el admin).
 *
 * Validaciones alineadas con las anotaciones del backend (`AuthDtos`):
 * si aquí se permite algo que el servidor rechaza, el usuario recibe un
 * error genérico que no puede corregir.
 */
@Component({
  selector: 'app-registro-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="reg-fondo">
      <!-- Halos editoriales: profundidad sin ruido visual -->
      <span class="halo halo-a" aria-hidden="true"></span>
      <span class="halo halo-b" aria-hidden="true"></span>

      <div class="reg-marco">
        <!-- Columna de marca -->
        <aside class="reg-marca">
          <a routerLink="/" class="marca">
            <span class="marca-sello">HP</span>
            <span class="marca-texto">
              <span class="marca-nombre">Hotel PMS</span>
              <span class="marca-sedes">Piura · Trujillo · Lima</span>
            </span>
          </a>

          <div class="marca-cuerpo">
            <span class="marca-linea" aria-hidden="true"></span>
            <p class="marca-eyebrow">Reserva directa</p>
            <h2 class="marca-titulo">
              Tu cuenta,<br />
              <em>tus reservas</em>
            </h2>
            <p class="marca-nota">
              Historial de estancias, comprobantes de pago y código QR de
              check-in, siempre a mano.
            </p>

            <ul class="marca-lista">
              <li>Confirmación con el 50 % del total</li>
              <li>Check-in digital con código QR</li>
              <li>Cancelación flexible por política</li>
            </ul>
          </div>

          <p class="marca-pie">Tres sedes · Atención 24 horas</p>
        </aside>

        <!-- Formulario -->
        <section class="reg-form-panel">
          <div class="reg-form-inner">
            <a routerLink="/" class="volver-solo-movil">Volver al inicio</a>

            <p class="reg-eyebrow">Nueva cuenta</p>
            <h1 class="reg-titulo">Crea tu cuenta</h1>
            <p class="reg-sub">
              Un minuto es suficiente para reservar en cualquiera de nuestras sedes.
            </p>

            <form [formGroup]="form" (ngSubmit)="enviar()" novalidate class="reg-form">
              <div class="reg-campo">
                <label for="nombre">Nombre completo</label>
                <input
                  id="nombre"
                  formControlName="nombre"
                  autocomplete="name"
                  maxlength="100"
                  placeholder="Juan Pérez"
                  [class.invalido]="invalido('nombre')"
                  (blur)="marcarTocado('nombre')"
                />
                @if (invalido('nombre')) { <p class="reg-error">{{ mensajeError('nombre') }}</p> }
              </div>

              <div class="reg-campo">
                <label for="email">Correo electrónico</label>
                <input
                  id="email"
                  type="email"
                  formControlName="email"
                  autocomplete="email"
                  inputmode="email"
                  maxlength="150"
                  placeholder="tu@correo.com"
                  [class.invalido]="invalido('email')"
                  (blur)="marcarTocado('email')"
                />
                @if (invalido('email')) { <p class="reg-error">{{ mensajeError('email') }}</p> }
              </div>

              <div class="reg-campo">
                <label for="telefono">
                  Teléfono <span class="opcional">opcional</span>
                </label>
                <input
                  id="telefono"
                  type="tel"
                  formControlName="telefono"
                  autocomplete="tel"
                  inputmode="tel"
                  maxlength="30"
                  placeholder="999 888 777"
                  [class.invalido]="invalido('telefono')"
                  (blur)="marcarTocado('telefono')"
                />
                @if (invalido('telefono')) { <p class="reg-error">{{ mensajeError('telefono') }}</p> }
              </div>

              <div class="reg-campo">
                <div class="reg-label-fila">
                  <label for="password">Contraseña</label>
                  <span class="reg-ayuda">Mínimo 8 caracteres</span>
                </div>
                <input
                  id="password"
                  type="password"
                  formControlName="password"
                  autocomplete="new-password"
                  maxlength="72"
                  placeholder="Crea una contraseña"
                  [class.invalido]="invalido('password')"
                  (blur)="marcarTocado('password')"
                />
                @if (invalido('password')) { <p class="reg-error">{{ mensajeError('password') }}</p> }
              </div>

              <div class="reg-campo">
                <label for="confirmar">Confirmar contraseña</label>
                <input
                  id="confirmar"
                  type="password"
                  formControlName="confirmar"
                  autocomplete="new-password"
                  maxlength="72"
                  placeholder="Repite la contraseña"
                  [class.invalido]="noCoinciden()"
                  (blur)="marcarTocado('confirmar')"
                />
                @if (noCoinciden()) {
                  <p class="reg-error">Las contraseñas no coinciden.</p>
                }
              </div>

              @if (errorServidor()) {
                <div class="reg-alerta" role="alert">
                  <p>{{ errorServidor() }}</p>
                </div>
              }

              <button type="submit" class="reg-btn" [disabled]="cargando()">
                @if (cargando()) {
                  <span class="reg-spinner" aria-hidden="true"></span>
                  Creando cuenta
                } @else {
                  Crear cuenta
                }
              </button>

              <p class="reg-pie">
                ¿Ya tienes cuenta?
                <a routerLink="/auth/login">Inicia sesión</a>
              </p>
            </form>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [
    `
      /* Fondo marfil con halos muy tenues: lujo discreto, no contraste duro. */
      .reg-fondo {
        position: relative;
        display: flex;
        min-height: 100vh;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        padding: 2rem 1.25rem;
        background: #f7f5f1;
        font-family: var(--font-sans);
      }

      .halo {
        position: absolute;
        border-radius: 9999px;
        filter: blur(80px);
        pointer-events: none;
      }
      .halo-a {
        width: 32rem;
        height: 32rem;
        top: -12rem;
        right: -8rem;
        background: rgba(201, 162, 39, 0.13);
      }
      .halo-b {
        width: 28rem;
        height: 28rem;
        bottom: -10rem;
        left: -6rem;
        background: rgba(15, 42, 92, 0.09);
      }

      /* Marco de dos columnas dentro de una tarjeta blanca. */
      .reg-marco {
        position: relative;
        z-index: 1;
        display: grid;
        width: 100%;
        max-width: 60rem;
        overflow: hidden;
        border-radius: 1.25rem;
        background: #fff;
        box-shadow:
          0 40px 80px -40px rgba(15, 42, 92, 0.35),
          0 1px 0 rgba(255, 255, 255, 0.9) inset;
      }
      @media (min-width: 1024px) {
        .reg-marco { grid-template-columns: 0.85fr 1fr; }
      }

      /* ---------- Columna de marca ---------- */
      .reg-marca {
        display: none;
        flex-direction: column;
        justify-content: space-between;
        padding: 3rem 2.75rem;
        background:
          radial-gradient(circle at 25% 18%, rgba(201, 162, 39, 0.18), transparent 55%),
          #0b1220;
        color: #fff;
      }
      @media (min-width: 1024px) {
        .reg-marca { display: flex; }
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

      .marca-cuerpo { margin: auto 0; }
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
        margin: 1.1rem 0 0;
        font-family: var(--font-display);
        font-size: 2.4rem;
        font-weight: 400;
        line-height: 1.1;
        letter-spacing: -0.01em;
        color: #fff;
      }
      .marca-titulo em {
        font-style: italic;
        color: #d4af6a;
      }
      .marca-nota {
        margin: 1.25rem 0 0;
        max-width: 17rem;
        font-size: 0.78rem;
        line-height: 1.7;
        color: rgba(255, 255, 255, 0.55);
      }
      .marca-lista {
        margin: 2rem 0 0;
        padding: 1.5rem 0 0;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        list-style: none;
        font-size: 0.72rem;
        line-height: 2;
        color: rgba(255, 255, 255, 0.5);
      }
      .marca-lista li {
        position: relative;
        padding-left: 1.1rem;
      }
      .marca-lista li::before {
        content: '';
        position: absolute;
        top: 0.85em;
        left: 0;
        width: 0.4rem;
        height: 1px;
        background: rgba(201, 162, 39, 0.8);
      }
      .marca-pie {
        margin: 0;
        font-size: 0.55rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.3);
      }

      /* ---------- Formulario ---------- */
      .reg-form-panel {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 3rem 2rem;
      }
      @media (max-width: 1023px) {
        .reg-form-panel { padding: 2.5rem 1.5rem; }
      }

      .reg-form-inner { width: 100%; max-width: 23rem; }

      .volver-solo-movil {
        display: inline-block;
        margin-bottom: 2rem;
        font-size: 0.6rem;
        font-weight: 600;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #94a3b8;
        text-decoration: none;
      }
      @media (min-width: 1024px) {
        .volver-solo-movil { display: none; }
      }

      .reg-eyebrow {
        margin: 0;
        font-size: 0.55rem;
        font-weight: 700;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: #a8851c;
      }
      .reg-titulo {
        margin: 0.9rem 0 0;
        font-family: var(--font-display);
        font-size: 2.1rem;
        font-weight: 400;
        line-height: 1.15;
        letter-spacing: -0.02em;
        color: #0b1220;
      }
      .reg-sub {
        margin: 0.75rem 0 0;
        font-size: 0.8rem;
        line-height: 1.6;
        color: #64748b;
      }

      .reg-form {
        display: flex;
        flex-direction: column;
        gap: 1.15rem;
        margin-top: 2.25rem;
      }

      .reg-campo { display: flex; flex-direction: column; }
      .reg-campo label {
        margin-bottom: 0.45rem;
        font-size: 0.7rem;
        font-weight: 600;
        letter-spacing: 0.01em;
        color: #334155;
      }
      .opcional {
        margin-left: 0.3rem;
        font-weight: 400;
        text-transform: lowercase;
        color: #94a3b8;
      }
      .reg-label-fila {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
      }
      .reg-ayuda {
        font-size: 0.58rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #94a3b8;
      }

      .reg-campo input {
        height: 2.85rem;
        padding: 0 0.9rem;
        border: 1px solid #e2e8f0;
        border-radius: 0.5rem;
        background: #fcfcfb;
        font-size: 0.85rem;
        color: #0b1220;
        outline: none;
        transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
      }
      .reg-campo input::placeholder { color: #b3bfd0; }
      .reg-campo input:focus {
        background: #fff;
        border-color: #c9a227;
        box-shadow: 0 0 0 3px rgba(201, 162, 39, 0.14);
      }
      .reg-campo input.invalido {
        border-color: #dc2626;
        box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
      }

      .reg-error {
        margin: 0.4rem 0 0;
        font-size: 0.7rem;
        font-weight: 500;
        color: #dc2626;
      }

      .reg-alerta {
        padding: 0.75rem 0.9rem;
        border-left: 2px solid #dc2626;
        background: #fef2f2;
        font-size: 0.75rem;
        line-height: 1.5;
        color: #b91c1c;
      }

      /* Botón negro: el CTA de un hotel de prestigio no es azul brillante. */
      .reg-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        height: 2.95rem;
        margin-top: 0.35rem;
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
      .reg-btn:hover:not(:disabled) { background: #1c2438; }
      .reg-btn:active:not(:disabled) { transform: translateY(1px); }
      .reg-btn:disabled { opacity: 0.6; cursor: not-allowed; }

      .reg-spinner {
        width: 0.95rem;
        height: 0.95rem;
        border-radius: 9999px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: #fff;
        animation: girar-reg 0.7s linear infinite;
      }
      @keyframes girar-reg { to { transform: rotate(360deg); } }

      .reg-pie {
        margin: 0.5rem 0 0;
        text-align: center;
        font-size: 0.75rem;
        color: #64748b;
      }
      .reg-pie a {
        margin-left: 0.2rem;
        font-weight: 600;
        color: #0b1220;
        text-decoration: underline;
        text-underline-offset: 3px;
      }
      .reg-pie a:hover { color: #a8851c; }
    `,
  ],
})
export class RegistroPage {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly notify = inject(NotificationService);

  readonly cargando = signal(false);
  readonly errorServidor = signal('');

  /** Mismo patrón que el backend: exige dominio con punto y TLD real. */
  private static readonly PATRON_EMAIL =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

  /**
   * Teléfono opcional: si viene, solo dígitos, espacios, guiones y el signo +.
   * Evita que un texto libre llegue al backend.
   */
  private static readonly PATRON_TELEFONO = /^[+]?[0-9\s()-]{6,30}$/;

  readonly form = this.fb.nonNullable.group(
    {
      nombre: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
          Validators.pattern(/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]+$/),
        ],
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.maxLength(150),
          Validators.pattern(RegistroPage.PATRON_EMAIL),
        ],
      ],
      telefono: ['', [Validators.pattern(RegistroPage.PATRON_TELEFONO)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]],
      confirmar: ['', [Validators.required]],
    },
    { validators: this.coinciden },
  );

  invalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && control.touched;
  }

  marcarTocado(campo: string): void {
    this.form.get(campo)?.markAsTouched();
  }

  /**
   * Solo se avisa si el usuario ya escribió la confirmación: antes de eso el
   * mensaje aparecería mientras aún no hay nada que comparar.
   */
  noCoinciden(): boolean {
    const confirmar = this.form.controls.confirmar;
    return (
      this.form.hasError('noCoinciden') &&
      confirmar.touched &&
      String(confirmar.value ?? '').length > 0
    );
  }

  mensajeError(campo: string): string {
    const control = this.form.get(campo);
    const errores = control?.errors;
    if (!errores) return '';

    if (errores['required']) return 'Este campo es obligatorio.';
    if (errores['existe']) return 'Ese correo ya tiene una cuenta. Inicia sesión.';
    if (errores['pattern']) {
      if (campo === 'email') return 'Ingresa un correo válido, por ejemplo nombre@hotel.com';
      if (campo === 'telefono') return 'Usa solo números, por ejemplo 999 888 777';
      if (campo === 'nombre') return 'El nombre solo admite letras, espacios y guiones.';
    }
    if (errores['maxlength']) return 'El texto es demasiado largo.';
    if (errores['minlength']) {
      return `Debe tener al menos ${errores['minlength'].requiredLength} caracteres.`;
    }
    return 'Valor inválido.';
  }

  enviar(): void {
    if (this.cargando()) return;
    this.errorServidor.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const nombre = String(this.form.controls.nombre.value ?? '').trim().replace(/\s+/g, ' ');
    const email = String(this.form.controls.email.value ?? '').trim().toLowerCase();
    const telefono = String(this.form.controls.telefono.value ?? '').trim();
    const password = this.form.controls.password.value;

    this.cargando.set(true);

    this.auth
      .registrar({ nombre, email, password, telefono: telefono || undefined })
      .subscribe({
        next: () => {
          this.notify.exito('Cuenta creada. ¡Bienvenido!');
          void this.router.navigate(['/']);
        },
        error: (err: { status?: number; error?: ApiError }) => {
          this.cargando.set(false);

          if (err?.status === 0) {
            this.errorServidor.set(
              'No se pudo conectar con el servidor. Revisa tu conexión.',
            );
            return;
          }

          // 409 suele ser "el correo ya está registrado": se indica el campo.
          if (err?.status === 409) {
            this.form.controls.email.setErrors({ existe: true });
            this.form.controls.email.markAsTouched();
          }

          this.errorServidor.set(err?.error?.message ?? 'No se pudo crear la cuenta.');
        },
      });
  }

  private coinciden(group: import('@angular/forms').AbstractControl) {
    const password = group.get('password')?.value;
    const confirmar = group.get('confirmar')?.value;
    return password === confirmar ? null : { noCoinciden: true };
  }
}
