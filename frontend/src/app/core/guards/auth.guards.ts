import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/** Requiere sesion iniciada. */
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.autenticado()) {
    return true;
  }
  return router.createUrlTree(['/auth/login']);
};

/** Solo para invitados (login/registro). */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.autenticado() ? router.createUrlTree(['/']) : true;
};

/** Requiere uno de los roles indicados en la ruta. */
export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const permitidos = (route.data['roles'] as string[] | undefined) ?? [];
  const roles = auth.roles();

  if (permitidos.length === 0 || permitidos.some((r) => roles.includes(r))) {
    return true;
  }
  return router.createUrlTree(['/']);
};
