import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../config/environment';
import { AuthResponse, LoginRequest, RegisterRequest, Usuario } from '../models/api.models';

/**
 * Estado de sesion basado en Signals.
 *
 * Los permisos se calculan desde el JWT decodificado y se usan en los guards
 * y en las plantillas para ocultar acciones no autorizadas.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _usuario = signal<Usuario | null>(this.leerUsuarioGuardado());
  private readonly _token = signal<string | null>(localStorage.getItem(environment.tokenKey));

  readonly usuario = this._usuario.asReadonly();
  readonly autenticado = computed(() => this._usuario() !== null && this._token() !== null);

  readonly roles = computed<string[]>(() =>
    (this._usuario()?.roles ?? []).map((r) => r.nombre.toUpperCase()),
  );

  readonly permisos = computed<string[]>(() => this._usuario()?.permisos ?? []);

  readonly esAdmin = computed(() => this.roles().includes('ADMIN'));
  readonly esGerente = computed(() => this.roles().includes('GERENTE'));
  readonly esRecepcionista = computed(() => this.roles().includes('RECEPCIONISTA'));
  readonly esHousekeeping = computed(() => this.roles().includes('HOUSEKEEPING'));
  readonly esCliente = computed(
    () =>
      this.roles().includes('CLIENTE') &&
      !this.esAdmin() &&
      !this.esRecepcionista() &&
      !this.esGerente(),
  );

  /** Puede operar el panel de recepcion (admin, gerente o recepcionista). */
  readonly puedeOperar = computed(
    () => this.esAdmin() || this.esGerente() || this.esRecepcionista(),
  );

  readonly nombreCorto = computed(() => {
    const nombre = this._usuario()?.nombre ?? '';
    return nombre.split(' ')[0] || '';
  });

  readonly sedePrincipal = computed(() => this._usuario()?.sedes?.[0] ?? null);

  readonly iniciales = computed(() => {
    const nombre = this._usuario()?.nombre ?? '?';
    return nombre
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p.charAt(0).toUpperCase())
      .join('');
  });

  tienePermiso(codigo: string): boolean {
    return this.permisos().includes(codigo);
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${environment.apiUrl}/auth/login`, request)
      .pipe(tap((respuesta) => this.guardarSesion(respuesta)));
  }

  registrar(request: RegisterRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${environment.apiUrl}/auth/register`, request)
      .pipe(tap((respuesta) => this.guardarSesion(respuesta)));
  }

  refrescarPerfil(): Observable<Usuario> {
    return this.http
      .get<Usuario>(`${environment.apiUrl}/auth/me`)
      .pipe(tap((usuario) => this.actualizarUsuario(usuario)));
  }

  token(): string | null {
    return this._token();
  }

  cerrarSesion(): void {
    localStorage.removeItem(environment.tokenKey);
    localStorage.removeItem(environment.userKey);
    this._token.set(null);
    this._usuario.set(null);
    void this.router.navigate(['/']);
  }

  private guardarSesion(respuesta: AuthResponse): void {
    localStorage.setItem(environment.tokenKey, respuesta.accessToken);
    this._token.set(respuesta.accessToken);
    this.actualizarUsuario(respuesta.usuario);
  }

  private actualizarUsuario(usuario: Usuario): void {
    localStorage.setItem(environment.userKey, JSON.stringify(usuario));
    this._usuario.set(usuario);
  }

  private leerUsuarioGuardado(): Usuario | null {
    const raw = localStorage.getItem(environment.userKey);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as Usuario;
    } catch {
      localStorage.removeItem(environment.userKey);
      return null;
    }
  }
}
