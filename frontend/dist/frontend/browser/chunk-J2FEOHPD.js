import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import "./chunk-DJ6P6BD5.js";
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
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-AZY5T3L4.js";
import {
  EstadoHabitacionPipe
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

// src/app/features/admin/admin-habitaciones.page.ts
var _c0 = () => [1, 2, 3, 4, 5, 6];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.valor;
function AdminHabitacionesPage_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 7);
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
function AdminHabitacionesPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function AdminHabitacionesPage_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.abrirCrear());
    });
    \u0275\u0275text(1, "+ Nueva habitaci\xF3n");
    \u0275\u0275elementEnd();
  }
}
function AdminHabitacionesPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 33)(2, "p", 34);
    \u0275\u0275text(3, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 35);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 33)(7, "p", 34);
    \u0275\u0275text(8, "Disponibles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 36);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 33)(12, "p", 34);
    \u0275\u0275text(13, "Ocupadas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 35);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 33)(17, "p", 34);
    \u0275\u0275text(18, "Limpieza");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 37);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 33)(22, "p", 34);
    \u0275\u0275text(23, "Mantenimiento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 38);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r4 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(r_r4.total);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(r_r4.disponibles);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(r_r4.ocupadas);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(r_r4.limpieza);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(r_r4.mantenimiento);
  }
}
function AdminHabitacionesPage_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function AdminHabitacionesPage_For_17_Template_button_click_0_listener() {
      const f_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filtrar(f_r6.valor));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.estadoFiltro() === f_r6.valor ? "bg-ink-900 text-white shadow-sm" : "bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", f_r6.etiqueta, " ");
  }
}
function AdminHabitacionesPage_Conditional_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 40);
  }
}
function AdminHabitacionesPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275repeaterCreate(1, AdminHabitacionesPage_Conditional_18_For_2_Template, 1, 0, "div", 40, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function AdminHabitacionesPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 13);
  }
}
function AdminHabitacionesPage_Conditional_20_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 42)(1, "button", 43);
    \u0275\u0275listener("click", function AdminHabitacionesPage_Conditional_20_For_2_Template_button_click_1_listener() {
      const h_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.abrirDetalle(h_r8));
    });
    \u0275\u0275elementStart(2, "p", 44);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 45);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 45);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 46);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "estadoHabitacion");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const h_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(ctx_r2.bordePorEstado(h_r8.estado));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(h_r8.numero);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(h_r8.categoriaNombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Piso ", h_r8.pisoNumero);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r2.badgePorEstado(h_r8.estado));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 8, h_r8.estado), " ");
  }
}
function AdminHabitacionesPage_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, AdminHabitacionesPage_Conditional_20_For_2_Template, 11, 10, "article", 41, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.habitaciones());
  }
}
function AdminHabitacionesPage_Conditional_22_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 47);
  }
  if (rf & 2) {
    const h_r9 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx)("alt", h_r9.categoriaNombre);
  }
}
function AdminHabitacionesPage_Conditional_22_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "p", 56);
    \u0275\u0275text(2, " La habitaci\xF3n est\xE1 ocupada. Solo el check-out del hu\xE9sped puede liberarla. ");
    \u0275\u0275elementEnd()();
  }
}
function AdminHabitacionesPage_Conditional_22_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "p", 57);
    \u0275\u0275text(2, " Est\xE1 en limpieza. Solo housekeeping puede liberarla al verificar la tarea. ");
    \u0275\u0275elementEnd()();
  }
}
function AdminHabitacionesPage_Conditional_22_Conditional_26_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function AdminHabitacionesPage_Conditional_22_Conditional_26_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const h_r9 = \u0275\u0275nextContext(2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cambiarEstado(h_r9, "DISPONIBLE"));
    });
    \u0275\u0275text(1, " Marcar disponible ");
    \u0275\u0275elementEnd();
  }
}
function AdminHabitacionesPage_Conditional_22_Conditional_26_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275listener("click", function AdminHabitacionesPage_Conditional_22_Conditional_26_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const h_r9 = \u0275\u0275nextContext(2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.abrirBloqueo(h_r9, "MANTENIMIENTO"));
    });
    \u0275\u0275text(1, " Mantenimiento ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 61);
    \u0275\u0275listener("click", function AdminHabitacionesPage_Conditional_22_Conditional_26_Conditional_5_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r11);
      const h_r9 = \u0275\u0275nextContext(2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.abrirBloqueo(h_r9, "FUERA_SERVICIO"));
    });
    \u0275\u0275text(3, " Fuera de servicio ");
    \u0275\u0275elementEnd();
  }
}
function AdminHabitacionesPage_Conditional_22_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "p", 58);
    \u0275\u0275text(2, "Cambiar estado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 59);
    \u0275\u0275conditionalCreate(4, AdminHabitacionesPage_Conditional_22_Conditional_26_Conditional_4_Template, 2, 0, "button", 8);
    \u0275\u0275conditionalCreate(5, AdminHabitacionesPage_Conditional_22_Conditional_26_Conditional_5_Template, 4, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r9 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275conditional(h_r9.estado !== "DISPONIBLE" ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(h_r9.estado === "DISPONIBLE" ? 5 : -1);
  }
}
function AdminHabitacionesPage_Conditional_22_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275listener("click", function AdminHabitacionesPage_Conditional_22_Conditional_27_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const h_r9 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.abrirEditar(h_r9));
    });
    \u0275\u0275text(1, " Editar datos de la habitaci\xF3n ");
    \u0275\u0275elementEnd();
  }
}
function AdminHabitacionesPage_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275conditionalCreate(1, AdminHabitacionesPage_Conditional_22_Conditional_1_Template, 1, 2, "img", 47);
    \u0275\u0275elementStart(2, "div", 48)(3, "div", 49)(4, "p", 50);
    \u0275\u0275text(5, "Categor\xEDa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 51);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 49)(9, "p", 50);
    \u0275\u0275text(10, "Piso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 51);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 49)(14, "p", 50);
    \u0275\u0275text(15, "Capacidad");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 51);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 49)(19, "p", 50);
    \u0275\u0275text(20, "Estado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 51);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "estadoHabitacion");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(24, AdminHabitacionesPage_Conditional_22_Conditional_24_Template, 3, 0, "div", 52);
    \u0275\u0275conditionalCreate(25, AdminHabitacionesPage_Conditional_22_Conditional_25_Template, 3, 0, "div", 53);
    \u0275\u0275conditionalCreate(26, AdminHabitacionesPage_Conditional_22_Conditional_26_Template, 6, 2, "div", 54);
    \u0275\u0275conditionalCreate(27, AdminHabitacionesPage_Conditional_22_Conditional_27_Template, 2, 0, "button", 55);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const h_r9 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = ctx_r2.fotoDe(h_r9)) ? 1 : -1, tmp_2_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(h_r9.categoriaNombre);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(h_r9.pisoNumero);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", h_r9.capacidadAdultos, " adulto(s) + ", h_r9.capacidadNinos, " ni\xF1o(s)");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 10, h_r9.estado));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(h_r9.estado === "OCUPADA" ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(h_r9.estado === "LIMPIEZA" ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.auth.esAdmin() && h_r9.estado !== "OCUPADA" && h_r9.estado !== "LIMPIEZA" ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.auth.esAdmin() && h_r9.estado !== "OCUPADA" ? 27 : -1);
  }
}
function AdminHabitacionesPage_For_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r13 = ctx.$implicit;
    \u0275\u0275property("ngValue", p_r13.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Piso ", p_r13.numero);
  }
}
function AdminHabitacionesPage_For_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r14 = ctx.$implicit;
    \u0275\u0275property("ngValue", c_r14.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r14.nombre);
  }
}
function AdminHabitacionesPage_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 30)(1, "input", 63);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminHabitacionesPage_Conditional_52_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.activo, $event) || (ctx_r2.form.activo = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " Habitaci\xF3n activa ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.activo);
    \u0275\u0275control();
  }
}
var AdminHabitacionesPage = class _AdminHabitacionesPage {
  auth = inject(AuthService);
  inventario = inject(InventarioService);
  notify = inject(NotificationService);
  sedes = signal(
    [],
    ...ngDevMode ? [{ debugName: "sedes" }] : (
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
  resumen = signal(
    null,
    ...ngDevMode ? [{ debugName: "resumen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  pisos = signal(
    [],
    ...ngDevMode ? [{ debugName: "pisos" }] : (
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
  cargando = signal(
    true,
    ...ngDevMode ? [{ debugName: "cargando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  seleccionada = signal(
    null,
    ...ngDevMode ? [{ debugName: "seleccionada" }] : (
      /* istanbul ignore next */
      []
    )
  );
  bloqueando = signal(
    null,
    ...ngDevMode ? [{ debugName: "bloqueando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  modalForm = signal(
    false,
    ...ngDevMode ? [{ debugName: "modalForm" }] : (
      /* istanbul ignore next */
      []
    )
  );
  editando = signal(
    null,
    ...ngDevMode ? [{ debugName: "editando" }] : (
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
  estadoFiltro = signal(
    null,
    ...ngDevMode ? [{ debugName: "estadoFiltro" }] : (
      /* istanbul ignore next */
      []
    )
  );
  motivoBloqueo = "";
  estadoBloquear = "MANTENIMIENTO";
  form = { pisoId: 0, categoriaId: 0, numero: "", activo: true };
  filtros = [
    { valor: null, etiqueta: "Todas" },
    { valor: "DISPONIBLE", etiqueta: "Disponibles" },
    { valor: "OCUPADA", etiqueta: "Ocupadas" },
    { valor: "LIMPIEZA", etiqueta: "Limpieza" },
    { valor: "MANTENIMIENTO", etiqueta: "Mantenimiento" }
  ];
  ngOnInit() {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0)
        this.sedeId = data[0].id;
      this.cargar();
      this.cargarAuxiliares();
    });
  }
  cargar() {
    this.cargando.set(true);
    this.inventario.habitaciones(this.sedeId, this.estadoFiltro() ?? void 0).subscribe({
      next: (lista) => {
        this.habitaciones.set(lista.habitaciones);
        this.resumen.set(lista.resumen);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false)
    });
  }
  /** Cambio de sede: recarga tablero y auxiliares (pisos/categorias de esa sede). */
  cambiarSede(id) {
    this.sedeId = id;
    this.estadoFiltro.set(null);
    this.cargar();
    this.cargarAuxiliares();
  }
  filtrar(estado) {
    this.estadoFiltro.set(estado);
    this.cargar();
  }
  /** Foto de la categoría de la habitación; respaldo local por nombre. */
  fotoDe(h) {
    const categoria = this.categorias().find((c) => c.id === h.categoriaId);
    if (categoria?.imagenUrl)
      return categoria.imagenUrl;
    const n = h.categoriaNombre.toLowerCase();
    if (n.includes("suite") || n.includes("presidencial"))
      return "/img/habitaciones/suite.jpg";
    if (n.includes("matrimonial"))
      return "/img/habitaciones/matrimonial.jpg";
    if (n.includes("doble"))
      return "/img/habitaciones/doble.jpg";
    if (n.includes("simple") || n.includes("individual") || n.includes("est\xE1ndar") || n.includes("estandar")) {
      return "/img/habitaciones/simple.jpg";
    }
    return null;
  }
  bordePorEstado(estado) {
    switch (estado) {
      case "DISPONIBLE":
        return "border-l-4 border-l-emerald-500";
      case "OCUPADA":
        return "border-l-4 border-l-ink-800";
      case "LIMPIEZA":
        return "border-l-4 border-l-sky-500";
      case "MANTENIMIENTO":
        return "border-l-4 border-l-amber-500";
      default:
        return "border-l-4 border-l-red-500";
    }
  }
  badgePorEstado(estado) {
    switch (estado) {
      case "DISPONIBLE":
        return "badge-brand";
      case "OCUPADA":
        return "badge-neutral";
      case "LIMPIEZA":
        return "badge-info";
      case "MANTENIMIENTO":
        return "badge-warn";
      default:
        return "badge-danger";
    }
  }
  abrirDetalle(h) {
    this.seleccionada.set(h);
  }
  abrirBloqueo(h, estado) {
    this.estadoBloquear = estado;
    this.motivoBloqueo = "";
    this.bloqueando.set(h);
  }
  confirmarBloqueo() {
    const h = this.bloqueando();
    if (!h)
      return;
    if (!this.motivoBloqueo.trim()) {
      this.notify.error("Indica el motivo del bloqueo.");
      return;
    }
    this.inventario.cambiarEstadoHabitacion(h.id, { estado: this.estadoBloquear, motivo: this.motivoBloqueo }).subscribe({
      next: () => {
        this.notify.exito("Estado actualizado.");
        this.bloqueando.set(null);
        this.seleccionada.set(null);
        this.cargar();
      },
      error: (err) => this.notify.error(err?.error?.message ?? "No se pudo cambiar el estado.")
    });
  }
  cambiarEstado(h, estado) {
    this.inventario.cambiarEstadoHabitacion(h.id, { estado }).subscribe({
      next: () => {
        this.notify.exito("Estado actualizado.");
        this.seleccionada.set(null);
        this.cargar();
      },
      error: (err) => this.notify.error(err?.error?.message ?? "No se pudo cambiar el estado.")
    });
  }
  abrirCrear() {
    if (this.pisos().length === 0) {
      this.notify.error("Primero crea un piso en Estructura \u2192 Pisos para esta sede.");
      return;
    }
    if (this.categorias().length === 0) {
      this.notify.error("Primero crea una categor\xEDa en Estructura \u2192 Categor\xEDas para esta sede.");
      return;
    }
    this.editando.set(null);
    this.form = {
      pisoId: this.pisos()[0].id,
      categoriaId: this.categorias()[0].id,
      numero: "",
      activo: true
    };
    this.modalForm.set(true);
  }
  abrirEditar(h) {
    this.editando.set(h);
    this.form = {
      pisoId: h.pisoId,
      categoriaId: h.categoriaId,
      numero: h.numero,
      activo: h.activo
    };
    this.modalForm.set(true);
  }
  cerrarForm() {
    this.modalForm.set(false);
    this.editando.set(null);
  }
  guardar() {
    if (this.guardando())
      return;
    if (!this.form.numero.trim()) {
      this.notify.error("El n\xFAmero es obligatorio.");
      return;
    }
    if (!this.form.pisoId) {
      this.notify.error("Selecciona un piso para esta sede.");
      return;
    }
    if (!this.form.categoriaId) {
      this.notify.error("Selecciona una categor\xEDa para esta sede.");
      return;
    }
    this.guardando.set(true);
    const existente = this.editando();
    const peticion = existente ? this.inventario.actualizarHabitacion(existente.id, {
      pisoId: this.form.pisoId,
      categoriaId: this.form.categoriaId,
      numero: this.form.numero.trim(),
      activo: this.form.activo
    }) : this.inventario.crearHabitacion({
      sedeId: this.sedeId,
      pisoId: this.form.pisoId,
      categoriaId: this.form.categoriaId,
      numero: this.form.numero.trim()
    });
    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.cerrarForm();
        this.notify.exito(existente ? "Habitaci\xF3n actualizada." : "Habitaci\xF3n creada.");
        this.cargar();
      },
      error: (err) => {
        this.guardando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo guardar.");
      }
    });
  }
  cargarAuxiliares() {
    this.inventario.pisos(this.sedeId).subscribe((p) => this.pisos.set(p));
    this.inventario.categorias(this.sedeId).subscribe((c) => this.categorias.set(c));
  }
  static \u0275fac = function AdminHabitacionesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminHabitacionesPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminHabitacionesPage, selectors: [["app-admin-habitaciones"]], decls: 58, vars: 17, consts: [[1, "space-y-5"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-brand-700"], [1, "mt-1", "font-display", "text-[26px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-1", "text-[13px]", "text-ink-500"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "field", "!w-auto", "!min-h-0", "!py-2", "text-[12px]", 3, "ngModelChange", "ngModel"], [3, "ngValue"], ["type", "button", 1, "btn-primary", "btn-sm"], [1, "grid", "grid-cols-2", "gap-3", "sm:grid-cols-5"], [1, "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "class"], [1, "grid", "grid-cols-2", "gap-3", "sm:grid-cols-4", "lg:grid-cols-6"], ["icono", "\u{1F6CF}", "titulo", "Sin habitaciones", "mensaje", "Crea la primera habitaci\xF3n para esta sede."], [1, "grid", "grid-cols-2", "gap-3", "sm:grid-cols-3", "lg:grid-cols-4", "xl:grid-cols-6"], [3, "cerrar", "abierto", "titulo"], [1, "space-y-4"], ["titulo", "Bloquear habitaci\xF3n", 3, "cerrar", "abierto"], [1, "text-[12px]", "text-ink-500"], ["placeholder", "Aire acondicionado averiado", 1, "field", 3, "ngModelChange", "ngModel"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", 3, "click"], [1, "grid", "grid-cols-2", "gap-3"], ["for", "piso", 1, "label"], ["id", "piso", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "cat", 1, "label"], ["id", "cat", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "numero", 1, "label"], ["id", "numero", "placeholder", "301", 1, "field", 3, "ngModelChange", "ngModel"], [1, "flex", "items-center", "gap-2", "text-[12px]"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], ["type", "button", 1, "btn-primary", "btn-sm", 3, "click"], [1, "card", "px-4", "py-3"], [1, "text-[10px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "mt-0.5", "font-display", "text-[22px]", "font-semibold", "text-ink-900"], [1, "mt-0.5", "font-display", "text-[22px]", "font-semibold", "text-brand-700"], [1, "mt-0.5", "font-display", "text-[22px]", "font-semibold", "text-info-700"], [1, "mt-0.5", "font-display", "text-[22px]", "font-semibold", "text-danger-700"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "click"], [1, "card", "h-24", "animate-pulse"], [1, "card", "overflow-hidden", "transition", "hover:shadow-md", 3, "class"], [1, "card", "overflow-hidden", "transition", "hover:shadow-md"], ["type", "button", 1, "w-full", "p-4", "text-left", 3, "click"], [1, "font-display", "text-[20px]", "font-semibold", "leading-none", "text-ink-900"], [1, "mt-1", "text-[10px]", "text-ink-400"], [1, "mt-2.5", "inline-block"], [1, "h-40", "w-full", "rounded-xl", "border", "border-ink-200", "object-cover", 3, "src", "alt"], [1, "grid", "grid-cols-2", "gap-3", "text-[12px]"], [1, "rounded-lg", "bg-ink-50", "px-3", "py-2"], [1, "text-[10px]", "text-ink-400"], [1, "font-medium"], [1, "rounded-lg", "border", "border-warn-200", "bg-warn-50", "px-3.5", "py-3"], [1, "rounded-lg", "border", "border-sky-200", "bg-sky-50", "px-3.5", "py-3"], [1, "border-t", "border-ink-100", "pt-4"], ["type", "button", 1, "btn-secondary", "btn-sm", "w-full"], [1, "text-[11px]", "text-warn-800"], [1, "text-[11px]", "text-sky-800"], [1, "mb-2", "text-[11px]", "font-semibold"], [1, "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "btn-secondary", "btn-sm", 3, "click"], ["type", "button", 1, "btn-secondary", "btn-sm", "!text-danger-700", 3, "click"], ["type", "button", 1, "btn-secondary", "btn-sm", "w-full", 3, "click"], ["type", "checkbox", 1, "h-4", "w-4", "rounded", 3, "ngModelChange", "ngModel"]], template: function AdminHabitacionesPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
      \u0275\u0275text(4, "Inventario");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, "Habitaciones");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 4);
      \u0275\u0275text(8, "Tablero operativo y gesti\xF3n del inventario.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 5)(10, "select", 6);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function AdminHabitacionesPage_Template_select_ngModelChange_10_listener($event) {
        return ctx.cambiarSede($event);
      });
      \u0275\u0275repeaterCreate(11, AdminHabitacionesPage_For_12_Template, 2, 2, "option", 7, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(13, AdminHabitacionesPage_Conditional_13_Template, 2, 0, "button", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(14, AdminHabitacionesPage_Conditional_14_Template, 26, 5, "div", 9);
      \u0275\u0275elementStart(15, "div", 10);
      \u0275\u0275repeaterCreate(16, AdminHabitacionesPage_For_17_Template, 2, 3, "button", 11, _forTrack1);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(18, AdminHabitacionesPage_Conditional_18_Template, 3, 1, "div", 12)(19, AdminHabitacionesPage_Conditional_19_Template, 1, 0, "app-empty-state", 13)(20, AdminHabitacionesPage_Conditional_20_Template, 3, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "app-modal", 15);
      \u0275\u0275listener("cerrar", function AdminHabitacionesPage_Template_app_modal_cerrar_21_listener() {
        return ctx.seleccionada.set(null);
      });
      \u0275\u0275conditionalCreate(22, AdminHabitacionesPage_Conditional_22_Template, 28, 12, "div", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "app-modal", 17);
      \u0275\u0275listener("cerrar", function AdminHabitacionesPage_Template_app_modal_cerrar_23_listener() {
        return ctx.bloqueando.set(null);
      });
      \u0275\u0275elementStart(24, "div", 16)(25, "p", 18);
      \u0275\u0275text(26, " Indica el motivo. La habitaci\xF3n no estar\xE1 disponible para reservas. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "input", 19);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminHabitacionesPage_Template_input_ngModelChange_27_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.motivoBloqueo, $event) || (ctx.motivoBloqueo = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 20)(29, "button", 21);
      \u0275\u0275listener("click", function AdminHabitacionesPage_Template_button_click_29_listener() {
        return ctx.bloqueando.set(null);
      });
      \u0275\u0275text(30, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "button", 22);
      \u0275\u0275listener("click", function AdminHabitacionesPage_Template_button_click_31_listener() {
        return ctx.confirmarBloqueo();
      });
      \u0275\u0275text(32, "Confirmar");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(33, "app-modal", 15);
      \u0275\u0275listener("cerrar", function AdminHabitacionesPage_Template_app_modal_cerrar_33_listener() {
        return ctx.cerrarForm();
      });
      \u0275\u0275elementStart(34, "div", 16)(35, "div", 23)(36, "div")(37, "label", 24);
      \u0275\u0275text(38, "Piso");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "select", 25);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminHabitacionesPage_Template_select_ngModelChange_39_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.pisoId, $event) || (ctx.form.pisoId = $event);
        return $event;
      });
      \u0275\u0275repeaterCreate(40, AdminHabitacionesPage_For_41_Template, 2, 2, "option", 7, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "div")(43, "label", 26);
      \u0275\u0275text(44, "Categor\xEDa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "select", 27);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminHabitacionesPage_Template_select_ngModelChange_45_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.categoriaId, $event) || (ctx.form.categoriaId = $event);
        return $event;
      });
      \u0275\u0275repeaterCreate(46, AdminHabitacionesPage_For_47_Template, 2, 2, "option", 7, _forTrack0);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(48, "div")(49, "label", 28);
      \u0275\u0275text(50, "N\xFAmero");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "input", 29);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminHabitacionesPage_Template_input_ngModelChange_51_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.numero, $event) || (ctx.form.numero = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(52, AdminHabitacionesPage_Conditional_52_Template, 3, 1, "label", 30);
      \u0275\u0275elementStart(53, "div", 20)(54, "button", 21);
      \u0275\u0275listener("click", function AdminHabitacionesPage_Template_button_click_54_listener() {
        return ctx.cerrarForm();
      });
      \u0275\u0275text(55, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "button", 31);
      \u0275\u0275listener("click", function AdminHabitacionesPage_Template_button_click_56_listener() {
        return ctx.guardar();
      });
      \u0275\u0275text(57);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_4_0;
      let tmp_9_0;
      \u0275\u0275advance(10);
      \u0275\u0275property("ngModel", ctx.sedeId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.sedes());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.auth.esAdmin() ? 13 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_4_0 = ctx.resumen()) ? 14 : -1, tmp_4_0);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.filtros);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.cargando() ? 18 : ctx.habitaciones().length === 0 ? 19 : 20);
      \u0275\u0275advance(3);
      \u0275\u0275property("abierto", ctx.seleccionada() !== null)("titulo", "Habitaci\xF3n " + (ctx.seleccionada()?.numero ?? ""));
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_9_0 = ctx.seleccionada()) ? 22 : -1, tmp_9_0);
      \u0275\u0275advance();
      \u0275\u0275property("abierto", ctx.bloqueando() !== null);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.motivoBloqueo);
      \u0275\u0275control();
      \u0275\u0275advance(6);
      \u0275\u0275property("abierto", ctx.modalForm())("titulo", ctx.editando() ? "Editar habitaci\xF3n" : "Nueva habitaci\xF3n");
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.pisoId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.pisos());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.categoriaId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.categorias());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.numero);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.editando() ? 52 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.guardando());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.editando() ? "Actualizar" : "Crear", " ");
    }
  }, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, ModalComponent, EmptyStateComponent, EstadoHabitacionPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminHabitacionesPage, [{
    type: Component,
    args: [{
      selector: "app-admin-habitaciones",
      standalone: true,
      imports: [CommonModule, FormsModule, EstadoHabitacionPipe, ModalComponent, EmptyStateComponent],
      template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Inventario</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Habitaciones</h1>
          <p class="mt-1 text-[13px] text-ink-500">Tablero operativo y gesti\xF3n del inventario.</p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <select class="field !w-auto !min-h-0 !py-2 text-[12px]" [ngModel]="sedeId" (ngModelChange)="cambiarSede($event)">
            @for (sede of sedes(); track sede.id) {
              <option [ngValue]="sede.id">{{ sede.nombre }}</option>
            }
          </select>
          @if (auth.esAdmin()) {
            <button type="button" class="btn-primary btn-sm" (click)="abrirCrear()">+ Nueva habitaci\xF3n</button>
          }
        </div>
      </div>

      <!-- Resumen -->
      @if (resumen(); as r) {
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Total</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-ink-900">{{ r.total }}</p>
          </div>
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Disponibles</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-brand-700">{{ r.disponibles }}</p>
          </div>
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Ocupadas</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-ink-900">{{ r.ocupadas }}</p>
          </div>
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Limpieza</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-info-700">{{ r.limpieza }}</p>
          </div>
          <div class="card px-4 py-3">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Mantenimiento</p>
            <p class="mt-0.5 font-display text-[22px] font-semibold text-danger-700">{{ r.mantenimiento }}</p>
          </div>
        </div>
      }

      <!-- Filtros -->
      <div class="flex flex-wrap gap-1.5">
        @for (f of filtros; track f.valor) {
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition"
            [class]="estadoFiltro() === f.valor
              ? 'bg-ink-900 text-white shadow-sm'
              : 'bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50'"
            (click)="filtrar(f.valor)"
          >
            {{ f.etiqueta }}
          </button>
        }
      </div>

      @if (cargando()) {
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          @for (n of [1, 2, 3, 4, 5, 6]; track n) {
            <div class="card h-24 animate-pulse"></div>
          }
        </div>
      } @else if (habitaciones().length === 0) {
        <app-empty-state icono="\u{1F6CF}" titulo="Sin habitaciones" mensaje="Crea la primera habitaci\xF3n para esta sede." />
      } @else {
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          @for (h of habitaciones(); track h.id) {
            <article class="card overflow-hidden transition hover:shadow-md" [class]="bordePorEstado(h.estado)">
              <button type="button" class="w-full p-4 text-left" (click)="abrirDetalle(h)">
                <p class="font-display text-[20px] font-semibold leading-none text-ink-900">{{ h.numero }}</p>
                <p class="mt-1 text-[10px] text-ink-400">{{ h.categoriaNombre }}</p>
                <p class="mt-1 text-[10px] text-ink-400">Piso {{ h.pisoNumero }}</p>

                <span class="mt-2.5 inline-block" [class]="badgePorEstado(h.estado)">
                  {{ h.estado | estadoHabitacion }}
                </span>
              </button>
            </article>
          }
        </div>
      }
    </div>

    <!-- Modal detalle / acciones -->
    <app-modal [abierto]="seleccionada() !== null" [titulo]="'Habitaci\xF3n ' + (seleccionada()?.numero ?? '')" (cerrar)="seleccionada.set(null)">
      @if (seleccionada(); as h) {
        <div class="space-y-4">
          @if (fotoDe(h); as foto) {
            <img [src]="foto" [alt]="h.categoriaNombre"
                 class="h-40 w-full rounded-xl border border-ink-200 object-cover" />
          }

          <div class="grid grid-cols-2 gap-3 text-[12px]">
            <div class="rounded-lg bg-ink-50 px-3 py-2">
              <p class="text-[10px] text-ink-400">Categor\xEDa</p>
              <p class="font-medium">{{ h.categoriaNombre }}</p>
            </div>
            <div class="rounded-lg bg-ink-50 px-3 py-2">
              <p class="text-[10px] text-ink-400">Piso</p>
              <p class="font-medium">{{ h.pisoNumero }}</p>
            </div>
            <div class="rounded-lg bg-ink-50 px-3 py-2">
              <p class="text-[10px] text-ink-400">Capacidad</p>
              <p class="font-medium">{{ h.capacidadAdultos }} adulto(s) + {{ h.capacidadNinos }} ni\xF1o(s)</p>
            </div>
            <div class="rounded-lg bg-ink-50 px-3 py-2">
              <p class="text-[10px] text-ink-400">Estado</p>
              <p class="font-medium">{{ h.estado | estadoHabitacion }}</p>
            </div>
          </div>

          @if (h.estado === 'OCUPADA') {
            <div class="rounded-lg border border-warn-200 bg-warn-50 px-3.5 py-3">
              <p class="text-[11px] text-warn-800">
                La habitaci\xF3n est\xE1 ocupada. Solo el check-out del hu\xE9sped puede liberarla.
              </p>
            </div>
          }

          @if (h.estado === 'LIMPIEZA') {
            <div class="rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-3">
              <p class="text-[11px] text-sky-800">
                Est\xE1 en limpieza. Solo housekeeping puede liberarla al verificar la tarea.
              </p>
            </div>
          }

          @if (auth.esAdmin() && h.estado !== 'OCUPADA' && h.estado !== 'LIMPIEZA') {
            <div class="border-t border-ink-100 pt-4">
              <p class="mb-2 text-[11px] font-semibold">Cambiar estado</p>
              <div class="flex flex-wrap gap-2">
                @if (h.estado !== 'DISPONIBLE') {
                  <button type="button" class="btn-primary btn-sm" (click)="cambiarEstado(h, 'DISPONIBLE')">
                    Marcar disponible
                  </button>
                }
                @if (h.estado === 'DISPONIBLE') {
                  <button type="button" class="btn-secondary btn-sm" (click)="abrirBloqueo(h, 'MANTENIMIENTO')">
                    Mantenimiento
                  </button>
                  <button type="button" class="btn-secondary btn-sm !text-danger-700" (click)="abrirBloqueo(h, 'FUERA_SERVICIO')">
                    Fuera de servicio
                  </button>
                }
              </div>
            </div>
          }

          @if (auth.esAdmin() && h.estado !== 'OCUPADA') {
            <button type="button" class="btn-secondary btn-sm w-full" (click)="abrirEditar(h)">
              Editar datos de la habitaci\xF3n
            </button>
          }
        </div>
      }
    </app-modal>

    <!-- Modal bloqueo -->
    <app-modal [abierto]="bloqueando() !== null" titulo="Bloquear habitaci\xF3n" (cerrar)="bloqueando.set(null)">
      <div class="space-y-4">
        <p class="text-[12px] text-ink-500">
          Indica el motivo. La habitaci\xF3n no estar\xE1 disponible para reservas.
        </p>
        <input class="field" [(ngModel)]="motivoBloqueo" placeholder="Aire acondicionado averiado" />
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="bloqueando.set(null)">Cancelar</button>
          <button type="button" class="btn-primary" (click)="confirmarBloqueo()">Confirmar</button>
        </div>
      </div>
    </app-modal>

    <!-- Modal crear / editar -->
    <app-modal [abierto]="modalForm()" [titulo]="editando() ? 'Editar habitaci\xF3n' : 'Nueva habitaci\xF3n'" (cerrar)="cerrarForm()">
      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="piso" class="label">Piso</label>
            <select id="piso" class="field" [(ngModel)]="form.pisoId">
              @for (p of pisos(); track p.id) {
                <option [ngValue]="p.id">Piso {{ p.numero }}</option>
              }
            </select>
          </div>
          <div>
            <label for="cat" class="label">Categor\xEDa</label>
            <select id="cat" class="field" [(ngModel)]="form.categoriaId">
              @for (c of categorias(); track c.id) {
                <option [ngValue]="c.id">{{ c.nombre }}</option>
              }
            </select>
          </div>
        </div>

        <div>
          <label for="numero" class="label">N\xFAmero</label>
          <input id="numero" class="field" [(ngModel)]="form.numero" placeholder="301" />
        </div>

        @if (editando()) {
          <label class="flex items-center gap-2 text-[12px]">
            <input type="checkbox" [(ngModel)]="form.activo" class="h-4 w-4 rounded" />
            Habitaci\xF3n activa
          </label>
        }

        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="cerrarForm()">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardar()">
            {{ editando() ? 'Actualizar' : 'Crear' }}
          </button>
        </div>
      </div>
    </app-modal>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminHabitacionesPage, { className: "AdminHabitacionesPage", filePath: "src/app/features/admin/admin-habitaciones.page.ts", lineNumber: 247 });
})();
export {
  AdminHabitacionesPage
};
//# debugId=9f7bc764-edda-52bb-8f5f-43466e367b9e
//# sourceMappingURL=chunk-J2FEOHPD.js.map
