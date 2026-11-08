import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { ApiError } from '../../core/models/api.models';

/** Registro de cliente (los demás roles los crea el admin). */
@Component({
  selector: 'app-registro-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <a routerLink="/" class="mb-8 flex items-center gap-2 text-[13px] text-ink-500 hover:text-ink-800">
        ← Volver al inicio
      </a>

      <h1 class="font-display text-[27px] font-semibold tracking-tight text-ink-900">Crea tu cuenta</h1>
      <p class="mt-2 text-[13px] text-ink-500">
        Reserva en nuestros hoteles de Piura, Trujillo y Lima.
      </p>

      <form class="mt-8 space-y-4" [formGroup]="form" (ngSubmit)="enviar()" novalidate>
        <div>
          <label for="nombre" class="label">Nombre completo</label>
          <input id="nombre" class="field" formControlName="nombre" autocomplete="name" placeholder="Juan Pérez" />
          @if (invalido('nombre')) { <p class="hint-error">{{ mensajeError('nombre') }}</p> }
        </div>

        <div>
          <label for="email" class="label">Correo electrónico</label>
          <input id="email" type="email" class="field" formControlName="email" autocomplete="email" placeholder="tu@correo.com" />
          @if (invalido('email')) { <p class="hint-error">{{ mensajeError('email') }}</p> }
        </div>

        <div>
          <label for="telefono" class="label">Teléfono <span class="font-normal text-ink-400">(opcional)</span></label>
          <input id="telefono" type="tel" class="field" formControlName="telefono" autocomplete="tel" placeholder="999 888 777" />
        </div>

        <div>
          <label for="password" class="label">Contraseña</label>
          <input id="password" type="password" class="field" formControlName="password" autocomplete="new-password" placeholder="Mínimo 8 caracteres" />
          @if (invalido('password')) { <p class="hint-error">{{ mensajeError('password') }}</p> }
        </div>

        <div>
          <label for="confirmar" class="label">Confirmar contraseña</label>
          <input id="confirmar" type="password" class="field" formControlName="confirmar" autocomplete="new-password" />
          @if (form.errors?.['noCoinciden'] && form.touched) {
            <p class="hint-error">Las contraseñas no coinciden.</p>
          }
        </div>

        @if (errorServidor()) {
          <div class="rounded-xl border border-danger-200 bg-danger-50 px-3.5 py-3 text-[12px] text-danger-700">
            {{ errorServidor() }}
          </div>
        }

        <button type="submit" class="btn-primary w-full" [disabled]="cargando()">
          @if (cargando()) {
            <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
            Creando cuenta...
          } @else {
            Crear cuenta
          }
        </button>

        <p class="text-center text-[12px] text-ink-500">
          ¿Ya tienes cuenta?
          <a routerLink="/auth/login" class="font-semibold text-brand-700 hover:underline">Inicia sesión</a>
        </p>
      </form>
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

  readonly form = this.fb.nonNullable.group(
    {
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: [''],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmar: ['', [Validators.required]],
    },
    { validators: this.coinciden },
  );

  invalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  mensajeError(campo: string): string {
    const control = this.form.get(campo);
    if (!control?.errors) return '';
    if (control.errors['required']) return 'Este campo es obligatorio.';
    if (control.errors['email']) return 'Ingresa un correo válido.';
    if (control.errors['minlength']) {
      return `Debe tener al menos ${control.errors['minlength'].requiredLength} caracteres.`;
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

    const { nombre, email, telefono, password } = this.form.getRawValue();
    this.cargando.set(true);

    this.auth.registrar({ nombre, email, password, telefono: telefono || undefined }).subscribe({
      next: () => {
        this.notify.exito('Cuenta creada. ¡Bienvenido!');
        void this.router.navigate(['/']);
      },
      error: (err: { error?: ApiError }) => {
        this.cargando.set(false);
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
