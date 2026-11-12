import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/** Requiere sesion iniciada. */
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.autenticado()) {
    return true;
  }

  // Se conserva la ruta pedida para volver a ella tras el login; sin esto el
  // usuario aterrizaba siempre en el inicio y perdía el enlace que abrió.
  return router.createUrlTree(['/auth/login'], {
    queryParams: { redirect: state.url, expirado: 1 },
  });
};

/**
 * Solo admite rutas internas.
 *
 * `?redirect=` viene de la URL y es manipulable: sin esta comprobación,
 * `?redirect=https://sitio-falso.com` convertiría el login en un trampolín
 * de phishing tras autenticarse.
 */
export function redirectSeguro(valor: string | null): string | null {
  if (!valor) return null;
  const limpio = valor.trim();
  // Se exige ruta absoluta interna y se descarta `//host` (protocol-relative).
  if (!limpio.startsWith('/') || limpio.startsWith('//')) return null;
  if (limpio.startsWith('/auth/login') || limpio.startsWith('/auth/registro')) return null;
  return limpio;
}

/** Solo para invitados (login/registro). */
export const guestGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.autenticado()) {
    return true;
  }

  // Ya hay sesión: si venía de un enlace profundo, se le lleva ahí.
  const redirect = redirectSeguro(state.root.queryParamMap.get('redirect'));
  return router.createUrlTree([redirect ?? '/']);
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
