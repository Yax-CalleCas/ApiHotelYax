import {
  AdminService
} from "./chunk-NS3O5NHL.js";
import {
  InventarioService
} from "./chunk-D3FJW2DC.js";
import {
  ModalComponent
} from "./chunk-CHAOUEJU.js";
import {
  EmptyStateComponent
} from "./chunk-GRIL6XFN.js";
import {
  NotificationService
} from "./chunk-FN6B43VB.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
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
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-JB7QPBK4.js";

// src/app/features/admin/admin-tarifas.page.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.valor;
function AdminTarifasPage_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sede_r1 = ctx.$implicit;
    \u0275\u0275property("ngValue", sede_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(sede_r1.nombre);
  }
}
function AdminTarifasPage_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function AdminTarifasPage_For_14_Template_button_click_0_listener() {
      const t_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.tab.set(t_r3.valor));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r3.tab() === t_r3.valor ? "bg-ink-900 text-white shadow-sm" : "bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3.etiqueta, " ");
  }
}
function AdminTarifasPage_Conditional_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 35);
  }
}
function AdminTarifasPage_Conditional_15_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 37)(1, "div", 38)(2, "p", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 40);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 41);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "fechaCorta");
    \u0275\u0275pipe(9, "fechaCorta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 42);
    \u0275\u0275text(11, " Si dos temporadas se solapan, gana la de mayor prioridad. ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r6.nombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Prioridad ", t_r6.prioridad);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(8, 4, t_r6.fechaInicio), " \u2192 ", \u0275\u0275pipeBind1(9, 6, t_r6.fechaFin), " ");
  }
}
function AdminTarifasPage_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275repeaterCreate(1, AdminTarifasPage_Conditional_15_Conditional_4_For_2_Template, 12, 8, "article", 37, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.temporadas());
  }
}
function AdminTarifasPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "button", 34);
    \u0275\u0275listener("click", function AdminTarifasPage_Conditional_15_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.abrirTemporada());
    });
    \u0275\u0275text(2, " + Nueva temporada ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, AdminTarifasPage_Conditional_15_Conditional_3_Template, 1, 0, "app-empty-state", 35)(4, AdminTarifasPage_Conditional_15_Conditional_4_Template, 3, 0, "div", 36);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.temporadas().length === 0 ? 3 : 4);
  }
}
function AdminTarifasPage_Conditional_16_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 48);
    \u0275\u0275listener("click", function AdminTarifasPage_Conditional_16_For_7_Template_button_click_1_listener() {
      const c_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.seleccionarCategoria(c_r8));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.categoriaSeleccionada()?.id === c_r8.id ? "bg-brand-50 font-semibold text-brand-800" : "text-ink-700 hover:bg-ink-50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r8.nombre, " ");
  }
}
function AdminTarifasPage_Conditional_16_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 47);
  }
}
function AdminTarifasPage_Conditional_16_Conditional_10_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1, " Esta categor\xEDa no tiene tarifas. Sin tarifa no se puede reservar. ");
    \u0275\u0275elementEnd();
  }
}
function AdminTarifasPage_Conditional_16_Conditional_10_Conditional_10_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 58);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 59);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 60);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 61);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r10 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r10.temporadaNombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.vigenciaDe(t_r10.temporadaId), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, t_r10.precioNoche), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r10.minimoNoches);
  }
}
function AdminTarifasPage_Conditional_16_Conditional_10_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 54)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Temporada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Vigencia");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 57);
    \u0275\u0275text(8, "Precio/noche");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 57);
    \u0275\u0275text(10, "M\xEDn. noches");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "tbody");
    \u0275\u0275repeaterCreate(12, AdminTarifasPage_Conditional_16_Conditional_10_Conditional_10_For_13_Template, 10, 6, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(12);
    \u0275\u0275repeater(ctx_r3.tarifas());
  }
}
function AdminTarifasPage_Conditional_16_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49)(1, "div", 50)(2, "div")(3, "h2", 51);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 52);
    \u0275\u0275text(6, " Una tarifa por temporada ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 34);
    \u0275\u0275listener("click", function AdminTarifasPage_Conditional_16_Conditional_10_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.abrirTarifa());
    });
    \u0275\u0275text(8, " + Tarifa ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, AdminTarifasPage_Conditional_16_Conditional_10_Conditional_9_Template, 2, 0, "p", 53)(10, AdminTarifasPage_Conditional_16_Conditional_10_Conditional_10_Template, 14, 0, "table", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 55)(12, "p", 56)(13, "strong");
    \u0275\u0275text(14, "C\xF3mo funciona:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " al crear una reserva, el servidor busca la tarifa de la temporada que cubre la fecha de entrada. Ese precio se ");
    \u0275\u0275elementStart(16, "strong");
    \u0275\u0275text(17, "congela");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, " en la reserva: si luego cambias la tarifa, el historial no se altera. ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.categoriaSeleccionada().nombre, " ");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r3.tarifas().length === 0 ? 9 : 10);
  }
}
function AdminTarifasPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 43)(2, "div", 44)(3, "h2", 45);
    \u0275\u0275text(4, "Categor\xEDas");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "ul", 46);
    \u0275\u0275repeaterCreate(6, AdminTarifasPage_Conditional_16_For_7_Template, 3, 3, "li", null, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 11);
    \u0275\u0275conditionalCreate(9, AdminTarifasPage_Conditional_16_Conditional_9_Template, 1, 0, "app-empty-state", 47)(10, AdminTarifasPage_Conditional_16_Conditional_10_Template, 19, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r3.categorias());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r3.categoriaSeleccionada() ? 9 : 10);
  }
}
function AdminTarifasPage_For_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r11 = ctx.$implicit;
    \u0275\u0275property("ngValue", t_r11.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r11.nombre);
  }
}
var AdminTarifasPage = class _AdminTarifasPage {
  inventario = inject(InventarioService);
  admin = inject(AdminService);
  notify = inject(NotificationService);
  sedes = signal(
    [],
    ...ngDevMode ? [{ debugName: "sedes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  categorias = signal(
    [],
    ...ngDevMode ? [{ debugName: "categorias" }] : (
      /* istanbul ignore next */
      []
    )
  );
  temporadas = signal(
    [],
    ...ngDevMode ? [{ debugName: "temporadas" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tarifas = signal(
    [],
    ...ngDevMode ? [{ debugName: "tarifas" }] : (
      /* istanbul ignore next */
      []
    )
  );
  categoriaSeleccionada = signal(
    null,
    ...ngDevMode ? [{ debugName: "categoriaSeleccionada" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tab = signal(
    "temporadas",
    ...ngDevMode ? [{ debugName: "tab" }] : (
      /* istanbul ignore next */
      []
    )
  );
  modalTemporada = signal(
    false,
    ...ngDevMode ? [{ debugName: "modalTemporada" }] : (
      /* istanbul ignore next */
      []
    )
  );
  modalTarifa = signal(
    false,
    ...ngDevMode ? [{ debugName: "modalTarifa" }] : (
      /* istanbul ignore next */
      []
    )
  );
  guardando = signal(
    false,
    ...ngDevMode ? [{ debugName: "guardando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sedeId = 1;
  formTemporada = { nombre: "", fechaInicio: "", fechaFin: "", prioridad: 0 };
  formTarifa = { temporadaId: 0, precioNoche: 0, minimoNoches: 1 };
  tabs = [
    { valor: "temporadas", etiqueta: "Temporadas" },
    { valor: "tarifas", etiqueta: "Tarifas" }
  ];
  ngOnInit() {
    this.admin.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0)
        this.sedeId = data[0].id;
      this.cargar();
    });
  }
  cargar() {
    this.inventario.temporadas(this.sedeId).subscribe((t) => {
      this.temporadas.set(t);
      if (t.length > 0)
        this.formTarifa.temporadaId = t[0].id;
    });
    this.inventario.categorias(this.sedeId).subscribe((c) => {
      this.categorias.set(c);
      if (this.categoriaSeleccionada()) {
        const misma = c.find((x) => x.id === this.categoriaSeleccionada().id);
        this.categoriaSeleccionada.set(misma ?? null);
        if (misma)
          this.cargarTarifas(misma.id);
      }
    });
  }
  seleccionarCategoria(categoria) {
    this.categoriaSeleccionada.set(categoria);
    this.cargarTarifas(categoria.id);
  }
  vigenciaDe(temporadaId) {
    const t = this.temporadas().find((x) => x.id === temporadaId);
    if (!t)
      return "\u2014";
    return `${t.fechaInicio} \u2192 ${t.fechaFin}`;
  }
  abrirTemporada() {
    const anio = (/* @__PURE__ */ new Date()).getFullYear();
    this.formTemporada = {
      nombre: "",
      fechaInicio: `${anio}-01-01`,
      fechaFin: `${anio}-12-31`,
      prioridad: 0
    };
    this.modalTemporada.set(true);
  }
  guardarTemporada() {
    if (this.guardando())
      return;
    if (!this.formTemporada.nombre.trim() || !this.formTemporada.fechaInicio || !this.formTemporada.fechaFin) {
      this.notify.error("Completa nombre y fechas.");
      return;
    }
    if (this.formTemporada.fechaFin < this.formTemporada.fechaInicio) {
      this.notify.error("La fecha fin no puede ser anterior al inicio.");
      return;
    }
    this.guardando.set(true);
    this.inventario.crearTemporada({
      sedeId: this.sedeId,
      nombre: this.formTemporada.nombre.trim(),
      fechaInicio: this.formTemporada.fechaInicio,
      fechaFin: this.formTemporada.fechaFin,
      prioridad: this.formTemporada.prioridad
    }).subscribe({
      next: () => {
        this.guardando.set(false);
        this.modalTemporada.set(false);
        this.notify.exito("Temporada creada.");
        this.cargar();
      },
      error: (err) => {
        this.guardando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo crear la temporada.");
      }
    });
  }
  abrirTarifa() {
    if (!this.categoriaSeleccionada()) {
      this.notify.error("Selecciona una categor\xEDa primero.");
      return;
    }
    if (this.temporadas().length === 0) {
      this.notify.error("Crea una temporada primero.");
      return;
    }
    this.formTarifa = {
      temporadaId: this.temporadas()[0].id,
      precioNoche: 0,
      minimoNoches: 1
    };
    this.modalTarifa.set(true);
  }
  guardarTarifa() {
    if (this.guardando())
      return;
    if (this.formTarifa.precioNoche <= 0) {
      this.notify.error("El precio debe ser mayor a cero.");
      return;
    }
    this.guardando.set(true);
    this.inventario.crearTarifa({
      categoriaId: this.categoriaSeleccionada().id,
      temporadaId: this.formTarifa.temporadaId,
      precioNoche: this.formTarifa.precioNoche,
      minimoNoches: this.formTarifa.minimoNoches
    }).subscribe({
      next: () => {
        this.guardando.set(false);
        this.modalTarifa.set(false);
        this.notify.exito("Tarifa guardada.");
        this.cargarTarifas(this.categoriaSeleccionada().id);
      },
      error: (err) => {
        this.guardando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo guardar la tarifa.");
      }
    });
  }
  cargarTarifas(categoriaId) {
    this.inventario.tarifas(categoriaId).subscribe((t) => this.tarifas.set(t));
  }
  static \u0275fac = function AdminTarifasPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminTarifasPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminTarifasPage, selectors: [["app-admin-tarifas"]], decls: 65, vars: 14, consts: [[1, "space-y-5"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-brand-700"], [1, "mt-1", "font-display", "text-[26px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-1", "text-[13px]", "text-ink-500"], [1, "field", "!w-auto", "!min-h-0", "!py-2", "text-[12px]", 3, "ngModelChange", "change", "ngModel"], [3, "ngValue"], [1, "flex", "gap-1.5"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "class"], [1, "grid", "gap-5", "lg:grid-cols-[280px_1fr]"], ["titulo", "Nueva temporada", 3, "cerrar", "abierto"], [1, "space-y-4"], ["for", "nombreTemp", 1, "label"], ["id", "nombreTemp", "placeholder", "Temporada alta, Feriados Patrios...", 1, "field", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-2", "gap-3"], ["for", "inicio", 1, "label"], ["id", "inicio", "type", "date", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "fin", 1, "label"], ["id", "fin", "type", "date", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "prioridad", 1, "label"], ["id", "prioridad", "type", "number", "min", "0", 1, "field", 3, "ngModelChange", "ngModel"], [1, "hint"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], ["titulo", "Nueva tarifa", 3, "cerrar", "abierto"], ["for", "temporada", 1, "label"], ["id", "temporada", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "precio", 1, "label"], ["id", "precio", "type", "number", "min", "0.01", "step", "0.01", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "minimo", 1, "label"], ["id", "minimo", "type", "number", "min", "1", 1, "field", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "click"], [1, "flex", "justify-end"], ["type", "button", 1, "btn-primary", "btn-sm", 3, "click"], ["icono", "\u{1F4C5}", "titulo", "Sin temporadas", "mensaje", "Crea temporadas (alta, baja, feriados) para definir precios diferenciados."], [1, "grid", "gap-3", "sm:grid-cols-2", "xl:grid-cols-3"], [1, "card", "p-5"], [1, "flex", "items-start", "justify-between"], [1, "font-display", "text-[17px]", "font-semibold", "text-ink-900"], [1, "badge-neutral", "text-[10px]"], [1, "mt-2", "text-[12px]", "text-ink-600"], [1, "mt-1", "text-[10px]", "text-ink-400"], [1, "card", "overflow-hidden", "self-start"], [1, "border-b", "border-ink-100", "px-4", "py-3"], [1, "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-ink-900"], [1, "divide-y", "divide-ink-100"], ["icono", "\u{1F4B0}", "titulo", "Selecciona una categor\xEDa", "mensaje", "Elige una categor\xEDa para ver y editar sus tarifas por temporada."], ["type", "button", 1, "w-full", "px-4", "py-3", "text-left", "text-[12px]", "transition", 3, "click"], [1, "card", "overflow-hidden"], [1, "flex", "items-center", "justify-between", "border-b", "border-ink-100", "px-5", "py-4"], [1, "text-[13px]", "font-semibold", "text-ink-900"], [1, "text-[10px]", "text-ink-400"], [1, "px-5", "py-8", "text-center", "text-[12px]", "text-ink-400"], [1, "data-table"], [1, "rounded-xl", "border", "border-sky-200", "bg-sky-50", "px-4", "py-3"], [1, "text-[11px]", "leading-relaxed", "text-sky-800"], [1, "text-right"], [1, "font-medium"], [1, "text-[11px]", "text-ink-500"], [1, "text-right", "font-semibold", "tabular-nums"], [1, "text-right", "tabular-nums"]], template: function AdminTarifasPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
      \u0275\u0275text(4, "Ingresos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, "Tarifas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 4);
      \u0275\u0275text(8, " Precio por noche seg\xFAn categor\xEDa y temporada. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "select", 5);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminTarifasPage_Template_select_ngModelChange_9_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.sedeId, $event) || (ctx.sedeId = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminTarifasPage_Template_select_change_9_listener() {
        return ctx.cargar();
      });
      \u0275\u0275repeaterCreate(10, AdminTarifasPage_For_11_Template, 2, 2, "option", 6, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "div", 7);
      \u0275\u0275repeaterCreate(13, AdminTarifasPage_For_14_Template, 2, 3, "button", 8, _forTrack1);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(15, AdminTarifasPage_Conditional_15_Template, 5, 1);
      \u0275\u0275conditionalCreate(16, AdminTarifasPage_Conditional_16_Template, 11, 1, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "app-modal", 10);
      \u0275\u0275listener("cerrar", function AdminTarifasPage_Template_app_modal_cerrar_17_listener() {
        return ctx.modalTemporada.set(false);
      });
      \u0275\u0275elementStart(18, "div", 11)(19, "div")(20, "label", 12);
      \u0275\u0275text(21, "Nombre");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 13);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminTarifasPage_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formTemporada.nombre, $event) || (ctx.formTemporada.nombre = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "div", 14)(24, "div")(25, "label", 15);
      \u0275\u0275text(26, "Inicio");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "input", 16);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminTarifasPage_Template_input_ngModelChange_27_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formTemporada.fechaInicio, $event) || (ctx.formTemporada.fechaInicio = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div")(29, "label", 17);
      \u0275\u0275text(30, "Fin");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "input", 18);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminTarifasPage_Template_input_ngModelChange_31_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formTemporada.fechaFin, $event) || (ctx.formTemporada.fechaFin = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(32, "div")(33, "label", 19);
      \u0275\u0275text(34, "Prioridad");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "input", 20);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminTarifasPage_Template_input_ngModelChange_35_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formTemporada.prioridad, $event) || (ctx.formTemporada.prioridad = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "p", 21);
      \u0275\u0275text(37, "Mayor n\xFAmero gana si dos temporadas se solapan.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "div", 22)(39, "button", 23);
      \u0275\u0275listener("click", function AdminTarifasPage_Template_button_click_39_listener() {
        return ctx.modalTemporada.set(false);
      });
      \u0275\u0275text(40, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "button", 24);
      \u0275\u0275listener("click", function AdminTarifasPage_Template_button_click_41_listener() {
        return ctx.guardarTemporada();
      });
      \u0275\u0275text(42, " Crear ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(43, "app-modal", 25);
      \u0275\u0275listener("cerrar", function AdminTarifasPage_Template_app_modal_cerrar_43_listener() {
        return ctx.modalTarifa.set(false);
      });
      \u0275\u0275elementStart(44, "div", 11)(45, "div")(46, "label", 26);
      \u0275\u0275text(47, "Temporada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "select", 27);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminTarifasPage_Template_select_ngModelChange_48_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formTarifa.temporadaId, $event) || (ctx.formTarifa.temporadaId = $event);
        return $event;
      });
      \u0275\u0275repeaterCreate(49, AdminTarifasPage_For_50_Template, 2, 2, "option", 6, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(51, "div", 14)(52, "div")(53, "label", 28);
      \u0275\u0275text(54, "Precio por noche");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "input", 29);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminTarifasPage_Template_input_ngModelChange_55_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formTarifa.precioNoche, $event) || (ctx.formTarifa.precioNoche = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div")(57, "label", 30);
      \u0275\u0275text(58, "M\xEDnimo de noches");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "input", 31);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminTarifasPage_Template_input_ngModelChange_59_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formTarifa.minimoNoches, $event) || (ctx.formTarifa.minimoNoches = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(60, "div", 22)(61, "button", 23);
      \u0275\u0275listener("click", function AdminTarifasPage_Template_button_click_61_listener() {
        return ctx.modalTarifa.set(false);
      });
      \u0275\u0275text(62, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "button", 24);
      \u0275\u0275listener("click", function AdminTarifasPage_Template_button_click_63_listener() {
        return ctx.guardarTarifa();
      });
      \u0275\u0275text(64, " Guardar ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275twoWayProperty("ngModel", ctx.sedeId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.sedes());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.tabs);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.tab() === "temporadas" ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tab() === "tarifas" ? 16 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("abierto", ctx.modalTemporada());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.formTemporada.nombre);
      \u0275\u0275control();
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.formTemporada.fechaInicio);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.formTemporada.fechaFin);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.formTemporada.prioridad);
      \u0275\u0275control();
      \u0275\u0275advance(6);
      \u0275\u0275property("disabled", ctx.guardando());
      \u0275\u0275advance(2);
      \u0275\u0275property("abierto", ctx.modalTarifa());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.formTarifa.temporadaId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.temporadas());
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.formTarifa.precioNoche);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.formTarifa.minimoNoches);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.guardando());
    }
  }, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, MinValidator, NgModel, EmptyStateComponent, ModalComponent, SolesPipe, FechaCortaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminTarifasPage, [{
    type: Component,
    args: [{
      selector: "app-admin-tarifas",
      standalone: true,
      imports: [CommonModule, FormsModule, SolesPipe, FechaCortaPipe, EmptyStateComponent, ModalComponent],
      template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Ingresos</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Tarifas</h1>
          <p class="mt-1 text-[13px] text-ink-500">
            Precio por noche seg\xFAn categor\xEDa y temporada.
          </p>
        </div>

        <select class="field !w-auto !min-h-0 !py-2 text-[12px]" [(ngModel)]="sedeId" (change)="cargar()">
          @for (sede of sedes(); track sede.id) {
            <option [ngValue]="sede.id">{{ sede.nombre }}</option>
          }
        </select>
      </div>

      <div class="flex gap-1.5">
        @for (t of tabs; track t.valor) {
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition"
            [class]="tab() === t.valor
              ? 'bg-ink-900 text-white shadow-sm'
              : 'bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50'"
            (click)="tab.set(t.valor)"
          >
            {{ t.etiqueta }}
          </button>
        }
      </div>

      <!-- TEMPORADAS -->
      @if (tab() === 'temporadas') {
        <div class="flex justify-end">
          <button type="button" class="btn-primary btn-sm" (click)="abrirTemporada()">
            + Nueva temporada
          </button>
        </div>

        @if (temporadas().length === 0) {
          <app-empty-state icono="\u{1F4C5}" titulo="Sin temporadas"
            mensaje="Crea temporadas (alta, baja, feriados) para definir precios diferenciados." />
        } @else {
          <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            @for (t of temporadas(); track t.id) {
              <article class="card p-5">
                <div class="flex items-start justify-between">
                  <p class="font-display text-[17px] font-semibold text-ink-900">{{ t.nombre }}</p>
                  <span class="badge-neutral text-[10px]">Prioridad {{ t.prioridad }}</span>
                </div>
                <p class="mt-2 text-[12px] text-ink-600">
                  {{ t.fechaInicio | fechaCorta }} \u2192 {{ t.fechaFin | fechaCorta }}
                </p>
                <p class="mt-1 text-[10px] text-ink-400">
                  Si dos temporadas se solapan, gana la de mayor prioridad.
                </p>
              </article>
            }
          </div>
        }
      }

      <!-- TARIFAS -->
      @if (tab() === 'tarifas') {
        <div class="grid gap-5 lg:grid-cols-[280px_1fr]">
          <!-- Selector de categor\xEDa -->
          <div class="card overflow-hidden self-start">
            <div class="border-b border-ink-100 px-4 py-3">
              <h2 class="text-[11px] font-bold uppercase tracking-wider text-ink-900">Categor\xEDas</h2>
            </div>
            <ul class="divide-y divide-ink-100">
              @for (c of categorias(); track c.id) {
                <li>
                  <button
                    type="button"
                    class="w-full px-4 py-3 text-left text-[12px] transition"
                    [class]="categoriaSeleccionada()?.id === c.id
                      ? 'bg-brand-50 font-semibold text-brand-800'
                      : 'text-ink-700 hover:bg-ink-50'"
                    (click)="seleccionarCategoria(c)"
                  >
                    {{ c.nombre }}
                  </button>
                </li>
              }
            </ul>
          </div>

          <!-- Tarifas de la categor\xEDa -->
          <div class="space-y-4">
            @if (!categoriaSeleccionada()) {
              <app-empty-state icono="\u{1F4B0}" titulo="Selecciona una categor\xEDa"
                mensaje="Elige una categor\xEDa para ver y editar sus tarifas por temporada." />
            } @else {
              <div class="card overflow-hidden">
                <div class="flex items-center justify-between border-b border-ink-100 px-5 py-4">
                  <div>
                    <h2 class="text-[13px] font-semibold text-ink-900">
                      {{ categoriaSeleccionada()!.nombre }}
                    </h2>
                    <p class="text-[10px] text-ink-400">
                      Una tarifa por temporada
                    </p>
                  </div>
                  <button type="button" class="btn-primary btn-sm" (click)="abrirTarifa()">
                    + Tarifa
                  </button>
                </div>

                @if (tarifas().length === 0) {
                  <p class="px-5 py-8 text-center text-[12px] text-ink-400">
                    Esta categor\xEDa no tiene tarifas. Sin tarifa no se puede reservar.
                  </p>
                } @else {
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Temporada</th>
                        <th>Vigencia</th>
                        <th class="text-right">Precio/noche</th>
                        <th class="text-right">M\xEDn. noches</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (t of tarifas(); track t.id) {
                        <tr>
                          <td class="font-medium">{{ t.temporadaNombre }}</td>
                          <td class="text-[11px] text-ink-500">
                            {{ vigenciaDe(t.temporadaId) }}
                          </td>
                          <td class="text-right font-semibold tabular-nums">
                            {{ t.precioNoche | soles }}
                          </td>
                          <td class="text-right tabular-nums">{{ t.minimoNoches }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                }
              </div>

              <div class="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3">
                <p class="text-[11px] leading-relaxed text-sky-800">
                  <strong>C\xF3mo funciona:</strong> al crear una reserva, el servidor busca la
                  tarifa de la temporada que cubre la fecha de entrada. Ese precio se
                  <strong>congela</strong> en la reserva: si luego cambias la tarifa, el historial
                  no se altera.
                </p>
              </div>
            }
          </div>
        </div>
      }
    </div>

    <!-- Modal temporada -->
    <app-modal [abierto]="modalTemporada()" titulo="Nueva temporada" (cerrar)="modalTemporada.set(false)">
      <div class="space-y-4">
        <div>
          <label for="nombreTemp" class="label">Nombre</label>
          <input id="nombreTemp" class="field" [(ngModel)]="formTemporada.nombre"
                 placeholder="Temporada alta, Feriados Patrios..." />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="inicio" class="label">Inicio</label>
            <input id="inicio" type="date" class="field" [(ngModel)]="formTemporada.fechaInicio" />
          </div>
          <div>
            <label for="fin" class="label">Fin</label>
            <input id="fin" type="date" class="field" [(ngModel)]="formTemporada.fechaFin" />
          </div>
        </div>
        <div>
          <label for="prioridad" class="label">Prioridad</label>
          <input id="prioridad" type="number" min="0" class="field"
                 [(ngModel)]="formTemporada.prioridad" />
          <p class="hint">Mayor n\xFAmero gana si dos temporadas se solapan.</p>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalTemporada.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarTemporada()">
            Crear
          </button>
        </div>
      </div>
    </app-modal>

    <!-- Modal tarifa -->
    <app-modal [abierto]="modalTarifa()" titulo="Nueva tarifa" (cerrar)="modalTarifa.set(false)">
      <div class="space-y-4">
        <div>
          <label for="temporada" class="label">Temporada</label>
          <select id="temporada" class="field" [(ngModel)]="formTarifa.temporadaId">
            @for (t of temporadas(); track t.id) {
              <option [ngValue]="t.id">{{ t.nombre }}</option>
            }
          </select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="precio" class="label">Precio por noche</label>
            <input id="precio" type="number" min="0.01" step="0.01" class="field"
                   [(ngModel)]="formTarifa.precioNoche" />
          </div>
          <div>
            <label for="minimo" class="label">M\xEDnimo de noches</label>
            <input id="minimo" type="number" min="1" class="field"
                   [(ngModel)]="formTarifa.minimoNoches" />
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalTarifa.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarTarifa()">
            Guardar
          </button>
        </div>
      </div>
    </app-modal>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminTarifasPage, { className: "AdminTarifasPage", filePath: "src/app/features/admin/admin-tarifas.page.ts", lineNumber: 251 });
})();
export {
  AdminTarifasPage
};
//# debugId=0e224f86-8f04-5cb2-87a7-ee2162498f0f
//# sourceMappingURL=chunk-J573RYZJ.js.map
