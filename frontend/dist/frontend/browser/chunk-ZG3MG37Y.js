import {
  HttpClient,
  HttpParams,
  Injectable,
  environment,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-JB7QPBK4.js";

// src/app/core/services/reserva.service.ts
var ReservaService = class _ReservaService {
  http = inject(HttpClient);
  base = environment.apiUrl;
  // ---- Reservas ----
  listar(filtros = {}) {
    let params = new HttpParams();
    if (filtros.sedeId)
      params = params.set("sedeId", filtros.sedeId);
    if (filtros.estado)
      params = params.set("estado", filtros.estado);
    if (filtros.desde)
      params = params.set("desde", filtros.desde);
    if (filtros.hasta)
      params = params.set("hasta", filtros.hasta);
    return this.http.get(`${this.base}/reservas`, { params });
  }
  misReservas() {
    return this.http.get(`${this.base}/reservas/mias`);
  }
  obtener(id) {
    return this.http.get(`${this.base}/reservas/${id}`);
  }
  porCodigo(codigo) {
    return this.http.get(`${this.base}/reservas/codigo/${codigo}`);
  }
  crear(request) {
    return this.http.post(`${this.base}/reservas`, request);
  }
  cancelar(id, motivo) {
    return this.http.post(`${this.base}/reservas/${id}/cancelar`, { motivo });
  }
  // ---- Estadia ----
  checkIn(reservaId, request) {
    return this.http.post(`${this.base}/reservas/${reservaId}/check-in`, request);
  }
  checkOut(estadiaId, observaciones) {
    return this.http.post(`${this.base}/estadias/${estadiaId}/check-out`, {
      observaciones,
      cerrarFolio: true
    });
  }
  estadiasActivas() {
    return this.http.get(`${this.base}/estadias/activas`);
  }
  // ---- Folio ----
  folio(reservaId) {
    return this.http.get(`${this.base}/reservas/${reservaId}/folio`);
  }
  agregarCargo(reservaId, request) {
    return this.http.post(`${this.base}/reservas/${reservaId}/cargos`, request);
  }
  anularCargo(cargoId, motivo) {
    return this.http.post(`${this.base}/cargos/${cargoId}/anular`, { motivo });
  }
  // ---- Pagos ----
  registrarPago(reservaId, request) {
    return this.http.post(`${this.base}/reservas/${reservaId}/pagos`, request);
  }
  aprobarPago(pagoId, codigoOperacion) {
    return this.http.post(`${this.base}/pagos/${pagoId}/aprobar`, { codigoOperacion });
  }
  rechazarPago(pagoId, motivo, observacion) {
    return this.http.post(`${this.base}/pagos/${pagoId}/rechazar`, { motivo, observacion });
  }
  pagosPendientes() {
    return this.http.get(`${this.base}/pagos/pendientes`);
  }
  static \u0275fac = function ReservaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReservaService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReservaService, factory: _ReservaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReservaService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  ReservaService
};
//# debugId=3f6e9d30-d178-5a6d-9a21-238f5588ea48
//# sourceMappingURL=chunk-ZG3MG37Y.js.map
