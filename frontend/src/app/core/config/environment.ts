/**
 * Configuracion de entorno.
 * En produccion se reemplaza apiUrl por el dominio real del backend.
 */
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8082/api',
  tokenKey: 'hotel_token',
  userKey: 'hotel_user',
} as const;
