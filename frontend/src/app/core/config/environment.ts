/**
 * Configuracion de entorno.
 *
 * En produccion (Render) el frontend se sirve como sitio estatico y apunta
 * al backend desplegado. Para desarrollo local, cambiar a:
 *   apiUrl: 'http://localhost:8082/api'
 */
export const environment = {
  production: true,
  apiUrl: 'https://hotel-pms-api-1som.onrender.com/api',
  tokenKey: 'hotel_token',
  userKey: 'hotel_user',
} as const;
