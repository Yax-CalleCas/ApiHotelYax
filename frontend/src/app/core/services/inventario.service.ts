import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../config/environment';
import {
  ActualizarHabitacionRequest,
  CambiarEstadoHabitacionRequest,
  CategoriaHabitacion,
  CrearCategoriaRequest,
  CrearHabitacionRequest,
  CrearTarifaRequest,
  CrearTemporadaRequest,
  Disponibilidad,
  Habitacion,
  HabitacionEstadoLog,
  ListaHabitaciones,
  Piso,
  Tarifa,
  Temporada,
} from '../models/api.models';

/** Inventario: sedes, pisos, categorias, habitaciones, temporadas y tarifas. */
@Injectable({ providedIn: 'root' })
export class InventarioService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  // ---- Publico ----

  sedes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/sedes`);
  }

  categorias(sedeId: number): Observable<CategoriaHabitacion[]> {
    return this.http.get<CategoriaHabitacion[]>(`${this.base}/categorias`, {
      params: new HttpParams().set('sedeId', sedeId),
    });
  }

  disponibilidad(sedeId: number, checkIn: string, checkOut: string): Observable<Disponibilidad[]> {
    const params = new HttpParams()
      .set('sedeId', sedeId)
      .set('checkIn', checkIn)
      .set('checkOut', checkOut);
    return this.http.get<Disponibilidad[]>(`${this.base}/disponibilidad`, { params });
  }

  // ---- Pisos ----

  pisos(sedeId: number): Observable<Piso[]> {
    return this.http.get<Piso[]>(`${this.base}/pisos`, {
      params: new HttpParams().set('sedeId', sedeId),
    });
  }

  crearPiso(request: { sedeId: number; numero: number; nombre?: string }): Observable<Piso> {
    return this.http.post<Piso>(`${this.base}/pisos`, request);
  }

  actualizarPiso(id: number, request: { sedeId: number; numero: number; nombre?: string }): Observable<Piso> {
    return this.http.put<Piso>(`${this.base}/pisos/${id}`, request);
  }

  eliminarPiso(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/pisos/${id}`);
  }

  // ---- Categorias ----

  crearCategoria(request: CrearCategoriaRequest): Observable<CategoriaHabitacion> {
    return this.http.post<CategoriaHabitacion>(`${this.base}/categorias`, request);
  }

  actualizarCategoria(id: number, request: CrearCategoriaRequest): Observable<CategoriaHabitacion> {
    return this.http.put<CategoriaHabitacion>(`${this.base}/categorias/${id}`, request);
  }

  eliminarCategoria(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/categorias/${id}`);
  }

  // ---- Habitaciones ----

  habitaciones(sedeId: number, estado?: string): Observable<ListaHabitaciones> {
    let params = new HttpParams().set('sedeId', sedeId);
    if (estado) {
      params = params.set('estado', estado);
    }
    return this.http.get<ListaHabitaciones>(`${this.base}/habitaciones`, { params });
  }

  habitacion(id: number): Observable<Habitacion> {
    return this.http.get<Habitacion>(`${this.base}/habitaciones/${id}`);
  }

  crearHabitacion(request: CrearHabitacionRequest): Observable<Habitacion> {
    return this.http.post<Habitacion>(`${this.base}/habitaciones`, request);
  }

  actualizarHabitacion(id: number, request: ActualizarHabitacionRequest): Observable<Habitacion> {
    return this.http.put<Habitacion>(`${this.base}/habitaciones/${id}`, request);
  }

  cambiarEstadoHabitacion(id: number, request: CambiarEstadoHabitacionRequest): Observable<Habitacion> {
    return this.http.patch<Habitacion>(`${this.base}/habitaciones/${id}/estado`, request);
  }

  historialHabitacion(id: number): Observable<HabitacionEstadoLog[]> {
    return this.http.get<HabitacionEstadoLog[]>(`${this.base}/habitaciones/${id}/historial`);
  }

  // ---- Temporadas y tarifas ----

  temporadas(sedeId: number): Observable<Temporada[]> {
    return this.http.get<Temporada[]>(`${this.base}/temporadas`, {
      params: new HttpParams().set('sedeId', sedeId),
    });
  }

  crearTemporada(request: CrearTemporadaRequest): Observable<Temporada> {
    return this.http.post<Temporada>(`${this.base}/temporadas`, request);
  }

  tarifas(categoriaId: number): Observable<Tarifa[]> {
    return this.http.get<Tarifa[]>(`${this.base}/tarifas`, {
      params: new HttpParams().set('categoriaId', categoriaId),
    });
  }

  crearTarifa(request: CrearTarifaRequest): Observable<Tarifa> {
    return this.http.post<Tarifa>(`${this.base}/tarifas`, request);
  }
}
