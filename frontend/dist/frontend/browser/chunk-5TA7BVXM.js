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
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-AZY5T3L4.js";
import {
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

// src/app/features/admin/admin-estructura.page.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.valor;
var _forTrack2 = ($index, $item) => $item.ruta;
function AdminEstructuraPage_For_11_Template(rf, ctx) {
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
function AdminEstructuraPage_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function AdminEstructuraPage_For_14_Template_button_click_0_listener() {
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
function AdminEstructuraPage_Conditional_15_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 40);
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", s_r6.imagenUrl)("alt", s_r6.nombre);
  }
}
function AdminEstructuraPage_Conditional_15_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275text(1, "\u{1F3E8}");
    \u0275\u0275elementEnd();
  }
}
function AdminEstructuraPage_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 39);
    \u0275\u0275conditionalCreate(1, AdminEstructuraPage_Conditional_15_For_2_Conditional_1_Template, 1, 2, "img", 40)(2, AdminEstructuraPage_Conditional_15_For_2_Conditional_2_Template, 2, 0, "div", 41);
    \u0275\u0275elementStart(3, "div", 42)(4, "div", 43)(5, "div", 44)(6, "p", 45);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 46);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 47);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "p", 48);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 49);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_15_For_2_Template_button_click_14_listener() {
      const s_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.abrirSede(s_r6));
    });
    \u0275\u0275text(15, " Cambiar foto y datos ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r6.imagenUrl ? 1 : 2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(s_r6.nombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" \u{1F4CD} ", s_r6.direccion ?? "Sin direcci\xF3n", " ", s_r6.ciudad ? "\xB7 " + s_r6.ciudad : "", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r6.codigo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Check-in ", s_r6.horaCheckIn.slice(0, 5), " \xB7 Check-out ", s_r6.horaCheckOut.slice(0, 5), " ");
  }
}
function AdminEstructuraPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, AdminEstructuraPage_Conditional_15_For_2_Template, 16, 7, "article", 39, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.sedes());
  }
}
function AdminEstructuraPage_Conditional_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 52);
  }
}
function AdminEstructuraPage_Conditional_16_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 54)(1, "div", 55)(2, "div")(3, "p", 56);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 57);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 58)(10, "button", 59);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_16_Conditional_4_For_2_Template_button_click_10_listener() {
      const p_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.abrirPiso(p_r9));
    });
    \u0275\u0275text(11, " Editar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 60);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_16_Conditional_4_For_2_Template_button_click_12_listener() {
      const p_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.eliminarPiso(p_r9));
    });
    \u0275\u0275text(13, " Eliminar ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r9 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Piso ", p_r9.numero, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r9.nombre ?? "Sin nombre");
    \u0275\u0275advance();
    \u0275\u0275classMap(p_r9.activo ? "badge-brand" : "badge-danger");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r9.activo ? "Activo" : "Inactivo", " ");
  }
}
function AdminEstructuraPage_Conditional_16_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275repeaterCreate(1, AdminEstructuraPage_Conditional_16_Conditional_4_For_2_Template, 14, 5, "article", 54, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.pisos());
  }
}
function AdminEstructuraPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "button", 51);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.abrirPiso(null));
    });
    \u0275\u0275text(2, "+ Nuevo piso");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, AdminEstructuraPage_Conditional_16_Conditional_3_Template, 1, 0, "app-empty-state", 52)(4, AdminEstructuraPage_Conditional_16_Conditional_4_Template, 3, 0, "div", 53);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.pisos().length === 0 ? 3 : 4);
  }
}
function AdminEstructuraPage_Conditional_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 61);
  }
}
function AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 62);
  }
  if (rf & 2) {
    const c_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", c_r12.imagenUrl)("alt", c_r12.nombre);
  }
}
function AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1, "\u{1F6CF}");
    \u0275\u0275elementEnd();
  }
}
function AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 70);
    \u0275\u0275text(1, " Precio base: ");
    \u0275\u0275elementStart(2, "strong", 72);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "soles");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, c_r12.precioBase));
  }
}
function AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 71);
    \u0275\u0275text(1, "Sin tarifa configurada");
    \u0275\u0275elementEnd();
  }
}
function AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 39);
    \u0275\u0275conditionalCreate(1, AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Conditional_1_Template, 1, 2, "img", 62)(2, AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Conditional_2_Template, 2, 0, "div", 63);
    \u0275\u0275elementStart(3, "div", 42)(4, "div", 55)(5, "div", 44)(6, "p", 64);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 65);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "dl", 66)(11, "div", 67)(12, "dt", 68);
    \u0275\u0275text(13, "Adultos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "dd", 69);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 67)(17, "dt", 68);
    \u0275\u0275text(18, "Ni\xF1os");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "dd", 69);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 67)(22, "dt", 68);
    \u0275\u0275text(23, "Camas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "dd", 69);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 67)(27, "dt", 68);
    \u0275\u0275text(28, "m\xB2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "dd", 69);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(31, AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Conditional_31_Template, 5, 3, "p", 70)(32, AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Conditional_32_Template, 2, 0, "p", 71);
    \u0275\u0275elementStart(33, "div", 58)(34, "button", 59);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Template_button_click_34_listener() {
      const c_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.abrirCategoria(c_r12));
    });
    \u0275\u0275text(35, " Editar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "button", 60);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Template_button_click_36_listener() {
      const c_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.eliminarCategoria(c_r12));
    });
    \u0275\u0275text(37, " Eliminar ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const c_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r12.imagenUrl ? 1 : 2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(c_r12.nombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", c_r12.descripcion ?? "Sin descripci\xF3n", " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(c_r12.capacidadAdultos);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r12.capacidadNinos);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r12.camas);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r12.metrosCuadrados ?? "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r12.precioBase ? 31 : 32);
  }
}
function AdminEstructuraPage_Conditional_17_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275repeaterCreate(1, AdminEstructuraPage_Conditional_17_Conditional_4_For_2_Template, 38, 8, "article", 39, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.categorias());
  }
}
function AdminEstructuraPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "button", 51);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_17_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.abrirCategoria(null));
    });
    \u0275\u0275text(2, " + Nueva categor\xEDa ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, AdminEstructuraPage_Conditional_17_Conditional_3_Template, 1, 0, "app-empty-state", 61)(4, AdminEstructuraPage_Conditional_17_Conditional_4_Template, 3, 0, "div", 53);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.categorias().length === 0 ? 3 : 4);
  }
}
function AdminEstructuraPage_Conditional_19_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 84);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r3.formSede.imagenUrl);
  }
}
function AdminEstructuraPage_Conditional_19_For_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 85);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_19_For_27_Template_button_click_0_listener() {
      const foto_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.formSede.imagenUrl = foto_r15.ruta);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const foto_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", foto_r15.etiqueta, " ");
  }
}
function AdminEstructuraPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "div")(2, "label", 73);
    \u0275\u0275text(3, "Nombre");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 74);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Conditional_19_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.formSede.nombre, $event) || (ctx_r3.formSede.nombre = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 75)(6, "div")(7, "label", 76);
    \u0275\u0275text(8, "Ciudad");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 77);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Conditional_19_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.formSede.ciudad, $event) || (ctx_r3.formSede.ciudad = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div")(11, "label", 78);
    \u0275\u0275text(12, "Tel\xE9fono");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 79);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Conditional_19_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.formSede.telefono, $event) || (ctx_r3.formSede.telefono = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div")(15, "label", 80);
    \u0275\u0275text(16, "Direcci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 81);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Conditional_19_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.formSede.direccion, $event) || (ctx_r3.formSede.direccion = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div")(19, "label", 82);
    \u0275\u0275text(20, "Foto de la sede");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 83);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Conditional_19_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.formSede.imagenUrl, $event) || (ctx_r3.formSede.imagenUrl = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 34);
    \u0275\u0275text(23, "Ruta local o URL p\xFAblica. Se usa en la portada del sitio.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(24, AdminEstructuraPage_Conditional_19_Conditional_24_Template, 1, 1, "img", 84);
    \u0275\u0275elementStart(25, "div", 36);
    \u0275\u0275repeaterCreate(26, AdminEstructuraPage_Conditional_19_For_27_Template, 2, 1, "button", 37, _forTrack2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 16)(29, "button", 17);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_19_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.sedeEditando.set(null));
    });
    \u0275\u0275text(30, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 18);
    \u0275\u0275listener("click", function AdminEstructuraPage_Conditional_19_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.guardarSede());
    });
    \u0275\u0275text(32, " Guardar ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.formSede.nombre);
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.formSede.ciudad);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.formSede.telefono);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.formSede.direccion);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.formSede.imagenUrl);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.formSede.imagenUrl ? 24 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.fotosSedes);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r3.guardando());
  }
}
function AdminEstructuraPage_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 35);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r3.formCategoria.imagenUrl);
  }
}
function AdminEstructuraPage_For_71_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 85);
    \u0275\u0275listener("click", function AdminEstructuraPage_For_71_Template_button_click_0_listener() {
      const sug_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.formCategoria.imagenUrl = sug_r17.ruta);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sug_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sug_r17.etiqueta, " ");
  }
}
var AdminEstructuraPage = class _AdminEstructuraPage {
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
  tab = signal(
    "sedes",
    ...ngDevMode ? [{ debugName: "tab" }] : (
      /* istanbul ignore next */
      []
    )
  );
  modalPiso = signal(
    false,
    ...ngDevMode ? [{ debugName: "modalPiso" }] : (
      /* istanbul ignore next */
      []
    )
  );
  modalCategoria = signal(
    false,
    ...ngDevMode ? [{ debugName: "modalCategoria" }] : (
      /* istanbul ignore next */
      []
    )
  );
  pisoEditando = signal(
    null,
    ...ngDevMode ? [{ debugName: "pisoEditando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  categoriaEditando = signal(
    null,
    ...ngDevMode ? [{ debugName: "categoriaEditando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sedeEditando = signal(
    null,
    ...ngDevMode ? [{ debugName: "sedeEditando" }] : (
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
  formPiso = { numero: 1, nombre: "" };
  formSede = {
    nombre: "",
    direccion: "",
    ciudad: "",
    telefono: "",
    imagenUrl: ""
  };
  formCategoria = {
    nombre: "",
    descripcion: "",
    capacidadAdultos: 2,
    capacidadNinos: 0,
    camas: 1,
    metrosCuadrados: null,
    imagenUrl: ""
  };
  /** Fotos incluidas en el proyecto para asignar rápido. */
  fotosSugeridas = [
    { etiqueta: "Simple", ruta: "/img/habitaciones/simple.jpg" },
    { etiqueta: "Matrimonial", ruta: "/img/habitaciones/matrimonial.jpg" },
    { etiqueta: "Suite", ruta: "/img/habitaciones/suite.jpg" },
    { etiqueta: "Doble", ruta: "/img/habitaciones/doble.jpg" }
  ];
  fotosSedes = [
    { etiqueta: "Piura", ruta: "/img/sedes/piura.jpg" },
    { etiqueta: "Trujillo", ruta: "/img/sedes/trujillo.jpg" },
    { etiqueta: "Lima", ruta: "/img/sedes/lima.jpg" }
  ];
  tabs = [
    { valor: "sedes", etiqueta: "Sedes" },
    { valor: "pisos", etiqueta: "Pisos" },
    { valor: "categorias", etiqueta: "Categor\xEDas" }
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
    this.inventario.pisos(this.sedeId).subscribe((p) => this.pisos.set(p));
    this.inventario.categorias(this.sedeId).subscribe((c) => this.categorias.set(c));
  }
  // ---- Sedes ----
  abrirSede(sede) {
    this.sedeEditando.set(sede);
    this.formSede = {
      nombre: sede.nombre,
      direccion: sede.direccion ?? "",
      ciudad: sede.ciudad ?? "",
      telefono: sede.telefono ?? "",
      imagenUrl: sede.imagenUrl ?? this.fotoSedePorCiudad(sede)
    };
  }
  guardarSede() {
    const sede = this.sedeEditando();
    if (!sede || this.guardando())
      return;
    if (!this.formSede.nombre.trim()) {
      this.notify.error("El nombre es obligatorio.");
      return;
    }
    this.guardando.set(true);
    this.admin.actualizarSede(sede.id, {
      nombre: this.formSede.nombre.trim(),
      codigo: sede.codigo,
      direccion: this.formSede.direccion || void 0,
      ciudad: this.formSede.ciudad || void 0,
      telefono: this.formSede.telefono || void 0,
      email: sede.email ?? void 0,
      imagenUrl: this.formSede.imagenUrl || void 0
    }).subscribe({
      next: (actualizada) => {
        this.guardando.set(false);
        this.sedeEditando.set(null);
        this.notify.exito("Sede actualizada.");
        this.sedes.update((lista) => lista.map((s) => s.id === actualizada.id ? actualizada : s));
      },
      error: (err) => {
        this.guardando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo guardar la sede.");
      }
    });
  }
  fotoSedePorCiudad(sede) {
    const ciudad = (sede.ciudad ?? "").toLowerCase();
    if (ciudad.includes("piura"))
      return "/img/sedes/piura.jpg";
    if (ciudad.includes("trujillo"))
      return "/img/sedes/trujillo.jpg";
    if (ciudad.includes("lima"))
      return "/img/sedes/lima.jpg";
    return "";
  }
  // ---- Pisos ----
  abrirPiso(piso) {
    this.pisoEditando.set(piso);
    this.formPiso = piso ? { numero: piso.numero, nombre: piso.nombre ?? "" } : { numero: this.pisos().length + 1, nombre: "" };
    this.modalPiso.set(true);
  }
  guardarPiso() {
    if (this.guardando())
      return;
    if (!this.formPiso.numero || this.formPiso.numero < 0) {
      this.notify.error("El n\xFAmero de piso es obligatorio.");
      return;
    }
    this.guardando.set(true);
    const existente = this.pisoEditando();
    const request = {
      sedeId: this.sedeId,
      numero: this.formPiso.numero,
      nombre: this.formPiso.nombre || void 0
    };
    const peticion = existente ? this.inventario.actualizarPiso(existente.id, request) : this.inventario.crearPiso(request);
    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.modalPiso.set(false);
        this.notify.exito(existente ? "Piso actualizado." : "Piso creado.");
        this.cargar();
      },
      error: (err) => {
        this.guardando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo guardar el piso.");
      }
    });
  }
  eliminarPiso(piso) {
    this.inventario.eliminarPiso(piso.id).subscribe({
      next: () => {
        this.notify.info("Piso eliminado.");
        this.cargar();
      },
      error: (err) => this.notify.error(err?.error?.message ?? "No se puede eliminar: tiene habitaciones.")
    });
  }
  // ---- Categorías ----
  abrirCategoria(categoria) {
    this.categoriaEditando.set(categoria);
    this.formCategoria = categoria ? {
      nombre: categoria.nombre,
      descripcion: categoria.descripcion ?? "",
      capacidadAdultos: categoria.capacidadAdultos,
      capacidadNinos: categoria.capacidadNinos,
      camas: categoria.camas,
      metrosCuadrados: categoria.metrosCuadrados,
      imagenUrl: categoria.imagenUrl ?? ""
    } : {
      nombre: "",
      descripcion: "",
      capacidadAdultos: 2,
      capacidadNinos: 0,
      camas: 1,
      metrosCuadrados: null,
      imagenUrl: ""
    };
    this.modalCategoria.set(true);
  }
  guardarCategoria() {
    if (this.guardando())
      return;
    if (!this.formCategoria.nombre.trim()) {
      this.notify.error("El nombre es obligatorio.");
      return;
    }
    this.guardando.set(true);
    const existente = this.categoriaEditando();
    const request = {
      sedeId: this.sedeId,
      nombre: this.formCategoria.nombre.trim(),
      descripcion: this.formCategoria.descripcion || void 0,
      capacidadAdultos: this.formCategoria.capacidadAdultos,
      capacidadNinos: this.formCategoria.capacidadNinos,
      camas: this.formCategoria.camas,
      metrosCuadrados: this.formCategoria.metrosCuadrados ?? void 0,
      imagenUrl: this.formCategoria.imagenUrl || void 0
    };
    const peticion = existente ? this.inventario.actualizarCategoria(existente.id, request) : this.inventario.crearCategoria(request);
    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.modalCategoria.set(false);
        this.notify.exito(existente ? "Categor\xEDa actualizada." : "Categor\xEDa creada.");
        this.cargar();
      },
      error: (err) => {
        this.guardando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo guardar la categor\xEDa.");
      }
    });
  }
  eliminarCategoria(categoria) {
    this.inventario.eliminarCategoria(categoria.id).subscribe({
      next: () => {
        this.notify.info("Categor\xEDa eliminada.");
        this.cargar();
      },
      error: (err) => this.notify.error(err?.error?.message ?? "No se puede eliminar: tiene habitaciones.")
    });
  }
  static \u0275fac = function AdminEstructuraPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminEstructuraPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminEstructuraPage, selectors: [["app-admin-estructura"]], decls: 77, vars: 23, consts: [[1, "space-y-5"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-brand-700"], [1, "mt-1", "font-display", "text-[26px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-1", "text-[13px]", "text-ink-500"], [1, "field", "!w-auto", "!min-h-0", "!py-2", "text-[12px]", 3, "ngModelChange", "change", "ngModel"], [3, "ngValue"], [1, "flex", "gap-1.5"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "class"], [1, "grid", "gap-4", "sm:grid-cols-2", "xl:grid-cols-3"], [3, "cerrar", "abierto", "titulo"], [1, "space-y-4"], ["for", "numero", 1, "label"], ["id", "numero", "type", "number", "min", "0", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "nombrePiso", 1, "label"], ["id", "nombrePiso", "placeholder", "Primer piso, Penthouse...", 1, "field", 3, "ngModelChange", "ngModel"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], ["for", "nombreCat", 1, "label"], ["id", "nombreCat", "placeholder", "Simple, Matrimonial, Suite", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "descCat", 1, "label"], ["id", "descCat", "rows", "2", "placeholder", "Cama de dos plazas, vista al jard\xEDn...", 1, "field", "resize-none", 3, "ngModelChange", "ngModel"], [1, "grid", "gap-3", "sm:grid-cols-3"], ["for", "adultos", 1, "label"], ["id", "adultos", "type", "number", "min", "1", "max", "20", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "ninos", 1, "label"], ["id", "ninos", "type", "number", "min", "0", "max", "20", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "camas", 1, "label"], ["id", "camas", "type", "number", "min", "1", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "metros", 1, "label"], ["id", "metros", "type", "number", "min", "0", "step", "0.01", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "imgCat", 1, "label"], ["id", "imgCat", "placeholder", "/img/habitaciones/suite.jpg", 1, "field", 3, "ngModelChange", "ngModel"], [1, "hint"], ["alt", "Vista previa", 1, "mt-2", "h-32", "w-full", "rounded-xl", "border", "border-ink-200", "object-cover", 3, "src"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-lg", "border", "border-ink-200", "px-2.5", "py-1", "text-[11px]", "text-ink-600", "transition", "hover:border-brand-300", "hover:bg-brand-50"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "click"], [1, "card", "overflow-hidden"], ["loading", "lazy", 1, "h-36", "w-full", "object-cover", 3, "src", "alt"], [1, "flex", "h-24", "items-center", "justify-center", "bg-gradient-to-br", "from-brand-100", "to-brand-50", "text-3xl"], [1, "p-5"], [1, "flex", "items-start", "justify-between", "gap-2"], [1, "min-w-0"], [1, "font-display", "text-[17px]", "font-semibold", "text-ink-900"], [1, "mt-1", "text-[11px]", "text-ink-500"], [1, "badge-brand"], [1, "mt-2", "text-[11px]", "text-ink-400"], ["type", "button", 1, "btn-secondary", "btn-sm", "mt-4", "w-full", 3, "click"], [1, "flex", "justify-end"], ["type", "button", 1, "btn-primary", "btn-sm", 3, "click"], ["icono", "\u{1F3E2}", "titulo", "Sin pisos", "mensaje", "Crea el primer piso para esta sede antes de agregar habitaciones."], [1, "grid", "gap-3", "sm:grid-cols-2", "xl:grid-cols-3"], [1, "card", "p-5"], [1, "flex", "items-start", "justify-between"], [1, "font-display", "text-[22px]", "font-semibold", "leading-none", "text-ink-900"], [1, "mt-1", "text-[12px]", "text-ink-500"], [1, "mt-4", "flex", "gap-2"], ["type", "button", 1, "btn-secondary", "btn-sm", "flex-1", 3, "click"], ["type", "button", 1, "btn-ghost", "btn-sm", "!text-danger-700", 3, "click"], ["icono", "\u{1F6CF}", "titulo", "Sin categor\xEDas", "mensaje", "Crea categor\xEDas como Simple, Matrimonial o Suite."], ["loading", "lazy", 1, "h-32", "w-full", "object-cover", 3, "src", "alt"], [1, "flex", "h-20", "items-center", "justify-center", "bg-gradient-to-br", "from-brand-100", "to-brand-50", "text-2xl"], [1, "font-display", "text-[18px]", "font-semibold", "text-ink-900"], [1, "mt-1", "line-clamp-2", "text-[11px]", "text-ink-500"], [1, "mt-3", "grid", "grid-cols-2", "gap-2", "text-[11px]"], [1, "rounded-lg", "bg-ink-50", "px-2.5", "py-1.5"], [1, "text-[9px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "font-semibold"], [1, "mt-2", "text-[12px]", "text-ink-600"], [1, "mt-2", "text-[11px]", "text-warn-700"], [1, "text-brand-700"], ["for", "nombreSede", 1, "label"], ["id", "nombreSede", 1, "field", 3, "ngModelChange", "ngModel"], [1, "grid", "gap-3", "sm:grid-cols-2"], ["for", "ciudadSede", 1, "label"], ["id", "ciudadSede", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "telefonoSede", 1, "label"], ["id", "telefonoSede", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "direccionSede", 1, "label"], ["id", "direccionSede", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "imgSede", 1, "label"], ["id", "imgSede", "placeholder", "/img/sedes/piura.jpg", 1, "field", 3, "ngModelChange", "ngModel"], ["alt", "Vista previa", 1, "mt-2", "h-36", "w-full", "rounded-xl", "border", "border-ink-200", "object-cover", 3, "src"], ["type", "button", 1, "rounded-lg", "border", "border-ink-200", "px-2.5", "py-1", "text-[11px]", "text-ink-600", "transition", "hover:border-brand-300", "hover:bg-brand-50", 3, "click"]], template: function AdminEstructuraPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
      \u0275\u0275text(4, "Inventario");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, " Estructura del hotel ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 4);
      \u0275\u0275text(8, " Pisos y categor\xEDas de habitaci\xF3n por sede. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "select", 5);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_select_ngModelChange_9_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.sedeId, $event) || (ctx.sedeId = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminEstructuraPage_Template_select_change_9_listener() {
        return ctx.cargar();
      });
      \u0275\u0275repeaterCreate(10, AdminEstructuraPage_For_11_Template, 2, 2, "option", 6, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "div", 7);
      \u0275\u0275repeaterCreate(13, AdminEstructuraPage_For_14_Template, 2, 3, "button", 8, _forTrack1);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(15, AdminEstructuraPage_Conditional_15_Template, 3, 0, "div", 9);
      \u0275\u0275conditionalCreate(16, AdminEstructuraPage_Conditional_16_Template, 5, 1);
      \u0275\u0275conditionalCreate(17, AdminEstructuraPage_Conditional_17_Template, 5, 1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "app-modal", 10);
      \u0275\u0275listener("cerrar", function AdminEstructuraPage_Template_app_modal_cerrar_18_listener() {
        return ctx.sedeEditando.set(null);
      });
      \u0275\u0275conditionalCreate(19, AdminEstructuraPage_Conditional_19_Template, 33, 7, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "app-modal", 10);
      \u0275\u0275listener("cerrar", function AdminEstructuraPage_Template_app_modal_cerrar_20_listener() {
        return ctx.modalPiso.set(false);
      });
      \u0275\u0275elementStart(21, "div", 11)(22, "div")(23, "label", 12);
      \u0275\u0275text(24, "N\xFAmero de piso");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "input", 13);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_input_ngModelChange_25_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formPiso.numero, $event) || (ctx.formPiso.numero = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "div")(27, "label", 14);
      \u0275\u0275text(28, "Nombre (opcional)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "input", 15);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_input_ngModelChange_29_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formPiso.nombre, $event) || (ctx.formPiso.nombre = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "div", 16)(31, "button", 17);
      \u0275\u0275listener("click", function AdminEstructuraPage_Template_button_click_31_listener() {
        return ctx.modalPiso.set(false);
      });
      \u0275\u0275text(32, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "button", 18);
      \u0275\u0275listener("click", function AdminEstructuraPage_Template_button_click_33_listener() {
        return ctx.guardarPiso();
      });
      \u0275\u0275text(34, " Guardar ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(35, "app-modal", 10);
      \u0275\u0275listener("cerrar", function AdminEstructuraPage_Template_app_modal_cerrar_35_listener() {
        return ctx.modalCategoria.set(false);
      });
      \u0275\u0275elementStart(36, "div", 11)(37, "div")(38, "label", 19);
      \u0275\u0275text(39, "Nombre");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "input", 20);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_input_ngModelChange_40_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formCategoria.nombre, $event) || (ctx.formCategoria.nombre = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "div")(42, "label", 21);
      \u0275\u0275text(43, "Descripci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "textarea", 22);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_textarea_ngModelChange_44_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formCategoria.descripcion, $event) || (ctx.formCategoria.descripcion = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "div", 23)(46, "div")(47, "label", 24);
      \u0275\u0275text(48, "Adultos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "input", 25);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_input_ngModelChange_49_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formCategoria.capacidadAdultos, $event) || (ctx.formCategoria.capacidadAdultos = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(50, "div")(51, "label", 26);
      \u0275\u0275text(52, "Ni\xF1os");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "input", 27);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_input_ngModelChange_53_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formCategoria.capacidadNinos, $event) || (ctx.formCategoria.capacidadNinos = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(54, "div")(55, "label", 28);
      \u0275\u0275text(56, "Camas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "input", 29);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_input_ngModelChange_57_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formCategoria.camas, $event) || (ctx.formCategoria.camas = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(58, "div")(59, "label", 30);
      \u0275\u0275text(60, "Metros cuadrados (opcional)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "input", 31);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_input_ngModelChange_61_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formCategoria.metrosCuadrados, $event) || (ctx.formCategoria.metrosCuadrados = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(62, "div")(63, "label", 32);
      \u0275\u0275text(64, "Foto de la habitaci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "input", 33);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminEstructuraPage_Template_input_ngModelChange_65_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.formCategoria.imagenUrl, $event) || (ctx.formCategoria.imagenUrl = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "p", 34);
      \u0275\u0275text(67, "Ruta local o URL. Si la dejas vac\xEDa se mostrar\xE1 un \xEDcono.");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(68, AdminEstructuraPage_Conditional_68_Template, 1, 1, "img", 35);
      \u0275\u0275elementStart(69, "div", 36);
      \u0275\u0275repeaterCreate(70, AdminEstructuraPage_For_71_Template, 2, 1, "button", 37, _forTrack2);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(72, "div", 16)(73, "button", 17);
      \u0275\u0275listener("click", function AdminEstructuraPage_Template_button_click_73_listener() {
        return ctx.modalCategoria.set(false);
      });
      \u0275\u0275text(74, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "button", 18);
      \u0275\u0275listener("click", function AdminEstructuraPage_Template_button_click_75_listener() {
        return ctx.guardarCategoria();
      });
      \u0275\u0275text(76, " Guardar ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_9_0;
      \u0275\u0275advance(9);
      \u0275\u0275twoWayProperty("ngModel", ctx.sedeId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.sedes());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.tabs);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.tab() === "sedes" ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tab() === "pisos" ? 16 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tab() === "categorias" ? 17 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("abierto", ctx.sedeEditando() !== null)("titulo", "Editar " + (ctx.sedeEditando()?.nombre ?? "sede"));
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_9_0 = ctx.sedeEditando()) ? 19 : -1, tmp_9_0);
      \u0275\u0275advance();
      \u0275\u0275property("abierto", ctx.modalPiso())("titulo", ctx.pisoEditando() ? "Editar piso" : "Nuevo piso");
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.formPiso.numero);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.formPiso.nombre);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.guardando());
      \u0275\u0275advance(2);
      \u0275\u0275property("abierto", ctx.modalCategoria())("titulo", ctx.categoriaEditando() ? "Editar categor\xEDa" : "Nueva categor\xEDa");
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.formCategoria.nombre);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.formCategoria.descripcion);
      \u0275\u0275control();
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.formCategoria.capacidadAdultos);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.formCategoria.capacidadNinos);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.formCategoria.camas);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.formCategoria.metrosCuadrados);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.formCategoria.imagenUrl);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.formCategoria.imagenUrl ? 68 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.fotosSugeridas);
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.guardando());
    }
  }, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, MinValidator, MaxValidator, NgModel, EmptyStateComponent, ModalComponent, SolesPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminEstructuraPage, [{
    type: Component,
    args: [{
      selector: "app-admin-estructura",
      standalone: true,
      imports: [CommonModule, FormsModule, SolesPipe, EmptyStateComponent, ModalComponent],
      template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Inventario</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">
            Estructura del hotel
          </h1>
          <p class="mt-1 text-[13px] text-ink-500">
            Pisos y categor\xEDas de habitaci\xF3n por sede.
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

      <!-- SEDES -->
      @if (tab() === 'sedes') {
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          @for (s of sedes(); track s.id) {
            <article class="card overflow-hidden">
              @if (s.imagenUrl) {
                <img [src]="s.imagenUrl" [alt]="s.nombre" class="h-36 w-full object-cover" loading="lazy" />
              } @else {
                <div class="flex h-24 items-center justify-center bg-gradient-to-br from-brand-100 to-brand-50 text-3xl">\u{1F3E8}</div>
              }

              <div class="p-5">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <p class="font-display text-[17px] font-semibold text-ink-900">{{ s.nombre }}</p>
                    <p class="mt-1 text-[11px] text-ink-500">
                      \u{1F4CD} {{ s.direccion ?? 'Sin direcci\xF3n' }} {{ s.ciudad ? '\xB7 ' + s.ciudad : '' }}
                    </p>
                  </div>
                  <span class="badge-brand">{{ s.codigo }}</span>
                </div>

                <p class="mt-2 text-[11px] text-ink-400">
                  Check-in {{ s.horaCheckIn.slice(0, 5) }} \xB7 Check-out {{ s.horaCheckOut.slice(0, 5) }}
                </p>

                <button type="button" class="btn-secondary btn-sm mt-4 w-full" (click)="abrirSede(s)">
                  Cambiar foto y datos
                </button>
              </div>
            </article>
          }
        </div>
      }

      <!-- PISOS -->
      @if (tab() === 'pisos') {
        <div class="flex justify-end">
          <button type="button" class="btn-primary btn-sm" (click)="abrirPiso(null)">+ Nuevo piso</button>
        </div>

        @if (pisos().length === 0) {
          <app-empty-state icono="\u{1F3E2}" titulo="Sin pisos"
            mensaje="Crea el primer piso para esta sede antes de agregar habitaciones." />
        } @else {
          <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            @for (p of pisos(); track p.id) {
              <article class="card p-5">
                <div class="flex items-start justify-between">
                  <div>
                    <p class="font-display text-[22px] font-semibold leading-none text-ink-900">
                      Piso {{ p.numero }}
                    </p>
                    <p class="mt-1 text-[12px] text-ink-500">{{ p.nombre ?? 'Sin nombre' }}</p>
                  </div>
                  <span [class]="p.activo ? 'badge-brand' : 'badge-danger'">
                    {{ p.activo ? 'Activo' : 'Inactivo' }}
                  </span>
                </div>

                <div class="mt-4 flex gap-2">
                  <button type="button" class="btn-secondary btn-sm flex-1" (click)="abrirPiso(p)">
                    Editar
                  </button>
                  <button type="button" class="btn-ghost btn-sm !text-danger-700"
                          (click)="eliminarPiso(p)">
                    Eliminar
                  </button>
                </div>
              </article>
            }
          </div>
        }
      }

      <!-- CATEGORIAS -->
      @if (tab() === 'categorias') {
        <div class="flex justify-end">
          <button type="button" class="btn-primary btn-sm" (click)="abrirCategoria(null)">
            + Nueva categor\xEDa
          </button>
        </div>

        @if (categorias().length === 0) {
          <app-empty-state icono="\u{1F6CF}" titulo="Sin categor\xEDas"
            mensaje="Crea categor\xEDas como Simple, Matrimonial o Suite." />
        } @else {
          <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            @for (c of categorias(); track c.id) {
              <article class="card overflow-hidden">
                @if (c.imagenUrl) {
                  <img [src]="c.imagenUrl" [alt]="c.nombre" class="h-32 w-full object-cover" loading="lazy" />
                } @else {
                  <div class="flex h-20 items-center justify-center bg-gradient-to-br from-brand-100 to-brand-50 text-2xl">\u{1F6CF}</div>
                }

                <div class="p-5">
                <div class="flex items-start justify-between">
                  <div class="min-w-0">
                    <p class="font-display text-[18px] font-semibold text-ink-900">{{ c.nombre }}</p>
                    <p class="mt-1 line-clamp-2 text-[11px] text-ink-500">
                      {{ c.descripcion ?? 'Sin descripci\xF3n' }}
                    </p>
                  </div>
                </div>

                <dl class="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                  <div class="rounded-lg bg-ink-50 px-2.5 py-1.5">
                    <dt class="text-[9px] uppercase tracking-wider text-ink-400">Adultos</dt>
                    <dd class="font-semibold">{{ c.capacidadAdultos }}</dd>
                  </div>
                  <div class="rounded-lg bg-ink-50 px-2.5 py-1.5">
                    <dt class="text-[9px] uppercase tracking-wider text-ink-400">Ni\xF1os</dt>
                    <dd class="font-semibold">{{ c.capacidadNinos }}</dd>
                  </div>
                  <div class="rounded-lg bg-ink-50 px-2.5 py-1.5">
                    <dt class="text-[9px] uppercase tracking-wider text-ink-400">Camas</dt>
                    <dd class="font-semibold">{{ c.camas }}</dd>
                  </div>
                  <div class="rounded-lg bg-ink-50 px-2.5 py-1.5">
                    <dt class="text-[9px] uppercase tracking-wider text-ink-400">m\xB2</dt>
                    <dd class="font-semibold">{{ c.metrosCuadrados ?? '\u2014' }}</dd>
                  </div>
                </dl>

                @if (c.precioBase) {
                  <p class="mt-2 text-[12px] text-ink-600">
                    Precio base: <strong class="text-brand-700">{{ c.precioBase | soles }}</strong>
                  </p>
                } @else {
                  <p class="mt-2 text-[11px] text-warn-700">Sin tarifa configurada</p>
                }

                <div class="mt-4 flex gap-2">
                  <button type="button" class="btn-secondary btn-sm flex-1" (click)="abrirCategoria(c)">
                    Editar
                  </button>
                  <button type="button" class="btn-ghost btn-sm !text-danger-700"
                          (click)="eliminarCategoria(c)">
                    Eliminar
                  </button>
                </div>
                </div>
              </article>
            }
          </div>
        }
      }
    </div>

    <!-- Modal sede -->
    <app-modal [abierto]="sedeEditando() !== null"
               [titulo]="'Editar ' + (sedeEditando()?.nombre ?? 'sede')"
               (cerrar)="sedeEditando.set(null)">
      @if (sedeEditando(); as s) {
        <div class="space-y-4">
          <div>
            <label for="nombreSede" class="label">Nombre</label>
            <input id="nombreSede" class="field" [(ngModel)]="formSede.nombre" />
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <div>
              <label for="ciudadSede" class="label">Ciudad</label>
              <input id="ciudadSede" class="field" [(ngModel)]="formSede.ciudad" />
            </div>
            <div>
              <label for="telefonoSede" class="label">Tel\xE9fono</label>
              <input id="telefonoSede" class="field" [(ngModel)]="formSede.telefono" />
            </div>
          </div>
          <div>
            <label for="direccionSede" class="label">Direcci\xF3n</label>
            <input id="direccionSede" class="field" [(ngModel)]="formSede.direccion" />
          </div>
          <div>
            <label for="imgSede" class="label">Foto de la sede</label>
            <input id="imgSede" class="field" [(ngModel)]="formSede.imagenUrl"
                   placeholder="/img/sedes/piura.jpg" />
            <p class="hint">Ruta local o URL p\xFAblica. Se usa en la portada del sitio.</p>

            @if (formSede.imagenUrl) {
              <img [src]="formSede.imagenUrl" alt="Vista previa"
                   class="mt-2 h-36 w-full rounded-xl border border-ink-200 object-cover" />
            }

            <div class="mt-2 flex flex-wrap gap-1.5">
              @for (foto of fotosSedes; track foto.ruta) {
                <button type="button"
                        class="rounded-lg border border-ink-200 px-2.5 py-1 text-[11px] text-ink-600 transition hover:border-brand-300 hover:bg-brand-50"
                        (click)="formSede.imagenUrl = foto.ruta">
                  {{ foto.etiqueta }}
                </button>
              }
            </div>
          </div>
          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="sedeEditando.set(null)">Cancelar</button>
            <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarSede()">
              Guardar
            </button>
          </div>
        </div>
      }
    </app-modal>

    <!-- Modal piso -->
    <app-modal [abierto]="modalPiso()" [titulo]="pisoEditando() ? 'Editar piso' : 'Nuevo piso'"
               (cerrar)="modalPiso.set(false)">
      <div class="space-y-4">
        <div>
          <label for="numero" class="label">N\xFAmero de piso</label>
          <input id="numero" type="number" min="0" class="field" [(ngModel)]="formPiso.numero" />
        </div>
        <div>
          <label for="nombrePiso" class="label">Nombre (opcional)</label>
          <input id="nombrePiso" class="field" [(ngModel)]="formPiso.nombre"
                 placeholder="Primer piso, Penthouse..." />
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalPiso.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarPiso()">
            Guardar
          </button>
        </div>
      </div>
    </app-modal>

    <!-- Modal categoria -->
    <app-modal [abierto]="modalCategoria()"
               [titulo]="categoriaEditando() ? 'Editar categor\xEDa' : 'Nueva categor\xEDa'"
               (cerrar)="modalCategoria.set(false)">
      <div class="space-y-4">
        <div>
          <label for="nombreCat" class="label">Nombre</label>
          <input id="nombreCat" class="field" [(ngModel)]="formCategoria.nombre"
                 placeholder="Simple, Matrimonial, Suite" />
        </div>
        <div>
          <label for="descCat" class="label">Descripci\xF3n</label>
          <textarea id="descCat" rows="2" class="field resize-none"
                    [(ngModel)]="formCategoria.descripcion"
                    placeholder="Cama de dos plazas, vista al jard\xEDn..."></textarea>
        </div>
        <div class="grid gap-3 sm:grid-cols-3">
          <div>
            <label for="adultos" class="label">Adultos</label>
            <input id="adultos" type="number" min="1" max="20" class="field"
                   [(ngModel)]="formCategoria.capacidadAdultos" />
          </div>
          <div>
            <label for="ninos" class="label">Ni\xF1os</label>
            <input id="ninos" type="number" min="0" max="20" class="field"
                   [(ngModel)]="formCategoria.capacidadNinos" />
          </div>
          <div>
            <label for="camas" class="label">Camas</label>
            <input id="camas" type="number" min="1" class="field"
                   [(ngModel)]="formCategoria.camas" />
          </div>
        </div>
        <div>
          <label for="metros" class="label">Metros cuadrados (opcional)</label>
          <input id="metros" type="number" min="0" step="0.01" class="field"
                 [(ngModel)]="formCategoria.metrosCuadrados" />
        </div>
        <div>
          <label for="imgCat" class="label">Foto de la habitaci\xF3n</label>
          <input id="imgCat" class="field" [(ngModel)]="formCategoria.imagenUrl"
                 placeholder="/img/habitaciones/suite.jpg" />
          <p class="hint">Ruta local o URL. Si la dejas vac\xEDa se mostrar\xE1 un \xEDcono.</p>

          @if (formCategoria.imagenUrl) {
            <img
              [src]="formCategoria.imagenUrl"
              alt="Vista previa"
              class="mt-2 h-32 w-full rounded-xl border border-ink-200 object-cover"
            />
          }

          <div class="mt-2 flex flex-wrap gap-1.5">
            @for (sug of fotosSugeridas; track sug.ruta) {
              <button
                type="button"
                class="rounded-lg border border-ink-200 px-2.5 py-1 text-[11px] text-ink-600 transition hover:border-brand-300 hover:bg-brand-50"
                (click)="formCategoria.imagenUrl = sug.ruta"
              >
                {{ sug.etiqueta }}
              </button>
            }
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalCategoria.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarCategoria()">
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminEstructuraPage, { className: "AdminEstructuraPage", filePath: "src/app/features/admin/admin-estructura.page.ts", lineNumber: 358 });
})();
export {
  AdminEstructuraPage
};
//# debugId=471ba7a7-fcd6-5485-8a25-bc21b36b3329
//# sourceMappingURL=chunk-5TA7BVXM.js.map
