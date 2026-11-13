import { Component, OnInit, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../core/services/admin.service';
import { InventarioService } from '../../core/services/inventario.service';
import { NotificationService } from '../../core/services/notification.service';
import {
  CrearUsuarioRequest,
  Rol,
  Sede,
  Usuario,
} from '../../core/models/api.models';
import { RolPipe, FechaPipe } from '../../shared/pipes/formato.pipes';
import { EmptyStateComponent } from '../../shared/ui/empty-state.component';
import { ModalComponent } from '../../shared/ui/modal.component';
import { SelectorImagenComponent } from '../../shared/ui/selector-imagen.component';
import { ImagenUrlPipe } from '../../shared/pipes/imagen-url.pipe';

/** CRUD de usuarios, roles y sedes (solo ADMIN). */
@Component({
  selector: 'app-admin-usuarios',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule, RolPipe, FechaPipe,
            ModalComponent, SelectorImagenComponent, ImagenUrlPipe],
  template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Administración</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Usuarios y sedes</h1>
          <p class="mt-1 text-[13px] text-ink-500">{{ usuarios().length }} cuentas · roles y accesos.</p>
        </div>
        <button type="button" class="btn-primary btn-sm" (click)="abrirCrear()"><lucide-icon name="plus" class="h-3.5 w-3.5" [strokeWidth]="2.2" />Nuevo usuario</button>
      </div>

      <!-- Tabs -->
      <div class="flex flex-wrap gap-1.5">
        @for (tab of tabs; track tab.valor) {
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition"
            [class]="tabActual() === tab.valor
              ? 'bg-ink-900 text-white shadow-sm'
              : 'bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50'"
            (click)="tabActual.set(tab.valor); cargarTab()"
          >
            {{ tab.etiqueta }}
          </button>
        }
      </div>

      <!-- Usuarios -->
      @if (tabActual() === 'usuarios') {
        @if (cargando()) {
          <div class="card h-64 animate-pulse"></div>
        } @else {
          <div class="table-wrap">
            <div class="overflow-x-auto">
              <table class="data-table min-w-[900px]">
                <thead>
                  <tr>
                    <th>Usuario</th>
                    <th>Roles</th>
                    <th>Sedez</th>
                    <th>Estado</th>
                    <th>Último acceso</th>
                    <th class="text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  @for (u of usuarios(); track u.id) {
                    <tr>
                      <td>
                        <div class="flex items-center gap-2.5">
                          @if (u.fotoUrl) {
                            <img
                              [src]="u.fotoUrl | imagenUrl"
                              [alt]="u.nombre"
                              class="h-8 w-8 shrink-0 rounded-full object-cover"
                              loading="lazy"
                            />
                          } @else {
                            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-900">
                              {{ u.nombre.charAt(0).toUpperCase() }}
                            </span>
                          }
                          <div class="min-w-0">
                            <p class="truncate text-[12px] font-semibold text-ink-900">{{ u.nombre }}</p>
                            <p class="truncate text-[10px] text-ink-400">{{ u.email }}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="flex flex-wrap gap-1">
                          @for (r of u.roles; track r.id) {
                            <span class="badge-neutral text-[10px]">{{ r.nombre | rol }}</span>
                          }
                        </div>
                      </td>
                      <td class="text-[11px] text-ink-500">
                        {{ u.sedes.length === 0 ? 'Todas' : u.sedes.length + ' sede(s)' }}
                      </td>
                      <td>
                        <span [class]="u.activo ? 'badge-brand' : 'badge-danger'">
                          {{ u.activo ? 'Activo' : 'Inactivo' }}
                        </span>
                      </td>
                      <td class="whitespace-nowrap text-[10px] text-ink-500">
                        {{ u.ultimoLogin | fecha }}
                      </td>
                      <td class="text-right">
                        <div class="flex justify-end gap-1">
                          <button type="button" class="btn-ghost btn-sm" (click)="abrirEditar(u)">Editar</button>
                          <button
                            type="button"
                            class="btn-ghost btn-sm"
                            [class.!text-danger-700]="u.activo"
                            (click)="abrirEstado(u)"
                          >
                            {{ u.activo ? 'Desactivar' : 'Activar' }}
                          </button>
                        </div>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }
      }

      <!-- Roles -->
      @if (tabActual() === 'roles') {
        <div class="grid gap-4 md:grid-cols-2">
          @for (r of roles(); track r.id) {
            <div class="card p-5">
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="text-[14px] font-semibold text-ink-900">{{ r.nombre | rol }}</h3>
                  <p class="mt-1 text-[11px] text-ink-500">{{ r.descripcion ?? 'Sin descripción' }}</p>
                </div>
                @if (r.esSistema) {
                  <span class="badge-neutral text-[10px]">Sistema</span>
                }
              </div>
              <div class="mt-3 flex flex-wrap gap-1">
                @for (p of r.permisos.slice(0, 6); track p) {
                  <span class="rounded bg-ink-50 px-1.5 py-0.5 text-[9px] text-ink-600">{{ p }}</span>
                }
                @if (r.permisos.length > 6) {
                  <span class="rounded bg-ink-50 px-1.5 py-0.5 text-[9px] text-ink-400">
                    +{{ r.permisos.length - 6 }} más
                  </span>
                }
              </div>
            </div>
          }
        </div>
      }

      <!-- Sedes -->
      @if (tabActual() === 'sedes') {
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          @for (s of sedes(); track s.id) {
            <div class="card p-5">
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="text-[14px] font-semibold text-ink-900">{{ s.nombre }}</h3>
                  <p class="mt-1 text-[11px] text-ink-500">{{ s.ciudad }}, {{ s.pais }}</p>
                </div>
                <span class="font-mono text-[10px] font-bold text-brand-700">{{ s.codigo }}</span>
              </div>
              <p class="mt-3 text-[11px] text-ink-500">{{ s.direccion ?? 'Sin dirección' }}</p>
              <p class="mt-1 text-[10px] text-ink-400">
                Check-in {{ s.horaCheckIn }} · Check-out {{ s.horaCheckOut }}
              </p>
            </div>
          }
        </div>
      }
    </div>

    <!-- Modal crear/editar usuario -->
    <app-modal
      [abierto]="modalUsuario()"
      [titulo]="editando() ? 'Editar usuario' : 'Nuevo usuario'"
      (cerrar)="modalUsuario.set(false)"
    ><div class="space-y-4">
        <!-- Foto del usuario -->
        <app-selector-imagen
          etiqueta="Foto del usuario"
          [url]="form.fotoUrl"
          (urlChange)="form.fotoUrl = $event ?? ''" />

        <div>
          <label for="nombre" class="label">Nombre completo</label>
          <input id="nombre" class="field" [(ngModel)]="form.nombre"
                 maxlength="100" placeholder="Juan Pérez" />
          @if (errorNombre()) {
            <p class="hint-error">{{ errorNombre() }}</p>
          }
        </div>

        @if (!editando()) {
          <div>
            <label for="email" class="label">Correo</label>
            <input id="email" type="email" class="field" [(ngModel)]="form.email"
                   maxlength="150" placeholder="usuario@hotel.com" />
            @if (errorEmail()) {
              <p class="hint-error">{{ errorEmail() }}</p>
            }
          </div>

          <div>
            <div class="flex items-baseline justify-between">
              <label for="password" class="label">Contraseña inicial</label>
              <span class="text-[10px] uppercase tracking-[0.1em] text-ink-400">Mínimo 8</span>
            </div>
            <input id="password" type="password" class="field" [(ngModel)]="form.password"
                   maxlength="72" autocomplete="new-password" placeholder="Crea una contraseña" />
            @if (errorPassword()) {
              <p class="hint-error">{{ errorPassword() }}</p>
            }
          </div>
        } @else {
          <!-- En edición la contraseña se cambia aparte: el backend no acepta
               modificar el hash desde el formulario de datos. -->
          <div class="border-l-2 border-ink-200 pl-3">
            <p class="text-[11px] text-ink-500">
              ¿Necesitas cambiar la contraseña de este usuario?
            </p>
            <button type="button" class="btn-secondary btn-sm mt-2" (click)="abrirPassword()">
              <lucide-icon name="credit-card" class="h-3.5 w-3.5" [strokeWidth]="1.8" />
              Restablecer contraseña
            </button>
          </div>
        }

        <div>
          <label for="telefono" class="label">
            Teléfono <span class="font-normal normal-case tracking-normal text-ink-400">(opcional)</span>
          </label>
          <input id="telefono" class="field" [(ngModel)]="form.telefono"
                 maxlength="30" inputmode="tel" placeholder="999 888 777" />
          @if (errorTelefono()) {
            <p class="hint-error">{{ errorTelefono() }}</p>
          }
        </div>

        <div>
          <span class="label">Roles</span>
          <div class="mt-1 flex flex-wrap gap-2">
            @for (r of roles(); track r.id) {
              <label class="flex cursor-pointer items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 py-1.5 text-[11px]">
                <input
                  type="checkbox"
                  class="h-3.5 w-3.5 rounded"
                  [checked]="form.roles.includes(r.nombre)"
                  (change)="toggleRol(r.nombre, $any($event.target).checked)"
                />
                {{ r.nombre | rol }}
              </label>
            }
          </div>
        </div>

        <div>
          <span class="label">Sedes asignadas</span>
          <div class="mt-1 flex flex-wrap gap-2">
            @for (s of sedes(); track s.id) {
              <label class="flex cursor-pointer items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 py-1.5 text-[11px]">
                <input
                  type="checkbox"
                  class="h-3.5 w-3.5 rounded"
                  [checked]="form.sedes.includes(s.id)"
                  (change)="toggleSede(s.id, $any($event.target).checked)"
                />
                {{ s.nombre }}
              </label>
            }
          </div>
          <p class="mt-1 text-[10px] text-ink-400">Sin sedes = acceso a todas.</p>
        </div>

        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalUsuario.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarUsuario()">
            {{ editando() ? 'Actualizar' : 'Crear usuario' }}
          </button>
        </div>
      </div>
    </app-modal>

    <!-- Modal restablecer contraseña -->
    <app-modal
      [abierto]="passwordDe() !== null"
      titulo="Restablecer contraseña"
      [subtitulo]="passwordDe()?.nombre ?? ''"
      (cerrar)="cerrarPassword()"
    >
      <div class="space-y-4">
        <p class="text-[12px] leading-relaxed text-ink-500">
          El usuario deberá usar esta nueva contraseña en su próximo inicio de sesión.
          No se puede consultar la anterior: solo se guarda cifrada.
        </p>

        <div>
          <div class="flex items-baseline justify-between">
            <label for="nuevaPassword" class="label">Nueva contraseña</label>
            <span class="text-[10px] uppercase tracking-[0.1em] text-ink-400">Mínimo 8</span>
          </div>
          <input
            id="nuevaPassword"
            type="text"
            class="field font-mono"
            maxlength="72"
            autocomplete="new-password"
            placeholder="Mínimo 8 caracteres"
            [(ngModel)]="nuevaPassword"
          />
          @if (errorPasswordNueva()) {
            <p class="hint-error">{{ errorPasswordNueva() }}</p>
          }
        </div>

        <div>
          <label for="repetirPassword" class="label">Repetir contraseña</label>
          <input
            id="repetirPassword"
            type="text"
            class="field font-mono"
            maxlength="72"
            autocomplete="new-password"
            placeholder="Repite la contraseña"
            [(ngModel)]="repetirPassword"
          />
          @if (errorRepetir()) {
            <p class="hint-error">{{ errorRepetir() }}</p>
          }
        </div>

        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="cerrarPassword()">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardandoPassword()" (click)="guardarPassword()">
            {{ guardandoPassword() ? 'Guardando...' : 'Cambiar contraseña' }}
          </button>
        </div>
      </div>
    </app-modal>

    <!-- Modal estado -->
    <app-modal [abierto]="usuarioEstado() !== null" titulo="Cambiar estado" (cerrar)="usuarioEstado.set(null)">
      @if (usuarioEstado(); as u) {
        <div class="space-y-4">
          <p class="text-[13px] text-ink-600">
            ¿{{ u.activo ? 'Desactivar' : 'Activar' }} la cuenta de <strong>{{ u.nombre }}</strong>?
          </p>

          @if (u.activo) {
            <div>
              <label for="motivo" class="label">Motivo de la desactivación</label>
              <input id="motivo" class="field" [(ngModel)]="motivoEstado" placeholder="Incumplimiento de normas" />
            </div>
            <p class="text-[11px] text-ink-500">
              El usuario no podrá iniciar sesión. Su historial se conserva.
            </p>
          }

          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="usuarioEstado.set(null)">Cancelar</button>
            <button type="button" class="btn-primary" (click)="confirmarEstado()">Confirmar</button>
          </div>
        </div>
      }
    </app-modal>
  `,
})
export class AdminUsuariosPage implements OnInit {
  private readonly admin = inject(AdminService);
  private readonly inventario = inject(InventarioService);
  private readonly notify = inject(NotificationService);

  readonly usuarios = signal<Usuario[]>([]);
  readonly roles = signal<Rol[]>([]);
  readonly sedes = signal<Sede[]>([]);
  readonly cargando = signal(true);
  readonly tabActual = signal('usuarios');

  readonly modalUsuario = signal(false);
  readonly editando = signal<Usuario | null>(null);
  readonly usuarioEstado = signal<Usuario | null>(null);
  readonly guardando = signal(false);

  // ---- Restablecer contraseña ----
  readonly passwordDe = signal<Usuario | null>(null);
  readonly guardandoPassword = signal(false);
  nuevaPassword = '';
  repetirPassword = '';

  // ---- Errores de validación del formulario ----
  readonly errorNombre = signal('');
  readonly errorEmail = signal('');
  readonly errorPassword = signal('');
  readonly errorTelefono = signal('');
  readonly errorPasswordNueva = signal('');
  readonly errorRepetir = signal('');

  motivoEstado = '';

  form: {
    nombre: string;
    email: string;
    password: string;
    telefono: string;
    fotoUrl: string;
    roles: string[];
    sedes: number[];
  } = { nombre: '', email: '', password: '', telefono: '', fotoUrl: '', roles: [], sedes: [] };

  readonly tabs = [
    { valor: 'usuarios', etiqueta: 'Usuarios' },
    { valor: 'roles', etiqueta: 'Roles' },
    { valor: 'sedes', etiqueta: 'Sedes' },
  ];

  ngOnInit(): void {
    this.cargarTab();
  }

  cargarTab(): void {
    const tab = this.tabActual();
    this.cargando.set(true);

    if (tab === 'usuarios') {
      this.admin.usuarios().subscribe({
        next: (data) => {
          this.usuarios.set(data);
          this.cargando.set(false);
        },
        error: () => this.cargando.set(false),
      });
    } else if (tab === 'roles') {
      this.admin.roles().subscribe({
        next: (data) => {
          this.roles.set(data);
          this.cargando.set(false);
        },
        error: () => this.cargando.set(false),
      });
    } else {
      this.admin.sedes().subscribe({
        next: (data) => {
          this.sedes.set(data);
          this.cargando.set(false);
        },
        error: () => this.cargando.set(false),
      });
    }

    if (this.roles().length === 0) {
      this.admin.roles().subscribe((r) => this.roles.set(r));
    }
    if (this.sedes().length === 0) {
      this.inventario.sedes().subscribe((s) => this.sedes.set(s));
    }
  }

  toggleRol(nombre: string, marcado: boolean): void {
    this.form.roles = marcado
      ? [...new Set([...this.form.roles, nombre])]
      : this.form.roles.filter((r) => r !== nombre);
  }

  toggleSede(id: number, marcado: boolean): void {
    this.form.sedes = marcado
      ? [...new Set([...this.form.sedes, id])]
      : this.form.sedes.filter((s) => s !== id);
  }

  abrirCrear(): void {
    this.editando.set(null);
    this.limpiarErrores();
    this.form = { nombre: '', email: '', password: '', telefono: '', fotoUrl: '', roles: [], sedes: [] };
    this.modalUsuario.set(true);
  }

  abrirEditar(u: Usuario): void {
    this.editando.set(u);
    this.limpiarErrores();
    this.form = {
      nombre: u.nombre,
      email: u.email,
      password: '',
      telefono: u.telefono ?? '',
      fotoUrl: u.fotoUrl ?? '',
      roles: u.roles.map((r) => r.nombre),
      sedes: u.sedes.map((s) => s.id),
    };
    this.modalUsuario.set(true);
  }

  private limpiarErrores(): void {
    this.errorNombre.set('');
    this.errorEmail.set('');
    this.errorPassword.set('');
    this.errorTelefono.set('');
  }

  /**
   * Valida los datos del formulario y devuelve true si son correctos.
   *
   * Las reglas replican las anotaciones del backend (`AuthDtos`): si aquí se
   * permite algo que el servidor rechaza, el usuario recibe un error genérico.
   */
  private validarFormulario(): boolean {
    this.limpiarErrores();

    const nombre = this.form.nombre.trim();
    let valido = true;

    if (nombre.length < 3) {
      this.errorNombre.set('El nombre debe tener al menos 3 caracteres.');
      valido = false;
    } else if (nombre.length > 100) {
      this.errorNombre.set('El nombre no puede superar los 100 caracteres.');
      valido = false;
    } else if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]+$/.test(nombre)) {
      this.errorNombre.set('Solo se admiten letras, espacios y guiones.');
      valido = false;
    }

    const telefono = this.form.telefono.trim();
    if (telefono && !/^[+]?[0-9\s()-]{6,30}$/.test(telefono)) {
      this.errorTelefono.set('Teléfono inválido. Usa solo números, por ejemplo 999 888 777.');
      valido = false;
    }

    if (!this.editando()) {
      const email = this.form.email.trim();
      if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(email)) {
        this.errorEmail.set('Ingresa un correo válido, por ejemplo usuario@hotel.com');
        valido = false;
      }

      if (this.form.password.length < 8) {
        this.errorPassword.set('La contraseña debe tener al menos 8 caracteres.');
        valido = false;
      } else if (this.form.password.length > 72) {
        this.errorPassword.set('La contraseña no puede superar los 72 caracteres.');
        valido = false;
      }
    }

    if (this.form.roles.length === 0) {
      this.notify.error('Asigna al menos un rol.');
      valido = false;
    }

    return valido;
  }

  guardarUsuario(): void {
    if (this.guardando()) return;
    if (!this.validarFormulario()) return;

    this.guardando.set(true);
    const existente = this.editando();
    const telefono = this.form.telefono.trim();

    if (existente) {
      this.admin
        .actualizarUsuario(existente.id, {
          nombre: this.form.nombre.trim(),
          telefono: telefono || undefined,
          fotoUrl: this.form.fotoUrl || undefined,
          roles: this.form.roles,
          sedes: this.form.sedes,
        })
        .subscribe({
          next: () => this.exito('Usuario actualizado.'),
          error: (err) => this.fallo(err, 'No se pudo actualizar.'),
        });
    } else {
      const request: CrearUsuarioRequest = {
        nombre: this.form.nombre.trim(),
        email: this.form.email.trim().toLowerCase(),
        password: this.form.password,
        telefono: telefono || undefined,
        roles: this.form.roles,
        sedes: this.form.sedes,
      };

      this.admin.crearUsuario(request).subscribe({
        next: () => this.exito('Usuario creado.'),
        error: (err) => this.fallo(err, 'No se pudo crear el usuario.'),
      });
    }
  }

  // ---- Restablecer contraseña ----

  abrirPassword(): void {
    const u = this.editando();
    if (!u) return;

    this.nuevaPassword = '';
    this.repetirPassword = '';
    this.errorPasswordNueva.set('');
    this.errorRepetir.set('');
    this.passwordDe.set(u);
  }

  cerrarPassword(): void {
    this.passwordDe.set(null);
    this.nuevaPassword = '';
    this.repetirPassword = '';
  }

  guardarPassword(): void {
    const u = this.passwordDe();
    if (!u || this.guardandoPassword()) return;

    this.errorPasswordNueva.set('');
    this.errorRepetir.set('');

    const nueva = this.nuevaPassword;

    if (nueva.length < 8) {
      this.errorPasswordNueva.set('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (nueva.length > 72) {
      this.errorPasswordNueva.set('La contraseña no puede superar los 72 caracteres.');
      return;
    }
    if (nueva !== this.repetirPassword) {
      this.errorRepetir.set('Las contraseñas no coinciden.');
      return;
    }
    if (nueva === 'Hotel2026') {
      this.errorPasswordNueva.set(
        'Esa es la contraseña de demostración: elige una distinta por seguridad.',
      );
      return;
    }

    this.guardandoPassword.set(true);

    this.admin.resetPassword(u.id, nueva).subscribe({
      next: () => {
        this.guardandoPassword.set(false);
        this.cerrarPassword();
        this.notify.exito(`Contraseña de ${u.nombre} actualizada.`);
      },
      error: (err: { error?: { message?: string } }) => {
        this.guardandoPassword.set(false);
        this.errorPasswordNueva.set(
          err?.error?.message ?? 'No se pudo cambiar la contraseña.',
        );
      },
    });
  }

  abrirEstado(u: Usuario): void {
    this.motivoEstado = '';
    this.usuarioEstado.set(u);
  }

  confirmarEstado(): void {
    const u = this.usuarioEstado();
    if (!u) return;

    if (u.activo && !this.motivoEstado.trim()) {
      this.notify.error('Indica el motivo de la desactivación.');
      return;
    }

    this.admin.cambiarEstado(u.id, !u.activo, u.activo ? this.motivoEstado : undefined).subscribe({
      next: () => {
        this.usuarioEstado.set(null);
        this.notify.info(u.activo ? 'Cuenta desactivada.' : 'Cuenta activada.');
        this.cargarTab();
      },
      error: (err: { error?: { message?: string } }) =>
        this.notify.error(err?.error?.message ?? 'No se pudo cambiar el estado.'),
    });
  }

  private exito(mensaje: string): void {
    this.guardando.set(false);
    this.modalUsuario.set(false);
    this.notify.exito(mensaje);
    this.cargarTab();
  }

  private fallo(err: { error?: { message?: string } }, porDefecto: string): void {
    this.guardando.set(false);
    this.notify.error(err?.error?.message ?? porDefecto);
  }
}
