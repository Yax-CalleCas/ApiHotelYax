import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpEvent, HttpEventType, HttpRequest } from '@angular/common/http';
import { Observable, filter, map } from 'rxjs';
import { environment } from '../config/environment';

/** Resultado de subir una imagen. */
export interface ImagenSubida {
  id: number;
  /** Guardar esto en `imagenUrl` del recurso. Ej: /api/imagenes/42 */
  url: string;
  ancho: number;
  alto: number;
  tamano: number;
  contentType: string;
  nombre: string | null;
  yaExistia: boolean;
}

/** Progreso de la subida (0-100) y resultado al terminar. */
export interface ProgresoSubida {
  progreso: number;
  resultado?: ImagenSubida;
}

/**
 * Subida de imágenes del catálogo.
 *
 * El backend redimensiona y comprime, así que se puede enviar la foto tal
 * cual sale del celular sin preocuparse por el peso.
 */
@Injectable({ providedIn: 'root' })
export class ImagenService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  /** URL absoluta para pintar una ruta relativa del backend. */
  urlAbsoluta(relativa: string | null | undefined): string | null {
    if (!relativa) return null;
    if (/^https?:\/\//i.test(relativa)) return relativa;

    // /api/imagenes/42 -> https://host/api/imagenes/42
    const raiz = this.base.replace(/\/api\/?$/, '');
    return `${raiz}${relativa.startsWith('/') ? '' : '/'}${relativa}`;
  }

  /**
   * Sube un archivo informando el avance (0-100).
   *
   * Subir 5 MB con datos móviles tarda: sin barra el usuario cree que se colgó.
   */
  subir(archivo: File): Observable<ProgresoSubida> {
    const datos = new FormData();
    datos.append('archivo', archivo, archivo.name);

    const peticion = new HttpRequest('POST', `${this.base}/imagenes`, datos, {
      reportProgress: true,
    });

    return this.http.request<ImagenSubida>(peticion).pipe(
      filter((evento: HttpEvent<ImagenSubida>) =>
        evento.type === HttpEventType.UploadProgress
        || evento.type === HttpEventType.Response),
      map((evento) => {
        if (evento.type === HttpEventType.Response) {
          return { progreso: 100, resultado: evento.body ?? undefined };
        }

        const avance = evento as { loaded: number; total?: number };
        const total = avance.total || archivo.size || 1;
        return { progreso: Math.round((avance.loaded / total) * 100) };
      }),
    );
  }

  borrar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/imagenes/${id}`);
  }
}
