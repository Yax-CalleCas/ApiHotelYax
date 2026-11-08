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
  NotificationService
} from "./chunk-FN6B43VB.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-AZY5T3L4.js";
import {
  FechaPipe,
  RolPipe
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
  ɵɵclassProp,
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

// src/app/features/admin/admin-usuarios.page.ts
var _forTrack0 = ($index, $item) => $item.valor;
var _forTrack1 = ($index, $item) => $item.id;
function AdminUsuariosPage_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function AdminUsuariosPage_For_13_Template_button_click_0_listener() {
      const tab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.tabActual.set(tab_r2.valor);
      return \u0275\u0275resetView(ctx_r2.cargarTab());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.tabActual() === tab_r2.valor ? "bg-ink-900 text-white shadow-sm" : "bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tab_r2.etiqueta, " ");
  }
}
function AdminUsuariosPage_Conditional_14_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 25);
  }
}
function AdminUsuariosPage_Conditional_14_Conditional_1_For_19_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "rol");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, r_r5.nombre));
  }
}
function AdminUsuariosPage_Conditional_14_Conditional_1_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 30)(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 32)(6, "p", 33);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 34);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "td")(11, "div", 35);
    \u0275\u0275repeaterCreate(12, AdminUsuariosPage_Conditional_14_Conditional_1_For_19_For_13_Template, 3, 3, "span", 36, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td", 37);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td")(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td", 38);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "fecha");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td", 29)(23, "div", 39)(24, "button", 40);
    \u0275\u0275listener("click", function AdminUsuariosPage_Conditional_14_Conditional_1_For_19_Template_button_click_24_listener() {
      const u_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.abrirEditar(u_r6));
    });
    \u0275\u0275text(25, "Editar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 40);
    \u0275\u0275listener("click", function AdminUsuariosPage_Conditional_14_Conditional_1_For_19_Template_button_click_26_listener() {
      const u_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.abrirEstado(u_r6));
    });
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const u_r6 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", u_r6.nombre.charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r6.nombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r6.email);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(u_r6.roles);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", u_r6.sedes.length === 0 ? "Todas" : u_r6.sedes.length + " sede(s)", " ");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(u_r6.activo ? "badge-brand" : "badge-danger");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", u_r6.activo ? "Activo" : "Inactivo", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 11, u_r6.ultimoLogin), " ");
    \u0275\u0275advance(6);
    \u0275\u0275classProp("!text-danger-700", u_r6.activo);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", u_r6.activo ? "Desactivar" : "Activar", " ");
  }
}
function AdminUsuariosPage_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "table", 28)(3, "thead")(4, "tr")(5, "th");
    \u0275\u0275text(6, "Usuario");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Roles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Sedez");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Estado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "\xDAltimo acceso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 29);
    \u0275\u0275text(16, "Acciones");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, AdminUsuariosPage_Conditional_14_Conditional_1_For_19_Template, 28, 13, "tr", null, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx_r2.usuarios());
  }
}
function AdminUsuariosPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminUsuariosPage_Conditional_14_Conditional_0_Template, 1, 0, "div", 25)(1, AdminUsuariosPage_Conditional_14_Conditional_1_Template, 20, 0, "div", 26);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.cargando() ? 0 : 1);
  }
}
function AdminUsuariosPage_Conditional_15_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1, "Sistema");
    \u0275\u0275elementEnd();
  }
}
function AdminUsuariosPage_Conditional_15_For_2_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r7);
  }
}
function AdminUsuariosPage_Conditional_15_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" +", r_r8.permisos.length - 6, " m\xE1s ");
  }
}
function AdminUsuariosPage_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 42)(2, "div")(3, "h3", 43);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "rol");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 44);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, AdminUsuariosPage_Conditional_15_For_2_Conditional_8_Template, 2, 0, "span", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 45);
    \u0275\u0275repeaterCreate(10, AdminUsuariosPage_Conditional_15_For_2_For_11_Template, 2, 1, "span", 46, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275conditionalCreate(12, AdminUsuariosPage_Conditional_15_For_2_Conditional_12_Template, 2, 1, "span", 47);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r8 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, r_r8.nombre));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r8.descripcion ?? "Sin descripci\xF3n");
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r8.esSistema ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(r_r8.permisos.slice(0, 6));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(r_r8.permisos.length > 6 ? 12 : -1);
  }
}
function AdminUsuariosPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, AdminUsuariosPage_Conditional_15_For_2_Template, 13, 6, "div", 41, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.roles());
  }
}
function AdminUsuariosPage_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 42)(2, "div")(3, "h3", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 48);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "p", 49);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 19);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r9 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r9.nombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", s_r9.ciudad, ", ", s_r9.pais);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r9.codigo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r9.direccion ?? "Sin direcci\xF3n");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Check-in ", s_r9.horaCheckIn, " \xB7 Check-out ", s_r9.horaCheckOut, " ");
  }
}
function AdminUsuariosPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, AdminUsuariosPage_Conditional_16_For_2_Template, 13, 7, "div", 41, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.sedes());
  }
}
function AdminUsuariosPage_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 50);
    \u0275\u0275text(2, "Correo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 51);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminUsuariosPage_Conditional_23_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.email, $event) || (ctx_r2.form.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div")(5, "label", 52);
    \u0275\u0275text(6, "Contrase\xF1a inicial");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 53);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminUsuariosPage_Conditional_23_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.form.password, $event) || (ctx_r2.form.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.email);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.form.password);
    \u0275\u0275control();
  }
}
function AdminUsuariosPage_For_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 18)(1, "input", 54);
    \u0275\u0275listener("change", function AdminUsuariosPage_For_33_Template_input_change_1_listener($event) {
      const r_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleRol(r_r12.nombre, $event.target.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "rol");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r12 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.form.roles.includes(r_r12.nombre));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, r_r12.nombre), " ");
  }
}
function AdminUsuariosPage_For_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 18)(1, "input", 54);
    \u0275\u0275listener("change", function AdminUsuariosPage_For_39_Template_input_change_1_listener($event) {
      const s_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleSede(s_r14.id, $event.target.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r14 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.form.sedes.includes(s_r14.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r14.nombre, " ");
  }
}
function AdminUsuariosPage_Conditional_48_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 57);
    \u0275\u0275text(2, "Motivo de la desactivaci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 58);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminUsuariosPage_Conditional_48_Conditional_6_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.motivoEstado, $event) || (ctx_r2.motivoEstado = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 37);
    \u0275\u0275text(5, " El usuario no podr\xE1 iniciar sesi\xF3n. Su historial se conserva. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.motivoEstado);
    \u0275\u0275control();
  }
}
function AdminUsuariosPage_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "p", 55);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, "? ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, AdminUsuariosPage_Conditional_48_Conditional_6_Template, 6, 1);
    \u0275\u0275elementStart(7, "div", 20)(8, "button", 21);
    \u0275\u0275listener("click", function AdminUsuariosPage_Conditional_48_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.usuarioEstado.set(null));
    });
    \u0275\u0275text(9, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 56);
    \u0275\u0275listener("click", function AdminUsuariosPage_Conditional_48_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmarEstado());
    });
    \u0275\u0275text(11, "Confirmar");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const u_r17 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" \xBF", u_r17.activo ? "Desactivar" : "Activar", " la cuenta de ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r17.nombre);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(u_r17.activo ? 6 : -1);
  }
}
var AdminUsuariosPage = class _AdminUsuariosPage {
  admin = inject(AdminService);
  inventario = inject(InventarioService);
  notify = inject(NotificationService);
  usuarios = signal(
    [],
    ...ngDevMode ? [{ debugName: "usuarios" }] : (
      /* istanbul ignore next */
      []
    )
  );
  roles = signal(
    [],
    ...ngDevMode ? [{ debugName: "roles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sedes = signal(
    [],
    ...ngDevMode ? [{ debugName: "sedes" }] : (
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
  tabActual = signal(
    "usuarios",
    ...ngDevMode ? [{ debugName: "tabActual" }] : (
      /* istanbul ignore next */
      []
    )
  );
  modalUsuario = signal(
    false,
    ...ngDevMode ? [{ debugName: "modalUsuario" }] : (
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
  usuarioEstado = signal(
    null,
    ...ngDevMode ? [{ debugName: "usuarioEstado" }] : (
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
  motivoEstado = "";
  form = { nombre: "", email: "", password: "", telefono: "", roles: [], sedes: [] };
  tabs = [
    { valor: "usuarios", etiqueta: "Usuarios" },
    { valor: "roles", etiqueta: "Roles" },
    { valor: "sedes", etiqueta: "Sedes" }
  ];
  ngOnInit() {
    this.cargarTab();
  }
  cargarTab() {
    const tab = this.tabActual();
    this.cargando.set(true);
    if (tab === "usuarios") {
      this.admin.usuarios().subscribe({
        next: (data) => {
          this.usuarios.set(data);
          this.cargando.set(false);
        },
        error: () => this.cargando.set(false)
      });
    } else if (tab === "roles") {
      this.admin.roles().subscribe({
        next: (data) => {
          this.roles.set(data);
          this.cargando.set(false);
        },
        error: () => this.cargando.set(false)
      });
    } else {
      this.admin.sedes().subscribe({
        next: (data) => {
          this.sedes.set(data);
          this.cargando.set(false);
        },
        error: () => this.cargando.set(false)
      });
    }
    if (this.roles().length === 0) {
      this.admin.roles().subscribe((r) => this.roles.set(r));
    }
    if (this.sedes().length === 0) {
      this.inventario.sedes().subscribe((s) => this.sedes.set(s));
    }
  }
  toggleRol(nombre, marcado) {
    this.form.roles = marcado ? [.../* @__PURE__ */ new Set([...this.form.roles, nombre])] : this.form.roles.filter((r) => r !== nombre);
  }
  toggleSede(id, marcado) {
    this.form.sedes = marcado ? [.../* @__PURE__ */ new Set([...this.form.sedes, id])] : this.form.sedes.filter((s) => s !== id);
  }
  abrirCrear() {
    this.editando.set(null);
    this.form = { nombre: "", email: "", password: "", telefono: "", roles: [], sedes: [] };
    this.modalUsuario.set(true);
  }
  abrirEditar(u) {
    this.editando.set(u);
    this.form = {
      nombre: u.nombre,
      email: u.email,
      password: "",
      telefono: u.telefono ?? "",
      roles: u.roles.map((r) => r.nombre),
      sedes: u.sedes.map((s) => s.id)
    };
    this.modalUsuario.set(true);
  }
  guardarUsuario() {
    if (this.guardando())
      return;
    if (!this.form.nombre.trim()) {
      this.notify.error("El nombre es obligatorio.");
      return;
    }
    if (this.form.roles.length === 0) {
      this.notify.error("Asigna al menos un rol.");
      return;
    }
    this.guardando.set(true);
    const existente = this.editando();
    if (existente) {
      this.admin.actualizarUsuario(existente.id, {
        nombre: this.form.nombre.trim(),
        telefono: this.form.telefono || void 0,
        roles: this.form.roles,
        sedes: this.form.sedes
      }).subscribe({
        next: () => this.exito("Usuario actualizado."),
        error: (err) => this.fallo(err, "No se pudo actualizar.")
      });
    } else {
      if (!this.form.email.trim() || this.form.password.length < 8) {
        this.guardando.set(false);
        this.notify.error("Correo v\xE1lido y contrase\xF1a de al menos 8 caracteres.");
        return;
      }
      const request = {
        nombre: this.form.nombre.trim(),
        email: this.form.email.trim(),
        password: this.form.password,
        telefono: this.form.telefono || void 0,
        roles: this.form.roles,
        sedes: this.form.sedes
      };
      this.admin.crearUsuario(request).subscribe({
        next: () => this.exito("Usuario creado."),
        error: (err) => this.fallo(err, "No se pudo crear el usuario.")
      });
    }
  }
  abrirEstado(u) {
    this.motivoEstado = "";
    this.usuarioEstado.set(u);
  }
  confirmarEstado() {
    const u = this.usuarioEstado();
    if (!u)
      return;
    if (u.activo && !this.motivoEstado.trim()) {
      this.notify.error("Indica el motivo de la desactivaci\xF3n.");
      return;
    }
    this.admin.cambiarEstado(u.id, !u.activo, u.activo ? this.motivoEstado : void 0).subscribe({
      next: () => {
        this.usuarioEstado.set(null);
        this.notify.info(u.activo ? "Cuenta desactivada." : "Cuenta activada.");
        this.cargarTab();
      },
      error: (err) => this.notify.error(err?.error?.message ?? "No se pudo cambiar el estado.")
    });
  }
  exito(mensaje) {
    this.guardando.set(false);
    this.modalUsuario.set(false);
    this.notify.exito(mensaje);
    this.cargarTab();
  }
  fallo(err, porDefecto) {
    this.guardando.set(false);
    this.notify.error(err?.error?.message ?? porDefecto);
  }
  static \u0275fac = function AdminUsuariosPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminUsuariosPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminUsuariosPage, selectors: [["app-admin-usuarios"]], decls: 49, vars: 13, consts: [[1, "space-y-5"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-brand-700"], [1, "mt-1", "font-display", "text-[26px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-1", "text-[13px]", "text-ink-500"], ["type", "button", 1, "btn-primary", "btn-sm", 3, "click"], [1, "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "class"], [1, "grid", "gap-4", "md:grid-cols-2"], [1, "grid", "gap-4", "md:grid-cols-2", "xl:grid-cols-3"], [3, "cerrar", "abierto", "titulo"], [1, "space-y-4"], ["for", "nombre", 1, "label"], ["id", "nombre", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "telefono", 1, "label"], ["id", "telefono", 1, "field", 3, "ngModelChange", "ngModel"], [1, "label"], [1, "mt-1", "flex", "flex-wrap", "gap-2"], [1, "flex", "cursor-pointer", "items-center", "gap-1.5", "rounded-lg", "border", "border-ink-200", "px-2.5", "py-1.5", "text-[11px]"], [1, "mt-1", "text-[10px]", "text-ink-400"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], ["titulo", "Cambiar estado", 3, "cerrar", "abierto"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-[11px]", "font-semibold", "transition", 3, "click"], [1, "card", "h-64", "animate-pulse"], [1, "table-wrap"], [1, "overflow-x-auto"], [1, "data-table", "min-w-[900px]"], [1, "text-right"], [1, "flex", "items-center", "gap-2.5"], [1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-brand-100", "text-[11px]", "font-bold", "text-brand-900"], [1, "min-w-0"], [1, "truncate", "text-[12px]", "font-semibold", "text-ink-900"], [1, "truncate", "text-[10px]", "text-ink-400"], [1, "flex", "flex-wrap", "gap-1"], [1, "badge-neutral", "text-[10px]"], [1, "text-[11px]", "text-ink-500"], [1, "whitespace-nowrap", "text-[10px]", "text-ink-500"], [1, "flex", "justify-end", "gap-1"], ["type", "button", 1, "btn-ghost", "btn-sm", 3, "click"], [1, "card", "p-5"], [1, "flex", "items-start", "justify-between"], [1, "text-[14px]", "font-semibold", "text-ink-900"], [1, "mt-1", "text-[11px]", "text-ink-500"], [1, "mt-3", "flex", "flex-wrap", "gap-1"], [1, "rounded", "bg-ink-50", "px-1.5", "py-0.5", "text-[9px]", "text-ink-600"], [1, "rounded", "bg-ink-50", "px-1.5", "py-0.5", "text-[9px]", "text-ink-400"], [1, "font-mono", "text-[10px]", "font-bold", "text-brand-700"], [1, "mt-3", "text-[11px]", "text-ink-500"], ["for", "email", 1, "label"], ["id", "email", "type", "email", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "password", 1, "label"], ["id", "password", "type", "password", 1, "field", 3, "ngModelChange", "ngModel"], ["type", "checkbox", 1, "h-3.5", "w-3.5", "rounded", 3, "change", "checked"], [1, "text-[13px]", "text-ink-600"], ["type", "button", 1, "btn-primary", 3, "click"], ["for", "motivo", 1, "label"], ["id", "motivo", "placeholder", "Incumplimiento de normas", 1, "field", 3, "ngModelChange", "ngModel"]], template: function AdminUsuariosPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
      \u0275\u0275text(4, "Administraci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, "Usuarios y sedes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 4);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "button", 5);
      \u0275\u0275listener("click", function AdminUsuariosPage_Template_button_click_9_listener() {
        return ctx.abrirCrear();
      });
      \u0275\u0275text(10, "+ Nuevo usuario");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 6);
      \u0275\u0275repeaterCreate(12, AdminUsuariosPage_For_13_Template, 2, 3, "button", 7, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(14, AdminUsuariosPage_Conditional_14_Template, 2, 1);
      \u0275\u0275conditionalCreate(15, AdminUsuariosPage_Conditional_15_Template, 3, 0, "div", 8);
      \u0275\u0275conditionalCreate(16, AdminUsuariosPage_Conditional_16_Template, 3, 0, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "app-modal", 10);
      \u0275\u0275listener("cerrar", function AdminUsuariosPage_Template_app_modal_cerrar_17_listener() {
        return ctx.modalUsuario.set(false);
      });
      \u0275\u0275elementStart(18, "div", 11)(19, "div")(20, "label", 12);
      \u0275\u0275text(21, "Nombre completo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 13);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminUsuariosPage_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.nombre, $event) || (ctx.form.nombre = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(23, AdminUsuariosPage_Conditional_23_Template, 8, 2);
      \u0275\u0275elementStart(24, "div")(25, "label", 14);
      \u0275\u0275text(26, "Tel\xE9fono");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "input", 15);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminUsuariosPage_Template_input_ngModelChange_27_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.telefono, $event) || (ctx.form.telefono = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div")(29, "span", 16);
      \u0275\u0275text(30, "Roles");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 17);
      \u0275\u0275repeaterCreate(32, AdminUsuariosPage_For_33_Template, 4, 4, "label", 18, _forTrack1);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "div")(35, "span", 16);
      \u0275\u0275text(36, "Sedes asignadas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "div", 17);
      \u0275\u0275repeaterCreate(38, AdminUsuariosPage_For_39_Template, 3, 2, "label", 18, _forTrack1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "p", 19);
      \u0275\u0275text(41, "Sin sedes = acceso a todas.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "div", 20)(43, "button", 21);
      \u0275\u0275listener("click", function AdminUsuariosPage_Template_button_click_43_listener() {
        return ctx.modalUsuario.set(false);
      });
      \u0275\u0275text(44, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "button", 22);
      \u0275\u0275listener("click", function AdminUsuariosPage_Template_button_click_45_listener() {
        return ctx.guardarUsuario();
      });
      \u0275\u0275text(46);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(47, "app-modal", 23);
      \u0275\u0275listener("cerrar", function AdminUsuariosPage_Template_app_modal_cerrar_47_listener() {
        return ctx.usuarioEstado.set(null);
      });
      \u0275\u0275conditionalCreate(48, AdminUsuariosPage_Conditional_48_Template, 12, 3, "div", 11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_17_0;
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1("", ctx.usuarios().length, " cuentas \xB7 roles y accesos.");
      \u0275\u0275advance(4);
      \u0275\u0275repeater(ctx.tabs);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.tabActual() === "usuarios" ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tabActual() === "roles" ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tabActual() === "sedes" ? 16 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("abierto", ctx.modalUsuario())("titulo", ctx.editando() ? "Editar usuario" : "Nuevo usuario");
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.nombre);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.editando() ? 23 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.telefono);
      \u0275\u0275control();
      \u0275\u0275advance(5);
      \u0275\u0275repeater(ctx.roles());
      \u0275\u0275advance(6);
      \u0275\u0275repeater(ctx.sedes());
      \u0275\u0275advance(7);
      \u0275\u0275property("disabled", ctx.guardando());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.editando() ? "Actualizar" : "Crear usuario", " ");
      \u0275\u0275advance();
      \u0275\u0275property("abierto", ctx.usuarioEstado() !== null);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_17_0 = ctx.usuarioEstado()) ? 48 : -1, tmp_17_0);
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, ModalComponent, RolPipe, FechaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminUsuariosPage, [{
    type: Component,
    args: [{
      selector: "app-admin-usuarios",
      standalone: true,
      imports: [CommonModule, FormsModule, RolPipe, FechaPipe, ModalComponent],
      template: `
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Administraci\xF3n</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Usuarios y sedes</h1>
          <p class="mt-1 text-[13px] text-ink-500">{{ usuarios().length }} cuentas \xB7 roles y accesos.</p>
        </div>
        <button type="button" class="btn-primary btn-sm" (click)="abrirCrear()">+ Nuevo usuario</button>
      </div>

      <!-- Tabs -->
      <div class="flex flex-wrap gap-1.5">
        @for (tab of tabs; track tab.valor) {
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition"
            [class]="tabActual() === tab.valor
              ? 'bg-ink-900 text-white shadow-sm'
              : 'bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:bg-ink-50'"
            (click)="tabActual.set(tab.valor); cargarTab()"
          >
            {{ tab.etiqueta }}
          </button>
        }
      </div>

      <!-- Usuarios -->
      @if (tabActual() === 'usuarios') {
        @if (cargando()) {
          <div class="card h-64 animate-pulse"></div>
        } @else {
          <div class="table-wrap">
            <div class="overflow-x-auto">
              <table class="data-table min-w-[900px]">
                <thead>
                  <tr>
                    <th>Usuario</th>
                    <th>Roles</th>
                    <th>Sedez</th>
                    <th>Estado</th>
                    <th>\xDAltimo acceso</th>
                    <th class="text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  @for (u of usuarios(); track u.id) {
                    <tr>
                      <td>
                        <div class="flex items-center gap-2.5">
                          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-900">
                            {{ u.nombre.charAt(0).toUpperCase() }}
                          </span>
                          <div class="min-w-0">
                            <p class="truncate text-[12px] font-semibold text-ink-900">{{ u.nombre }}</p>
                            <p class="truncate text-[10px] text-ink-400">{{ u.email }}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="flex flex-wrap gap-1">
                          @for (r of u.roles; track r.id) {
                            <span class="badge-neutral text-[10px]">{{ r.nombre | rol }}</span>
                          }
                        </div>
                      </td>
                      <td class="text-[11px] text-ink-500">
                        {{ u.sedes.length === 0 ? 'Todas' : u.sedes.length + ' sede(s)' }}
                      </td>
                      <td>
                        <span [class]="u.activo ? 'badge-brand' : 'badge-danger'">
                          {{ u.activo ? 'Activo' : 'Inactivo' }}
                        </span>
                      </td>
                      <td class="whitespace-nowrap text-[10px] text-ink-500">
                        {{ u.ultimoLogin | fecha }}
                      </td>
                      <td class="text-right">
                        <div class="flex justify-end gap-1">
                          <button type="button" class="btn-ghost btn-sm" (click)="abrirEditar(u)">Editar</button>
                          <button
                            type="button"
                            class="btn-ghost btn-sm"
                            [class.!text-danger-700]="u.activo"
                            (click)="abrirEstado(u)"
                          >
                            {{ u.activo ? 'Desactivar' : 'Activar' }}
                          </button>
                        </div>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }
      }

      <!-- Roles -->
      @if (tabActual() === 'roles') {
        <div class="grid gap-4 md:grid-cols-2">
          @for (r of roles(); track r.id) {
            <div class="card p-5">
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="text-[14px] font-semibold text-ink-900">{{ r.nombre | rol }}</h3>
                  <p class="mt-1 text-[11px] text-ink-500">{{ r.descripcion ?? 'Sin descripci\xF3n' }}</p>
                </div>
                @if (r.esSistema) {
                  <span class="badge-neutral text-[10px]">Sistema</span>
                }
              </div>
              <div class="mt-3 flex flex-wrap gap-1">
                @for (p of r.permisos.slice(0, 6); track p) {
                  <span class="rounded bg-ink-50 px-1.5 py-0.5 text-[9px] text-ink-600">{{ p }}</span>
                }
                @if (r.permisos.length > 6) {
                  <span class="rounded bg-ink-50 px-1.5 py-0.5 text-[9px] text-ink-400">
                    +{{ r.permisos.length - 6 }} m\xE1s
                  </span>
                }
              </div>
            </div>
          }
        </div>
      }

      <!-- Sedes -->
      @if (tabActual() === 'sedes') {
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          @for (s of sedes(); track s.id) {
            <div class="card p-5">
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="text-[14px] font-semibold text-ink-900">{{ s.nombre }}</h3>
                  <p class="mt-1 text-[11px] text-ink-500">{{ s.ciudad }}, {{ s.pais }}</p>
                </div>
                <span class="font-mono text-[10px] font-bold text-brand-700">{{ s.codigo }}</span>
              </div>
              <p class="mt-3 text-[11px] text-ink-500">{{ s.direccion ?? 'Sin direcci\xF3n' }}</p>
              <p class="mt-1 text-[10px] text-ink-400">
                Check-in {{ s.horaCheckIn }} \xB7 Check-out {{ s.horaCheckOut }}
              </p>
            </div>
          }
        </div>
      }
    </div>

    <!-- Modal crear/editar usuario -->
    <app-modal
      [abierto]="modalUsuario()"
      [titulo]="editando() ? 'Editar usuario' : 'Nuevo usuario'"
      (cerrar)="modalUsuario.set(false)"
    >
      <div class="space-y-4">
        <div>
          <label for="nombre" class="label">Nombre completo</label>
          <input id="nombre" class="field" [(ngModel)]="form.nombre" />
        </div>

        @if (!editando()) {
          <div>
            <label for="email" class="label">Correo</label>
            <input id="email" type="email" class="field" [(ngModel)]="form.email" />
          </div>
          <div>
            <label for="password" class="label">Contrase\xF1a inicial</label>
            <input id="password" type="password" class="field" [(ngModel)]="form.password" />
          </div>
        }

        <div>
          <label for="telefono" class="label">Tel\xE9fono</label>
          <input id="telefono" class="field" [(ngModel)]="form.telefono" />
        </div>

        <div>
          <span class="label">Roles</span>
          <div class="mt-1 flex flex-wrap gap-2">
            @for (r of roles(); track r.id) {
              <label class="flex cursor-pointer items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 py-1.5 text-[11px]">
                <input
                  type="checkbox"
                  class="h-3.5 w-3.5 rounded"
                  [checked]="form.roles.includes(r.nombre)"
                  (change)="toggleRol(r.nombre, $any($event.target).checked)"
                />
                {{ r.nombre | rol }}
              </label>
            }
          </div>
        </div>

        <div>
          <span class="label">Sedes asignadas</span>
          <div class="mt-1 flex flex-wrap gap-2">
            @for (s of sedes(); track s.id) {
              <label class="flex cursor-pointer items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 py-1.5 text-[11px]">
                <input
                  type="checkbox"
                  class="h-3.5 w-3.5 rounded"
                  [checked]="form.sedes.includes(s.id)"
                  (change)="toggleSede(s.id, $any($event.target).checked)"
                />
                {{ s.nombre }}
              </label>
            }
          </div>
          <p class="mt-1 text-[10px] text-ink-400">Sin sedes = acceso a todas.</p>
        </div>

        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalUsuario.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="guardando()" (click)="guardarUsuario()">
            {{ editando() ? 'Actualizar' : 'Crear usuario' }}
          </button>
        </div>
      </div>
    </app-modal>

    <!-- Modal estado -->
    <app-modal [abierto]="usuarioEstado() !== null" titulo="Cambiar estado" (cerrar)="usuarioEstado.set(null)">
      @if (usuarioEstado(); as u) {
        <div class="space-y-4">
          <p class="text-[13px] text-ink-600">
            \xBF{{ u.activo ? 'Desactivar' : 'Activar' }} la cuenta de <strong>{{ u.nombre }}</strong>?
          </p>

          @if (u.activo) {
            <div>
              <label for="motivo" class="label">Motivo de la desactivaci\xF3n</label>
              <input id="motivo" class="field" [(ngModel)]="motivoEstado" placeholder="Incumplimiento de normas" />
            </div>
            <p class="text-[11px] text-ink-500">
              El usuario no podr\xE1 iniciar sesi\xF3n. Su historial se conserva.
            </p>
          }

          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="usuarioEstado.set(null)">Cancelar</button>
            <button type="button" class="btn-primary" (click)="confirmarEstado()">Confirmar</button>
          </div>
        </div>
      }
    </app-modal>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminUsuariosPage, { className: "AdminUsuariosPage", filePath: "src/app/features/admin/admin-usuarios.page.ts", lineNumber: 271 });
})();
export {
  AdminUsuariosPage
};
//# debugId=2346fae1-3758-5865-a0dd-197740b929b4
//# sourceMappingURL=chunk-ESAORCBS.js.map
