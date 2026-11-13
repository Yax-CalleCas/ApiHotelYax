import { Routes } from '@angular/router';
import { authGuard, guestGuard, roleGuard } from './core/guards/auth.guards';

/**
 * Rutas de la aplicación hotelera.
 *
 * Cobertura completa del backend: público, cliente, recepción,
 * housekeeping y administración.
 */
export const routes: Routes = [
  // ============ PANEL DE ADMINISTRACIÓN ============
  {
    path: 'admin',
    loadComponent: () =>
      import('./layout/admin-layout.component').then((m) => m.AdminLayoutComponent),
    canActivate: [roleGuard],
    data: { roles: ['ADMIN', 'GERENTE', 'RECEPCIONISTA', 'HOUSEKEEPING'] },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/admin/admin-dashboard.page').then((m) => m.AdminDashboardPage),
        title: 'Dashboard · Hotel PMS',
      },
      {
        path: 'habitaciones',
        loadComponent: () =>
          import('./features/admin/admin-habitaciones.page').then((m) => m.AdminHabitacionesPage),
        title: 'Habitaciones · Hotel PMS',
      },
      {
        path: 'estructura',
        loadComponent: () =>
          import('./features/admin/admin-estructura.page').then((m) => m.AdminEstructuraPage),
        canActivate: [roleGuard],
        data: { roles: ['ADMIN'] },
        title: 'Estructura · Hotel PMS',
      },
      {
        path: 'tarifas',
        loadComponent: () =>
          import('./features/admin/admin-tarifas.page').then((m) => m.AdminTarifasPage),
        canActivate: [roleGuard],
        data: { roles: ['ADMIN', 'GERENTE'] },
        title: 'Tarifas · Hotel PMS',
      },
      {
        path: 'reservas',
        loadComponent: () =>
          import('./features/admin/admin-reservas.page').then((m) => m.AdminReservasPage),
        title: 'Reservas · Hotel PMS',
      },
      {
        path: 'pagos',
        loadComponent: () =>
          import('./features/admin/admin-pagos.page').then((m) => m.AdminPagosPage),
        canActivate: [roleGuard],
        data: { roles: ['ADMIN', 'GERENTE', 'RECEPCIONISTA'] },
        title: 'Pagos · Hotel PMS',
      },
      {
        path: 'tareas',
        loadComponent: () =>
          import('./features/admin/admin-tareas.page').then((m) => m.AdminTareasPage),
        title: 'Housekeeping · Hotel PMS',
      },
      {
        path: 'reportes',
        loadComponent: () =>
          import('./features/admin/admin-reportes.page').then((m) => m.AdminReportesPage),
        canActivate: [roleGuard],
        data: { roles: ['ADMIN', 'GERENTE'] },
        title: 'Reportes · Hotel PMS',
      },
      {
        path: 'usuarios',
        loadComponent: () =>
          import('./features/admin/admin-usuarios.page').then((m) => m.AdminUsuariosPage),
        canActivate: [roleGuard],
        data: { roles: ['ADMIN'] },
        title: 'Usuarios · Hotel PMS',
      },
    ],
  },

  // ============ AUTENTICACIÓN ============
  // Fuera del layout público: el login tiene su propia pantalla y no debe
  // mostrar el navbar del sitio (antes salía duplicado).
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login.page').then((m) => m.LoginPage),
    canActivate: [guestGuard],
    title: 'Iniciar sesión · Hotel PMS',
  },
  {
    path: 'auth/registro',
    loadComponent: () => import('./features/auth/registro.page').then((m) => m.RegistroPage),
    canActivate: [guestGuard],
    title: 'Crear cuenta · Hotel PMS',
  },

  // ============ SITIO PÚBLICO ============
  {
    path: '',
    loadComponent: () => import('./layout/shell.component').then((m) => m.ShellComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home.page').then((m) => m.HomePage),
        title: 'Hotel PMS · Reserva directa',
      },
      {
        path: 'reservas',
        loadComponent: () =>
          import('./features/reservas/mis-reservas.page').then((m) => m.MisReservasPage),
        canActivate: [authGuard],
        title: 'Mis reservas · Hotel PMS',
      },
      {
        path: 'reservas/:id',
        loadComponent: () =>
          import('./features/reservas/reserva-detalle.page').then((m) => m.ReservaDetallePage),
        canActivate: [authGuard],
        title: 'Detalle de reserva · Hotel PMS',
      },
      {
        path: 'buscar-reserva',
        loadComponent: () =>
          import('./features/reservas/buscar-reserva.page').then((m) => m.BuscarReservaPage),
        canActivate: [authGuard],
        title: 'Buscar reserva · Hotel PMS',
      },
      {
        path: 'perfil',
        loadComponent: () =>
          import('./features/cuenta/perfil.page').then((m) => m.PerfilPage),
        canActivate: [authGuard],
        title: 'Mi perfil · Hotel PMS',
      },
      {
        path: 'notificaciones',
        loadComponent: () =>
          import('./features/cuenta/notificaciones.page').then((m) => m.NotificacionesPage),
        canActivate: [authGuard],
        title: 'Notificaciones · Hotel PMS',
      },
    ],
  },

  { path: '**', redirectTo: '' },
];
