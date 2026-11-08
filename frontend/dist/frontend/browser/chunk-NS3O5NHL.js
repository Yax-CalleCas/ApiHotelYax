import {
  HttpClient,
  HttpParams,
  Injectable,
  environment,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-JB7QPBK4.js";

// src/app/core/services/admin.service.ts
var AdminService = class _AdminService {
  http = inject(HttpClient);
  base = `${environment.apiUrl}/admin`;
  usuarios() {
    return this.http.get(`${this.base}/usuarios`);
  }
  usuario(id) {
    return this.http.get(`${this.base}/usuarios/${id}`);
  }
  crearUsuario(request) {
    return this.http.post(`${this.base}/usuarios`, request);
  }
  actualizarUsuario(id, request) {
    return this.http.put(`${this.base}/usuarios/${id}`, request);
  }
  cambiarEstado(id, activo, motivo) {
    return this.http.patch(`${this.base}/usuarios/${id}/estado`, { activo, motivo });
  }
  resetPassword(id, password) {
    return this.http.post(`${this.base}/usuarios/${id}/reset-password`, { password });
  }
  estadoBloqueo(id) {
    return this.http.get(`${this.base}/usuarios/${id}/bloqueo`);
  }
  desbloquear(id) {
    return this.http.post(`${this.base}/usuarios/${id}/desbloquear`, null);
  }
  roles() {
    return this.http.get(`${this.base}/roles`);
  }
  permisos() {
    return this.http.get(`${this.base}/permisos`);
  }
  crearRol(request) {
    return this.http.post(`${this.base}/roles`, request);
  }
  actualizarRol(id, request) {
    return this.http.put(`${this.base}/roles/${id}`, request);
  }
  eliminarRol(id) {
    return this.http.delete(`${this.base}/roles/${id}`);
  }
  sedes() {
    return this.http.get(`${this.base}/sedes`);
  }
  crearSede(request) {
    return this.http.post(`${this.base}/sedes`, request);
  }
  actualizarSede(id, request) {
    return this.http.put(`${this.base}/sedes/${id}`, request);
  }
  desactivarSede(id) {
    return this.http.delete(`${this.base}/sedes/${id}`);
  }
  static \u0275fac = function AdminService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminService, factory: _AdminService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var ReporteService = class _ReporteService {
  http = inject(HttpClient);
  base = `${environment.apiUrl}/reportes`;
  dashboard(sedeId) {
    let params = new HttpParams();
    if (sedeId)
      params = params.set("sedeId", sedeId);
    return this.http.get(`${this.base}/dashboard`, { params });
  }
  kpis(sedeId, desde, hasta) {
    const params = new HttpParams().set("sedeId", sedeId).set("desde", desde).set("hasta", hasta);
    return this.http.get(`${this.base}/kpis`, { params });
  }
  ocupacion(sedeId, desde, hasta) {
    const params = new HttpParams().set("sedeId", sedeId).set("desde", desde).set("hasta", hasta);
    return this.http.get(`${this.base}/ocupacion`, { params });
  }
  ingresosPorCategoria(sedeId, desde, hasta) {
    const params = new HttpParams().set("sedeId", sedeId).set("desde", desde).set("hasta", hasta);
    return this.http.get(`${this.base}/ingresos/categoria`, { params });
  }
  ingresosPorConcepto(sedeId, desde, hasta) {
    const params = new HttpParams().set("sedeId", sedeId).set("desde", desde).set("hasta", hasta);
    return this.http.get(`${this.base}/ingresos/concepto`, { params });
  }
  static \u0275fac = function ReporteService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReporteService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReporteService, factory: _ReporteService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReporteService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var OperacionesService = class _OperacionesService {
  http = inject(HttpClient);
  base = environment.apiUrl;
  tareas(estado) {
    let params = new HttpParams();
    if (estado)
      params = params.set("estado", estado);
    return this.http.get(`${this.base}/housekeeping/tareas`, { params });
  }
  todasLasTareas() {
    return this.http.get(`${this.base}/housekeeping/tareas/todas`);
  }
  crearTarea(request) {
    return this.http.post(`${this.base}/housekeeping/tareas`, request);
  }
  actualizarTarea(id, estado, observaciones) {
    return this.http.patch(`${this.base}/housekeeping/tareas/${id}`, {
      estado,
      observaciones
    });
  }
  reportarIncidencia(request) {
    return this.http.post(`${this.base}/housekeeping/incidencias`, request);
  }
  notificaciones() {
    return this.http.get(`${this.base}/notificaciones`);
  }
  noLeidas() {
    return this.http.get(`${this.base}/notificaciones/no-leidas`);
  }
  marcarLeida(id) {
    return this.http.post(`${this.base}/notificaciones/${id}/leer`, null);
  }
  static \u0275fac = function OperacionesService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OperacionesService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OperacionesService, factory: _OperacionesService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OperacionesService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AdminService,
  ReporteService,
  OperacionesService
};
//# debugId=e60cc9fa-079a-5140-ac11-07226aa390bf
//# sourceMappingURL=chunk-NS3O5NHL.js.map
