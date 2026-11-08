import {
  ReporteService
} from "./chunk-NS3O5NHL.js";
import {
  InventarioService
} from "./chunk-D3FJW2DC.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-AZY5T3L4.js";
import {
  FechaCortaPipe,
  SolesPipe
} from "./chunk-HOQGO56U.js";
import {
  CommonModule,
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-JB7QPBK4.js";

// src/app/features/admin/admin-reportes.page.ts
var _c0 = () => [1, 2, 3, 4];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.fecha;
var _forTrack2 = ($index, $item) => $item.categoriaId;
var _forTrack3 = ($index, $item) => $item.concepto;
function AdminReportesPage_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    \u0275\u0275property("ngValue", s_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r1.nombre);
  }
}
function AdminReportesPage_Conditional_24_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 14);
  }
}
function AdminReportesPage_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, AdminReportesPage_Conditional_24_For_2_Template, 1, 0, "div", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function AdminReportesPage_Conditional_25_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 21)(2, "p", 22);
    \u0275\u0275text(3, "Ocupaci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 23);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 24);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 21)(9, "p", 22);
    \u0275\u0275text(10, "Ingresos alojamiento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 25);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "soles");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 21)(15, "p", 22);
    \u0275\u0275text(16, "ADR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 26);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 27);
    \u0275\u0275text(21, "Tarifa promedio por noche vendida");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 21)(23, "p", 22);
    \u0275\u0275text(24, "RevPAR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 26);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 27);
    \u0275\u0275text(29, "Ingreso por habitaci\xF3n disponible");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const k_r2 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", k_r2.porcentajeOcupacion, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", k_r2.habitacionesOcupadas, " / ", k_r2.habitacionesDisponibles, " noches-habitaci\xF3n ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 6, k_r2.ingresos), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 8, k_r2.adr), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 10, k_r2.revpar), " ");
  }
}
function AdminReportesPage_Conditional_25_Conditional_1_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "div", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275styleProp("height", ctx_r3.Math.max(2, d_r3.porcentaje / 100 * 150), "px");
    \u0275\u0275attribute("title", d_r3.fecha + ": " + d_r3.porcentaje + "%");
  }
}
function AdminReportesPage_Conditional_25_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 17)(2, "h2", 18);
    \u0275\u0275text(3, "Ocupaci\xF3n diaria");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 28)(5, "div", 29);
    \u0275\u0275repeaterCreate(6, AdminReportesPage_Conditional_25_Conditional_1_For_7_Template, 2, 3, "div", 30, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 31)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "fechaCorta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "fechaCorta");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r3.ocupacion().dias);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 2, ctx_r3.ocupacion().desde));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 4, ctx_r3.ocupacion().hasta));
  }
}
function AdminReportesPage_Conditional_25_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, "Sin reservas en el periodo.");
    \u0275\u0275elementEnd();
  }
}
function AdminReportesPage_Conditional_25_Conditional_8_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 36);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "soles");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r5.categoriaNombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r5.reservas);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 3, c_r5.ingresos));
  }
}
function AdminReportesPage_Conditional_25_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 20)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Categor\xEDa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Reservas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 33);
    \u0275\u0275text(8, "Ingresos");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "tbody");
    \u0275\u0275repeaterCreate(10, AdminReportesPage_Conditional_25_Conditional_8_For_11_Template, 8, 5, "tr", null, _forTrack2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(10);
    \u0275\u0275repeater(ctx_r3.porCategoria());
  }
}
function AdminReportesPage_Conditional_25_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, "Sin cargos en el periodo.");
    \u0275\u0275elementEnd();
  }
}
function AdminReportesPage_Conditional_25_Conditional_14_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 36);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "soles");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r6.concepto);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, c_r6.monto));
  }
}
function AdminReportesPage_Conditional_25_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 20)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Concepto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th", 33);
    \u0275\u0275text(6, "Monto");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "tbody");
    \u0275\u0275repeaterCreate(8, AdminReportesPage_Conditional_25_Conditional_14_For_9_Template, 6, 4, "tr", null, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r3.porConcepto());
  }
}
function AdminReportesPage_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminReportesPage_Conditional_25_Conditional_0_Template, 30, 12, "div", 13);
    \u0275\u0275conditionalCreate(1, AdminReportesPage_Conditional_25_Conditional_1_Template, 15, 6, "div", 15);
    \u0275\u0275elementStart(2, "div", 16)(3, "div", 15)(4, "div", 17)(5, "h2", 18);
    \u0275\u0275text(6, "Ingresos por categor\xEDa");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, AdminReportesPage_Conditional_25_Conditional_7_Template, 2, 0, "p", 19)(8, AdminReportesPage_Conditional_25_Conditional_8_Template, 12, 0, "table", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 15)(10, "div", 17)(11, "h2", 18);
    \u0275\u0275text(12, "Ingresos por concepto");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(13, AdminReportesPage_Conditional_25_Conditional_13_Template, 2, 0, "p", 19)(14, AdminReportesPage_Conditional_25_Conditional_14_Template, 10, 0, "table", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r3.kpi()) ? 0 : -1, tmp_1_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.ocupacion() && ctx_r3.ocupacion().dias.length > 0 ? 1 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r3.porCategoria().length === 0 ? 7 : 8);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r3.porConcepto().length === 0 ? 13 : 14);
  }
}
var AdminReportesPage = class _AdminReportesPage {
  reportes = inject(ReporteService);
  inventario = inject(InventarioService);
  sedes = signal(
    [],
    ...ngDevMode ? [{ debugName: "sedes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  kpi = signal(
    null,
    ...ngDevMode ? [{ debugName: "kpi" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ocupacion = signal(
    null,
    ...ngDevMode ? [{ debugName: "ocupacion" }] : (
      /* istanbul ignore next */
      []
    )
  );
  porCategoria = signal(
    [],
    ...ngDevMode ? [{ debugName: "porCategoria" }] : (
      /* istanbul ignore next */
      []
    )
  );
  porConcepto = signal(
    [],
    ...ngDevMode ? [{ debugName: "porConcepto" }] : (
      /* istanbul ignore next */
      []
    )
  );
  cargando = signal(
    true,
    ...ngDevMode ? [{ debugName: "cargando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  Math = Math;
  sedeId = 1;
  desde = this.fecha(-30);
  hasta = this.hoy();
  ngOnInit() {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0)
        this.sedeId = data[0].id;
      this.cargar();
    });
  }
  cargar() {
    this.cargando.set(true);
    this.reportes.kpis(this.sedeId, this.desde, this.hasta).subscribe({
      next: (k) => {
        this.kpi.set(k);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false)
    });
    this.reportes.ocupacion(this.sedeId, this.desde, this.hasta).subscribe({
      next: (o) => this.ocupacion.set(o),
      error: () => this.ocupacion.set(null)
    });
    this.reportes.ingresosPorCategoria(this.sedeId, this.desde, this.hasta).subscribe({
      next: (c) => this.porCategoria.set(c),
      error: () => this.porCategoria.set([])
    });
    this.reportes.ingresosPorConcepto(this.sedeId, this.desde, this.hasta).subscribe({
      next: (c) => this.porConcepto.set(c),
      error: () => this.porConcepto.set([])
    });
  }
  hoy() {
    return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  }
  fecha(dias) {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + dias);
    return d.toISOString().split("T")[0];
  }
  static \u0275fac = function AdminReportesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminReportesPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminReportesPage, selectors: [["app-admin-reportes"]], decls: 26, vars: 4, consts: [[1, "space-y-6"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-brand-700"], [1, "mt-1", "font-display", "text-[26px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-1", "text-[13px]", "text-ink-500"], [1, "card", "p-4"], [1, "grid", "gap-3", "sm:grid-cols-3"], ["for", "sede", 1, "label", "text-[11px]"], ["id", "sede", 1, "field", 3, "ngModelChange", "change", "ngModel"], [3, "ngValue"], ["for", "desde", 1, "label", "text-[11px]"], ["id", "desde", "type", "date", 1, "field", 3, "ngModelChange", "change", "ngModel"], ["for", "hasta", 1, "label", "text-[11px]"], ["id", "hasta", "type", "date", 1, "field", 3, "ngModelChange", "change", "ngModel"], [1, "grid", "gap-4", "sm:grid-cols-2", "xl:grid-cols-4"], [1, "card", "h-28", "animate-pulse"], [1, "card", "overflow-hidden"], [1, "grid", "gap-5", "lg:grid-cols-2"], [1, "border-b", "border-ink-100", "px-5", "py-4"], [1, "text-[12px]", "font-bold", "uppercase", "tracking-wider", "text-ink-900"], [1, "p-5", "text-[12px]", "text-ink-400"], [1, "data-table"], [1, "card", "p-5"], [1, "text-[11px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "mt-1", "font-display", "text-[30px]", "font-semibold", "leading-none", "text-ink-900"], [1, "mt-1", "text-[11px]", "text-ink-500"], [1, "mt-1", "font-display", "text-[24px]", "font-semibold", "leading-none", "text-brand-700"], [1, "mt-1", "font-display", "text-[24px]", "font-semibold", "leading-none", "text-ink-900"], [1, "mt-1", "text-[10px]", "text-ink-400"], [1, "p-5"], [1, "flex", "h-40", "items-end", "gap-1"], [1, "group", "relative", "flex-1"], [1, "mt-2", "flex", "justify-between", "text-[10px]", "text-ink-400"], [1, "w-full", "rounded-t", "bg-brand-600", "transition-all", "hover:bg-brand-700"], [1, "text-right"], [1, "font-medium"], [1, "tabular-nums"], [1, "text-right", "font-medium", "tabular-nums"]], template: function AdminReportesPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "p", 1);
      \u0275\u0275text(3, "An\xE1lisis");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1", 2);
      \u0275\u0275text(5, "Reportes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 3);
      \u0275\u0275text(7, "KPIs de industria: ocupaci\xF3n, ADR y RevPAR.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "div")(11, "label", 6);
      \u0275\u0275text(12, "Sede");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "select", 7);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminReportesPage_Template_select_ngModelChange_13_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.sedeId, $event) || (ctx.sedeId = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminReportesPage_Template_select_change_13_listener() {
        return ctx.cargar();
      });
      \u0275\u0275repeaterCreate(14, AdminReportesPage_For_15_Template, 2, 2, "option", 8, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div")(17, "label", 9);
      \u0275\u0275text(18, "Desde");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "input", 10);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminReportesPage_Template_input_ngModelChange_19_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.desde, $event) || (ctx.desde = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminReportesPage_Template_input_change_19_listener() {
        return ctx.cargar();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div")(21, "label", 11);
      \u0275\u0275text(22, "Hasta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "input", 12);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminReportesPage_Template_input_ngModelChange_23_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.hasta, $event) || (ctx.hasta = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminReportesPage_Template_input_change_23_listener() {
        return ctx.cargar();
      });
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(24, AdminReportesPage_Conditional_24_Template, 3, 1, "div", 13)(25, AdminReportesPage_Conditional_25_Template, 15, 4);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.sedeId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.sedes());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.desde);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.hasta);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 24 : 25);
    }
  }, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, SolesPipe, FechaCortaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminReportesPage, [{
    type: Component,
    args: [{
      selector: "app-admin-reportes",
      standalone: true,
      imports: [CommonModule, FormsModule, SolesPipe, FechaCortaPipe],
      template: `
    <div class="space-y-6">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">An\xE1lisis</p>
        <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Reportes</h1>
        <p class="mt-1 text-[13px] text-ink-500">KPIs de industria: ocupaci\xF3n, ADR y RevPAR.</p>
      </div>

      <!-- Filtros -->
      <div class="card p-4">
        <div class="grid gap-3 sm:grid-cols-3">
          <div>
            <label for="sede" class="label text-[11px]">Sede</label>
            <select id="sede" class="field" [(ngModel)]="sedeId" (change)="cargar()">
              @for (s of sedes(); track s.id) {
                <option [ngValue]="s.id">{{ s.nombre }}</option>
              }
            </select>
          </div>
          <div>
            <label for="desde" class="label text-[11px]">Desde</label>
            <input id="desde" type="date" class="field" [(ngModel)]="desde" (change)="cargar()" />
          </div>
          <div>
            <label for="hasta" class="label text-[11px]">Hasta</label>
            <input id="hasta" type="date" class="field" [(ngModel)]="hasta" (change)="cargar()" />
          </div>
        </div>
      </div>

      @if (cargando()) {
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          @for (n of [1, 2, 3, 4]; track n) { <div class="card h-28 animate-pulse"></div> }
        </div>
      } @else {
        <!-- KPIs -->
        @if (kpi(); as k) {
          <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div class="card p-5">
              <p class="text-[11px] uppercase tracking-wider text-ink-400">Ocupaci\xF3n</p>
              <p class="mt-1 font-display text-[30px] font-semibold leading-none text-ink-900">
                {{ k.porcentajeOcupacion }}%
              </p>
              <p class="mt-1 text-[11px] text-ink-500">
                {{ k.habitacionesOcupadas }} / {{ k.habitacionesDisponibles }} noches-habitaci\xF3n
              </p>
            </div>
            <div class="card p-5">
              <p class="text-[11px] uppercase tracking-wider text-ink-400">Ingresos alojamiento</p>
              <p class="mt-1 font-display text-[24px] font-semibold leading-none text-brand-700">
                {{ k.ingresos | soles }}
              </p>
            </div>
            <div class="card p-5">
              <p class="text-[11px] uppercase tracking-wider text-ink-400">ADR</p>
              <p class="mt-1 font-display text-[24px] font-semibold leading-none text-ink-900">
                {{ k.adr | soles }}
              </p>
              <p class="mt-1 text-[10px] text-ink-400">Tarifa promedio por noche vendida</p>
            </div>
            <div class="card p-5">
              <p class="text-[11px] uppercase tracking-wider text-ink-400">RevPAR</p>
              <p class="mt-1 font-display text-[24px] font-semibold leading-none text-ink-900">
                {{ k.revpar | soles }}
              </p>
              <p class="mt-1 text-[10px] text-ink-400">Ingreso por habitaci\xF3n disponible</p>
            </div>
          </div>
        }

        <!-- Ocupaci\xF3n diaria -->
        @if (ocupacion() && ocupacion()!.dias.length > 0) {
          <div class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Ocupaci\xF3n diaria</h2>
            </div>
            <div class="p-5">
              <div class="flex h-40 items-end gap-1">
                @for (d of ocupacion()!.dias; track d.fecha) {
                  <div class="group relative flex-1">
                    <div
                      class="w-full rounded-t bg-brand-600 transition-all hover:bg-brand-700"
                      [style.height.px]="Math.max(2, (d.porcentaje / 100) * 150)"
                      [attr.title]="d.fecha + ': ' + d.porcentaje + '%'"
                    ></div>
                  </div>
                }
              </div>
              <div class="mt-2 flex justify-between text-[10px] text-ink-400">
                <span>{{ ocupacion()!.desde | fechaCorta }}</span>
                <span>{{ ocupacion()!.hasta | fechaCorta }}</span>
              </div>
            </div>
          </div>
        }

        <div class="grid gap-5 lg:grid-cols-2">
          <!-- Ingresos por categor\xEDa -->
          <div class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Ingresos por categor\xEDa</h2>
            </div>
            @if (porCategoria().length === 0) {
              <p class="p-5 text-[12px] text-ink-400">Sin reservas en el periodo.</p>
            } @else {
              <table class="data-table">
                <thead><tr><th>Categor\xEDa</th><th>Reservas</th><th class="text-right">Ingresos</th></tr></thead>
                <tbody>
                  @for (c of porCategoria(); track c.categoriaId) {
                    <tr>
                      <td class="font-medium">{{ c.categoriaNombre }}</td>
                      <td class="tabular-nums">{{ c.reservas }}</td>
                      <td class="text-right font-medium tabular-nums">{{ c.ingresos | soles }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            }
          </div>

          <!-- Ingresos por concepto -->
          <div class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Ingresos por concepto</h2>
            </div>
            @if (porConcepto().length === 0) {
              <p class="p-5 text-[12px] text-ink-400">Sin cargos en el periodo.</p>
            } @else {
              <table class="data-table">
                <thead><tr><th>Concepto</th><th class="text-right">Monto</th></tr></thead>
                <tbody>
                  @for (c of porConcepto(); track c.concepto) {
                    <tr>
                      <td class="font-medium">{{ c.concepto }}</td>
                      <td class="text-right font-medium tabular-nums">{{ c.monto | soles }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            }
          </div>
        </div>
      }
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminReportesPage, { className: "AdminReportesPage", filePath: "src/app/features/admin/admin-reportes.page.ts", lineNumber: 168 });
})();
export {
  AdminReportesPage
};
//# debugId=fac183cc-5f96-55cc-8fd7-f629b82b3c05
//# sourceMappingURL=chunk-OL5DHWPT.js.map
