import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../config/environment';
import {
  BloqueoCuenta,
  CrearRolRequest,
  CrearSedeRequest,
  CrearUsuarioRequest,
  ActualizarUsuarioRequest,
  Dashboard,
  IngresoPorCategoria,
  IngresoPorConcepto,
  Kpi,
  Notificacion,
  ReporteOcupacion,
  Rol,
  Sede,
  TareaLimpieza,
  Usuario,
} from '../models/api.models';

/** Panel de administracion: usuarios, roles, sedes y bloqueos. */
@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/admin`;

  usuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.base}/usuarios`);
  }

  usuario(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.base}/usuarios/${id}`);
  }

  crearUsuario(request: CrearUsuarioRequest): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.base}/usuarios`, request);
  }

  actualizarUsuario(id: number, request: ActualizarUsuarioRequest): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.base}/usuarios/${id}`, request);
  }

  cambiarEstado(id: number, activo: boolean, motivo?: string): Observable<Usuario> {
    return this.http.patch<Usuario>(`${this.base}/usuarios/${id}/estado`, { activo, motivo });
  }

  resetPassword(id: number, password: string): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.base}/usuarios/${id}/reset-password`, { password });
  }

  estadoBloqueo(id: number): Observable<BloqueoCuenta> {
    return this.http.get<BloqueoCuenta>(`${this.base}/usuarios/${id}/bloqueo`);
  }

  desbloquear(id: number): Observable<void> {
    return this.http.post<void>(`${this.base}/usuarios/${id}/desbloquear`, null);
  }

  roles(): Observable<Rol[]> {
    return this.http.get<Rol[]>(`${this.base}/roles`);
  }

  permisos(): Observable<string[]> {
    return this.http.get<string[]>(`${this.base}/permisos`);
  }

  crearRol(request: CrearRolRequest): Observable<Rol> {
    return this.http.post<Rol>(`${this.base}/roles`, request);
  }

  actualizarRol(id: number, request: CrearRolRequest): Observable<Rol> {
    return this.http.put<Rol>(`${this.base}/roles/${id}`, request);
  }

  eliminarRol(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/roles/${id}`);
  }

  sedes(): Observable<Sede[]> {
    return this.http.get<Sede[]>(`${this.base}/sedes`);
  }

  crearSede(request: CrearSedeRequest): Observable<Sede> {
    return this.http.post<Sede>(`${this.base}/sedes`, request);
  }

  actualizarSede(id: number, request: CrearSedeRequest): Observable<Sede> {
    return this.http.put<Sede>(`${this.base}/sedes/${id}`, request);
  }

  desactivarSede(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/sedes/${id}`);
  }
}

/** Reportes y estadisticas. */
@Injectable({ providedIn: 'root' })
export class ReporteService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/reportes`;

  dashboard(sedeId?: number): Observable<Dashboard> {
    let params = new HttpParams();
    if (sedeId) params = params.set('sedeId', sedeId);
    return this.http.get<Dashboard>(`${this.base}/dashboard`, { params });
  }

  kpis(sedeId: number, desde: string, hasta: string): Observable<Kpi> {
    const params = new HttpParams().set('sedeId', sedeId).set('desde', desde).set('hasta', hasta);
    return this.http.get<Kpi>(`${this.base}/kpis`, { params });
  }

  ocupacion(sedeId: number, desde: string, hasta: string): Observable<ReporteOcupacion> {
    const params = new HttpParams().set('sedeId', sedeId).set('desde', desde).set('hasta', hasta);
    return this.http.get<ReporteOcupacion>(`${this.base}/ocupacion`, { params });
  }

  ingresosPorCategoria(sedeId: number, desde: string, hasta: string): Observable<IngresoPorCategoria[]> {
    const params = new HttpParams().set('sedeId', sedeId).set('desde', desde).set('hasta', hasta);
    return this.http.get<IngresoPorCategoria[]>(`${this.base}/ingresos/categoria`, { params });
  }

  ingresosPorConcepto(sedeId: number, desde: string, hasta: string): Observable<IngresoPorConcepto[]> {
    const params = new HttpParams().set('sedeId', sedeId).set('desde', desde).set('hasta', hasta);
    return this.http.get<IngresoPorConcepto[]>(`${this.base}/ingresos/concepto`, { params });
  }
}

/** Housekeeping y notificaciones. */
@Injectable({ providedIn: 'root' })
export class OperacionesService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  tareas(estado?: string): Observable<TareaLimpieza[]> {
    let params = new HttpParams();
    if (estado) params = params.set('estado', estado);
    return this.http.get<TareaLimpieza[]>(`${this.base}/housekeeping/tareas`, { params });
  }

  todasLasTareas(): Observable<TareaLimpieza[]> {
    return this.http.get<TareaLimpieza[]>(`${this.base}/housekeeping/tareas/todas`);
  }

  crearTarea(request: {
    habitacionId: number;
    tipo: string;
    prioridad?: string;
    asignadaA?: number;
    observaciones?: string;
  }): Observable<TareaLimpieza> {
    return this.http.post<TareaLimpieza>(`${this.base}/housekeeping/tareas`, request);
  }

  actualizarTarea(id: number, estado: string, observaciones?: string): Observable<TareaLimpieza> {
    return this.http.patch<TareaLimpieza>(`${this.base}/housekeeping/tareas/${id}`, {
      estado,
      observaciones,
    });
  }

  reportarIncidencia(request: {
    habitacionId: number;
    descripcion: string;
    prioridad?: string;
  }): Observable<any> {
    return this.http.post(`${this.base}/housekeeping/incidencias`, request);
  }

  notificaciones(): Observable<Notificacion[]> {
    return this.http.get<Notificacion[]>(`${this.base}/notificaciones`);
  }

  noLeidas(): Observable<{ cantidad: number }> {
    return this.http.get<{ cantidad: number }>(`${this.base}/notificaciones/no-leidas`);
  }

  marcarLeida(id: number): Observable<void> {
    return this.http.post<void>(`${this.base}/notificaciones/${id}/leer`, null);
  }
}
