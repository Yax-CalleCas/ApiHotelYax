import {
  RouterLink
} from "./chunk-DJ6P6BD5.js";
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
  EstadoReservaPipe,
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
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-JB7QPBK4.js";

// src/app/features/reservas/mis-reservas.page.ts
var _c0 = () => [1, 2, 3];
var _c1 = (a0) => ["/reservas", a0];
var _forTrack0 = ($index, $item) => $item.id;
function MisReservasPage_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 8);
  }
}
function MisReservasPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, MisReservasPage_Conditional_11_For_2_Template, 1, 0, "div", 8, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function MisReservasPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "app-empty-state", 9)(2, "a", 10);
    \u0275\u0275text(3, "Ver disponibilidad");
    \u0275\u0275elementEnd()()();
  }
}
function MisReservasPage_Conditional_13_For_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c1, r_r1.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r1.estado === "PENDIENTE" ? "Pagar dep\xF3sito" : "Ver detalle", " ");
  }
}
function MisReservasPage_Conditional_13_For_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 22);
    \u0275\u0275text(1, "Ver detalle");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c1, r_r1.id));
  }
}
function MisReservasPage_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 11)(1, "div", 12)(2, "div")(3, "p", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 14);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "fechaCorta");
    \u0275\u0275pipe(8, "fechaCorta");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 15)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "estadoReserva");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 16);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "soles");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 17)(17, "p", 18);
    \u0275\u0275text(18, " Hu\xE9sped: ");
    \u0275\u0275elementStart(19, "strong", 19);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 20);
    \u0275\u0275conditionalCreate(22, MisReservasPage_Conditional_13_For_2_Conditional_22_Template, 2, 4, "a", 21)(23, MisReservasPage_Conditional_13_For_2_Conditional_23_Template, 2, 3, "a", 22);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(r_r1.codigo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(7, 9, r_r1.checkIn), " \u2192 ", \u0275\u0275pipeBind1(8, 11, r_r1.checkOut), " ");
    \u0275\u0275advance(4);
    \u0275\u0275classMap(ctx_r1.claseEstado(r_r1.estado));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 13, r_r1.estado));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 15, r_r1.montoTotal), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(r_r1.huespedNombre);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(r_r1.estado === "PENDIENTE" || r_r1.estado === "CONFIRMADA" ? 22 : 23);
  }
}
function MisReservasPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, MisReservasPage_Conditional_13_For_2_Template, 24, 17, "article", 11, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.reservas());
  }
}
var MisReservasPage = class _MisReservasPage {
  reservasService = inject(ReservaService);
  notify = inject(NotificationService);
  reservas = signal(
    [],
    ...ngDevMode ? [{ debugName: "reservas" }] : (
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
  ngOnInit() {
    this.cargar();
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
  cargar() {
    this.cargando.set(true);
    this.reservasService.misReservas().subscribe({
      next: (data) => {
        this.reservas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
        this.notify.error("No se pudieron cargar tus reservas.");
      }
    });
  }
  static \u0275fac = function MisReservasPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MisReservasPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MisReservasPage, selectors: [["app-mis-reservas-page"]], decls: 14, vars: 1, consts: [[1, "container-page", "py-10"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-4"], [1, "eyebrow"], [1, "section-title", "mt-2"], [1, "section-subtitle"], ["routerLink", "/", 1, "btn-secondary"], [1, "mt-8", "space-y-3"], [1, "mt-8"], [1, "card", "h-28", "animate-pulse"], ["icono", "\u{1F4C5}", "titulo", "A\xFAn no tienes reservas", "mensaje", "Busca disponibilidad en cualquiera de nuestras 3 sedes y reserva en minutos."], ["routerLink", "/", 1, "btn-primary"], [1, "card", "overflow-hidden", "transition", "hover:border-ink-300"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-ink-100", "bg-ink-50/50", "px-5", "py-4"], [1, "text-[13px]", "font-bold", "text-ink-900"], [1, "mt-0.5", "text-[11px]", "text-ink-500"], [1, "flex", "items-center", "gap-3"], [1, "font-display", "text-[17px]", "font-semibold", "tabular-nums", "text-ink-900"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "p-5"], [1, "text-[12px]", "text-ink-600"], [1, "text-ink-800"], [1, "flex", "gap-2"], [1, "btn-primary", "btn-sm", 3, "routerLink"], [1, "btn-secondary", "btn-sm", 3, "routerLink"]], template: function MisReservasPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "span", 2);
      \u0275\u0275text(4, "Mi cuenta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, "Mis reservas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 4);
      \u0275\u0275text(8, "Historial completo con estado de pago y acciones disponibles.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "a", 5);
      \u0275\u0275text(10, "Buscar otra estad\xEDa");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(11, MisReservasPage_Conditional_11_Template, 3, 1, "div", 6)(12, MisReservasPage_Conditional_12_Template, 4, 0, "div", 7)(13, MisReservasPage_Conditional_13_Template, 3, 0, "div", 6);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275conditional(ctx.cargando() ? 11 : ctx.reservas().length === 0 ? 12 : 13);
    }
  }, dependencies: [CommonModule, RouterLink, EmptyStateComponent, SolesPipe, FechaCortaPipe, EstadoReservaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MisReservasPage, [{
    type: Component,
    args: [{
      selector: "app-mis-reservas-page",
      standalone: true,
      imports: [CommonModule, RouterLink, SolesPipe, FechaCortaPipe, EstadoReservaPipe, EmptyStateComponent],
      template: `
    <div class="container-page py-10">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span class="eyebrow">Mi cuenta</span>
          <h1 class="section-title mt-2">Mis reservas</h1>
          <p class="section-subtitle">Historial completo con estado de pago y acciones disponibles.</p>
        </div>
        <a routerLink="/" class="btn-secondary">Buscar otra estad\xEDa</a>
      </div>

      @if (cargando()) {
        <div class="mt-8 space-y-3">
          @for (n of [1, 2, 3]; track n) {
            <div class="card h-28 animate-pulse"></div>
          }
        </div>
      } @else if (reservas().length === 0) {
        <div class="mt-8">
          <app-empty-state
            icono="\u{1F4C5}"
            titulo="A\xFAn no tienes reservas"
            mensaje="Busca disponibilidad en cualquiera de nuestras 3 sedes y reserva en minutos."
          >
            <a routerLink="/" class="btn-primary">Ver disponibilidad</a>
          </app-empty-state>
        </div>
      } @else {
        <div class="mt-8 space-y-3">
          @for (r of reservas(); track r.id) {
            <article class="card overflow-hidden transition hover:border-ink-300">
              <div class="flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 bg-ink-50/50 px-5 py-4">
                <div>
                  <p class="text-[13px] font-bold text-ink-900">{{ r.codigo }}</p>
                  <p class="mt-0.5 text-[11px] text-ink-500">
                    {{ r.checkIn | fechaCorta }} \u2192 {{ r.checkOut | fechaCorta }}
                  </p>
                </div>
                <div class="flex items-center gap-3">
                  <span [class]="claseEstado(r.estado)">{{ r.estado | estadoReserva }}</span>
                  <span class="font-display text-[17px] font-semibold tabular-nums text-ink-900">
                    {{ r.montoTotal | soles }}
                  </span>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-3 p-5">
                <p class="text-[12px] text-ink-600">
                  Hu\xE9sped: <strong class="text-ink-800">{{ r.huespedNombre }}</strong>
                </p>

                <div class="flex gap-2">
                  @if (r.estado === 'PENDIENTE' || r.estado === 'CONFIRMADA') {
                    <a [routerLink]="['/reservas', r.id]" class="btn-primary btn-sm">
                      {{ r.estado === 'PENDIENTE' ? 'Pagar dep\xF3sito' : 'Ver detalle' }}
                    </a>
                  } @else {
                    <a [routerLink]="['/reservas', r.id]" class="btn-secondary btn-sm">Ver detalle</a>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      }
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MisReservasPage, { className: "MisReservasPage", filePath: "src/app/features/reservas/mis-reservas.page.ts", lineNumber: 83 });
})();
export {
  MisReservasPage
};
//# debugId=9ab9dd86-e40a-5de0-94ee-04f32f15643b
//# sourceMappingURL=chunk-OA3AJWTO.js.map
