import { Component, OnInit, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import { InventarioService } from '../../core/services/inventario.service';
import { OperacionesService } from '../../core/services/admin.service';
import { NotificationService } from '../../core/services/notification.service';
import { environment } from '../../core/config/environment';
import { ApiError, Sede } from '../../core/models/api.models';
import { RolPipe, FechaPipe } from '../../shared/pipes/formato.pipes';

/**
 * Perfil del usuario: datos, cambio de contraseña y sesión.
 */
@Component({
  selector: 'app-perfil-page',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, RouterLink, ReactiveFormsModule, RolPipe, FechaPipe],
  template: `
    <div class="container-page py-10">
      <div class="mx-auto max-w-2xl space-y-5">
        <!-- Cabecera -->
        <div class="card p-6 text-center">
          <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-[28px] font-bold text-brand-900">
            {{ auth.iniciales() || '?' }}
          </div>
          <h1 class="mt-4 font-display text-[22px] font-semibold text-ink-900">
            {{ auth.usuario()?.nombre }}
          </h1>
          <p class="mt-1 text-[12px] text-ink-500">{{ auth.usuario()?.email }}</p>

          <div class="mt-3 flex flex-wrap justify-center gap-1.5">
            @for (rol of auth.roles(); track rol) {
              <span class="badge-brand">{{ rol | rol }}</span>
            }
          </div>
        </div>

        <!-- Datos -->
        <div class="card overflow-hidden">
          <div class="border-b border-ink-100 px-5 py-4">
            <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Datos de la cuenta</h2>
          </div>
          <dl class="divide-y divide-ink-100">
            <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
              <dt class="text-ink-500">Nombre</dt>
              <dd class="font-medium text-ink-900">{{ auth.usuario()?.nombre }}</dd>
            </div>
            <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
              <dt class="text-ink-500">Correo</dt>
              <dd class="font-medium text-ink-900">{{ auth.usuario()?.email }}</dd>
            </div>
            @if (auth.usuario()?.telefono) {
              <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
                <dt class="text-ink-500">Teléfono</dt>
                <dd class="font-medium text-ink-900">{{ auth.usuario()?.telefono }}</dd>
              </div>
            }
            @if (auth.sedePrincipal(); as sede) {
              <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
                <dt class="text-ink-500">Sede principal</dt>
                <dd class="font-medium text-ink-900">{{ sede.nombre }}</dd>
              </div>
            }
            <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
              <dt class="text-ink-500">Último acceso</dt>
              <dd class="font-medium text-ink-900">{{ auth.usuario()?.ultimoLogin | fecha }}</dd>
            </div>
          </dl>
        </div>

        <!-- Cambiar contraseña -->
        <div class="card overflow-hidden">
          <div class="border-b border-ink-100 px-5 py-4">
            <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">
              Cambiar contraseña
            </h2>
          </div>

          <form class="p-5" [formGroup]="formPassword" (ngSubmit)="cambiarPassword()" novalidate>
            <div class="space-y-3">
              <div>
                <label for="actual" class="label">Contraseña actual</label>
                <input id="actual" type="password" class="field" formControlName="actual"
                       autocomplete="current-password" />
              </div>
              <div>
                <label for="nueva" class="label">Nueva contraseña</label>
                <input id="nueva" type="password" class="field" formControlName="nueva"
                       autocomplete="new-password" placeholder="Mínimo 8 caracteres" />
              </div>
              <div>
                <label for="confirmar" class="label">Confirmar nueva contraseña</label>
                <input id="confirmar" type="password" class="field" formControlName="confirmar"
                       autocomplete="new-password" />
              </div>

              @if (errorPassword()) {
                <div class="rounded-lg border border-danger-200 bg-danger-50 px-3 py-2.5 text-[12px] text-danger-700">
                  {{ errorPassword() }}
                </div>
              }

              <button type="submit" class="btn-primary w-full"
                      [disabled]="cambiando() || formPassword.invalid">
                @if (cambiando()) {
                  <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                  Actualizando...
                } @else {
                  Actualizar contraseña
                }
              </button>
            </div>
          </form>
        </div>

        <!-- Notificaciones y sesión -->
        <div class="space-y-2">
          <a routerLink="/notificaciones"
             class="flex items-center justify-between rounded-xl border border-ink-200 bg-white px-4 py-3.5 text-[13px] transition hover:bg-ink-50">
            <span class="flex items-center gap-2.5">
              <lucide-icon name="bell" class="h-4.5 w-4.5" [strokeWidth]="1.8" />
              Notificaciones
            </span>
            <span class="text-ink-400">→</span>
          </a>

          @if (auth.puedeOperar()) {
            <a routerLink="/admin"
               class="flex items-center justify-between rounded-xl border border-ink-200 bg-white px-4 py-3.5 text-[13px] transition hover:bg-ink-50">
              <span class="flex items-center gap-2.5">
                <span class="text-lg">⚙️</span>
                Panel de administración
              </span>
              <span class="text-ink-400">→</span>
            </a>
          }
        </div>

        <button type="button"
                class="w-full rounded-xl border border-danger-200 bg-danger-50 px-4 py-3.5 text-[13px] font-medium text-danger-700 transition hover:bg-danger-100"
                (click)="confirmarSalida.set(true)">
          Cerrar sesión
        </button>

        <p class="text-center text-[10px] text-ink-400">Hotel PMS · v1.0 · Piura, Perú</p>
      </div>
    </div>

    @if (confirmarSalida()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <button type="button" class="absolute inset-0 bg-ink-950/45"
                (click)="confirmarSalida.set(false)"></button>
        <div class="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
          <h2 class="font-display text-[17px] font-semibold">¿Cerrar sesión?</h2>
          <p class="mt-2 text-[12px] text-ink-500">Deberás iniciar sesión nuevamente.</p>
          <div class="mt-5 flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="confirmarSalida.set(false)">
              Cancelar
            </button>
            <button type="button" class="btn-primary !bg-danger-700" (click)="salir()">
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class PerfilPage implements OnInit {
  readonly auth = inject(AuthService);
  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);
  private readonly notify = inject(NotificationService);

  readonly cambiando = signal(false);
  readonly errorPassword = signal('');
  readonly confirmarSalida = signal(false);

  readonly formPassword = this.fb.nonNullable.group(
    {
      actual: ['', [Validators.required]],
      nueva: ['', [Validators.required, Validators.minLength(8)]],
      confirmar: ['', [Validators.required]],
    },
    { validators: this.coinciden },
  );

  ngOnInit(): void {
    // Revalida el perfil para refrescar roles/permisos si el admin cambió algo.
    this.auth.refrescarPerfil().subscribe({ error: () => {} });
  }

  cambiarPassword(): void {
    if (this.cambiando()) return;

    if (this.formPassword.invalid) {
      this.formPassword.markAllAsTouched();
      return;
    }

    const { actual, nueva, confirmar } = this.formPassword.getRawValue();
    if (nueva !== confirmar) {
      this.errorPassword.set('Las contraseñas no coinciden.');
      return;
    }

    this.cambiando.set(true);
    this.errorPassword.set('');

    this.http
      .post<void>(`${environment.apiUrl}/auth/cambiar-password`, {
        passwordActual: actual,
        passwordNueva: nueva,
      })
      .subscribe({
        next: () => {
          this.cambiando.set(false);
          this.formPassword.reset();
          this.notify.exito('Contraseña actualizada.');
        },
        error: (err: { error?: ApiError }) => {
          this.cambiando.set(false);
          this.errorPassword.set(err?.error?.message ?? 'No se pudo cambiar la contraseña.');
        },
      });
  }

  salir(): void {
    this.confirmarSalida.set(false);
    this.auth.cerrarSesion();
  }

  private coinciden(group: import('@angular/forms').AbstractControl) {
    const nueva = group.get('nueva')?.value;
    const confirmar = group.get('confirmar')?.value;
    return nueva === confirmar ? null : { noCoinciden: true };
  }
}
