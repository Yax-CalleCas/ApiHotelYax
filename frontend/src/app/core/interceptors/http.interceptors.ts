import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';
import { ApiError } from '../models/api.models';

/** Adjunta el JWT y el correlationId a cada peticion. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();

  const headers: Record<string, string> = {
    'X-Correlation-Id': crypto.randomUUID(),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return next(req.clone({ setHeaders: headers }));
};

/**
 * Manejo centralizado de errores:
 *  - 401: cierra sesión (salvo en el propio login).
 *  - 403 / 409 / 429: muestra el mensaje del backend.
 *  - 0: backend caído.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const notify = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const esAuth = req.url.includes('/auth/login') || req.url.includes('/auth/register');

      // Un 401 en una petición que NO llevaba token no es una sesión expirada:
      // es un visitante anónimo pidiendo algo que requiere cuenta. Antes se
      // mostraba "Tu sesión expiró" a quien nunca inició sesión.
      const llevabaToken = req.headers.has('Authorization');

      // Endpoints públicos que pueden devolver 401/403 sin que el usuario
      // haya hecho nada malo: no deben generar ningún aviso.
      const esPublico = ES_PUBLICO.test(req.url);

      if (error.status === 401 && !esAuth) {
        const teniaSesion = auth.autenticado();

        if (llevabaToken && !esPublico) {
          notify.error('Tu sesión expiró. Inicia sesión nuevamente.');
        }

        // Solo se limpia y redirige si realmente había sesión: para un
        // visitante anónimo, cerrar sesión le sacaría de la página actual.
        if (teniaSesion) {
          auth.cerrarSesion();
        }
      } else if (error.status === 403 && !esAuth) {
        // Silencioso si es público o si no hay sesión: no hay a quién avisar.
        if (llevabaToken && !esPublico) {
          notify.error('No tienes permisos para esta acción.');
        }
      } else if (error.status === 0) {
        notify.error('No se pudo conectar con el servidor. Verifica que el backend esté activo.');
      } else if (!esAuth && !esPublico) {
        notify.error(extraerMensaje(error));
      }

      return throwError(() => error);
    }),
  );
};

/**
 * Rutas que se consumen sin sesión (catálogo, portada, imágenes, reseñas).
 * Un fallo aquí se gestiona en el componente con su propio estado vacío.
 */
const ES_PUBLICO =
  /\/(sedes|categorias|disponibilidad|resenas|imagenes)(\/|\?|$)/;


function extraerMensaje(error: HttpErrorResponse): string {
  const body = error.error as ApiError | null;

  if (body?.fieldErrors && Object.keys(body.fieldErrors).length > 0) {
    return Object.values(body.fieldErrors)[0];
  }
  return body?.message ?? 'Ocurrio un error inesperado.';
}
