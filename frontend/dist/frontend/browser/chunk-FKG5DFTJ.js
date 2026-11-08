import {
  Router
} from "./chunk-DJ6P6BD5.js";
import {
  HttpClient,
  Injectable,
  computed,
  environment,
  inject,
  setClassMetadata,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-JB7QPBK4.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  http = inject(HttpClient);
  router = inject(Router);
  _usuario = signal(
    this.leerUsuarioGuardado(),
    ...ngDevMode ? [{ debugName: "_usuario" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _token = signal(
    localStorage.getItem(environment.tokenKey),
    ...ngDevMode ? [{ debugName: "_token" }] : (
      /* istanbul ignore next */
      []
    )
  );
  usuario = this._usuario.asReadonly();
  autenticado = computed(
    () => this._usuario() !== null && this._token() !== null,
    ...ngDevMode ? [{ debugName: "autenticado" }] : (
      /* istanbul ignore next */
      []
    )
  );
  roles = computed(
    () => (this._usuario()?.roles ?? []).map((r) => r.nombre.toUpperCase()),
    ...ngDevMode ? [{ debugName: "roles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  permisos = computed(
    () => this._usuario()?.permisos ?? [],
    ...ngDevMode ? [{ debugName: "permisos" }] : (
      /* istanbul ignore next */
      []
    )
  );
  esAdmin = computed(
    () => this.roles().includes("ADMIN"),
    ...ngDevMode ? [{ debugName: "esAdmin" }] : (
      /* istanbul ignore next */
      []
    )
  );
  esGerente = computed(
    () => this.roles().includes("GERENTE"),
    ...ngDevMode ? [{ debugName: "esGerente" }] : (
      /* istanbul ignore next */
      []
    )
  );
  esRecepcionista = computed(
    () => this.roles().includes("RECEPCIONISTA"),
    ...ngDevMode ? [{ debugName: "esRecepcionista" }] : (
      /* istanbul ignore next */
      []
    )
  );
  esHousekeeping = computed(
    () => this.roles().includes("HOUSEKEEPING"),
    ...ngDevMode ? [{ debugName: "esHousekeeping" }] : (
      /* istanbul ignore next */
      []
    )
  );
  esCliente = computed(
    () => this.roles().includes("CLIENTE") && !this.esAdmin() && !this.esRecepcionista() && !this.esGerente(),
    ...ngDevMode ? [{ debugName: "esCliente" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Puede operar el panel de recepcion (admin, gerente o recepcionista). */
  puedeOperar = computed(
    () => this.esAdmin() || this.esGerente() || this.esRecepcionista(),
    ...ngDevMode ? [{ debugName: "puedeOperar" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nombreCorto = computed(
    () => {
      const nombre = this._usuario()?.nombre ?? "";
      return nombre.split(" ")[0] || "";
    },
    ...ngDevMode ? [{ debugName: "nombreCorto" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sedePrincipal = computed(
    () => this._usuario()?.sedes?.[0] ?? null,
    ...ngDevMode ? [{ debugName: "sedePrincipal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  iniciales = computed(
    () => {
      const nombre = this._usuario()?.nombre ?? "?";
      return nombre.split(" ").filter(Boolean).slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join("");
    },
    ...ngDevMode ? [{ debugName: "iniciales" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tienePermiso(codigo) {
    return this.permisos().includes(codigo);
  }
  login(request) {
    return this.http.post(`${environment.apiUrl}/auth/login`, request).pipe(tap((respuesta) => this.guardarSesion(respuesta)));
  }
  registrar(request) {
    return this.http.post(`${environment.apiUrl}/auth/register`, request).pipe(tap((respuesta) => this.guardarSesion(respuesta)));
  }
  refrescarPerfil() {
    return this.http.get(`${environment.apiUrl}/auth/me`).pipe(tap((usuario) => this.actualizarUsuario(usuario)));
  }
  token() {
    return this._token();
  }
  cerrarSesion() {
    localStorage.removeItem(environment.tokenKey);
    localStorage.removeItem(environment.userKey);
    this._token.set(null);
    this._usuario.set(null);
    void this.router.navigate(["/"]);
  }
  guardarSesion(respuesta) {
    localStorage.setItem(environment.tokenKey, respuesta.accessToken);
    this._token.set(respuesta.accessToken);
    this.actualizarUsuario(respuesta.usuario);
  }
  actualizarUsuario(usuario) {
    localStorage.setItem(environment.userKey, JSON.stringify(usuario));
    this._usuario.set(usuario);
  }
  leerUsuarioGuardado() {
    const raw = localStorage.getItem(environment.userKey);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw);
    } catch {
      localStorage.removeItem(environment.userKey);
      return null;
    }
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AuthService
};
//# debugId=4f470ee5-2b1f-5919-b1bd-db649ef2015e
//# sourceMappingURL=chunk-FKG5DFTJ.js.map
