import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
  Router,
  RouterOutlet,
  bootstrapApplication,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling
} from "./chunk-DJ6P6BD5.js";
import {
  NotificationService
} from "./chunk-FN6B43VB.js";
import {
  Component,
  catchError,
  inject,
  provideHttpClient,
  setClassMetadata,
  throwError,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement
} from "./chunk-JB7QPBK4.js";

// src/app/core/guards/auth.guards.ts
var authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.autenticado()) {
    return true;
  }
  return router.createUrlTree(["/auth/login"]);
};
var guestGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.autenticado() ? router.createUrlTree(["/"]) : true;
};
var roleGuard = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const permitidos = route.data["roles"] ?? [];
  const roles = auth.roles();
  if (permitidos.length === 0 || permitidos.some((r) => roles.includes(r))) {
    return true;
  }
  return router.createUrlTree(["/"]);
};

// src/app/app.routes.ts
var routes = [
  // ============ PANEL DE ADMINISTRACIÓN ============
  {
    path: "admin",
    loadComponent: () => import("./chunk-D4CVM6US.js").then((m) => m.AdminLayoutComponent),
    canActivate: [roleGuard],
    data: { roles: ["ADMIN", "GERENTE", "RECEPCIONISTA", "HOUSEKEEPING"] },
    children: [
      {
        path: "",
        loadComponent: () => import("./chunk-MXSNMYKA.js").then((m) => m.AdminDashboardPage),
        title: "Dashboard \xB7 Hotel PMS"
      },
      {
        path: "habitaciones",
        loadComponent: () => import("./chunk-J2FEOHPD.js").then((m) => m.AdminHabitacionesPage),
        title: "Habitaciones \xB7 Hotel PMS"
      },
      {
        path: "estructura",
        loadComponent: () => import("./chunk-5TA7BVXM.js").then((m) => m.AdminEstructuraPage),
        canActivate: [roleGuard],
        data: { roles: ["ADMIN"] },
        title: "Estructura \xB7 Hotel PMS"
      },
      {
        path: "tarifas",
        loadComponent: () => import("./chunk-J573RYZJ.js").then((m) => m.AdminTarifasPage),
        canActivate: [roleGuard],
        data: { roles: ["ADMIN", "GERENTE"] },
        title: "Tarifas \xB7 Hotel PMS"
      },
      {
        path: "reservas",
        loadComponent: () => import("./chunk-JOKDRKVK.js").then((m) => m.AdminReservasPage),
        title: "Reservas \xB7 Hotel PMS"
      },
      {
        path: "pagos",
        loadComponent: () => import("./chunk-NDXGLQNA.js").then((m) => m.AdminPagosPage),
        canActivate: [roleGuard],
        data: { roles: ["ADMIN", "GERENTE", "RECEPCIONISTA"] },
        title: "Pagos \xB7 Hotel PMS"
      },
      {
        path: "tareas",
        loadComponent: () => import("./chunk-XFLDYNX2.js").then((m) => m.AdminTareasPage),
        title: "Housekeeping \xB7 Hotel PMS"
      },
      {
        path: "reportes",
        loadComponent: () => import("./chunk-OL5DHWPT.js").then((m) => m.AdminReportesPage),
        canActivate: [roleGuard],
        data: { roles: ["ADMIN", "GERENTE"] },
        title: "Reportes \xB7 Hotel PMS"
      },
      {
        path: "usuarios",
        loadComponent: () => import("./chunk-ESAORCBS.js").then((m) => m.AdminUsuariosPage),
        canActivate: [roleGuard],
        data: { roles: ["ADMIN"] },
        title: "Usuarios \xB7 Hotel PMS"
      }
    ]
  },
  // ============ SITIO PÚBLICO + ÁREA CLIENTE ============
  {
    path: "",
    loadComponent: () => import("./chunk-J5AH4JSM.js").then((m) => m.ShellComponent),
    children: [
      {
        path: "",
        loadComponent: () => import("./chunk-APVP4GHR.js").then((m) => m.HomePage),
        title: "Hotel PMS \xB7 Reserva directa"
      },
      {
        path: "auth/login",
        loadComponent: () => import("./chunk-TLJLZ3GX.js").then((m) => m.LoginPage),
        canActivate: [guestGuard],
        title: "Iniciar sesi\xF3n \xB7 Hotel PMS"
      },
      {
        path: "auth/registro",
        loadComponent: () => import("./chunk-UEM3ETKO.js").then((m) => m.RegistroPage),
        canActivate: [guestGuard],
        title: "Crear cuenta \xB7 Hotel PMS"
      },
      {
        path: "reservas",
        loadComponent: () => import("./chunk-OA3AJWTO.js").then((m) => m.MisReservasPage),
        canActivate: [authGuard],
        title: "Mis reservas \xB7 Hotel PMS"
      },
      {
        path: "reservas/:id",
        loadComponent: () => import("./chunk-NGMSJZND.js").then((m) => m.ReservaDetallePage),
        canActivate: [authGuard],
        title: "Detalle de reserva \xB7 Hotel PMS"
      },
      {
        path: "buscar-reserva",
        loadComponent: () => import("./chunk-O3RBX2JT.js").then((m) => m.BuscarReservaPage),
        canActivate: [authGuard],
        title: "Buscar reserva \xB7 Hotel PMS"
      },
      {
        path: "perfil",
        loadComponent: () => import("./chunk-WB7JL4IO.js").then((m) => m.PerfilPage),
        canActivate: [authGuard],
        title: "Mi perfil \xB7 Hotel PMS"
      },
      {
        path: "notificaciones",
        loadComponent: () => import("./chunk-77U7UZUO.js").then((m) => m.NotificacionesPage),
        canActivate: [authGuard],
        title: "Notificaciones \xB7 Hotel PMS"
      }
    ]
  },
  { path: "**", redirectTo: "" }
];

// src/app/core/interceptors/http.interceptors.ts
var authInterceptor = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();
  const headers = {
    "X-Correlation-Id": crypto.randomUUID()
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return next(req.clone({ setHeaders: headers }));
};
var errorInterceptor = (req, next) => {
  const auth = inject(AuthService);
  const notify = inject(NotificationService);
  return next(req).pipe(
    catchError((error) => {
      const esAuth = req.url.includes("/auth/login") || req.url.includes("/auth/register");
      if (error.status === 401 && !esAuth) {
        notify.error("Tu sesion expiro. Inicia sesion nuevamente.");
        auth.cerrarSesion();
      } else if (error.status === 403 && !esAuth) {
        notify.error("No tienes permisos para esta accion.");
      } else if (error.status === 0) {
        notify.error("No se pudo conectar con el servidor. Verifica que el backend este activo.");
      } else if (!esAuth) {
        notify.error(extraerMensaje(error));
      }
      return throwError(() => error);
    })
  );
};
function extraerMensaje(error) {
  const body = error.error;
  if (body?.fieldErrors && Object.keys(body.fieldErrors).length > 0) {
    return Object.values(body.fieldErrors)[0];
  }
  return body?.message ?? "Ocurrio un error inesperado.";
}

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: "top", anchorScrolling: "enabled" })
    ),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor]))
  ]
};

// src/app/app.ts
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 1, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{
      selector: "app-root",
      standalone: true,
      imports: [RouterOutlet],
      template: "<router-outlet />"
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 10 });
})();

// src/main.ts
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
//# debugId=f82b6daa-c6d2-5f6c-8de9-801791d95aed
//# sourceMappingURL=main.js.map
