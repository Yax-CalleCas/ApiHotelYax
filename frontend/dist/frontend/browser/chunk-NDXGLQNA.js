import {
  ModalComponent
} from "./chunk-CHAOUEJU.js";
import {
  ReservaService
} from "./chunk-ZG3MG37Y.js";
import {
  EmptyStateComponent
} from "./chunk-GRIL6XFN.js";
import {
  NotificationService
} from "./chunk-FN6B43VB.js";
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
  EstadoPagoPipe,
  FechaPipe,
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
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-JB7QPBK4.js";

// src/app/features/admin/admin-pagos.page.ts
var _c0 = () => [1, 2, 3];
var _forTrack0 = ($index, $item) => $item.id;
function AdminPagosPage_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 12);
  }
}
function AdminPagosPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, AdminPagosPage_Conditional_13_For_2_Template, 1, 0, "div", 12, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function AdminPagosPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 7);
  }
}
function AdminPagosPage_Conditional_15_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pago_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Op: ", pago_r1.codigoOperacion);
  }
}
function AdminPagosPage_Conditional_15_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "button", 21);
    \u0275\u0275listener("click", function AdminPagosPage_Conditional_15_For_2_Conditional_20_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const pago_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.abrirAprobar(pago_r1));
    });
    \u0275\u0275text(2, " Aprobar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 22);
    \u0275\u0275listener("click", function AdminPagosPage_Conditional_15_For_2_Conditional_20_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r2);
      const pago_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.abrirRechazar(pago_r1));
    });
    \u0275\u0275text(4, " Rechazar ");
    \u0275\u0275elementEnd()();
  }
}
function AdminPagosPage_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 13)(1, "div", 14)(2, "div")(3, "p", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 16);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "soles");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "estadoPago");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 17)(12, "p");
    \u0275\u0275text(13, "M\xE9todo: ");
    \u0275\u0275elementStart(14, "strong", 18);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(16, AdminPagosPage_Conditional_15_For_2_Conditional_16_Template, 2, 1, "p", 19);
    \u0275\u0275elementStart(17, "p");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "fecha");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(20, AdminPagosPage_Conditional_15_For_2_Conditional_20_Template, 5, 0, "div", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pago_r1 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", pago_r1.tipo, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 9, pago_r1.monto), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(pago_r1.estado === "COMPLETADO" ? "badge-brand" : pago_r1.estado === "RECHAZADO" ? "badge-danger" : "badge-warn");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 11, pago_r1.estado), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(pago_r1.metodo);
    \u0275\u0275advance();
    \u0275\u0275conditional(pago_r1.codigoOperacion ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 13, pago_r1.creadoEn));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(pago_r1.estado === "PENDIENTE" || pago_r1.estado === "EN_VERIFICACION" ? 20 : -1);
  }
}
function AdminPagosPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, AdminPagosPage_Conditional_15_For_2_Template, 21, 15, "article", 13, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.pagos());
  }
}
function AdminPagosPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 23)(2, "p", 15);
    \u0275\u0275text(3, "Monto del pago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 24);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "soles");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 25)(8, "p", 26);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "soles");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div")(12, "label", 27);
    \u0275\u0275text(13, "C\xF3digo de operaci\xF3n (opcional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 28);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminPagosPage_Conditional_17_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.codigoOperacion, $event) || (ctx_r2.codigoOperacion = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 29)(16, "button", 30);
    \u0275\u0275listener("click", function AdminPagosPage_Conditional_17_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.pagoAprobar.set(null));
    });
    \u0275\u0275text(17, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 31);
    \u0275\u0275listener("click", function AdminPagosPage_Conditional_17_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.aprobar());
    });
    \u0275\u0275text(19, " Confirmar aprobaci\xF3n ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const pago_r5 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, pago_r5.monto), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Confirma que el abono de ", \u0275\u0275pipeBind1(10, 6, pago_r5.monto), " figura en la cuenta del hotel. ");
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.codigoOperacion);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.procesando());
  }
}
function AdminPagosPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "p", 32);
    \u0275\u0275text(2, " Rechazar\xE1s el pago de ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ". La reserva seguir\xE1 pendiente y el cliente podr\xE1 reintentar. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div")(8, "label", 33);
    \u0275\u0275text(9, "Motivo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "select", 34);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminPagosPage_Conditional_19_Template_select_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.motivoRechazo, $event) || (ctx_r2.motivoRechazo = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(11, "option", 35);
    \u0275\u0275text(12, "No se encontr\xF3 el abono");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "option", 36);
    \u0275\u0275text(14, "El monto no coincide");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "option", 37);
    \u0275\u0275text(16, "C\xF3digo de operaci\xF3n duplicado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 38);
    \u0275\u0275text(18, "Comprobante inv\xE1lido");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div")(20, "label", 39);
    \u0275\u0275text(21, "Observaci\xF3n (opcional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 40);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AdminPagosPage_Conditional_19_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.observacionRechazo, $event) || (ctx_r2.observacionRechazo = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 29)(24, "button", 30);
    \u0275\u0275listener("click", function AdminPagosPage_Conditional_19_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.pagoRechazar.set(null));
    });
    \u0275\u0275text(25, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 41);
    \u0275\u0275listener("click", function AdminPagosPage_Conditional_19_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.rechazar());
    });
    \u0275\u0275text(27, " Rechazar pago ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, ctx.monto));
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.motivoRechazo);
    \u0275\u0275control();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.observacionRechazo);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.procesando());
  }
}
var AdminPagosPage = class _AdminPagosPage {
  reservas = inject(ReservaService);
  notify = inject(NotificationService);
  pagos = signal(
    [],
    ...ngDevMode ? [{ debugName: "pagos" }] : (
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
  pagoAprobar = signal(
    null,
    ...ngDevMode ? [{ debugName: "pagoAprobar" }] : (
      /* istanbul ignore next */
      []
    )
  );
  pagoRechazar = signal(
    null,
    ...ngDevMode ? [{ debugName: "pagoRechazar" }] : (
      /* istanbul ignore next */
      []
    )
  );
  procesando = signal(
    false,
    ...ngDevMode ? [{ debugName: "procesando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  codigoOperacion = "";
  motivoRechazo = "NO_VERIFICABLE";
  observacionRechazo = "";
  ngOnInit() {
    this.cargar();
  }
  cargar() {
    this.cargando.set(true);
    this.reservas.pagosPendientes().subscribe({
      next: (data) => {
        this.pagos.set(data);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false)
    });
  }
  abrirAprobar(pago) {
    this.codigoOperacion = pago.codigoOperacion ?? "";
    this.pagoAprobar.set(pago);
  }
  abrirRechazar(pago) {
    this.motivoRechazo = "NO_VERIFICABLE";
    this.observacionRechazo = "";
    this.pagoRechazar.set(pago);
  }
  aprobar() {
    const pago = this.pagoAprobar();
    if (!pago || this.procesando())
      return;
    this.procesando.set(true);
    this.reservas.aprobarPago(pago.id, this.codigoOperacion || void 0).subscribe({
      next: () => {
        this.procesando.set(false);
        this.pagoAprobar.set(null);
        this.notify.exito("Pago aprobado. Si era el dep\xF3sito, la reserva qued\xF3 confirmada.");
        this.cargar();
      },
      error: (err) => {
        this.procesando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo aprobar el pago.");
      }
    });
  }
  rechazar() {
    const pago = this.pagoRechazar();
    if (!pago || this.procesando())
      return;
    this.procesando.set(true);
    this.reservas.rechazarPago(pago.id, this.motivoRechazo, this.observacionRechazo || void 0).subscribe({
      next: () => {
        this.procesando.set(false);
        this.pagoRechazar.set(null);
        this.notify.info("Pago rechazado. La reserva sigue pendiente.");
        this.cargar();
      },
      error: (err) => {
        this.procesando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo rechazar el pago.");
      }
    });
  }
  static \u0275fac = function AdminPagosPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminPagosPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminPagosPage, selectors: [["app-admin-pagos"]], decls: 20, vars: 6, consts: [[1, "space-y-5"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-brand-700"], [1, "mt-1", "font-display", "text-[26px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-1", "text-[13px]", "text-ink-500"], [1, "rounded-xl", "border", "border-warn-200", "bg-warn-50", "px-4", "py-3"], [1, "text-[11px]", "leading-relaxed", "text-warn-800"], [1, "space-y-3"], ["icono", "\u2705", "titulo", "Sin pagos pendientes", "mensaje", "Todos los pagos est\xE1n conciliados."], [1, "grid", "gap-3", "md:grid-cols-2", "xl:grid-cols-3"], ["titulo", "Aprobar pago", 3, "cerrar", "abierto"], [1, "space-y-4"], ["titulo", "Rechazar pago", 3, "cerrar", "abierto"], [1, "card", "h-24", "animate-pulse"], [1, "card", "p-5"], [1, "flex", "items-start", "justify-between"], [1, "text-[10px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "mt-0.5", "font-display", "text-[24px]", "font-semibold", "leading-none", "text-ink-900"], [1, "mt-3", "space-y-1", "text-[11px]", "text-ink-500"], [1, "text-ink-700"], [1, "font-mono"], [1, "mt-4", "flex", "gap-2"], ["type", "button", 1, "btn-primary", "btn-sm", "flex-1", 3, "click"], ["type", "button", 1, "btn-secondary", "btn-sm", "flex-1", "!text-danger-700", 3, "click"], [1, "rounded-xl", "bg-ink-50", "px-4", "py-3", "text-center"], [1, "font-display", "text-[30px]", "font-semibold", "text-brand-700"], [1, "rounded-xl", "border", "border-warn-200", "bg-warn-50", "px-3.5", "py-3"], [1, "text-[11px]", "text-warn-800"], ["for", "codigo", 1, "label"], ["id", "codigo", "placeholder", "N\xB0 de voucher o referencia bancaria", 1, "field", 3, "ngModelChange", "ngModel"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], [1, "text-[13px]", "text-ink-600"], ["for", "motivo", 1, "label"], ["id", "motivo", 1, "field", 3, "ngModelChange", "ngModel"], ["value", "NO_VERIFICABLE"], ["value", "MONTO_INCORRECTO"], ["value", "CODIGO_DUPLICADO"], ["value", "COMPROBANTE_INVALIDO"], ["for", "obs", 1, "label"], ["id", "obs", 1, "field", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn-primary", "!bg-danger-700", 3, "click", "disabled"]], template: function AdminPagosPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "p", 1);
      \u0275\u0275text(3, "Finanzas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1", 2);
      \u0275\u0275text(5, " Conciliaci\xF3n de pagos ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 3);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 4)(9, "p", 5)(10, "strong");
      \u0275\u0275text(11, "Importante:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(12, " aprueba solo despu\xE9s de verificar el abono en la cuenta del hotel. El monto aprobado debe coincidir exactamente con el monto del pago. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(13, AdminPagosPage_Conditional_13_Template, 3, 1, "div", 6)(14, AdminPagosPage_Conditional_14_Template, 1, 0, "app-empty-state", 7)(15, AdminPagosPage_Conditional_15_Template, 3, 0, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "app-modal", 9);
      \u0275\u0275listener("cerrar", function AdminPagosPage_Template_app_modal_cerrar_16_listener() {
        return ctx.pagoAprobar.set(null);
      });
      \u0275\u0275conditionalCreate(17, AdminPagosPage_Conditional_17_Template, 20, 8, "div", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "app-modal", 11);
      \u0275\u0275listener("cerrar", function AdminPagosPage_Template_app_modal_cerrar_18_listener() {
        return ctx.pagoRechazar.set(null);
      });
      \u0275\u0275conditionalCreate(19, AdminPagosPage_Conditional_19_Template, 28, 6, "div", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_3_0;
      let tmp_5_0;
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1(" ", ctx.pagos().length, " pago(s) pendiente(s) de aprobaci\xF3n. ");
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.cargando() ? 13 : ctx.pagos().length === 0 ? 14 : 15);
      \u0275\u0275advance(3);
      \u0275\u0275property("abierto", ctx.pagoAprobar() !== null);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_3_0 = ctx.pagoAprobar()) ? 17 : -1, tmp_3_0);
      \u0275\u0275advance();
      \u0275\u0275property("abierto", ctx.pagoRechazar() !== null);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_5_0 = ctx.pagoRechazar()) ? 19 : -1, tmp_5_0);
    }
  }, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, EmptyStateComponent, ModalComponent, SolesPipe, FechaPipe, EstadoPagoPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminPagosPage, [{
    type: Component,
    args: [{
      selector: "app-admin-pagos",
      standalone: true,
      imports: [CommonModule, FormsModule, SolesPipe, FechaPipe, EstadoPagoPipe, EmptyStateComponent, ModalComponent],
      template: `
    <div class="space-y-5">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Finanzas</p>
        <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">
          Conciliaci\xF3n de pagos
        </h1>
        <p class="mt-1 text-[13px] text-ink-500">
          {{ pagos().length }} pago(s) pendiente(s) de aprobaci\xF3n.
        </p>
      </div>

      <div class="rounded-xl border border-warn-200 bg-warn-50 px-4 py-3">
        <p class="text-[11px] leading-relaxed text-warn-800">
          <strong>Importante:</strong> aprueba solo despu\xE9s de verificar el abono en la cuenta
          del hotel. El monto aprobado debe coincidir exactamente con el monto del pago.
        </p>
      </div>

      @if (cargando()) {
        <div class="space-y-3">
          @for (n of [1, 2, 3]; track n) { <div class="card h-24 animate-pulse"></div> }
        </div>
      } @else if (pagos().length === 0) {
        <app-empty-state icono="\u2705" titulo="Sin pagos pendientes"
          mensaje="Todos los pagos est\xE1n conciliados." />
      } @else {
        <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          @for (pago of pagos(); track pago.id) {
            <article class="card p-5">
              <div class="flex items-start justify-between">
                <div>
                  <p class="text-[10px] uppercase tracking-wider text-ink-400">
                    {{ pago.tipo }}
                  </p>
                  <p class="mt-0.5 font-display text-[24px] font-semibold leading-none text-ink-900">
                    {{ pago.monto | soles }}
                  </p>
                </div>
                <span [class]="pago.estado === 'COMPLETADO' ? 'badge-brand'
                  : pago.estado === 'RECHAZADO' ? 'badge-danger' : 'badge-warn'">
                  {{ pago.estado | estadoPago }}
                </span>
              </div>

              <div class="mt-3 space-y-1 text-[11px] text-ink-500">
                <p>M\xE9todo: <strong class="text-ink-700">{{ pago.metodo }}</strong></p>
                @if (pago.codigoOperacion) {
                  <p class="font-mono">Op: {{ pago.codigoOperacion }}</p>
                }
                <p>{{ pago.creadoEn | fecha }}</p>
              </div>

              @if (pago.estado === 'PENDIENTE' || pago.estado === 'EN_VERIFICACION') {
                <div class="mt-4 flex gap-2">
                  <button type="button" class="btn-primary btn-sm flex-1" (click)="abrirAprobar(pago)">
                    Aprobar
                  </button>
                  <button type="button" class="btn-secondary btn-sm flex-1 !text-danger-700"
                          (click)="abrirRechazar(pago)">
                    Rechazar
                  </button>
                </div>
              }
            </article>
          }
        </div>
      }
    </div>

    <!-- Modal aprobar -->
    <app-modal [abierto]="pagoAprobar() !== null" titulo="Aprobar pago" (cerrar)="pagoAprobar.set(null)">
      @if (pagoAprobar(); as pago) {
        <div class="space-y-4">
          <div class="rounded-xl bg-ink-50 px-4 py-3 text-center">
            <p class="text-[10px] uppercase tracking-wider text-ink-400">Monto del pago</p>
            <p class="font-display text-[30px] font-semibold text-brand-700">
              {{ pago.monto | soles }}
            </p>
          </div>

          <div class="rounded-xl border border-warn-200 bg-warn-50 px-3.5 py-3">
            <p class="text-[11px] text-warn-800">
              Confirma que el abono de {{ pago.monto | soles }} figura en la cuenta del hotel.
            </p>
          </div>

          <div>
            <label for="codigo" class="label">C\xF3digo de operaci\xF3n (opcional)</label>
            <input id="codigo" class="field" [(ngModel)]="codigoOperacion"
                   placeholder="N\xB0 de voucher o referencia bancaria" />
          </div>

          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="pagoAprobar.set(null)">Cancelar</button>
            <button type="button" class="btn-primary" [disabled]="procesando()" (click)="aprobar()">
              Confirmar aprobaci\xF3n
            </button>
          </div>
        </div>
      }
    </app-modal>

    <!-- Modal rechazar -->
    <app-modal [abierto]="pagoRechazar() !== null" titulo="Rechazar pago" (cerrar)="pagoRechazar.set(null)">
      @if (pagoRechazar(); as pago) {
        <div class="space-y-4">
          <p class="text-[13px] text-ink-600">
            Rechazar\xE1s el pago de <strong>{{ pago.monto | soles }}</strong>.
            La reserva seguir\xE1 pendiente y el cliente podr\xE1 reintentar.
          </p>

          <div>
            <label for="motivo" class="label">Motivo</label>
            <select id="motivo" class="field" [(ngModel)]="motivoRechazo">
              <option value="NO_VERIFICABLE">No se encontr\xF3 el abono</option>
              <option value="MONTO_INCORRECTO">El monto no coincide</option>
              <option value="CODIGO_DUPLICADO">C\xF3digo de operaci\xF3n duplicado</option>
              <option value="COMPROBANTE_INVALIDO">Comprobante inv\xE1lido</option>
            </select>
          </div>

          <div>
            <label for="obs" class="label">Observaci\xF3n (opcional)</label>
            <input id="obs" class="field" [(ngModel)]="observacionRechazo" />
          </div>

          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="pagoRechazar.set(null)">Cancelar</button>
            <button type="button" class="btn-primary !bg-danger-700" [disabled]="procesando()" (click)="rechazar()">
              Rechazar pago
            </button>
          </div>
        </div>
      }
    </app-modal>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminPagosPage, { className: "AdminPagosPage", filePath: "src/app/features/admin/admin-pagos.page.ts", lineNumber: 159 });
})();
export {
  AdminPagosPage
};
//# debugId=e1253484-1d01-555d-b320-c80657315b4a
//# sourceMappingURL=chunk-NDXGLQNA.js.map
