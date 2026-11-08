import {
  HttpClient,
  HttpParams,
  Injectable,
  environment,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-JB7QPBK4.js";

// src/app/core/services/inventario.service.ts
var InventarioService = class _InventarioService {
  http = inject(HttpClient);
  base = environment.apiUrl;
  // ---- Publico ----
  sedes() {
    return this.http.get(`${this.base}/sedes`);
  }
  categorias(sedeId) {
    return this.http.get(`${this.base}/categorias`, {
      params: new HttpParams().set("sedeId", sedeId)
    });
  }
  disponibilidad(sedeId, checkIn, checkOut) {
    const params = new HttpParams().set("sedeId", sedeId).set("checkIn", checkIn).set("checkOut", checkOut);
    return this.http.get(`${this.base}/disponibilidad`, { params });
  }
  // ---- Pisos ----
  pisos(sedeId) {
    return this.http.get(`${this.base}/pisos`, {
      params: new HttpParams().set("sedeId", sedeId)
    });
  }
  crearPiso(request) {
    return this.http.post(`${this.base}/pisos`, request);
  }
  actualizarPiso(id, request) {
    return this.http.put(`${this.base}/pisos/${id}`, request);
  }
  eliminarPiso(id) {
    return this.http.delete(`${this.base}/pisos/${id}`);
  }
  // ---- Categorias ----
  crearCategoria(request) {
    return this.http.post(`${this.base}/categorias`, request);
  }
  actualizarCategoria(id, request) {
    return this.http.put(`${this.base}/categorias/${id}`, request);
  }
  eliminarCategoria(id) {
    return this.http.delete(`${this.base}/categorias/${id}`);
  }
  // ---- Habitaciones ----
  habitaciones(sedeId, estado) {
    let params = new HttpParams().set("sedeId", sedeId);
    if (estado) {
      params = params.set("estado", estado);
    }
    return this.http.get(`${this.base}/habitaciones`, { params });
  }
  habitacion(id) {
    return this.http.get(`${this.base}/habitaciones/${id}`);
  }
  crearHabitacion(request) {
    return this.http.post(`${this.base}/habitaciones`, request);
  }
  actualizarHabitacion(id, request) {
    return this.http.put(`${this.base}/habitaciones/${id}`, request);
  }
  cambiarEstadoHabitacion(id, request) {
    return this.http.patch(`${this.base}/habitaciones/${id}/estado`, request);
  }
  historialHabitacion(id) {
    return this.http.get(`${this.base}/habitaciones/${id}/historial`);
  }
  // ---- Temporadas y tarifas ----
  temporadas(sedeId) {
    return this.http.get(`${this.base}/temporadas`, {
      params: new HttpParams().set("sedeId", sedeId)
    });
  }
  crearTemporada(request) {
    return this.http.post(`${this.base}/temporadas`, request);
  }
  tarifas(categoriaId) {
    return this.http.get(`${this.base}/tarifas`, {
      params: new HttpParams().set("categoriaId", categoriaId)
    });
  }
  crearTarifa(request) {
    return this.http.post(`${this.base}/tarifas`, request);
  }
  static \u0275fac = function InventarioService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _InventarioService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _InventarioService, factory: _InventarioService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InventarioService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  InventarioService
};
//# debugId=ce45da51-b078-5ed7-8db5-b16dde5344e8
//# sourceMappingURL=chunk-D3FJW2DC.js.map
