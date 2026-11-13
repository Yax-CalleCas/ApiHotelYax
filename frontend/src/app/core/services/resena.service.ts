import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../config/environment';

/** Reseña publicada. */
export interface Resena {
  id: number;
  autor: string;
  estrellas: number;
  comentario: string | null;
  sedeNombre: string | null;
  creadoEn: string | null;
  reservaCodigo: string | null;
}

/** Resumen para la portada. */
export interface ResumenResenas {
  promedio: number;
  total: number;
  recientes: Resena[];
}

/** Estado de la reseña de una reserva concreta. */
export interface EstadoResena {
  puedeOpinar: boolean;
  motivo: string | null;
  resena: Resena | null;
}

/** Calificaciones de huéspedes. */
@Injectable({ providedIn: 'root' })
export class ResenaService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  /** Portada: media y últimas reseñas. No requiere sesión. */
  resumen(sedeId?: number, limite = 6): Observable<ResumenResenas> {
    let params = new HttpParams().set('limite', limite);
    if (sedeId) params = params.set('sedeId', sedeId);
    return this.http.get<ResumenResenas>(`${this.base}/resenas`, { params });
  }

  estadoDeReserva(reservaId: number): Observable<EstadoResena> {
    return this.http.get<EstadoResena>(`${this.base}/reservas/${reservaId}/resena`);
  }

  crear(reservaId: number, estrellas: number, comentario: string | null): Observable<Resena> {
    return this.http.post<Resena>(`${this.base}/reservas/${reservaId}/resena`, {
      estrellas,
      comentario,
    });
  }

  mias(): Observable<Resena[]> {
    return this.http.get<Resena[]>(`${this.base}/resenas/mias`);
  }

  /** Moderación (ADMIN): ocultar o republicar. */
  cambiarVisibilidad(id: number, visible: boolean): Observable<void> {
    return this.http.patch<void>(
      `${this.base}/resenas/${id}/visibilidad?visible=${visible}`,
      {},
    );
  }
}
