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
    <div class="flex min-h-screen">
      <!-- Franja de marca -->
      <aside class="relative hidden w-[38%] overflow-hidden bg-ink-950 p-12 text-white lg:flex lg:flex-col">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,162,39,0.16),transparent_55%)]" aria-hidden="true"></div>

        <a routerLink="/" class="relative z-10 flex items-center gap-3.5">
          <span class="flex h-11 w-11 items-center justify-center border border-gold-500/60 text-[13px] font-semibold tracking-[0.06em] text-gold-400">
            HP
          </span>
          <div>
            <p class="font-display text-[19px] leading-none tracking-wide">Hotel PMS</p>
            <p class="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-400">
              Piura · Trujillo · Lima
            </p>
          </div>
        </a>

        <div class="relative z-10 mt-auto">
          <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-400">Reserva directa</p>
          <h2 class="mt-5 font-display text-[36px] font-normal leading-[1.08] tracking-tight">
            Tu cuenta,<br />
            <em class="text-gold-400">tus reservas</em>
          </h2>
          <p class="mt-5 max-w-xs text-[13px] leading-relaxed text-white/55">
            Historial, pagos y código QR de check-in siempre a mano.
          </p>
        </div>
      </aside>

      <!-- Formulario -->
      <div class="flex flex-1 items-center justify-center bg-white px-6 py-14">
        <div class="w-full max-w-[380px]">
          <a routerLink="/" class="mb-8 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400 transition hover:text-ink-900 lg:hidden">
            Volver
          </a>

          <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-600">Nueva cuenta</p>
          <h1 class="mt-4 font-display text-[34px] font-normal leading-tight tracking-tight text-ink-950">
            Crea tu cuenta
          </h1>
          <p class="mt-2.5 text-[13px] text-ink-500">
            Reserva en nuestros hoteles de Piura, Trujillo y Lima.
          </p>

          <form class="mt-9 space-y-5" [formGroup]="form" (ngSubmit)="enviar()" novalidate>
            <div>
              <label for="nombre" class="label">Nombre completo</label>
              <input
                id="nombre"
                class="field"
                [class.field-invalid]="invalido('nombre')"
                formControlName="nombre"
                autocomplete="name"
                maxlength="100"
                placeholder="Juan Pérez"
                (blur)="marcarTocado('nombre')"
              />
              @if (invalido('nombre')) { <p class="hint-error">{{ mensajeError('nombre') }}</p> }
            </div>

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
                placeholder="tu@correo.com"
                (blur)="marcarTocado('email')"
              />
              @if (invalido('email')) { <p class="hint-error">{{ mensajeError('email') }}</p> }
            </div>

            <div>
              <label for="telefono" class="label">
                Teléfono <span class="font-normal normal-case tracking-normal text-ink-400">(opcional)</span>
              </label>
              <input
                id="telefono"
                type="tel"
                class="field"
                [class.field-invalid]="invalido('telefono')"
                formControlName="telefono"
                autocomplete="tel"
                inputmode="tel"
                maxlength="30"
                placeholder="999 888 777"
                (blur)="marcarTocado('telefono')"
              />
              @if (invalido('telefono')) { <p class="hint-error">{{ mensajeError('telefono') }}</p> }
            </div>

            <div>
              <div class="flex items-baseline justify-between">
                <label for="password" class="label">Contraseña</label>
                <span class="text-[10px] uppercase tracking-[0.1em] text-ink-400">Mínimo 8</span>
              </div>
              <input
                id="password"
                type="password"
                class="field"
                [class.field-invalid]="invalido('password')"
                formControlName="password"
                autocomplete="new-password"
                maxlength="72"
                placeholder="Crea una contraseña"
                (blur)="marcarTocado('password')"
              />
              @if (invalido('password')) { <p class="hint-error">{{ mensajeError('password') }}</p> }
            </div>

            <div>
              <label for="confirmar" class="label">Confirmar contraseña</label>
              <input
                id="confirmar"
                type="password"
                class="field"
                [class.field-invalid]="noCoinciden()"
                formControlName="confirmar"
                autocomplete="new-password"
                maxlength="72"
                (blur)="marcarTocado('confirmar')"
              />
              @if (noCoinciden()) {
                <p class="hint-error">Las contraseñas no coinciden.</p>
              }
            </div>

            @if (errorServidor()) {
              <div class="border-l-2 border-danger-500 bg-danger-50 px-4 py-3" role="alert">
                <p class="text-[12px] leading-relaxed text-danger-700">{{ errorServidor() }}</p>
              </div>
            }

            <button type="submit" class="btn-dark w-full !text-[11px]" [disabled]="cargando()">
              @if (cargando()) {
                <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                Creando cuenta
              } @else {
                Crear cuenta
              }
            </button>

            <p class="text-center text-[12px] text-ink-500">
              ¿Ya tienes cuenta?
              <a routerLink="/auth/login" class="font-semibold text-ink-950 underline underline-offset-4 hover:text-gold-600">
                Inicia sesión
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  `,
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
