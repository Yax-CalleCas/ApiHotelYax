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

/** CRUD de usuarios, roles y sedes (solo ADMIN). */
@Component({
  selector: 'app-admin-usuarios',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule, RolPipe, FechaPipe, ModalComponent],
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
                          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-900">
                            {{ u.nombre.charAt(0).toUpperCase() }}
                          </span>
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
        <div>
          <label for="nombre" class="label">Nombre completo</label>
          <input id="nombre" class="field" [(ngModel)]="form.nombre" />
        </div>

        @if (!editando()) {
          <div>
            <label for="email" class="label">Correo</label>
            <input id="email" type="email" class="field" [(ngModel)]="form.email" />
          </div>
          <div>
            <label for="password" class="label">Contraseña inicial</label>
            <input id="password" type="password" class="field" [(ngModel)]="form.password" />
          </div>
        }

        <div>
          <label for="telefono" class="label">Teléfono</label>
          <input id="telefono" class="field" [(ngModel)]="form.telefono" />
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

  motivoEstado = '';

  form: {
    nombre: string;
    email: string;
    password: string;
    telefono: string;
    roles: string[];
    sedes: number[];
  } = { nombre: '', email: '', password: '', telefono: '', roles: [], sedes: [] };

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
    this.form = { nombre: '', email: '', password: '', telefono: '', roles: [], sedes: [] };
    this.modalUsuario.set(true);
  }

  abrirEditar(u: Usuario): void {
    this.editando.set(u);
    this.form = {
      nombre: u.nombre,
      email: u.email,
      password: '',
      telefono: u.telefono ?? '',
      roles: u.roles.map((r) => r.nombre),
      sedes: u.sedes.map((s) => s.id),
    };
    this.modalUsuario.set(true);
  }

  guardarUsuario(): void {
    if (this.guardando()) return;

    if (!this.form.nombre.trim()) {
      this.notify.error('El nombre es obligatorio.');
      return;
    }
    if (this.form.roles.length === 0) {
      this.notify.error('Asigna al menos un rol.');
      return;
    }

    this.guardando.set(true);
    const existente = this.editando();

    if (existente) {
      this.admin
        .actualizarUsuario(existente.id, {
          nombre: this.form.nombre.trim(),
          telefono: this.form.telefono || undefined,
          roles: this.form.roles,
          sedes: this.form.sedes,
        })
        .subscribe({
          next: () => this.exito('Usuario actualizado.'),
          error: (err) => this.fallo(err, 'No se pudo actualizar.'),
        });
    } else {
      if (!this.form.email.trim() || this.form.password.length < 8) {
        this.guardando.set(false);
        this.notify.error('Correo válido y contraseña de al menos 8 caracteres.');
        return;
      }

      const request: CrearUsuarioRequest = {
        nombre: this.form.nombre.trim(),
        email: this.form.email.trim(),
        password: this.form.password,
        telefono: this.form.telefono || undefined,
        roles: this.form.roles,
        sedes: this.form.sedes,
      };

      this.admin.crearUsuario(request).subscribe({
        next: () => this.exito('Usuario creado.'),
        error: (err) => this.fallo(err, 'No se pudo crear el usuario.'),
      });
    }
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
