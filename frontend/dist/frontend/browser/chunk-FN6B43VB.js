import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-JB7QPBK4.js";

// src/app/core/services/notification.service.ts
var NotificationService = class _NotificationService {
  contador = 0;
  toasts = signal(
    [],
    ...ngDevMode ? [{ debugName: "toasts" }] : (
      /* istanbul ignore next */
      []
    )
  );
  exito(mensaje) {
    this.agregar("exito", mensaje);
  }
  error(mensaje) {
    this.agregar("error", mensaje);
  }
  info(mensaje) {
    this.agregar("info", mensaje);
  }
  cerrar(id) {
    this.toasts.update((lista) => lista.filter((t) => t.id !== id));
  }
  agregar(tipo, mensaje) {
    const id = ++this.contador;
    this.toasts.update((lista) => [...lista, { id, tipo, mensaje }]);
    setTimeout(() => this.cerrar(id), 4500);
  }
  static \u0275fac = function NotificationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificationService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationService, factory: _NotificationService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  NotificationService
};
//# debugId=950c269a-943c-56a2-81cf-9f56a55597a5
//# sourceMappingURL=chunk-FN6B43VB.js.map
