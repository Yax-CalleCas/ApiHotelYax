import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
  Router,
  RouterLink
} from "./chunk-DJ6P6BD5.js";
import {
  InventarioService
} from "./chunk-D3FJW2DC.js";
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
  SolesPipe
} from "./chunk-HOQGO56U.js";
import {
  CommonModule,
  Component,
  Injectable,
  computed,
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
  ɵɵdefineInjectable,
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
  ɵɵtextInterpolate4,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-JB7QPBK4.js";

// src/app/core/services/reservation-search.service.ts
var ReservationSearchService = class _ReservationSearchService {
  reservas = inject(ReservaService);
  router = inject(Router);
  crearReserva(request) {
    return this.reservas.crear(request);
  }
  irAPago(reservaId) {
    return this.router.navigate(["/reservas", reservaId], {
      queryParams: { pagar: "1" }
    });
  }
  static \u0275fac = function ReservationSearchService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReservationSearchService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReservationSearchService, factory: _ReservationSearchService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReservationSearchService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/features/home/home.page.ts
var _c0 = () => [1, 2, 3];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.titulo;
var _forTrack2 = ($index, $item) => $item.categoriaId;
function HomePage_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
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
function HomePage_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 21);
  }
}
function HomePage_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u{1F50D} Buscar ");
  }
}
function HomePage_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorBusqueda());
  }
}
function HomePage_For_47_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 43);
  }
  if (rf & 2) {
    const sede_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", ctx)("alt", sede_r4.nombre);
  }
}
function HomePage_For_47_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275text(1, "\u{1F3E8}");
    \u0275\u0275elementEnd();
  }
}
function HomePage_For_47_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1, " Seleccionada ");
    \u0275\u0275elementEnd();
  }
}
function HomePage_For_47_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 49);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sede_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F4DE} ", sede_r4.telefono);
  }
}
function HomePage_For_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 40)(1, "button", 41);
    \u0275\u0275listener("click", function HomePage_For_47_Template_button_click_1_listener() {
      const sede_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.seleccionarSede(sede_r4));
    });
    \u0275\u0275elementStart(2, "div", 42);
    \u0275\u0275conditionalCreate(3, HomePage_For_47_Conditional_3_Template, 1, 2, "img", 43)(4, HomePage_For_47_Conditional_4_Template, 2, 0, "div", 44);
    \u0275\u0275elementStart(5, "span", 45);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, HomePage_For_47_Conditional_7_Template, 2, 0, "span", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 47)(9, "h3", 48);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 49);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, HomePage_For_47_Conditional_13_Template, 2, 1, "p", 49);
    \u0275\u0275elementStart(14, "div", 50)(15, "span", 51);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 52);
    \u0275\u0275text(18, " Ver habitaciones \u2192 ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const sede_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("ring-2", sede_r4.id === ctx_r1.sedeId)("ring-brand-500", sede_r4.id === ctx_r1.sedeId);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_12_0 = ctx_r1.imagenSede(sede_r4)) ? 3 : 4, tmp_12_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", sede_r4.ciudad ?? sede_r4.pais, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(sede_r4.id === ctx_r1.sedeId ? 7 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(sede_r4.nombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" \u{1F4CD} ", sede_r4.direccion ?? "Direcci\xF3n por confirmar", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(sede_r4.telefono ? 13 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" Check-in ", sede_r4.horaCheckIn.slice(0, 5), " \xB7 Check-out ", sede_r4.horaCheckOut.slice(0, 5), " ");
  }
}
function HomePage_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 30)(1, "div", 53)(2, "div", 54)(3, "div")(4, "h2", 55);
    \u0275\u0275text(5, " Disponibles para tus fechas ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 56);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 57);
    \u0275\u0275listener("click", function HomePage_Conditional_48_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.limpiarResultados());
    });
    \u0275\u0275text(9, " \u2715 Quitar filtro ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate4(" ", ctx_r1.noches(), " noche", ctx_r1.noches() === 1 ? "" : "s", " \xB7 ", ctx_r1.rangoTexto(), " \xB7 ", ctx_r1.nombreSedeActual(), " ");
  }
}
function HomePage_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Habitaciones disponibles ");
  }
}
function HomePage_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Conoce nuestras habitaciones ");
  }
}
function HomePage_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" Estas son las categor\xEDas con habitaciones libres en ", ctx_r1.nombreSedeActual(), ". ");
  }
}
function HomePage_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" Fotos reales de cada categor\xEDa en ", ctx_r1.nombreSedeActual(), ". Elige la que m\xE1s te guste y reserva en segundos. ");
  }
}
function HomePage_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32);
    \u0275\u0275text(1, "Mis reservas");
    \u0275\u0275elementEnd();
  }
}
function HomePage_Conditional_61_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 58);
  }
}
function HomePage_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275repeaterCreate(1, HomePage_Conditional_61_For_2_Template, 1, 0, "div", 58, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function HomePage_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "app-empty-state", 59);
    \u0275\u0275elementEnd();
  }
}
function HomePage_Conditional_63_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 62);
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", ctx)("alt", item_r7.categoriaNombre);
  }
}
function HomePage_Conditional_63_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.iconoCategoria(item_r7.categoriaNombre), " ");
  }
}
function HomePage_Conditional_63_For_2_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate2(" ", item_r7.habitacionesDisponibles, " libre", item_r7.habitacionesDisponibles === 1 ? "" : "s", " ");
  }
}
function HomePage_Conditional_63_For_2_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Sin disponibilidad ");
  }
}
function HomePage_Conditional_63_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 74);
    \u0275\u0275conditionalCreate(1, HomePage_Conditional_63_For_2_Conditional_4_Conditional_1_Template, 1, 2)(2, HomePage_Conditional_63_For_2_Conditional_4_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classMap(item_r7.habitacionesDisponibles > 0 ? "bg-brand-600/90 text-white" : "bg-ink-950/75 text-white");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.habitacionesDisponibles > 0 ? 1 : 2);
  }
}
function HomePage_Conditional_63_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F9D2} ", item_r7.capacidadNinos, " ");
  }
}
function HomePage_Conditional_63_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F4D0} ", item_r7.metrosCuadrados, " m\xB2 ");
  }
}
function HomePage_Conditional_63_For_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "soles");
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, item_r7.precioDesde), " ");
  }
}
function HomePage_Conditional_63_For_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Consultar ");
  }
}
function HomePage_Conditional_63_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 60)(1, "div", 61);
    \u0275\u0275conditionalCreate(2, HomePage_Conditional_63_For_2_Conditional_2_Template, 1, 2, "img", 62)(3, HomePage_Conditional_63_For_2_Conditional_3_Template, 2, 1, "div", 63);
    \u0275\u0275conditionalCreate(4, HomePage_Conditional_63_For_2_Conditional_4_Template, 3, 3, "span", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 47)(6, "div", 65)(7, "h3", 55);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "p", 66);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 67)(12, "span", 68);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, HomePage_Conditional_63_For_2_Conditional_14_Template, 2, 1, "span", 68);
    \u0275\u0275elementStart(15, "span", 68);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, HomePage_Conditional_63_For_2_Conditional_17_Template, 2, 1, "span", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 69)(19, "div")(20, "p", 70);
    \u0275\u0275text(21, "Desde");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 71);
    \u0275\u0275conditionalCreate(23, HomePage_Conditional_63_For_2_Conditional_23_Template, 2, 3)(24, HomePage_Conditional_63_For_2_Conditional_24_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 72);
    \u0275\u0275text(26, "por noche");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 73);
    \u0275\u0275listener("click", function HomePage_Conditional_63_For_2_Template_button_click_27_listener() {
      const item_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.abrirReserva(item_r7));
    });
    \u0275\u0275text(28, " Reservar ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_11_0;
    const item_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_11_0 = ctx_r1.fotoHabitacion(item_r7)) ? 2 : 3, tmp_11_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r7.habitacionesDisponibles !== null ? 4 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", item_r7.categoriaNombre, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r7.descripcion ?? "Habitaci\xF3n c\xF3moda y equipada para tu descanso.", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" \u{1F464} ", item_r7.capacidadAdultos, " adulto", item_r7.capacidadAdultos === 1 ? "" : "s", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.capacidadNinos > 0 ? 14 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" \u{1F6CF} ", item_r7.camas, " cama", item_r7.camas === 1 ? "" : "s", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.metrosCuadrados ? 17 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(item_r7.precioDesde > 0 ? 23 : 24);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", item_r7.habitacionesDisponibles === 0);
  }
}
function HomePage_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275repeaterCreate(1, HomePage_Conditional_63_For_2_Template, 29, 12, "article", 60, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.habitaciones());
  }
}
function HomePage_For_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "span", 75);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3", 76);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 77);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r8.icono);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r8.titulo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r8.detalle);
  }
}
function HomePage_Conditional_69_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 78);
  }
  if (rf & 2) {
    const cat_r10 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx)("alt", cat_r10.categoriaNombre);
  }
}
function HomePage_Conditional_69_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r11 = ctx.$implicit;
    \u0275\u0275property("ngValue", n_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r11);
  }
}
function HomePage_Conditional_69_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r12 = ctx.$implicit;
    \u0275\u0275property("ngValue", n_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r12);
  }
}
function HomePage_Conditional_69_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 88)(1, "p", 98);
    \u0275\u0275text(2, " Necesitas una cuenta para reservar. ");
    \u0275\u0275elementStart(3, "a", 99);
    \u0275\u0275text(4, "Inicia sesi\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " o ");
    \u0275\u0275elementStart(6, "a", 100);
    \u0275\u0275text(7, "reg\xEDstrate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, ". ");
    \u0275\u0275elementEnd()();
  }
}
function HomePage_Conditional_69_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 93);
    \u0275\u0275element(1, "span", 101);
    \u0275\u0275text(2, " Verificando disponibilidad para tus fechas... ");
    \u0275\u0275elementEnd();
  }
}
function HomePage_Conditional_69_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 94);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorReserva(), " ");
  }
}
function HomePage_Conditional_69_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 21);
    \u0275\u0275text(1, " Registrando... ");
  }
}
function HomePage_Conditional_69_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Reservar y pagar dep\xF3sito ");
  }
}
function HomePage_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275conditionalCreate(1, HomePage_Conditional_69_Conditional_1_Template, 1, 2, "img", 78);
    \u0275\u0275elementStart(2, "div", 79)(3, "div", 80)(4, "span", 81);
    \u0275\u0275text(5, "Sede");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 82)(9, "span", 81);
    \u0275\u0275text(10, "Entrada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "strong");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 82)(14, "span", 81);
    \u0275\u0275text(15, "Salida");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 82)(19, "span", 81);
    \u0275\u0275text(20, "Noches");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "strong");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 83)(24, "div")(25, "label", 84);
    \u0275\u0275text(26, "Adultos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "select", 85);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function HomePage_Conditional_69_Template_select_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.adultos, $event) || (ctx_r1.adultos = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(28, HomePage_Conditional_69_For_29_Template, 2, 2, "option", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div")(31, "label", 86);
    \u0275\u0275text(32, "Ni\xF1os");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "select", 87);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function HomePage_Conditional_69_Template_select_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.ninos, $event) || (ctx_r1.ninos = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(34, HomePage_Conditional_69_For_35_Template, 2, 2, "option", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(36, HomePage_Conditional_69_Conditional_36_Template, 9, 0, "div", 88);
    \u0275\u0275elementStart(37, "div", 89)(38, "div", 90)(39, "span", 81);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "strong");
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "soles");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 91)(46, "span", 81);
    \u0275\u0275text(47, "Dep\xF3sito (50 %)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "strong", 92);
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "soles");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(51, HomePage_Conditional_69_Conditional_51_Template, 3, 0, "p", 93);
    \u0275\u0275conditionalCreate(52, HomePage_Conditional_69_Conditional_52_Template, 2, 1, "div", 94);
    \u0275\u0275elementStart(53, "div", 95)(54, "button", 96);
    \u0275\u0275listener("click", function HomePage_Conditional_69_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cerrarModal());
    });
    \u0275\u0275text(55, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "button", 97);
    \u0275\u0275listener("click", function HomePage_Conditional_69_Template_button_click_56_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.crearReserva());
    });
    \u0275\u0275conditionalCreate(57, HomePage_Conditional_69_Conditional_57_Template, 2, 0)(58, HomePage_Conditional_69_Conditional_58_Template, 1, 0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const cat_r10 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = ctx_r1.fotoHabitacion(cat_r10)) ? 1 : -1, tmp_2_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.nombreSedeActual());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.checkIn);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.checkOut);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.noches());
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.adultos);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.rangoAdultos(cat_r10));
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.ninos);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.rangoNinos(cat_r10));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.auth.autenticado() ? 36 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", ctx_r1.noches(), " \xD7 ", \u0275\u0275pipeBind1(41, 16, cat_r10.precioDesde));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(44, 18, ctx_r1.totalEstimado(cat_r10)));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(50, 20, ctx_r1.depositoEstimado(cat_r10)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.verificando() ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorReserva() ? 52 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.creando() || ctx_r1.verificando() || !ctx_r1.auth.autenticado() || ctx_r1.errorReserva() !== "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.creando() ? 57 : 58);
  }
}
var HomePage = class _HomePage {
  auth = inject(AuthService);
  inventario = inject(InventarioService);
  search = inject(ReservationSearchService);
  notify = inject(NotificationService);
  sedes = signal(
    [],
    ...ngDevMode ? [{ debugName: "sedes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  catalogo = signal(
    [],
    ...ngDevMode ? [{ debugName: "catalogo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  resultados = signal(
    null,
    ...ngDevMode ? [{ debugName: "resultados" }] : (
      /* istanbul ignore next */
      []
    )
  );
  buscando = signal(
    false,
    ...ngDevMode ? [{ debugName: "buscando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  cargandoCatalogo = signal(
    false,
    ...ngDevMode ? [{ debugName: "cargandoCatalogo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  errorBusqueda = signal(
    "",
    ...ngDevMode ? [{ debugName: "errorBusqueda" }] : (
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
  creando = signal(
    false,
    ...ngDevMode ? [{ debugName: "creando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  verificando = signal(
    false,
    ...ngDevMode ? [{ debugName: "verificando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  errorReserva = signal(
    "",
    ...ngDevMode ? [{ debugName: "errorReserva" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sedeId = 1;
  checkIn = this.fechaFutura(1);
  checkOut = this.fechaFutura(3);
  adultos = 2;
  ninos = 0;
  hoy = this.fechaFutura(0);
  imagenHero = computed(
    () => {
      const sede = this.sedes().find((s) => s.id === this.sedeId);
      return sede?.imagenUrl ?? (sede ? this.fotoSedePorCiudad(sede) : null) ?? this.sedes()[0]?.imagenUrl ?? "/img/sedes/lima.jpg";
    },
    ...ngDevMode ? [{ debugName: "imagenHero" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nombreSedeActual = computed(
    () => this.sedes().find((s) => s.id === this.sedeId)?.nombre ?? "la sede",
    ...ngDevMode ? [{ debugName: "nombreSedeActual" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Vista unificada: si hay búsqueda activa, muestra solo lo disponible;
   * si no, muestra el catálogo completo de la sede con sus fotos.
   */
  habitaciones = computed(
    () => {
      const resultado = this.resultados();
      if (resultado !== null) {
        return resultado;
      }
      return this.catalogo().map((c) => ({
        categoriaId: c.id,
        categoriaNombre: c.nombre,
        descripcion: c.descripcion,
        imagenUrl: c.imagenUrl,
        precioDesde: c.precioBase ?? 0,
        habitacionesDisponibles: null,
        capacidadAdultos: c.capacidadAdultos,
        capacidadNinos: c.capacidadNinos,
        camas: c.camas,
        metrosCuadrados: c.metrosCuadrados
      }));
    },
    ...ngDevMode ? [{ debugName: "habitaciones" }] : (
      /* istanbul ignore next */
      []
    )
  );
  beneficios = [
    { icono: "\u{1F3E8}", titulo: "3 sedes", detalle: "Piura, Trujillo y Lima con la misma calidad de servicio." },
    { icono: "\u{1F512}", titulo: "Pago seguro", detalle: "Dep\xF3sito del 50 % con tarjeta o transferencia. Saldo al check-out." },
    { icono: "\u2728", titulo: "Housekeeping verificado", detalle: "Cada habitaci\xF3n se libera solo tras la inspecci\xF3n del supervisor." }
  ];
  ngOnInit() {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0) {
        this.sedeId = data[0].id;
        this.cargarCatalogo();
      }
    });
  }
  /** Carga las categorías de la sede activa para mostrarlas como catálogo. */
  cargarCatalogo() {
    this.cargandoCatalogo.set(true);
    this.inventario.categorias(this.sedeId).subscribe({
      next: (data) => {
        this.catalogo.set(data);
        this.cargandoCatalogo.set(false);
      },
      error: () => {
        this.catalogo.set([]);
        this.cargandoCatalogo.set(false);
      }
    });
  }
  onCambiarSede() {
    this.resultados.set(null);
    this.errorBusqueda.set("");
    this.cargarCatalogo();
  }
  /** Cambio explícito de sede desde el buscador. */
  cambiarSede(id) {
    this.sedeId = id;
    this.onCambiarSede();
  }
  seleccionarSede(sede) {
    this.sedeId = sede.id;
    this.onCambiarSede();
    this.desplazarA("habitaciones");
  }
  limpiarResultados() {
    this.resultados.set(null);
    this.errorBusqueda.set("");
  }
  buscar() {
    if (!this.checkIn || !this.checkOut) {
      this.errorBusqueda.set("Selecciona las fechas de entrada y salida.");
      return;
    }
    if (this.checkOut <= this.checkIn) {
      this.errorBusqueda.set("La salida debe ser posterior a la entrada.");
      return;
    }
    this.buscando.set(true);
    this.errorBusqueda.set("");
    this.inventario.disponibilidad(this.sedeId, this.checkIn, this.checkOut).subscribe({
      next: (data) => {
        this.resultados.set(data);
        this.buscando.set(false);
        this.desplazarA("habitaciones");
      },
      error: () => {
        this.buscando.set(false);
        this.errorBusqueda.set("No se pudo consultar la disponibilidad.");
      }
    });
  }
  noches() {
    if (!this.checkIn || !this.checkOut)
      return 0;
    const ms = new Date(this.checkOut).getTime() - new Date(this.checkIn).getTime();
    return Math.max(0, Math.round(ms / 864e5));
  }
  rangoTexto() {
    return `${this.checkIn} \u2192 ${this.checkOut}`;
  }
  abrirReserva(item) {
    this.categoriaSeleccionada.set(item);
    this.adultos = Math.min(2, item.capacidadAdultos);
    this.ninos = 0;
    this.errorReserva.set("");
    if (item.habitacionesDisponibles === null) {
      this.verificando.set(true);
      this.inventario.disponibilidad(this.sedeId, this.checkIn, this.checkOut).subscribe({
        next: (lista) => {
          this.verificando.set(false);
          const actualizada = lista.find((d) => d.categoriaId === item.categoriaId);
          if (actualizada) {
            this.categoriaSeleccionada.set(actualizada);
          } else {
            this.errorReserva.set("No quedan habitaciones de esta categor\xEDa para las fechas elegidas. Prueba con otras fechas.");
          }
        },
        error: () => {
          this.verificando.set(false);
        }
      });
    }
  }
  cerrarModal() {
    this.categoriaSeleccionada.set(null);
  }
  totalEstimado(item) {
    return item.precioDesde * this.noches();
  }
  depositoEstimado(item) {
    return Math.round(this.totalEstimado(item) * 0.5 * 100) / 100;
  }
  rangoAdultos(item) {
    return Array.from({ length: item.capacidadAdultos }, (_, i) => i + 1);
  }
  rangoNinos(item) {
    return Array.from({ length: item.capacidadNinos + 1 }, (_, i) => i);
  }
  /** Foto de la sede; si el backend no la define, usa las fotos locales por ciudad. */
  imagenSede(sede) {
    return sede.imagenUrl ?? this.fotoSedePorCiudad(sede);
  }
  fotoSedePorCiudad(sede) {
    const ciudad = (sede.ciudad ?? sede.nombre ?? "").toLowerCase();
    if (ciudad.includes("piura"))
      return "/img/sedes/piura.jpg";
    if (ciudad.includes("trujillo"))
      return "/img/sedes/trujillo.jpg";
    if (ciudad.includes("lima"))
      return "/img/sedes/lima.jpg";
    return null;
  }
  /** Foto de la habitación; respaldo local según el nombre de la categoría. */
  fotoHabitacion(item) {
    if (item.imagenUrl)
      return item.imagenUrl;
    const n = item.categoriaNombre.toLowerCase();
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
  iconoCategoria(nombre) {
    const n = nombre.toLowerCase();
    if (n.includes("suite"))
      return "\u{1F451}";
    if (n.includes("matrimonial"))
      return "\u{1F491}";
    return "\u{1F6CF}";
  }
  crearReserva() {
    const item = this.categoriaSeleccionada();
    if (!item || this.creando())
      return;
    this.creando.set(true);
    this.errorReserva.set("");
    this.search.crearReserva({
      sedeId: this.sedeId,
      lineas: [
        {
          categoriaId: item.categoriaId,
          checkIn: this.checkIn,
          checkOut: this.checkOut,
          adultos: this.adultos,
          ninos: this.ninos
        }
      ]
    }).subscribe({
      next: (reserva) => {
        this.creando.set(false);
        this.cerrarModal();
        this.notify.exito(`Reserva ${reserva.codigo} creada. Paga el dep\xF3sito para confirmarla.`);
        void this.search.irAPago(reserva.id);
      },
      error: (err) => {
        this.creando.set(false);
        this.errorReserva.set(err?.error?.message ?? "No se pudo crear la reserva.");
      }
    });
  }
  desplazarA(id) {
    globalThis.setTimeout(() => {
      globalThis.document?.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }
  fechaFutura(dias) {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + dias);
    return d.toISOString().split("T")[0];
  }
  static \u0275fac = function HomePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HomePage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomePage, selectors: [["app-home-page"]], decls: 70, vars: 17, consts: [[1, "relative", "overflow-hidden", "bg-ink-950", "text-white"], ["alt", "", "aria-hidden", "true", 1, "absolute", "inset-0", "h-full", "w-full", "object-cover", "opacity-45", 3, "src"], ["aria-hidden", "true", 1, "absolute", "inset-0", "bg-gradient-to-r", "from-ink-950", "via-ink-950/80", "to-ink-950/30"], ["aria-hidden", "true", 1, "absolute", "inset-0", "opacity-25", "surface-grid"], ["aria-hidden", "true", 1, "absolute", "-left-32", "bottom-0", "h-96", "w-96", "rounded-full", "bg-brand-600/20", "blur-3xl"], [1, "relative", "mx-auto", "max-w-6xl", "px-6", "py-16", "sm:py-24"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "border-white/15", "bg-white/[0.06]", "px-3", "py-1.5", "text-[10px]", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand-200"], [1, "mt-6", "max-w-2xl", "!text-white", "font-display", "text-[38px]", "font-semibold", "leading-[1.05]", "tracking-tight", "sm:text-[52px]"], [1, "text-brand-300"], [1, "mt-5", "max-w-lg", "text-[14px]", "leading-relaxed", "text-brand-100/65"], [1, "mt-10", "rounded-2xl", "bg-white", "p-4", "shadow-2xl", "sm:p-5"], [1, "grid", "gap-3", "sm:grid-cols-[1fr_1fr_1fr_auto]"], ["for", "sede", 1, "label", "text-[11px]"], ["id", "sede", 1, "field", 3, "ngModelChange", "ngModel"], [3, "ngValue"], ["for", "checkIn", 1, "label", "text-[11px]"], ["id", "checkIn", "type", "date", 1, "field", 3, "ngModelChange", "ngModel", "min"], ["for", "checkOut", 1, "label", "text-[11px]"], ["id", "checkOut", "type", "date", 1, "field", 3, "ngModelChange", "ngModel", "min"], [1, "flex", "items-end"], ["type", "button", 1, "btn-primary", "w-full", "sm:w-auto", 3, "click", "disabled"], [1, "h-4", "w-4", "animate-spin", "rounded-full", "border-2", "border-white/30", "border-t-white"], [1, "mt-3", "text-[12px]", "text-danger-700"], ["id", "sedes", 1, "container-page", "py-14"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "eyebrow"], [1, "section-title", "mt-2"], [1, "section-subtitle"], [1, "mt-7", "grid", "gap-5", "md:grid-cols-3"], [1, "group", "card", "card-hover", "overflow-hidden", 3, "ring-2", "ring-brand-500"], [1, "container-page", "pb-4"], ["id", "habitaciones", 1, "container-page", "pb-14"], ["routerLink", "/reservas", 1, "btn-secondary", "btn-sm"], [1, "mt-7", "grid", "gap-5", "md:grid-cols-2", "lg:grid-cols-3"], [1, "mt-7"], [1, "container-page", "pb-16"], [1, "grid", "gap-4", "sm:grid-cols-3"], [1, "card", "p-6"], ["titulo", "Confirmar reserva", 3, "cerrar", "abierto", "subtitulo"], [1, "space-y-5"], [1, "group", "card", "card-hover", "overflow-hidden"], ["type", "button", 1, "block", "w-full", "text-left", 3, "click"], [1, "relative", "h-44", "overflow-hidden", "bg-gradient-to-br", "from-brand-100", "to-brand-50"], ["loading", "lazy", 1, "h-full", "w-full", "object-cover", "transition", "duration-500", "group-hover:scale-105", 3, "src", "alt"], [1, "flex", "h-full", "items-center", "justify-center", "text-4xl"], [1, "absolute", "left-3", "top-3", "rounded-full", "bg-ink-950/70", "px-2.5", "py-1", "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-white", "backdrop-blur"], [1, "absolute", "right-3", "top-3", "rounded-full", "bg-brand-600", "px-2.5", "py-1", "text-[10px]", "font-bold", "text-white"], [1, "p-5"], [1, "font-display", "text-[17px]", "font-semibold", "text-ink-900"], [1, "mt-1", "text-[12px]", "text-ink-500"], [1, "mt-4", "flex", "items-center", "justify-between", "border-t", "border-ink-100", "pt-3"], [1, "text-[11px]", "text-ink-400"], [1, "text-[12px]", "font-semibold", "text-brand-700", "group-hover:underline"], [1, "rounded-2xl", "border", "border-brand-200", "bg-brand-50/60", "px-5", "py-4"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "font-display", "text-[18px]", "font-semibold", "text-ink-900"], [1, "mt-0.5", "text-[12px]", "text-ink-500"], ["type", "button", 1, "btn-ghost", "btn-sm", 3, "click"], [1, "card", "h-80", "animate-pulse"], ["icono", "\u{1F3E8}", "titulo", "A\xFAn no hay habitaciones publicadas", "mensaje", "Esta sede todav\xEDa no tiene categor\xEDas configuradas. Prueba con otra sede."], [1, "card", "card-hover", "overflow-hidden"], [1, "relative", "h-48", "overflow-hidden", "bg-gradient-to-br", "from-brand-100", "to-brand-50"], ["loading", "lazy", 1, "h-full", "w-full", "object-cover", "transition", "duration-500", "hover:scale-105", 3, "src", "alt"], [1, "flex", "h-full", "items-center", "justify-center", "text-5xl"], [1, "absolute", "right-3", "top-3", "rounded-full", "px-2.5", "py-1", "text-[10px]", "font-bold", "backdrop-blur", 3, "class"], [1, "flex", "items-start", "justify-between", "gap-2"], [1, "mt-1.5", "line-clamp-2", "text-[12px]", "leading-relaxed", "text-ink-500"], [1, "mt-3", "flex", "flex-wrap", "gap-1.5", "text-[11px]"], [1, "rounded-full", "bg-ink-50", "px-2.5", "py-1", "text-ink-600"], [1, "mt-4", "flex", "items-end", "justify-between", "border-t", "border-ink-100", "pt-4"], [1, "text-[10px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "font-display", "text-[24px]", "font-semibold", "leading-none", "text-ink-900"], [1, "text-[10px]", "text-ink-400"], ["type", "button", 1, "btn-primary", "btn-sm", 3, "click", "disabled"], [1, "absolute", "right-3", "top-3", "rounded-full", "px-2.5", "py-1", "text-[10px]", "font-bold", "backdrop-blur"], [1, "text-2xl"], [1, "mt-3", "text-[14px]", "font-semibold", "text-ink-900"], [1, "mt-1.5", "text-[12px]", "leading-relaxed", "text-ink-500"], [1, "h-40", "w-full", "rounded-xl", "object-cover", 3, "src", "alt"], [1, "rounded-xl", "bg-ink-50", "px-4", "py-3"], [1, "flex", "justify-between", "text-[12px]"], [1, "text-ink-500"], [1, "mt-1.5", "flex", "justify-between", "text-[12px]"], [1, "grid", "gap-3", "sm:grid-cols-2"], ["for", "adultos", 1, "label"], ["id", "adultos", 1, "field", 3, "ngModelChange", "ngModel"], ["for", "ninos", 1, "label"], ["id", "ninos", 1, "field", 3, "ngModelChange", "ngModel"], [1, "rounded-xl", "border", "border-warn-200", "bg-warn-50", "px-3.5", "py-3"], [1, "rounded-xl", "border", "border-ink-200", "px-4", "py-3"], [1, "flex", "justify-between", "text-[13px]"], [1, "mt-2", "flex", "justify-between", "border-t", "border-ink-100", "pt-2", "text-[12px]"], [1, "text-brand-700"], [1, "flex", "items-center", "gap-2", "text-[12px]", "text-ink-500"], [1, "rounded-xl", "border", "border-danger-200", "bg-danger-50", "px-3.5", "py-3", "text-[12px]", "text-danger-700"], [1, "flex", "flex-col-reverse", "gap-2", "sm:flex-row", "sm:justify-end"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], [1, "text-[12px]", "text-warn-800"], ["routerLink", "/auth/login", 1, "font-semibold", "underline"], ["routerLink", "/auth/registro", 1, "font-semibold", "underline"], [1, "h-3.5", "w-3.5", "animate-spin", "rounded-full", "border-2", "border-ink-200", "border-t-brand-600"]], template: function HomePage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0);
      \u0275\u0275element(1, "img", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
      \u0275\u0275elementStart(5, "div", 5)(6, "span", 6);
      \u0275\u0275text(7, " 3 sedes \xB7 Piura \xB7 Trujillo \xB7 Lima ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "h1", 7);
      \u0275\u0275text(9, " Tu descanso,");
      \u0275\u0275element(10, "br");
      \u0275\u0275elementStart(11, "span", 8);
      \u0275\u0275text(12, "perfectamente gestionado.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "p", 9);
      \u0275\u0275text(14, " Reserva directa con el mejor precio garantizado. Elige tu sede, mira cada habitaci\xF3n en fotos y paga solo el 50 % para confirmar. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 10)(16, "div", 11)(17, "div")(18, "label", 12);
      \u0275\u0275text(19, "Sede");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "select", 13);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function HomePage_Template_select_ngModelChange_20_listener($event) {
        return ctx.cambiarSede($event);
      });
      \u0275\u0275repeaterCreate(21, HomePage_For_22_Template, 2, 2, "option", 14, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "div")(24, "label", 15);
      \u0275\u0275text(25, "Entrada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "input", 16);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function HomePage_Template_input_ngModelChange_26_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.checkIn, $event) || (ctx.checkIn = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div")(28, "label", 17);
      \u0275\u0275text(29, "Salida");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "input", 18);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function HomePage_Template_input_ngModelChange_30_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.checkOut, $event) || (ctx.checkOut = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "div", 19)(32, "button", 20);
      \u0275\u0275listener("click", function HomePage_Template_button_click_32_listener() {
        return ctx.buscar();
      });
      \u0275\u0275conditionalCreate(33, HomePage_Conditional_33_Template, 1, 0, "span", 21)(34, HomePage_Conditional_34_Template, 1, 0);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(35, HomePage_Conditional_35_Template, 2, 1, "p", 22);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(36, "section", 23)(37, "div", 24)(38, "div")(39, "p", 25);
      \u0275\u0275text(40, "Nuestras sedes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "h2", 26);
      \u0275\u0275text(42, "Elige d\xF3nde quieres hospedarte");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "p", 27);
      \u0275\u0275text(44, " Tres destinos, la misma calidad de servicio. Haz clic en una sede para ver sus habitaciones. ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(45, "div", 28);
      \u0275\u0275repeaterCreate(46, HomePage_For_47_Template, 19, 12, "article", 29, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(48, HomePage_Conditional_48_Template, 10, 4, "section", 30);
      \u0275\u0275elementStart(49, "section", 31)(50, "div", 24)(51, "div")(52, "p", 25);
      \u0275\u0275text(53, "Cat\xE1logo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "h2", 26);
      \u0275\u0275conditionalCreate(55, HomePage_Conditional_55_Template, 1, 0)(56, HomePage_Conditional_56_Template, 1, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "p", 27);
      \u0275\u0275conditionalCreate(58, HomePage_Conditional_58_Template, 1, 1)(59, HomePage_Conditional_59_Template, 1, 1);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(60, HomePage_Conditional_60_Template, 2, 0, "a", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(61, HomePage_Conditional_61_Template, 3, 1, "div", 33)(62, HomePage_Conditional_62_Template, 2, 0, "div", 34)(63, HomePage_Conditional_63_Template, 3, 0, "div", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "section", 35)(65, "div", 36);
      \u0275\u0275repeaterCreate(66, HomePage_For_67_Template, 7, 3, "div", 37, _forTrack1);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "app-modal", 38);
      \u0275\u0275listener("cerrar", function HomePage_Template_app_modal_cerrar_68_listener() {
        return ctx.cerrarModal();
      });
      \u0275\u0275conditionalCreate(69, HomePage_Conditional_69_Template, 59, 22, "div", 39);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_22_0;
      \u0275\u0275advance();
      \u0275\u0275property("src", ctx.imagenHero());
      \u0275\u0275advance(19);
      \u0275\u0275property("ngModel", ctx.sedeId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.sedes());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.checkIn);
      \u0275\u0275property("min", ctx.hoy);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.checkOut);
      \u0275\u0275property("min", ctx.checkIn);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.buscando());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.buscando() ? 33 : 34);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.errorBusqueda() ? 35 : -1);
      \u0275\u0275advance(11);
      \u0275\u0275repeater(ctx.sedes());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.resultados() !== null ? 48 : -1);
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.resultados() !== null ? 55 : 56);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.resultados() !== null ? 58 : 59);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.auth.autenticado() ? 60 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargandoCatalogo() ? 61 : ctx.habitaciones().length === 0 ? 62 : 63);
      \u0275\u0275advance(5);
      \u0275\u0275repeater(ctx.beneficios);
      \u0275\u0275advance(2);
      \u0275\u0275property("abierto", ctx.categoriaSeleccionada() !== null)("subtitulo", ctx.categoriaSeleccionada()?.categoriaNombre ?? "");
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_22_0 = ctx.categoriaSeleccionada()) ? 69 : -1, tmp_22_0);
    }
  }, dependencies: [CommonModule, RouterLink, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, EmptyStateComponent, ModalComponent, SolesPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePage, [{
    type: Component,
    args: [{
      selector: "app-home-page",
      standalone: true,
      imports: [CommonModule, RouterLink, FormsModule, SolesPipe, EmptyStateComponent, ModalComponent],
      template: `
    <!-- Hero -->
    <section class="relative overflow-hidden bg-ink-950 text-white">
      <img
        [src]="imagenHero()"
        alt=""
        class="absolute inset-0 h-full w-full object-cover opacity-45"
        aria-hidden="true"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30" aria-hidden="true"></div>
      <div class="absolute inset-0 opacity-25 surface-grid" aria-hidden="true"></div>
      <div class="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true"></div>

      <div class="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-200">
          3 sedes \xB7 Piura \xB7 Trujillo \xB7 Lima
        </span>

        <h1 class="mt-6 max-w-2xl !text-white font-display text-[38px] font-semibold leading-[1.05] tracking-tight sm:text-[52px]">
          Tu descanso,<br />
          <span class="text-brand-300">perfectamente gestionado.</span>
        </h1>

        <p class="mt-5 max-w-lg text-[14px] leading-relaxed text-brand-100/65">
          Reserva directa con el mejor precio garantizado. Elige tu sede, mira cada
          habitaci\xF3n en fotos y paga solo el 50 % para confirmar.
        </p>

        <!-- Buscador -->
        <div class="mt-10 rounded-2xl bg-white p-4 shadow-2xl sm:p-5">
          <div class="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
            <div>
              <label for="sede" class="label text-[11px]">Sede</label>
              <select id="sede" class="field" [ngModel]="sedeId" (ngModelChange)="cambiarSede($event)">
                @for (sede of sedes(); track sede.id) {
                  <option [ngValue]="sede.id">{{ sede.nombre }}</option>
                }
              </select>
            </div>

            <div>
              <label for="checkIn" class="label text-[11px]">Entrada</label>
              <input id="checkIn" type="date" class="field" [(ngModel)]="checkIn" [min]="hoy" />
            </div>

            <div>
              <label for="checkOut" class="label text-[11px]">Salida</label>
              <input id="checkOut" type="date" class="field" [(ngModel)]="checkOut" [min]="checkIn" />
            </div>

            <div class="flex items-end">
              <button type="button" class="btn-primary w-full sm:w-auto" [disabled]="buscando()" (click)="buscar()">
                @if (buscando()) {
                  <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                } @else {
                  \u{1F50D} Buscar
                }
              </button>
            </div>
          </div>

          @if (errorBusqueda()) {
            <p class="mt-3 text-[12px] text-danger-700">{{ errorBusqueda() }}</p>
          }
        </div>
      </div>
    </section>

    <!-- Sedes -->
    <section id="sedes" class="container-page py-14">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="eyebrow">Nuestras sedes</p>
          <h2 class="section-title mt-2">Elige d\xF3nde quieres hospedarte</h2>
          <p class="section-subtitle">
            Tres destinos, la misma calidad de servicio. Haz clic en una sede para ver
            sus habitaciones.
          </p>
        </div>
      </div>

      <div class="mt-7 grid gap-5 md:grid-cols-3">
        @for (sede of sedes(); track sede.id) {
          <article
            class="group card card-hover overflow-hidden"
            [class.ring-2]="sede.id === sedeId"
            [class.ring-brand-500]="sede.id === sedeId"
          >
            <button type="button" class="block w-full text-left" (click)="seleccionarSede(sede)">
              <div class="relative h-44 overflow-hidden bg-gradient-to-br from-brand-100 to-brand-50">
                @if (imagenSede(sede); as foto) {
                  <img
                    [src]="foto"
                    [alt]="sede.nombre"
                    loading="lazy"
                    class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                } @else {
                  <div class="flex h-full items-center justify-center text-4xl">\u{1F3E8}</div>
                }

                <span class="absolute left-3 top-3 rounded-full bg-ink-950/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                  {{ sede.ciudad ?? sede.pais }}
                </span>

                @if (sede.id === sedeId) {
                  <span class="absolute right-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-[10px] font-bold text-white">
                    Seleccionada
                  </span>
                }
              </div>

              <div class="p-5">
                <h3 class="font-display text-[17px] font-semibold text-ink-900">{{ sede.nombre }}</h3>
                <p class="mt-1 text-[12px] text-ink-500">
                  \u{1F4CD} {{ sede.direccion ?? 'Direcci\xF3n por confirmar' }}
                </p>
                @if (sede.telefono) {
                  <p class="mt-1 text-[12px] text-ink-500">\u{1F4DE} {{ sede.telefono }}</p>
                }

                <div class="mt-4 flex items-center justify-between border-t border-ink-100 pt-3">
                  <span class="text-[11px] text-ink-400">
                    Check-in {{ sede.horaCheckIn.slice(0, 5) }} \xB7 Check-out {{ sede.horaCheckOut.slice(0, 5) }}
                  </span>
                  <span class="text-[12px] font-semibold text-brand-700 group-hover:underline">
                    Ver habitaciones \u2192
                  </span>
                </div>
              </div>
            </button>
          </article>
        }
      </div>
    </section>

    <!-- Resultados de b\xFAsqueda -->
    @if (resultados() !== null) {
      <section class="container-page pb-4">
        <div class="rounded-2xl border border-brand-200 bg-brand-50/60 px-5 py-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="font-display text-[18px] font-semibold text-ink-900">
                Disponibles para tus fechas
              </h2>
              <p class="mt-0.5 text-[12px] text-ink-500">
                {{ noches() }} noche{{ noches() === 1 ? '' : 's' }} \xB7 {{ rangoTexto() }} \xB7
                {{ nombreSedeActual() }}
              </p>
            </div>
            <button type="button" class="btn-ghost btn-sm" (click)="limpiarResultados()">
              \u2715 Quitar filtro
            </button>
          </div>
        </div>
      </section>
    }

    <!-- Habitaciones -->
    <section id="habitaciones" class="container-page pb-14">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="eyebrow">Cat\xE1logo</p>
          <h2 class="section-title mt-2">
            @if (resultados() !== null) {
              Habitaciones disponibles
            } @else {
              Conoce nuestras habitaciones
            }
          </h2>
          <p class="section-subtitle">
            @if (resultados() !== null) {
              Estas son las categor\xEDas con habitaciones libres en {{ nombreSedeActual() }}.
            } @else {
              Fotos reales de cada categor\xEDa en {{ nombreSedeActual() }}. Elige la que m\xE1s
              te guste y reserva en segundos.
            }
          </p>
        </div>
        @if (auth.autenticado()) {
          <a routerLink="/reservas" class="btn-secondary btn-sm">Mis reservas</a>
        }
      </div>

      @if (cargandoCatalogo()) {
        <div class="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          @for (n of [1, 2, 3]; track n) {
            <div class="card h-80 animate-pulse"></div>
          }
        </div>
      } @else if (habitaciones().length === 0) {
        <div class="mt-7">
          <app-empty-state
            icono="\u{1F3E8}"
            titulo="A\xFAn no hay habitaciones publicadas"
            mensaje="Esta sede todav\xEDa no tiene categor\xEDas configuradas. Prueba con otra sede."
          />
        </div>
      } @else {
        <div class="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          @for (item of habitaciones(); track item.categoriaId) {
            <article class="card card-hover overflow-hidden">
              <div class="relative h-48 overflow-hidden bg-gradient-to-br from-brand-100 to-brand-50">
                @if (fotoHabitacion(item); as foto) {
                  <img
                    [src]="foto"
                    [alt]="item.categoriaNombre"
                    loading="lazy"
                    class="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                } @else {
                  <div class="flex h-full items-center justify-center text-5xl">
                    {{ iconoCategoria(item.categoriaNombre) }}
                  </div>
                }

                @if (item.habitacionesDisponibles !== null) {
                  <span
                    class="absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur"
                    [class]="item.habitacionesDisponibles > 0
                      ? 'bg-brand-600/90 text-white'
                      : 'bg-ink-950/75 text-white'"
                  >
                    @if (item.habitacionesDisponibles > 0) {
                      {{ item.habitacionesDisponibles }} libre{{ item.habitacionesDisponibles === 1 ? '' : 's' }}
                    } @else {
                      Sin disponibilidad
                    }
                  </span>
                }
              </div>

              <div class="p-5">
                <div class="flex items-start justify-between gap-2">
                  <h3 class="font-display text-[18px] font-semibold text-ink-900">
                    {{ item.categoriaNombre }}
                  </h3>
                </div>

                <p class="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-ink-500">
                  {{ item.descripcion ?? 'Habitaci\xF3n c\xF3moda y equipada para tu descanso.' }}
                </p>

                <div class="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                  <span class="rounded-full bg-ink-50 px-2.5 py-1 text-ink-600">
                    \u{1F464} {{ item.capacidadAdultos }} adulto{{ item.capacidadAdultos === 1 ? '' : 's' }}
                  </span>
                  @if (item.capacidadNinos > 0) {
                    <span class="rounded-full bg-ink-50 px-2.5 py-1 text-ink-600">
                      \u{1F9D2} {{ item.capacidadNinos }}
                    </span>
                  }
                  <span class="rounded-full bg-ink-50 px-2.5 py-1 text-ink-600">
                    \u{1F6CF} {{ item.camas }} cama{{ item.camas === 1 ? '' : 's' }}
                  </span>
                  @if (item.metrosCuadrados) {
                    <span class="rounded-full bg-ink-50 px-2.5 py-1 text-ink-600">
                      \u{1F4D0} {{ item.metrosCuadrados }} m\xB2
                    </span>
                  }
                </div>

                <div class="mt-4 flex items-end justify-between border-t border-ink-100 pt-4">
                  <div>
                    <p class="text-[10px] uppercase tracking-wider text-ink-400">Desde</p>
                    <p class="font-display text-[24px] font-semibold leading-none text-ink-900">
                      @if (item.precioDesde > 0) {
                        {{ item.precioDesde | soles }}
                      } @else {
                        Consultar
                      }
                    </p>
                    <p class="text-[10px] text-ink-400">por noche</p>
                  </div>

                  <button
                    type="button"
                    class="btn-primary btn-sm"
                    [disabled]="item.habitacionesDisponibles === 0"
                    (click)="abrirReserva(item)"
                  >
                    Reservar
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      }
    </section>

    <!-- Caracter\xEDsticas -->
    <section class="container-page pb-16">
      <div class="grid gap-4 sm:grid-cols-3">
        @for (f of beneficios; track f.titulo) {
          <div class="card p-6">
            <span class="text-2xl">{{ f.icono }}</span>
            <h3 class="mt-3 text-[14px] font-semibold text-ink-900">{{ f.titulo }}</h3>
            <p class="mt-1.5 text-[12px] leading-relaxed text-ink-500">{{ f.detalle }}</p>
          </div>
        }
      </div>
    </section>

    <!-- Modal de reserva -->
    <app-modal
      [abierto]="categoriaSeleccionada() !== null"
      titulo="Confirmar reserva"
      [subtitulo]="categoriaSeleccionada()?.categoriaNombre ?? ''"
      (cerrar)="cerrarModal()"
    >
      @if (categoriaSeleccionada(); as cat) {
        <div class="space-y-5">
          @if (fotoHabitacion(cat); as foto) {
            <img
              [src]="foto"
              [alt]="cat.categoriaNombre"
              class="h-40 w-full rounded-xl object-cover"
            />
          }

          <div class="rounded-xl bg-ink-50 px-4 py-3">
            <div class="flex justify-between text-[12px]">
              <span class="text-ink-500">Sede</span>
              <strong>{{ nombreSedeActual() }}</strong>
            </div>
            <div class="mt-1.5 flex justify-between text-[12px]">
              <span class="text-ink-500">Entrada</span>
              <strong>{{ checkIn }}</strong>
            </div>
            <div class="mt-1.5 flex justify-between text-[12px]">
              <span class="text-ink-500">Salida</span>
              <strong>{{ checkOut }}</strong>
            </div>
            <div class="mt-1.5 flex justify-between text-[12px]">
              <span class="text-ink-500">Noches</span>
              <strong>{{ noches() }}</strong>
            </div>
          </div>

          <div class="grid gap-3 sm:grid-cols-2">
            <div>
              <label for="adultos" class="label">Adultos</label>
              <select id="adultos" class="field" [(ngModel)]="adultos">
                @for (n of rangoAdultos(cat); track n) {
                  <option [ngValue]="n">{{ n }}</option>
                }
              </select>
            </div>
            <div>
              <label for="ninos" class="label">Ni\xF1os</label>
              <select id="ninos" class="field" [(ngModel)]="ninos">
                @for (n of rangoNinos(cat); track n) {
                  <option [ngValue]="n">{{ n }}</option>
                }
              </select>
            </div>
          </div>

          @if (!auth.autenticado()) {
            <div class="rounded-xl border border-warn-200 bg-warn-50 px-3.5 py-3">
              <p class="text-[12px] text-warn-800">
                Necesitas una cuenta para reservar.
                <a routerLink="/auth/login" class="font-semibold underline">Inicia sesi\xF3n</a> o
                <a routerLink="/auth/registro" class="font-semibold underline">reg\xEDstrate</a>.
              </p>
            </div>
          }

          <div class="rounded-xl border border-ink-200 px-4 py-3">
            <div class="flex justify-between text-[13px]">
              <span class="text-ink-500">{{ noches() }} \xD7 {{ cat.precioDesde | soles }}</span>
              <strong>{{ totalEstimado(cat) | soles }}</strong>
            </div>
            <div class="mt-2 flex justify-between border-t border-ink-100 pt-2 text-[12px]">
              <span class="text-ink-500">Dep\xF3sito (50 %)</span>
              <strong class="text-brand-700">{{ depositoEstimado(cat) | soles }}</strong>
            </div>
          </div>

          @if (verificando()) {
            <p class="flex items-center gap-2 text-[12px] text-ink-500">
              <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-200 border-t-brand-600"></span>
              Verificando disponibilidad para tus fechas...
            </p>
          }

          @if (errorReserva()) {
            <div class="rounded-xl border border-danger-200 bg-danger-50 px-3.5 py-3 text-[12px] text-danger-700">
              {{ errorReserva() }}
            </div>
          }

          <div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" class="btn-secondary" (click)="cerrarModal()">Cancelar</button>
            <button
              type="button"
              class="btn-primary"
              [disabled]="creando() || verificando() || !auth.autenticado() || errorReserva() !== ''"
              (click)="crearReserva()"
            >
              @if (creando()) {
                <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                Registrando...
              } @else {
                Reservar y pagar dep\xF3sito
              }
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomePage, { className: "HomePage", filePath: "src/app/features/home/home.page.ts", lineNumber: 437 });
})();
export {
  HomePage
};
//# debugId=001662fa-2bc0-5b5e-bd24-76413e98fb4a
//# sourceMappingURL=chunk-APVP4GHR.js.map
