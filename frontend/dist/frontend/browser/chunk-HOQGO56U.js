import {
  Pipe,
  setClassMetadata,
  ɵɵdefinePipe
} from "./chunk-JB7QPBK4.js";

// src/app/shared/pipes/formato.pipes.ts
function aFechaLocal(value) {
  if (!value)
    return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  const soloFecha = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (soloFecha) {
    const [, anio, mes, dia] = soloFecha;
    return new Date(Number(anio), Number(mes) - 1, Number(dia));
  }
  const fecha = new Date(value);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
}
var SolesPipe = class _SolesPipe {
  formatter = new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    minimumFractionDigits: 2
  });
  transform(value) {
    if (value === null || value === void 0 || Number.isNaN(value)) {
      return "S/ 0.00";
    }
    return this.formatter.format(value);
  }
  static \u0275fac = function SolesPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SolesPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "soles", type: _SolesPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SolesPipe, [{
    type: Pipe,
    args: [{ name: "soles" }]
  }], null, null);
})();
var FechaPipe = class _FechaPipe {
  transform(value) {
    const fecha = aFechaLocal(value);
    if (!fecha)
      return "\u2014";
    return new Intl.DateTimeFormat("es-PE", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(fecha);
  }
  static \u0275fac = function FechaPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FechaPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "fecha", type: _FechaPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FechaPipe, [{
    type: Pipe,
    args: [{ name: "fecha" }]
  }], null, null);
})();
var FechaCortaPipe = class _FechaCortaPipe {
  transform(value) {
    const fecha = aFechaLocal(value);
    if (!fecha)
      return "\u2014";
    return new Intl.DateTimeFormat("es-PE", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(fecha);
  }
  static \u0275fac = function FechaCortaPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FechaCortaPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "fechaCorta", type: _FechaCortaPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FechaCortaPipe, [{
    type: Pipe,
    args: [{ name: "fechaCorta" }]
  }], null, null);
})();
var EstadoReservaPipe = class _EstadoReservaPipe {
  etiquetas = {
    PENDIENTE: "Pendiente de pago",
    CONFIRMADA: "Confirmada",
    EN_CURSO: "En curso",
    COMPLETADA: "Completada",
    CANCELADA: "Cancelada",
    NO_SHOW: "No se present\xF3"
  };
  transform(value) {
    return value ? this.etiquetas[value] ?? value : "\u2014";
  }
  static \u0275fac = function EstadoReservaPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EstadoReservaPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "estadoReserva", type: _EstadoReservaPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EstadoReservaPipe, [{
    type: Pipe,
    args: [{ name: "estadoReserva" }]
  }], null, null);
})();
var EstadoHabitacionPipe = class _EstadoHabitacionPipe {
  etiquetas = {
    DISPONIBLE: "Disponible",
    OCUPADA: "Ocupada",
    LIMPIEZA: "En limpieza",
    MANTENIMIENTO: "Mantenimiento",
    FUERA_SERVICIO: "Fuera de servicio"
  };
  transform(value) {
    return value ? this.etiquetas[value] ?? value : "\u2014";
  }
  static \u0275fac = function EstadoHabitacionPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EstadoHabitacionPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "estadoHabitacion", type: _EstadoHabitacionPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EstadoHabitacionPipe, [{
    type: Pipe,
    args: [{ name: "estadoHabitacion" }]
  }], null, null);
})();
var EstadoPagoPipe = class _EstadoPagoPipe {
  etiquetas = {
    PENDIENTE: "Pendiente",
    EN_VERIFICACION: "En verificaci\xF3n",
    COMPLETADO: "Completado",
    RECHAZADO: "Rechazado",
    REEMBOLSADO: "Reembolsado"
  };
  transform(value) {
    return value ? this.etiquetas[value] ?? value : "\u2014";
  }
  static \u0275fac = function EstadoPagoPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EstadoPagoPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "estadoPago", type: _EstadoPagoPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EstadoPagoPipe, [{
    type: Pipe,
    args: [{ name: "estadoPago" }]
  }], null, null);
})();
var ConceptoPipe = class _ConceptoPipe {
  etiquetas = {
    ALOJAMIENTO: "Alojamiento",
    MINIBAR: "Minibar",
    RESTAURANTE: "Restaurante",
    LAVANDERIA: "Lavander\xEDa",
    SERVICIO: "Servicio",
    AJUSTE: "Ajuste",
    PENALIDAD: "Penalidad"
  };
  transform(value) {
    return value ? this.etiquetas[value] ?? value : "\u2014";
  }
  static \u0275fac = function ConceptoPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ConceptoPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "concepto", type: _ConceptoPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConceptoPipe, [{
    type: Pipe,
    args: [{ name: "concepto" }]
  }], null, null);
})();
var CuentaRegresivaPipe = class _CuentaRegresivaPipe {
  transform(segundos) {
    const total = Math.max(0, Math.floor(segundos ?? 0));
    return `${Math.floor(total / 60).toString().padStart(2, "0")}:${(total % 60).toString().padStart(2, "0")}`;
  }
  static \u0275fac = function CuentaRegresivaPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CuentaRegresivaPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "cuentaRegresiva", type: _CuentaRegresivaPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CuentaRegresivaPipe, [{
    type: Pipe,
    args: [{ name: "cuentaRegresiva" }]
  }], null, null);
})();
var RolPipe = class _RolPipe {
  etiquetas = {
    ADMIN: "Administrador",
    GERENTE: "Gerente",
    RECEPCIONISTA: "Recepcionista",
    HOUSEKEEPING: "Housekeeping",
    CLIENTE: "Cliente"
  };
  transform(value) {
    return value ? this.etiquetas[value.toUpperCase()] ?? value : "\u2014";
  }
  static \u0275fac = function RolPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RolPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "rol", type: _RolPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RolPipe, [{
    type: Pipe,
    args: [{ name: "rol" }]
  }], null, null);
})();

export {
  SolesPipe,
  FechaPipe,
  FechaCortaPipe,
  EstadoReservaPipe,
  EstadoHabitacionPipe,
  EstadoPagoPipe,
  ConceptoPipe,
  CuentaRegresivaPipe,
  RolPipe
};
//# debugId=7f9bcdce-2fb5-5353-aa04-3c016d35d321
//# sourceMappingURL=chunk-HOQGO56U.js.map
