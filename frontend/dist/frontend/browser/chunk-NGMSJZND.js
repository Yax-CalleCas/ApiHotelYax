import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-DJ6P6BD5.js";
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
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-AZY5T3L4.js";
import {
  ConceptoPipe,
  CuentaRegresivaPipe,
  EstadoPagoPipe,
  EstadoReservaPipe,
  FechaCortaPipe,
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
  ɵɵtextInterpolate5,
  ɵɵtextInterpolate6,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-JB7QPBK4.js";

// src/app/features/reservas/reserva-detalle.page.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.valor;
function ReservaDetallePage_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 2);
  }
}
function ReservaDetallePage_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 3);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_20_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Tiempo restante: ");
    \u0275\u0275elementStart(1, "strong", 39);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "cuentaRegresiva");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, ctx_r0.segundosRestantes()));
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "span", 37);
    \u0275\u0275text(2, "\u23F3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 38);
    \u0275\u0275text(4, " Esta reserva expira si no pagas el dep\xF3sito de ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, ". ");
    \u0275\u0275conditionalCreate(9, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_20_Conditional_9_Template, 4, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 2, r_r2.depositoRequerido));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(r_r2.expiraEn ? 9 : -1);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_For_29_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const linea_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate2(" \xB7 ", linea_r3.ninos, " ni\xF1o", linea_r3.ninos === 1 ? "" : "s", " ");
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_For_29_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Habitaci\xF3n ");
    \u0275\u0275elementStart(1, "strong", 44);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const linea_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(linea_r3.habitacionNumero);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_For_29_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Se asigna al confirmar ");
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 34)(1, "div")(2, "p", 40);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 41);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "fechaCorta");
    \u0275\u0275pipe(7, "fechaCorta");
    \u0275\u0275conditionalCreate(8, ReservaDetallePage_Conditional_5_Conditional_0_For_29_Conditional_8_Template, 1, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 42);
    \u0275\u0275conditionalCreate(10, ReservaDetallePage_Conditional_5_Conditional_0_For_29_Conditional_10_Template, 3, 1)(11, ReservaDetallePage_Conditional_5_Conditional_0_For_29_Conditional_11_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 25)(13, "p", 27);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 43);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "soles");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const linea_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(linea_r3.categoriaNombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate6(" ", \u0275\u0275pipeBind1(6, 12, linea_r3.checkIn), " \u2192 ", \u0275\u0275pipeBind1(7, 14, linea_r3.checkOut), " \xB7 ", linea_r3.noches, " noche", linea_r3.noches === 1 ? "" : "s", " \xB7 ", linea_r3.adultos, " adulto", linea_r3.adultos === 1 ? "" : "s", " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(linea_r3.ninos > 0 ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(linea_r3.habitacionNumero ? 10 : 11);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", linea_r3.noches, " \xD7 ", \u0275\u0275pipeBind1(15, 16, linea_r3.precioNoche));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 18, linea_r3.subtotal));
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "th", 60);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_For_12_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 64);
    \u0275\u0275text(1, "(anulado)");
    \u0275\u0275elementEnd();
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_For_12_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 66)(1, "button", 67);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_For_12_Conditional_10_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const cargo_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.anularCargo(cargo_r5.id));
    });
    \u0275\u0275text(2, " Anular ");
    \u0275\u0275elementEnd()();
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 62);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "concepto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 63);
    \u0275\u0275text(5);
    \u0275\u0275conditionalCreate(6, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_For_12_Conditional_6_Template, 2, 0, "span", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 65);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_For_12_Conditional_10_Template, 3, 0, "td", 66);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cargo_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275classProp("opacity-40", cargo_r5.anulado);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 7, cargo_r5.concepto));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", cargo_r5.descripcion, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(cargo_r5.anulado ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 9, cargo_r5.monto));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.auth.puedeOperar() && !cargo_r5.anulado ? 10 : -1);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 47)(1, "thead")(2, "tr", 57)(3, "th", 58);
    \u0275\u0275text(4, "Concepto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th", 58);
    \u0275\u0275text(6, "Descripci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 59);
    \u0275\u0275text(8, "Monto");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_Conditional_9_Template, 1, 0, "th", 60);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "tbody", 33);
    \u0275\u0275repeaterCreate(11, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_For_12_Template, 11, 11, "tr", 61, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r6 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r0.auth.puedeOperar() ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(f_r6.cargos);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 48);
    \u0275\u0275text(1, "Sin cargos registrados.");
    \u0275\u0275elementEnd();
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_28_For_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const pago_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 ", pago_r7.codigoOperacion, " ");
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_28_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 70)(1, "span", 71);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_28_For_5_Conditional_3_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 72)(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "estadoPago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 52);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "soles");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const pago_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", pago_r7.tipo, " \xB7 ", pago_r7.metodo, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(pago_r7.codigoOperacion ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.clasePago(pago_r7.estado));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 7, pago_r7.estado));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, pago_r7.monto));
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55)(1, "p", 68);
    \u0275\u0275text(2, "Pagos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 69);
    \u0275\u0275repeaterCreate(4, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_28_For_5_Template, 11, 11, "li", 70, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(f_r6.pagos);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 73);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.abrirCargo());
    });
    \u0275\u0275text(1, " + Agregar cargo ");
    \u0275\u0275elementEnd();
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 45)(2, "h2", 32);
    \u0275\u0275text(3, "Cuenta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 46);
    \u0275\u0275conditionalCreate(7, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_7_Template, 13, 1, "table", 47)(8, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_8_Template, 2, 0, "p", 48);
    \u0275\u0275elementStart(9, "div", 49)(10, "div", 50)(11, "span", 51);
    \u0275\u0275text(12, "Total cargos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 52);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "soles");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 50)(17, "span", 51);
    \u0275\u0275text(18, "Pagado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 53);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "soles");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 54)(23, "span");
    \u0275\u0275text(24, "Saldo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 39);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "soles");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(28, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_28_Template, 6, 0, "div", 55);
    \u0275\u0275conditionalCreate(29, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Conditional_29_Template, 2, 0, "button", 56);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r6 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275classMap(f_r6.saldo > 0 ? "badge-warn" : "badge-brand");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", f_r6.saldo > 0 ? "Saldo pendiente" : "Pagado", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(f_r6.cargos.length > 0 ? 7 : 8);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 11, f_r6.totalCargos));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("\u2212 ", \u0275\u0275pipeBind1(21, 13, f_r6.totalPagado));
    \u0275\u0275advance(5);
    \u0275\u0275classProp("text-danger-700", f_r6.saldo > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 15, f_r6.saldo));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(f_r6.pagos.length > 0 ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.auth.puedeOperar() ? 29 : -1);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r10 = ctx.$implicit;
    \u0275\u0275property("ngValue", m_r10.valor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r10.etiqueta);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 79);
    \u0275\u0275text(1, " Procesando... ");
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "soles");
  }
  if (rf & 2) {
    const r_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" Pagar ", \u0275\u0275pipeBind1(1, 1, r_r2.depositoRequerido), " ");
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "h3", 40);
    \u0275\u0275text(2, "Dep\xF3sito requerido");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 74);
    \u0275\u0275text(4, " Paga el 50 % para confirmar tu reserva. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 75);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 76);
    \u0275\u0275text(9, "M\xE9todo de pago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "select", 77);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_Template_select_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r0.metodo, $event) || (ctx_r0.metodo = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(11, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_For_12_Template, 2, 2, "option", 8, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 78);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.pagarDeposito());
    });
    \u0275\u0275conditionalCreate(14, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_Conditional_14_Template, 2, 0)(15, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_Conditional_15_Template, 2, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r2 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, r_r2.depositoRequerido), " ");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.metodo);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.metodos);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.procesando());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.procesando() ? 14 : 15);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_33_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 81)(1, "div", 82)(2, "span", 83);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 84);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "soles");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 85);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 86)(10, "button", 87);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_33_For_5_Template_button_click_10_listener() {
      const pago_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.aprobar(pago_r12.id));
    });
    \u0275\u0275text(11, "Aprobar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 88);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_33_For_5_Template_button_click_12_listener() {
      const pago_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.rechazar(pago_r12.id));
    });
    \u0275\u0275text(13, "Rechazar");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const pago_r12 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(pago_r12.tipo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, pago_r12.monto));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(pago_r12.metodo);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "h3", 40);
    \u0275\u0275text(2, "Pagos por aprobar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 80);
    \u0275\u0275repeaterCreate(4, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_33_For_5_Template, 14, 5, "li", 81, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.pagosPendientes());
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 74);
    \u0275\u0275text(1, " Dep\xF3sito pagado. Puedes hacer el check-in asignando habitaci\xF3n. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 89);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Conditional_3_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.abrirCheckIn());
    });
    \u0275\u0275text(3, " Hacer check-in ");
    \u0275\u0275elementEnd();
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 74);
    \u0275\u0275text(1, " Hu\xE9sped en habitaci\xF3n ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "fecha");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 89);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Conditional_4_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.hacerCheckOut());
    });
    \u0275\u0275text(7, " Hacer check-out ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.estadia().habitacionNumero);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" desde ", \u0275\u0275pipeBind1(5, 2, ctx_r0.estadia().checkInReal), ". ");
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "estadoReserva");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Sin acciones disponibles para el estado ", \u0275\u0275pipeBind1(2, 1, r_r2.estado), ". ");
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "h3", 40);
    \u0275\u0275text(2, "Operaci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Conditional_3_Template, 4, 0)(4, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Conditional_4_Template, 8, 4)(5, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Conditional_5_Template, 3, 3, "p", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r2 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(r_r2.estado === "CONFIRMADA" ? 3 : r_r2.estado === "EN_CURSO" && ctx_r0.estadia() ? 4 : 5);
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 90);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_5_Conditional_0_Conditional_35_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.cancelar());
    });
    \u0275\u0275text(1, " Cancelar reserva ");
    \u0275\u0275elementEnd();
  }
}
function ReservaDetallePage_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 21)(2, "div")(3, "p", 22);
    \u0275\u0275text(4, "Reserva");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 24);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "fechaCorta");
    \u0275\u0275pipe(10, "fechaCorta");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 25)(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "estadoReserva");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 26);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 27);
    \u0275\u0275text(19, "Total");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(20, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_20_Template, 10, 4, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 29)(22, "div", 30)(23, "div", 20)(24, "div", 31)(25, "h2", 32);
    \u0275\u0275text(26, "Habitaciones");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "ul", 33);
    \u0275\u0275repeaterCreate(28, ReservaDetallePage_Conditional_5_Conditional_0_For_29_Template, 19, 20, "li", 34, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(30, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_30_Template, 30, 17, "div", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "aside", 5);
    \u0275\u0275conditionalCreate(32, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_32_Template, 16, 6, "div", 35);
    \u0275\u0275conditionalCreate(33, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_33_Template, 6, 0, "div", 35);
    \u0275\u0275conditionalCreate(34, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_34_Template, 6, 1, "div", 35);
    \u0275\u0275conditionalCreate(35, ReservaDetallePage_Conditional_5_Conditional_0_Conditional_35_Template, 2, 0, "button", 36);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_10_0;
    const r_r2 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(r_r2.codigo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate5(" ", r_r2.sedeNombre, " \xB7 ", \u0275\u0275pipeBind1(9, 16, r_r2.checkIn), " \u2192 ", \u0275\u0275pipeBind1(10, 18, r_r2.checkOut), " \xB7 ", r_r2.noches, " noche", r_r2.noches === 1 ? "" : "s", " ");
    \u0275\u0275advance(4);
    \u0275\u0275classMap(ctx_r0.claseEstado(r_r2.estado));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 20, r_r2.estado));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 22, r_r2.montoTotal), " ");
    \u0275\u0275advance(4);
    \u0275\u0275conditional(r_r2.estado === "PENDIENTE" ? 20 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(r_r2.lineas);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_10_0 = ctx_r0.folio()) ? 30 : -1, tmp_10_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(r_r2.estado === "PENDIENTE" && ctx_r0.auth.esCliente() && ctx_r0.folio()?.pagos?.length === 0 ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.auth.puedeOperar() && ctx_r0.pagosPendientes().length > 0 ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.auth.puedeOperar() ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.auth.esCliente() && (r_r2.estado === "PENDIENTE" || r_r2.estado === "CONFIRMADA") ? 35 : -1);
  }
}
function ReservaDetallePage_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ReservaDetallePage_Conditional_5_Conditional_0_Template, 36, 24);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.reserva()) ? 0 : -1, tmp_1_0);
  }
}
function ReservaDetallePage_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r16 = ctx.$implicit;
    \u0275\u0275property("ngValue", c_r16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r16);
  }
}
function ReservaDetallePage_Conditional_33_For_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const l_r18 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 Hab. ", l_r18.habitacionNumero, " ");
  }
}
function ReservaDetallePage_Conditional_33_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, ReservaDetallePage_Conditional_33_For_6_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r18 = ctx.$implicit;
    \u0275\u0275property("ngValue", l_r18.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", l_r18.categoriaNombre, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(l_r18.habitacionNumero ? 2 : -1);
  }
}
function ReservaDetallePage_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "div")(2, "label", 91);
    \u0275\u0275text(3, "Habitaci\xF3n de la reserva");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 92);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ReservaDetallePage_Conditional_33_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.lineaCheckInId, $event) || (ctx_r0.lineaCheckInId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(5, ReservaDetallePage_Conditional_33_For_6_Template, 3, 3, "option", 8, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div")(8, "label", 93);
    \u0275\u0275text(9, "Observaciones del check-in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 94);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ReservaDetallePage_Conditional_33_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.observacionesCheckIn, $event) || (ctx_r0.observacionesCheckIn = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 95);
    \u0275\u0275text(12, " El sistema valida que el dep\xF3sito est\xE9 pagado y que la habitaci\xF3n est\xE9 disponible. Al confirmar, la habitaci\xF3n pasa a ");
    \u0275\u0275elementStart(13, "strong");
    \u0275\u0275text(14, "OCUPADA");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 16)(17, "button", 17);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_33_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.modalCheckIn.set(false));
    });
    \u0275\u0275text(18, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 18);
    \u0275\u0275listener("click", function ReservaDetallePage_Conditional_33_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirmarCheckIn());
    });
    \u0275\u0275text(20, " Confirmar check-in ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.lineaCheckInId);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx.lineas);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.observacionesCheckIn);
    \u0275\u0275control();
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r0.procesando());
  }
}
var ReservaDetallePage = class _ReservaDetallePage {
  auth = inject(AuthService);
  reservasService = inject(ReservaService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  notify = inject(NotificationService);
  reserva = signal(
    null,
    ...ngDevMode ? [{ debugName: "reserva" }] : (
      /* istanbul ignore next */
      []
    )
  );
  folio = signal(
    null,
    ...ngDevMode ? [{ debugName: "folio" }] : (
      /* istanbul ignore next */
      []
    )
  );
  estadia = signal(
    null,
    ...ngDevMode ? [{ debugName: "estadia" }] : (
      /* istanbul ignore next */
      []
    )
  );
  pagosPendientes = signal(
    [],
    ...ngDevMode ? [{ debugName: "pagosPendientes" }] : (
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
  procesando = signal(
    false,
    ...ngDevMode ? [{ debugName: "procesando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  modalCargo = signal(
    false,
    ...ngDevMode ? [{ debugName: "modalCargo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  modalCheckIn = signal(
    false,
    ...ngDevMode ? [{ debugName: "modalCheckIn" }] : (
      /* istanbul ignore next */
      []
    )
  );
  segundosRestantes = signal(
    0,
    ...ngDevMode ? [{ debugName: "segundosRestantes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  metodo = "TARJETA";
  nuevoCargo = { concepto: "MINIBAR", descripcion: "", cantidad: 1, precioUnitario: 0 };
  lineaCheckInId = 0;
  observacionesCheckIn = "";
  metodos = [
    { valor: "TARJETA", etiqueta: "Tarjeta" },
    { valor: "EFECTIVO", etiqueta: "Efectivo" },
    { valor: "TRANSFERENCIA", etiqueta: "Transferencia" },
    { valor: "YAPE", etiqueta: "Yape" },
    { valor: "PLIN", etiqueta: "Plin" }
  ];
  conceptos = ["MINIBAR", "RESTAURANTE", "LAVANDERIA", "SERVICIO", "AJUSTE"];
  intervalo;
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.cargar(id);
    this.intervalo = setInterval(() => {
      const r = this.reserva();
      if (r?.expiraEn) {
        const restantes = Math.floor((new Date(r.expiraEn).getTime() - Date.now()) / 1e3);
        this.segundosRestantes.set(Math.max(0, restantes));
      }
    }, 1e3);
  }
  ngOnDestroy() {
    if (this.intervalo)
      clearInterval(this.intervalo);
  }
  claseEstado(estado) {
    switch (estado) {
      case "PENDIENTE":
        return "badge-warn";
      case "CONFIRMADA":
        return "badge-brand";
      case "EN_CURSO":
        return "badge-brand";
      case "COMPLETADA":
        return "badge-neutral";
      case "CANCELADA":
        return "badge-danger";
      default:
        return "badge-neutral";
    }
  }
  clasePago(estado) {
    switch (estado) {
      case "COMPLETADO":
        return "badge-brand";
      case "PENDIENTE":
        return "badge-warn";
      case "RECHAZADO":
        return "badge-danger";
      default:
        return "badge-neutral";
    }
  }
  pagarDeposito() {
    const r = this.reserva();
    if (!r || this.procesando())
      return;
    this.procesando.set(true);
    const idempotencyKey = `web-${r.id}-${Date.now()}`;
    this.reservasService.registrarPago(r.id, {
      tipo: "DEPOSITO",
      metodo: this.metodo,
      monto: r.depositoRequerido,
      idempotencyKey
    }).subscribe({
      next: () => {
        this.procesando.set(false);
        this.notify.exito("Dep\xF3sito registrado. Espera la confirmaci\xF3n de recepci\xF3n.");
        this.cargar(r.id);
      },
      error: (err) => {
        this.procesando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo registrar el pago.");
      }
    });
  }
  aprobar(pagoId) {
    const r = this.reserva();
    if (!r)
      return;
    this.reservasService.aprobarPago(pagoId).subscribe({
      next: () => {
        this.notify.exito("Pago aprobado. Reserva confirmada.");
        this.cargar(r.id);
      },
      error: (err) => this.notify.error(err?.error?.message ?? "Error al aprobar.")
    });
  }
  rechazar(pagoId) {
    const r = this.reserva();
    if (!r)
      return;
    this.reservasService.rechazarPago(pagoId, "NO_VERIFICABLE", "Revisado por recepci\xF3n").subscribe({
      next: () => {
        this.notify.info("Pago rechazado.");
        this.cargar(r.id);
      },
      error: (err) => this.notify.error(err?.error?.message ?? "Error al rechazar.")
    });
  }
  abrirCargo() {
    this.nuevoCargo = { concepto: "MINIBAR", descripcion: "", cantidad: 1, precioUnitario: 0 };
    this.modalCargo.set(true);
  }
  guardarCargo() {
    const r = this.reserva();
    if (!r || this.procesando())
      return;
    if (!this.nuevoCargo.descripcion.trim() || this.nuevoCargo.precioUnitario <= 0) {
      this.notify.error("Completa la descripci\xF3n y el precio.");
      return;
    }
    this.procesando.set(true);
    this.reservasService.agregarCargo(r.id, {
      concepto: this.nuevoCargo.concepto,
      descripcion: this.nuevoCargo.descripcion.trim(),
      cantidad: this.nuevoCargo.cantidad,
      precioUnitario: this.nuevoCargo.precioUnitario
    }).subscribe({
      next: () => {
        this.procesando.set(false);
        this.modalCargo.set(false);
        this.notify.exito("Cargo agregado.");
        this.cargar(r.id);
      },
      error: (err) => {
        this.procesando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo agregar el cargo.");
      }
    });
  }
  anularCargo(cargoId) {
    const r = this.reserva();
    if (!r)
      return;
    this.reservasService.anularCargo(cargoId, "Anulado desde el panel").subscribe({
      next: () => {
        this.notify.info("Cargo anulado.");
        this.cargar(r.id);
      },
      error: () => this.notify.error("No se pudo anular el cargo.")
    });
  }
  abrirCheckIn() {
    const r = this.reserva();
    if (!r)
      return;
    this.lineaCheckInId = r.lineas[0]?.id ?? 0;
    this.observacionesCheckIn = "";
    this.modalCheckIn.set(true);
  }
  confirmarCheckIn() {
    const r = this.reserva();
    if (!r || this.procesando())
      return;
    this.procesando.set(true);
    this.reservasService.checkIn(r.id, {
      lineaId: this.lineaCheckInId,
      observaciones: this.observacionesCheckIn || void 0
    }).subscribe({
      next: () => {
        this.procesando.set(false);
        this.modalCheckIn.set(false);
        this.notify.exito("Check-in realizado. Habitaci\xF3n ocupada.");
        this.cargar(r.id);
      },
      error: (err) => {
        this.procesando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo hacer check-in.");
      }
    });
  }
  hacerCheckOut() {
    const r = this.reserva();
    const e = this.estadia();
    if (!r || !e)
      return;
    this.procesando.set(true);
    this.reservasService.checkOut(e.id, "Check-out desde el panel").subscribe({
      next: () => {
        this.procesando.set(false);
        this.notify.exito("Check-out realizado. Habitaci\xF3n pasa a limpieza.");
        this.cargar(r.id);
      },
      error: (err) => {
        this.procesando.set(false);
        this.notify.error(err?.error?.message ?? "No se pudo hacer check-out.");
      }
    });
  }
  cancelar() {
    const r = this.reserva();
    if (!r)
      return;
    this.reservasService.cancelar(r.id, "Cancelada por el cliente").subscribe({
      next: () => {
        this.notify.info("Reserva cancelada.");
        this.cargar(r.id);
      },
      error: (err) => this.notify.error(err?.error?.message ?? "No se pudo cancelar.")
    });
  }
  cargar(id) {
    this.cargando.set(true);
    this.reservasService.obtener(id).subscribe({
      next: (reserva) => {
        this.reserva.set(reserva);
        this.folio.set(reserva.folio);
        this.cargando.set(false);
        if (reserva.expiraEn) {
          const restantes = Math.floor((new Date(reserva.expiraEn).getTime() - Date.now()) / 1e3);
          this.segundosRestantes.set(Math.max(0, restantes));
        }
        this.cargarEstadia(id);
        this.cargarPagosPendientes(id);
      },
      error: () => {
        this.cargando.set(false);
        this.notify.error("No se pudo cargar la reserva.");
      }
    });
  }
  cargarEstadia(reservaId) {
    this.reservasService.estadiasActivas().subscribe({
      next: (estadias) => {
        const propia = estadias.find((e) => e.reservaId === reservaId);
        this.estadia.set(propia ?? null);
      },
      error: () => this.estadia.set(null)
    });
  }
  cargarPagosPendientes(reservaId) {
    if (!this.auth.puedeOperar())
      return;
    this.reservasService.pagosPendientes().subscribe({
      next: (pagos) => {
        this.pagosPendientes.set(pagos.filter((p) => {
          const f = this.folio();
          return f !== null && f.pagos.some((fp) => fp.id === p.id);
        }));
      },
      error: () => this.pagosPendientes.set([])
    });
  }
  static \u0275fac = function ReservaDetallePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReservaDetallePage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReservaDetallePage, selectors: [["app-reserva-detalle-page"]], decls: 34, vars: 9, consts: [[1, "container-page", "py-10"], ["routerLink", "/reservas", 1, "mb-6", "inline-flex", "items-center", "gap-1.5", "text-[13px]", "text-ink-500", "hover:text-ink-800"], [1, "card", "h-64", "animate-pulse"], ["icono", "\u{1F50D}", "titulo", "Reserva no encontrada", "mensaje", "Verifica el enlace o vuelve al listado."], ["titulo", "Agregar cargo", 3, "cerrar", "abierto"], [1, "space-y-4"], ["for", "concepto", 1, "label"], ["id", "concepto", 1, "field", 3, "ngModelChange", "ngModel"], [3, "ngValue"], ["for", "descripcion", 1, "label"], ["id", "descripcion", "placeholder", "2 cervezas, lavander\xEDa...", 1, "field", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-2", "gap-3"], ["for", "cantidad", 1, "label"], ["id", "cantidad", "type", "number", "min", "1", "step", "0.01", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "precio", 1, "label"], ["id", "precio", "type", "number", "min", "0.01", "step", "0.01", 1, "field", 3, "ngModelChange", "ngModel"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], ["titulo", "Check-in", 3, "cerrar", "abierto"], [1, "card", "overflow-hidden"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-4", "border-b", "border-ink-100", "bg-ink-50/50", "px-6", "py-5"], [1, "text-[11px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "font-display", "text-[26px]", "font-semibold", "text-ink-900"], [1, "mt-1", "text-[12px]", "text-ink-500"], [1, "text-right"], [1, "mt-2", "font-display", "text-[28px]", "font-semibold", "leading-none", "text-ink-900"], [1, "text-[11px]", "text-ink-400"], [1, "flex", "items-stretch", "gap-2", "border-b", "border-warn-200", "bg-warn-50/70", "px-6", "py-3"], [1, "mt-5", "grid", "gap-5", "lg:grid-cols-[1fr_380px]"], [1, "space-y-5"], [1, "border-b", "border-ink-100", "px-5", "py-4"], [1, "text-[12px]", "font-bold", "uppercase", "tracking-wider", "text-ink-900"], [1, "divide-y", "divide-ink-100"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "px-5", "py-4"], [1, "card", "p-5"], ["type", "button", 1, "btn-secondary", "w-full", "!text-danger-700"], [1, "text-warn-700"], [1, "text-[12px]", "leading-relaxed", "text-warn-800"], [1, "tabular-nums"], [1, "text-[13px]", "font-semibold", "text-ink-900"], [1, "mt-0.5", "text-[11px]", "text-ink-500"], [1, "mt-1", "text-[11px]", "text-ink-400"], [1, "text-[14px]", "font-semibold", "text-ink-900"], [1, "text-ink-700"], [1, "flex", "items-center", "justify-between", "border-b", "border-ink-100", "px-5", "py-4"], [1, "p-5"], [1, "w-full", "text-[12px]"], [1, "text-[12px]", "text-ink-400"], [1, "mt-4", "space-y-1.5", "border-t", "border-ink-200", "pt-4", "text-[12px]"], [1, "flex", "justify-between"], [1, "text-ink-500"], [1, "font-medium", "tabular-nums"], [1, "font-medium", "tabular-nums", "text-brand-700"], [1, "flex", "justify-between", "border-t", "border-ink-100", "pt-1.5", "text-[14px]", "font-semibold"], [1, "mt-4", "border-t", "border-ink-100", "pt-4"], ["type", "button", 1, "btn-secondary", "btn-sm", "mt-4"], [1, "text-left", "text-[10px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "pb-2", "font-medium"], [1, "pb-2", "text-right", "font-medium"], [1, "pb-2"], [3, "opacity-40"], [1, "py-2"], [1, "py-2", "text-ink-500"], [1, "text-[10px]", "text-danger-600"], [1, "py-2", "text-right", "font-medium", "tabular-nums"], [1, "py-2", "pl-2", "text-right"], ["type", "button", 1, "text-[10px]", "text-danger-700", "hover:underline", 3, "click"], [1, "mb-2", "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-ink-400"], [1, "space-y-1.5"], [1, "flex", "items-center", "justify-between", "text-[11px]"], [1, "text-ink-600"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "btn-secondary", "btn-sm", "mt-4", 3, "click"], [1, "mt-1", "text-[11px]", "text-ink-500"], [1, "mt-3", "font-display", "text-[28px]", "font-semibold", "text-brand-700"], ["for", "metodo", 1, "label", "mt-4"], ["id", "metodo", 1, "field", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn-primary", "mt-4", "w-full", 3, "click", "disabled"], [1, "h-4", "w-4", "animate-spin", "rounded-full", "border-2", "border-white/30", "border-t-white"], [1, "mt-3", "space-y-2"], [1, "rounded-lg", "border", "border-ink-200", "px-3", "py-2.5"], [1, "flex", "justify-between", "text-[12px]"], [1, "font-medium"], [1, "font-semibold"], [1, "text-[10px]", "text-ink-400"], [1, "mt-2", "flex", "gap-1.5"], ["type", "button", 1, "btn-primary", "btn-sm", "flex-1", 3, "click"], ["type", "button", 1, "btn-secondary", "btn-sm", "flex-1", 3, "click"], ["type", "button", 1, "btn-primary", "mt-3", "w-full", 3, "click"], ["type", "button", 1, "btn-secondary", "w-full", "!text-danger-700", 3, "click"], ["for", "linea", 1, "label"], ["id", "linea", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "obs", 1, "label"], ["id", "obs", "placeholder", "Estado de la habitaci\xF3n al entregar", 1, "field", 3, "ngModelChange", "ngModel"], [1, "rounded-lg", "bg-ink-50", "px-3.5", "py-3", "text-[11px]", "text-ink-600"]], template: function ReservaDetallePage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "a", 1);
      \u0275\u0275text(2, " \u2190 Volver ");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(3, ReservaDetallePage_Conditional_3_Template, 1, 0, "div", 2)(4, ReservaDetallePage_Conditional_4_Template, 1, 0, "app-empty-state", 3)(5, ReservaDetallePage_Conditional_5_Template, 1, 1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "app-modal", 4);
      \u0275\u0275listener("cerrar", function ReservaDetallePage_Template_app_modal_cerrar_6_listener() {
        return ctx.modalCargo.set(false);
      });
      \u0275\u0275elementStart(7, "div", 5)(8, "div")(9, "label", 6);
      \u0275\u0275text(10, "Concepto");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "select", 7);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function ReservaDetallePage_Template_select_ngModelChange_11_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.nuevoCargo.concepto, $event) || (ctx.nuevoCargo.concepto = $event);
        return $event;
      });
      \u0275\u0275repeaterCreate(12, ReservaDetallePage_For_13_Template, 2, 2, "option", 8, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div")(15, "label", 9);
      \u0275\u0275text(16, "Descripci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "input", 10);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function ReservaDetallePage_Template_input_ngModelChange_17_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.nuevoCargo.descripcion, $event) || (ctx.nuevoCargo.descripcion = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 11)(19, "div")(20, "label", 12);
      \u0275\u0275text(21, "Cantidad");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 13);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function ReservaDetallePage_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.nuevoCargo.cantidad, $event) || (ctx.nuevoCargo.cantidad = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "div")(24, "label", 14);
      \u0275\u0275text(25, "Precio unitario");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "input", 15);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function ReservaDetallePage_Template_input_ngModelChange_26_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.nuevoCargo.precioUnitario, $event) || (ctx.nuevoCargo.precioUnitario = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(27, "div", 16)(28, "button", 17);
      \u0275\u0275listener("click", function ReservaDetallePage_Template_button_click_28_listener() {
        return ctx.modalCargo.set(false);
      });
      \u0275\u0275text(29, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "button", 18);
      \u0275\u0275listener("click", function ReservaDetallePage_Template_button_click_30_listener() {
        return ctx.guardarCargo();
      });
      \u0275\u0275text(31, "Agregar");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(32, "app-modal", 19);
      \u0275\u0275listener("cerrar", function ReservaDetallePage_Template_app_modal_cerrar_32_listener() {
        return ctx.modalCheckIn.set(false);
      });
      \u0275\u0275conditionalCreate(33, ReservaDetallePage_Conditional_33_Template, 21, 3, "div", 5);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_13_0;
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.cargando() ? 3 : !ctx.reserva() ? 4 : 5);
      \u0275\u0275advance(3);
      \u0275\u0275property("abierto", ctx.modalCargo());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.nuevoCargo.concepto);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.conceptos);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.nuevoCargo.descripcion);
      \u0275\u0275control();
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.nuevoCargo.cantidad);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.nuevoCargo.precioUnitario);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.procesando());
      \u0275\u0275advance(2);
      \u0275\u0275property("abierto", ctx.modalCheckIn());
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_13_0 = ctx.reserva()) ? 33 : -1, tmp_13_0);
    }
  }, dependencies: [
    CommonModule,
    RouterLink,
    FormsModule,
    NgSelectOption,
    \u0275NgSelectMultipleOption,
    DefaultValueAccessor,
    NumberValueAccessor,
    SelectControlValueAccessor,
    NgControlStatus,
    MinValidator,
    NgModel,
    ModalComponent,
    EmptyStateComponent,
    SolesPipe,
    FechaCortaPipe,
    FechaPipe,
    EstadoReservaPipe,
    EstadoPagoPipe,
    ConceptoPipe,
    CuentaRegresivaPipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReservaDetallePage, [{
    type: Component,
    args: [{
      selector: "app-reserva-detalle-page",
      standalone: true,
      imports: [
        CommonModule,
        RouterLink,
        FormsModule,
        SolesPipe,
        FechaCortaPipe,
        FechaPipe,
        EstadoReservaPipe,
        EstadoPagoPipe,
        ConceptoPipe,
        CuentaRegresivaPipe,
        ModalComponent,
        EmptyStateComponent
      ],
      template: `
    <div class="container-page py-10">
      <a routerLink="/reservas" class="mb-6 inline-flex items-center gap-1.5 text-[13px] text-ink-500 hover:text-ink-800">
        \u2190 Volver
      </a>

      @if (cargando()) {
        <div class="card h-64 animate-pulse"></div>
      } @else if (!reserva()) {
        <app-empty-state icono="\u{1F50D}" titulo="Reserva no encontrada" mensaje="Verifica el enlace o vuelve al listado." />
      } @else {
        @if (reserva(); as r) {
          <!-- Cabecera -->
          <div class="card overflow-hidden">
            <div class="flex flex-wrap items-start justify-between gap-4 border-b border-ink-100 bg-ink-50/50 px-6 py-5">
              <div>
                <p class="text-[11px] uppercase tracking-wider text-ink-400">Reserva</p>
                <h1 class="font-display text-[26px] font-semibold text-ink-900">{{ r.codigo }}</h1>
                <p class="mt-1 text-[12px] text-ink-500">
                  {{ r.sedeNombre }} \xB7 {{ r.checkIn | fechaCorta }} \u2192 {{ r.checkOut | fechaCorta }}
                  \xB7 {{ r.noches }} noche{{ r.noches === 1 ? '' : 's' }}
                </p>
              </div>

              <div class="text-right">
                <span [class]="claseEstado(r.estado)">{{ r.estado | estadoReserva }}</span>
                <p class="mt-2 font-display text-[28px] font-semibold leading-none text-ink-900">
                  {{ r.montoTotal | soles }}
                </p>
                <p class="text-[11px] text-ink-400">Total</p>
              </div>
            </div>

            @if (r.estado === 'PENDIENTE') {
              <div class="flex items-stretch gap-2 border-b border-warn-200 bg-warn-50/70 px-6 py-3">
                <span class="text-warn-700">\u23F3</span>
                <p class="text-[12px] leading-relaxed text-warn-800">
                  Esta reserva expira si no pagas el dep\xF3sito de
                  <strong>{{ r.depositoRequerido | soles }}</strong>.
                  @if (r.expiraEn) {
                    Tiempo restante: <strong class="tabular-nums">{{ segundosRestantes() | cuentaRegresiva }}</strong>
                  }
                </p>
              </div>
            }
          </div>

          <div class="mt-5 grid gap-5 lg:grid-cols-[1fr_380px]">
            <!-- Izquierda: habitaciones y folio -->
            <div class="space-y-5">
              <!-- Habitaciones -->
              <div class="card overflow-hidden">
                <div class="border-b border-ink-100 px-5 py-4">
                  <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Habitaciones</h2>
                </div>
                <ul class="divide-y divide-ink-100">
                  @for (linea of r.lineas; track linea.id) {
                    <li class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                      <div>
                        <p class="text-[13px] font-semibold text-ink-900">{{ linea.categoriaNombre }}</p>
                        <p class="mt-0.5 text-[11px] text-ink-500">
                          {{ linea.checkIn | fechaCorta }} \u2192 {{ linea.checkOut | fechaCorta }}
                          \xB7 {{ linea.noches }} noche{{ linea.noches === 1 ? '' : 's' }}
                          \xB7 {{ linea.adultos }} adulto{{ linea.adultos === 1 ? '' : 's' }}
                          @if (linea.ninos > 0) { \xB7 {{ linea.ninos }} ni\xF1o{{ linea.ninos === 1 ? '' : 's' }} }
                        </p>
                        <p class="mt-1 text-[11px] text-ink-400">
                          @if (linea.habitacionNumero) {
                            Habitaci\xF3n <strong class="text-ink-700">{{ linea.habitacionNumero }}</strong>
                          } @else {
                            Se asigna al confirmar
                          }
                        </p>
                      </div>
                      <div class="text-right">
                        <p class="text-[11px] text-ink-400">{{ linea.noches }} \xD7 {{ linea.precioNoche | soles }}</p>
                        <p class="text-[14px] font-semibold text-ink-900">{{ linea.subtotal | soles }}</p>
                      </div>
                    </li>
                  }
                </ul>
              </div>

              <!-- Folio -->
              @if (folio(); as f) {
                <div class="card overflow-hidden">
                  <div class="flex items-center justify-between border-b border-ink-100 px-5 py-4">
                    <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Cuenta</h2>
                    <span [class]="f.saldo > 0 ? 'badge-warn' : 'badge-brand'">
                      {{ f.saldo > 0 ? 'Saldo pendiente' : 'Pagado' }}
                    </span>
                  </div>

                  <div class="p-5">
                    @if (f.cargos.length > 0) {
                      <table class="w-full text-[12px]">
                        <thead>
                          <tr class="text-left text-[10px] uppercase tracking-wider text-ink-400">
                            <th class="pb-2 font-medium">Concepto</th>
                            <th class="pb-2 font-medium">Descripci\xF3n</th>
                            <th class="pb-2 text-right font-medium">Monto</th>
                            @if (auth.puedeOperar()) {
                              <th class="pb-2"></th>
                            }
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-ink-100">
                          @for (cargo of f.cargos; track cargo.id) {
                            <tr [class.opacity-40]="cargo.anulado">
                              <td class="py-2">{{ cargo.concepto | concepto }}</td>
                              <td class="py-2 text-ink-500">
                                {{ cargo.descripcion }}
                                @if (cargo.anulado) {
                                  <span class="text-[10px] text-danger-600">(anulado)</span>
                                }
                              </td>
                              <td class="py-2 text-right font-medium tabular-nums">{{ cargo.monto | soles }}</td>
                              @if (auth.puedeOperar() && !cargo.anulado) {
                                <td class="py-2 pl-2 text-right">
                                  <button type="button" class="text-[10px] text-danger-700 hover:underline" (click)="anularCargo(cargo.id)">
                                    Anular
                                  </button>
                                </td>
                              }
                            </tr>
                          }
                        </tbody>
                      </table>
                    } @else {
                      <p class="text-[12px] text-ink-400">Sin cargos registrados.</p>
                    }

                    <div class="mt-4 space-y-1.5 border-t border-ink-200 pt-4 text-[12px]">
                      <div class="flex justify-between">
                        <span class="text-ink-500">Total cargos</span>
                        <span class="font-medium tabular-nums">{{ f.totalCargos | soles }}</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-ink-500">Pagado</span>
                        <span class="font-medium tabular-nums text-brand-700">\u2212 {{ f.totalPagado | soles }}</span>
                      </div>
                      <div class="flex justify-between border-t border-ink-100 pt-1.5 text-[14px] font-semibold">
                        <span>Saldo</span>
                        <span class="tabular-nums" [class.text-danger-700]="f.saldo > 0">{{ f.saldo | soles }}</span>
                      </div>
                    </div>

                    @if (f.pagos.length > 0) {
                      <div class="mt-4 border-t border-ink-100 pt-4">
                        <p class="mb-2 text-[10px] font-bold uppercase tracking-wider text-ink-400">Pagos</p>
                        <ul class="space-y-1.5">
                          @for (pago of f.pagos; track pago.id) {
                            <li class="flex items-center justify-between text-[11px]">
                              <span class="text-ink-600">
                                {{ pago.tipo }} \xB7 {{ pago.metodo }}
                                @if (pago.codigoOperacion) { \xB7 {{ pago.codigoOperacion }} }
                              </span>
                              <span class="flex items-center gap-2">
                                <span [class]="clasePago(pago.estado)">{{ pago.estado | estadoPago }}</span>
                                <span class="font-medium tabular-nums">{{ pago.monto | soles }}</span>
                              </span>
                            </li>
                          }
                        </ul>
                      </div>
                    }

                    @if (auth.puedeOperar()) {
                      <button type="button" class="btn-secondary btn-sm mt-4" (click)="abrirCargo()">
                        + Agregar cargo
                      </button>
                    }
                  </div>
                </div>
              }
            </div>

            <!-- Derecha: acciones -->
            <aside class="space-y-4">
              <!-- Pago del dep\xF3sito (cliente) -->
              @if (r.estado === 'PENDIENTE' && auth.esCliente() && folio()?.pagos?.length === 0) {
                <div class="card p-5">
                  <h3 class="text-[13px] font-semibold text-ink-900">Dep\xF3sito requerido</h3>
                  <p class="mt-1 text-[11px] text-ink-500">
                    Paga el 50 % para confirmar tu reserva.
                  </p>
                  <p class="mt-3 font-display text-[28px] font-semibold text-brand-700">
                    {{ r.depositoRequerido | soles }}
                  </p>

                  <label for="metodo" class="label mt-4">M\xE9todo de pago</label>
                  <select id="metodo" class="field" [(ngModel)]="metodo">
                    @for (m of metodos; track m.valor) {
                      <option [ngValue]="m.valor">{{ m.etiqueta }}</option>
                    }
                  </select>

                  <button type="button" class="btn-primary mt-4 w-full" [disabled]="procesando()" (click)="pagarDeposito()">
                    @if (procesando()) {
                      <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                      Procesando...
                    } @else {
                      Pagar {{ r.depositoRequerido | soles }}
                    }
                  </button>
                </div>
              }

              <!-- Aprobaci\xF3n de pagos (recepci\xF3n) -->
              @if (auth.puedeOperar() && pagosPendientes().length > 0) {
                <div class="card p-5">
                  <h3 class="text-[13px] font-semibold text-ink-900">Pagos por aprobar</h3>
                  <ul class="mt-3 space-y-2">
                    @for (pago of pagosPendientes(); track pago.id) {
                      <li class="rounded-lg border border-ink-200 px-3 py-2.5">
                        <div class="flex justify-between text-[12px]">
                          <span class="font-medium">{{ pago.tipo }}</span>
                          <span class="font-semibold">{{ pago.monto | soles }}</span>
                        </div>
                        <p class="text-[10px] text-ink-400">{{ pago.metodo }}</p>
                        <div class="mt-2 flex gap-1.5">
                          <button type="button" class="btn-primary btn-sm flex-1" (click)="aprobar(pago.id)">Aprobar</button>
                          <button type="button" class="btn-secondary btn-sm flex-1" (click)="rechazar(pago.id)">Rechazar</button>
                        </div>
                      </li>
                    }
                  </ul>
                </div>
              }

              <!-- Check-in / Check-out -->
              @if (auth.puedeOperar()) {
                <div class="card p-5">
                  <h3 class="text-[13px] font-semibold text-ink-900">Operaci\xF3n</h3>

                  @if (r.estado === 'CONFIRMADA') {
                    <p class="mt-1 text-[11px] text-ink-500">
                      Dep\xF3sito pagado. Puedes hacer el check-in asignando habitaci\xF3n.
                    </p>
                    <button type="button" class="btn-primary mt-3 w-full" (click)="abrirCheckIn()">
                      Hacer check-in
                    </button>
                  } @else if (r.estado === 'EN_CURSO' && estadia()) {
                    <p class="mt-1 text-[11px] text-ink-500">
                      Hu\xE9sped en habitaci\xF3n <strong>{{ estadia()!.habitacionNumero }}</strong>
                      desde {{ estadia()!.checkInReal | fecha }}.
                    </p>
                    <button type="button" class="btn-primary mt-3 w-full" (click)="hacerCheckOut()">
                      Hacer check-out
                    </button>
                  } @else {
                    <p class="mt-1 text-[11px] text-ink-400">
                      Sin acciones disponibles para el estado {{ r.estado | estadoReserva }}.
                    </p>
                  }
                </div>
              }

              <!-- Cancelar (cliente) -->
              @if (auth.esCliente() && (r.estado === 'PENDIENTE' || r.estado === 'CONFIRMADA')) {
                <button type="button" class="btn-secondary w-full !text-danger-700" (click)="cancelar()">
                  Cancelar reserva
                </button>
              }
            </aside>
          </div>
        }
      }
    </div>

    <!-- Modal: agregar cargo -->
    <app-modal [abierto]="modalCargo()" titulo="Agregar cargo" (cerrar)="modalCargo.set(false)">
      <div class="space-y-4">
        <div>
          <label for="concepto" class="label">Concepto</label>
          <select id="concepto" class="field" [(ngModel)]="nuevoCargo.concepto">
            @for (c of conceptos; track c) {
              <option [ngValue]="c">{{ c }}</option>
            }
          </select>
        </div>
        <div>
          <label for="descripcion" class="label">Descripci\xF3n</label>
          <input id="descripcion" class="field" [(ngModel)]="nuevoCargo.descripcion" placeholder="2 cervezas, lavander\xEDa..." />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="cantidad" class="label">Cantidad</label>
            <input id="cantidad" type="number" min="1" step="0.01" class="field" [(ngModel)]="nuevoCargo.cantidad" />
          </div>
          <div>
            <label for="precio" class="label">Precio unitario</label>
            <input id="precio" type="number" min="0.01" step="0.01" class="field" [(ngModel)]="nuevoCargo.precioUnitario" />
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="btn-secondary" (click)="modalCargo.set(false)">Cancelar</button>
          <button type="button" class="btn-primary" [disabled]="procesando()" (click)="guardarCargo()">Agregar</button>
        </div>
      </div>
    </app-modal>

    <!-- Modal: check-in -->
    <app-modal [abierto]="modalCheckIn()" titulo="Check-in" (cerrar)="modalCheckIn.set(false)">
      @if (reserva(); as r) {
        <div class="space-y-4">
          <div>
            <label for="linea" class="label">Habitaci\xF3n de la reserva</label>
            <select id="linea" class="field" [(ngModel)]="lineaCheckInId">
              @for (l of r.lineas; track l.id) {
                <option [ngValue]="l.id">
                  {{ l.categoriaNombre }}
                  @if (l.habitacionNumero) { \xB7 Hab. {{ l.habitacionNumero }} }
                </option>
              }
            </select>
          </div>

          <div>
            <label for="obs" class="label">Observaciones del check-in</label>
            <input id="obs" class="field" [(ngModel)]="observacionesCheckIn" placeholder="Estado de la habitaci\xF3n al entregar" />
          </div>

          <div class="rounded-lg bg-ink-50 px-3.5 py-3 text-[11px] text-ink-600">
            El sistema valida que el dep\xF3sito est\xE9 pagado y que la habitaci\xF3n est\xE9 disponible.
            Al confirmar, la habitaci\xF3n pasa a <strong>OCUPADA</strong>.
          </div>

          <div class="flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="modalCheckIn.set(false)">Cancelar</button>
            <button type="button" class="btn-primary" [disabled]="procesando()" (click)="confirmarCheckIn()">
              Confirmar check-in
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReservaDetallePage, { className: "ReservaDetallePage", filePath: "src/app/features/reservas/reserva-detalle.page.ts", lineNumber: 389 });
})();
export {
  ReservaDetallePage
};
//# debugId=3df00ba6-ff6e-52b4-8a4c-7d8f8ba67ee2
//# sourceMappingURL=chunk-NGMSJZND.js.map
