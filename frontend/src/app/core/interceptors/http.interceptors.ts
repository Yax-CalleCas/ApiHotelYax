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
 *  - 401: cierra sesion (salvo en el propio login).
 *  - 403 / 409 / 429: muestra el mensaje del backend.
 *  - 0: backend caido.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const notify = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const esAuth = req.url.includes('/auth/login') || req.url.includes('/auth/register');

      if (error.status === 401 && !esAuth) {
        notify.error('Tu sesion expiro. Inicia sesion nuevamente.');
        auth.cerrarSesion();
      } else if (error.status === 403 && !esAuth) {
        notify.error('No tienes permisos para esta accion.');
      } else if (error.status === 0) {
        notify.error('No se pudo conectar con el servidor. Verifica que el backend este activo.');
      } else if (!esAuth) {
        notify.error(extraerMensaje(error));
      }

      return throwError(() => error);
    }),
  );
};

function extraerMensaje(error: HttpErrorResponse): string {
  const body = error.error as ApiError | null;

  if (body?.fieldErrors && Object.keys(body.fieldErrors).length > 0) {
    return Object.values(body.fieldErrors)[0];
  }
  return body?.message ?? 'Ocurrio un error inesperado.';
}
