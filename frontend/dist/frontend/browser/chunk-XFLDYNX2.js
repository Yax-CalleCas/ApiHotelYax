import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
  OperacionesService
} from "./chunk-NS3O5NHL.js";
import "./chunk-DJ6P6BD5.js";
import {
  InventarioService
} from "./chunk-D3FJW2DC.js";
import {
  EmptyStateComponent
} from "./chunk-GRIL6XFN.js";
import {
  NotificationService
} from "./chunk-FN6B43VB.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-AZY5T3L4.js";
import {
  FechaPipe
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
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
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

// src/app/features/admin/admin-tareas.page.ts
var _c0 = () => [1, 2, 3];
var _forTrack0 = ($index, $item) => $item.valor;
var _forTrack1 = ($index, $item) => $item.id;
function AdminTareasPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function AdminTareasPage_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.abrirCrear());
    });
    \u0275\u0275text(1, "+ Nueva tarea");
    \u0275\u0275elementEnd();
  }
}
function AdminTareasPage_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function AdminTareasPage_For_12_Template_button_click_0_listener() {
      const f_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cambiarFiltro(f_r4.valor));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.filtro() === f_r4.valor ? "bg-ink-900 text-white shadow-sm" : "bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", f_r4.etiqueta, " ");
  }
}
function AdminTareasPage_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 14);
  }
}
function AdminTareasPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, AdminTareasPage_Conditional_13_For_2_Template, 1, 0, "div", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function AdminTareasPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 9);
  }
}
function AdminTareasPage_Conditional_15_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1, "\u26A1 URGENTE \u2014 llega hu\xE9sped");
    \u0275\u0275elementEnd();
  }
}
function AdminTareasPage_Conditional_15_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "fecha");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Inicio: ", \u0275\u0275pipeBind1(2, 1, t_r5.inicioEn));
  }
}
function AdminTareasPage_Conditional_15_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function AdminTareasPage_Conditional_15_For_2_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const t_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.avanzar(t_r5, "EN_PROCESO"));
    });
    \u0275\u0275text(1, " Iniciar limpieza ");
    \u0275\u0275elementEnd();
  }
}
function AdminTareasPage_Conditional_15_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function AdminTareasPage_Conditional_15_For_2_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const t_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.avanzar(t_r5, "COMPLETADA"));
    });
    \u0275\u0275text(1, " Marcar completada ");
    \u0275\u0275elementEnd();
  }
}
function AdminTareasPage_Conditional_15_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function AdminTareasPage_Conditional_15_For_2_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const t_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.avanzar(t_r5, "VERIFICADA"));
    });
    \u0275\u0275text(1, " \u2713 Verificar y liberar ");
    \u0275\u0275elementEnd();
  }
}
function AdminTareasPage_Conditional_15_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1, "Pendiente de verificaci\xF3n del supervisor");
    \u0275\u0275elementEnd();
  }
}
function AdminTareasPage_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 16)(1, "div", 17)(2, "div", 18)(3, "div")(4, "p", 19);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 20);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, AdminTareasPage_Conditional_15_For_2_Conditional_10_Template, 2, 0, "p", 21);
    \u0275\u0275conditionalCreate(11, AdminTareasPage_Conditional_15_For_2_Conditional_11_Template, 3, 3, "p", 22);
    \u0275\u0275elementStart(12, "div", 23);
    \u0275\u0275conditionalCreate(13, AdminTareasPage_Conditional_15_For_2_Conditional_13_Template, 2, 0, "button", 5);
    \u0275\u0275conditionalCreate(14, AdminTareasPage_Conditional_15_For_2_Conditional_14_Template, 2, 0, "button", 5);
    \u0275\u0275conditionalCreate(15, AdminTareasPage_Conditional_15_For_2_Conditional_15_Template, 2, 0, "button", 5);
    \u0275\u0275conditionalCreate(16, AdminTareasPage_Conditional_15_For_2_Conditional_16_Template, 2, 0, "p", 24);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(t_r5.prioridad === "URGENTE" ? "border-l-4 border-l-amber-500" : "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" Hab. ", t_r5.habitacionNumero, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5.tipo);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.claseEstado(t_r5.estado));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r5.estado);
    \u0275\u0275advance();
    \u0275\u0275conditional(t_r5.prioridad === "URGENTE" ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(t_r5.inicioEn ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(t_r5.estado === "PENDIENTE" ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(t_r5.estado === "EN_PROCESO" ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(t_r5.estado === "COMPLETADA" && (ctx_r1.auth.esAdmin() || ctx_r1.auth.esGerente()) ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(t_r5.estado === "COMPLETADA" && !ctx_r1.auth.esAdmin() && !ctx_r1.auth.esGerente() ? 16 : -1);
  }
}
function AdminTareasPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275repeaterCreate(1, AdminTareasPage_Conditional_15_For_2_Template, 17, 13, "article", 15, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.tareas());
  }
}
function AdminTareasPage_Conditional_16_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r10 = ctx.$implicit;
    \u0275\u0275property("ngValue", h_r10.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("Hab. ", h_r10.numero, " \xB7 ", h_r10.estado);
  }
}
function AdminTareasPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "button", 25);
    \u0275\u0275listener("click", function AdminTareasPage_Conditional_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.modalCrear.set(false));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 26)(3, "h2", 27);
    \u0275\u0275text(4, "Nueva tarea de limpieza");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 28)(6, "div")(7, "label", 29);
    \u0275\u0275text(8, "Habitaci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "select", 30);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminTareasPage_Conditional_16_Template_select_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.nueva.habitacionId, $event) || (ctx_r1.nueva.habitacionId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(10, AdminTareasPage_Conditional_16_For_11_Template, 2, 3, "option", 31, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div")(13, "label", 32);
    \u0275\u0275text(14, "Tipo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "select", 33);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminTareasPage_Conditional_16_Template_select_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.nueva.tipo, $event) || (ctx_r1.nueva.tipo = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(16, "option", 34);
    \u0275\u0275text(17, "Salida (check-out)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "option", 35);
    \u0275\u0275text(19, "Estancia (cambio de toallas)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "option", 36);
    \u0275\u0275text(21, "Profunda");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div")(23, "label", 37);
    \u0275\u0275text(24, "Prioridad");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "select", 38);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminTareasPage_Conditional_16_Template_select_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.nueva.prioridad, $event) || (ctx_r1.nueva.prioridad = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(26, "option", 39);
    \u0275\u0275text(27, "Normal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "option", 40);
    \u0275\u0275text(29, "Urgente");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(30, "div", 41)(31, "button", 42);
    \u0275\u0275listener("click", function AdminTareasPage_Conditional_16_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.modalCrear.set(false));
    });
    \u0275\u0275text(32, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 43);
    \u0275\u0275listener("click", function AdminTareasPage_Conditional_16_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.crear());
    });
    \u0275\u0275text(34, "Crear tarea");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.nueva.habitacionId);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.habitaciones());
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.nueva.tipo);
    \u0275\u0275control();
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.nueva.prioridad);
    \u0275\u0275control();
  }
}
var AdminTareasPage = class _AdminTareasPage {
  auth = inject(AuthService);
  operaciones = inject(OperacionesService);
  inventario = inject(InventarioService);
  notify = inject(NotificationService);
  tareas = signal(
    [],
    ...ngDevMode ? [{ debugName: "tareas" }] : (
      /* istanbul ignore next */
      []
    )
  );
  habitaciones = signal(
    [],
    ...ngDevMode ? [{ debugName: "habitaciones" }] : (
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
  filtro = signal(
    "PENDIENTE",
    ...ngDevMode ? [{ debugName: "filtro" }] : (
      /* istanbul ignore next */
      []
    )
  );
  modalCrear = signal(
    false,
    ...ngDevMode ? [{ debugName: "modalCrear" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nueva = { habitacionId: 0, tipo: "SALIDA", prioridad: "NORMAL" };
  filtros = [
    { valor: null, etiqueta: "Todas" },
    { valor: "PENDIENTE", etiqueta: "Pendientes" },
    { valor: "EN_PROCESO", etiqueta: "En proceso" },
    { valor: "COMPLETADA", etiqueta: "Completadas" }
  ];
  ngOnInit() {
    this.cargar();
    this.inventario.habitaciones(this.auth.sedePrincipal()?.id ?? 1).subscribe((l) => {
      this.habitaciones.set(l.habitaciones);
      this.nueva.habitacionId = l.habitaciones[0]?.id ?? 0;
    });
  }
  cambiarFiltro(valor) {
    this.filtro.set(valor);
    this.cargar();
  }
  claseEstado(estado) {
    switch (estado) {
      case "PENDIENTE":
        return "badge-warn";
      case "EN_PROCESO":
        return "badge-info";
      case "COMPLETADA":
        return "badge-brand";
      case "VERIFICADA":
        return "badge-neutral";
      default:
        return "badge-neutral";
    }
  }
  avanzar(t, estado) {
    this.operaciones.actualizarTarea(t.id, estado).subscribe({
      next: () => {
        this.notify.exito(estado === "VERIFICADA" ? "Habitaci\xF3n liberada." : "Tarea actualizada.");
        this.cargar();
      },
      error: (err) => this.notify.error(err?.error?.message ?? "No se pudo actualizar la tarea.")
    });
  }
  abrirCrear() {
    this.modalCrear.set(true);
  }
  crear() {
    this.operaciones.crearTarea({
      habitacionId: this.nueva.habitacionId,
      tipo: this.nueva.tipo,
      prioridad: this.nueva.prioridad
    }).subscribe({
      next: () => {
        this.modalCrear.set(false);
        this.notify.exito("Tarea creada.");
        this.cargar();
      },
      error: (err) => this.notify.error(err?.error?.message ?? "No se pudo crear la tarea.")
    });
  }
  cargar() {
    this.cargando.set(true);
    this.operaciones.tareas(this.filtro() ?? void 0).subscribe({
      next: (data) => {
        this.tareas.set(data);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false)
    });
  }
  static \u0275fac = function AdminTareasPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminTareasPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminTareasPage, selectors: [["app-admin-tareas"]], decls: 17, vars: 3, consts: [[1, "space-y-5"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-brand-700"], [1, "mt-1", "font-display", "text-[26px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-1", "text-[13px]", "text-ink-500"], ["type", "button", 1, "btn-primary", "btn-sm"], [1, "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "class"], [1, "space-y-3"], ["icono", "\u{1F9F9}", "titulo", "Sin tareas", "mensaje", "No hay tareas de limpieza en este estado."], [1, "grid", "gap-3", "md:grid-cols-2", "xl:grid-cols-3"], [1, "fixed", "inset-0", "z-50", "flex", "items-center", "justify-center", "p-4"], ["type", "button", 1, "btn-primary", "btn-sm", 3, "click"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "click"], [1, "card", "h-20", "animate-pulse"], [1, "card", "overflow-hidden", 3, "class"], [1, "card", "overflow-hidden"], [1, "p-4"], [1, "flex", "items-start", "justify-between", "gap-2"], [1, "font-display", "text-[20px]", "font-semibold", "leading-none", "text-ink-900"], [1, "mt-1", "text-[11px]", "text-ink-500"], [1, "mt-2", "text-[10px]", "font-semibold", "text-warn-700"], [1, "mt-2", "text-[10px]", "text-ink-400"], [1, "mt-3", "flex", "flex-wrap", "gap-1.5", "border-t", "border-ink-100", "pt-3"], [1, "text-[10px]", "text-ink-400"], ["type", "button", 1, "absolute", "inset-0", "bg-ink-950/45", 3, "click"], [1, "relative", "z-10", "w-full", "max-w-md", "rounded-2xl", "bg-white", "p-6", "shadow-2xl"], [1, "font-display", "text-[17px]", "font-semibold"], [1, "mt-4", "space-y-3"], ["for", "hab", 1, "label"], ["id", "hab", 1, "field", 3, "ngModelChange", "ngModel"], [3, "ngValue"], ["for", "tipo", 1, "label"], ["id", "tipo", 1, "field", 3, "ngModelChange", "ngModel"], ["value", "SALIDA"], ["value", "ESTANCIA"], ["value", "PROFUNDA"], ["for", "prio", 1, "label"], ["id", "prio", 1, "field", 3, "ngModelChange", "ngModel"], ["value", "NORMAL"], ["value", "URGENTE"], [1, "mt-5", "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", 3, "click"]], template: function AdminTareasPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
      \u0275\u0275text(4, "Operaci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, "Housekeeping");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 4);
      \u0275\u0275text(8, " Una habitaci\xF3n solo pasa a disponible cuando la tarea est\xE1 verificada. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(9, AdminTareasPage_Conditional_9_Template, 2, 0, "button", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 6);
      \u0275\u0275repeaterCreate(11, AdminTareasPage_For_12_Template, 2, 3, "button", 7, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(13, AdminTareasPage_Conditional_13_Template, 3, 1, "div", 8)(14, AdminTareasPage_Conditional_14_Template, 1, 0, "app-empty-state", 9)(15, AdminTareasPage_Conditional_15_Template, 3, 0, "div", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(16, AdminTareasPage_Conditional_16_Template, 35, 3, "div", 11);
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275conditional(ctx.auth.esAdmin() || ctx.auth.esRecepcionista() ? 9 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.filtros);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.cargando() ? 13 : ctx.tareas().length === 0 ? 14 : 15);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.modalCrear() ? 16 : -1);
    }
  }, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, SelectControlValueAccessor, NgControlStatus, NgModel, EmptyStateComponent, FechaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminTareasPage, [{
    type: Component,
    args: [{
      selector: "app-admin-tareas",
      standalone: true,
      imports: [CommonModule, FormsModule, EmptyStateComponent, FechaPipe],
      template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Operaci\xF3n</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Housekeeping</h1>
          <p class="mt-1 text-[13px] text-ink-500">
            Una habitaci\xF3n solo pasa a disponible cuando la tarea est\xE1 verificada.
          </p>
        </div>

        @if (auth.esAdmin() || auth.esRecepcionista()) {
          <button type="button" class="btn-primary btn-sm" (click)="abrirCrear()">+ Nueva tarea</button>
        }
      </div>

      <!-- Tabs -->
      <div class="flex flex-wrap gap-1.5">
        @for (f of filtros; track f.valor) {
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition"
            [class]="filtro() === f.valor
              ? 'bg-ink-900 text-white shadow-sm'
              : 'bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50'"
            (click)="cambiarFiltro(f.valor)"
          >
            {{ f.etiqueta }}
          </button>
        }
      </div>

      @if (cargando()) {
        <div class="space-y-3">
          @for (n of [1, 2, 3]; track n) { <div class="card h-20 animate-pulse"></div> }
        </div>
      } @else if (tareas().length === 0) {
        <app-empty-state icono="\u{1F9F9}" titulo="Sin tareas" mensaje="No hay tareas de limpieza en este estado." />
      } @else {
        <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          @for (t of tareas(); track t.id) {
            <article class="card overflow-hidden" [class]="t.prioridad === 'URGENTE' ? 'border-l-4 border-l-amber-500' : ''">
              <div class="p-4">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <p class="font-display text-[20px] font-semibold leading-none text-ink-900">
                      Hab. {{ t.habitacionNumero }}
                    </p>
                    <p class="mt-1 text-[11px] text-ink-500">{{ t.tipo }}</p>
                  </div>
                  <span [class]="claseEstado(t.estado)">{{ t.estado }}</span>
                </div>

                @if (t.prioridad === 'URGENTE') {
                  <p class="mt-2 text-[10px] font-semibold text-warn-700">\u26A1 URGENTE \u2014 llega hu\xE9sped</p>
                }

                @if (t.inicioEn) {
                  <p class="mt-2 text-[10px] text-ink-400">Inicio: {{ t.inicioEn | fecha }}</p>
                }

                <div class="mt-3 flex flex-wrap gap-1.5 border-t border-ink-100 pt-3">
                  @if (t.estado === 'PENDIENTE') {
                    <button type="button" class="btn-primary btn-sm" (click)="avanzar(t, 'EN_PROCESO')">
                      Iniciar limpieza
                    </button>
                  }
                  @if (t.estado === 'EN_PROCESO') {
                    <button type="button" class="btn-primary btn-sm" (click)="avanzar(t, 'COMPLETADA')">
                      Marcar completada
                    </button>
                  }
                  @if (t.estado === 'COMPLETADA' && (auth.esAdmin() || auth.esGerente())) {
                    <button type="button" class="btn-primary btn-sm" (click)="avanzar(t, 'VERIFICADA')">
                      \u2713 Verificar y liberar
                    </button>
                  }
                  @if (t.estado === 'COMPLETADA' && !auth.esAdmin() && !auth.esGerente()) {
                    <p class="text-[10px] text-ink-400">Pendiente de verificaci\xF3n del supervisor</p>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      }
    </div>

    <!-- Modal crear tarea -->
    @if (modalCrear()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <button type="button" class="absolute inset-0 bg-ink-950/45" (click)="modalCrear.set(false)"></button>
        <div class="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
          <h2 class="font-display text-[17px] font-semibold">Nueva tarea de limpieza</h2>

          <div class="mt-4 space-y-3">
            <div>
              <label for="hab" class="label">Habitaci\xF3n</label>
              <select id="hab" class="field" [(ngModel)]="nueva.habitacionId">
                @for (h of habitaciones(); track h.id) {
                  <option [ngValue]="h.id">Hab. {{ h.numero }} \xB7 {{ h.estado }}</option>
                }
              </select>
            </div>
            <div>
              <label for="tipo" class="label">Tipo</label>
              <select id="tipo" class="field" [(ngModel)]="nueva.tipo">
                <option value="SALIDA">Salida (check-out)</option>
                <option value="ESTANCIA">Estancia (cambio de toallas)</option>
                <option value="PROFUNDA">Profunda</option>
              </select>
            </div>
            <div>
              <label for="prio" class="label">Prioridad</label>
              <select id="prio" class="field" [(ngModel)]="nueva.prioridad">
                <option value="NORMAL">Normal</option>
                <option value="URGENTE">Urgente</option>
              </select>
            </div>
          </div>

          <div class="mt-5 flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="modalCrear.set(false)">Cancelar</button>
            <button type="button" class="btn-primary" (click)="crear()">Crear tarea</button>
          </div>
        </div>
      </div>
    }
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminTareasPage, { className: "AdminTareasPage", filePath: "src/app/features/admin/admin-tareas.page.ts", lineNumber: 147 });
})();
export {
  AdminTareasPage
};
//# debugId=8af1885c-374c-5537-a42b-771515020b05
//# sourceMappingURL=chunk-XFLDYNX2.js.map
