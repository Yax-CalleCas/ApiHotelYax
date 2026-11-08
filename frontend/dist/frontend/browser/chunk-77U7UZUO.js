import {
  OperacionesService
} from "./chunk-NS3O5NHL.js";
import {
  Router
} from "./chunk-DJ6P6BD5.js";
import {
  EmptyStateComponent
} from "./chunk-GRIL6XFN.js";
import {
  NotificationService
} from "./chunk-FN6B43VB.js";
import {
  FechaPipe
} from "./chunk-HOQGO56U.js";
import {
  CommonModule,
  Component,
  __spreadProps,
  __spreadValues,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-JB7QPBK4.js";

// src/app/features/cuenta/notificaciones.page.ts
var _c0 = () => [1, 2, 3];
var _forTrack0 = ($index, $item) => $item.id;
function NotificacionesPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275listener("click", function NotificacionesPage_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.marcarTodas());
    });
    \u0275\u0275text(1, " Marcar todas como le\xEDdas ");
    \u0275\u0275elementEnd();
  }
}
function NotificacionesPage_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 10);
  }
}
function NotificacionesPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, NotificacionesPage_Conditional_10_For_2_Template, 1, 0, "div", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function NotificacionesPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "app-empty-state", 11);
    \u0275\u0275elementEnd();
  }
}
function NotificacionesPage_Conditional_12_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 19);
  }
}
function NotificacionesPage_Conditional_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 13);
    \u0275\u0275listener("click", function NotificacionesPage_Conditional_12_For_2_Template_article_click_0_listener() {
      const n_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.abrir(n_r4));
    });
    \u0275\u0275elementStart(1, "div", 14)(2, "span", 15);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 16)(5, "div", 17)(6, "p", 18);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, NotificacionesPage_Conditional_12_For_2_Conditional_8_Template, 1, 0, "span", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 20);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 21);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "fecha");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const n_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("border-l-4", !n_r4.leida)("border-l-brand-500", !n_r4.leida);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.icono(n_r4.tipo));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(n_r4.titulo);
    \u0275\u0275advance();
    \u0275\u0275conditional(!n_r4.leida ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r4.mensaje);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 9, n_r4.creadoEn));
  }
}
function NotificacionesPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, NotificacionesPage_Conditional_12_For_2_Template, 14, 11, "article", 12, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.notificaciones());
  }
}
var NotificacionesPage = class _NotificacionesPage {
  operaciones = inject(OperacionesService);
  notify = inject(NotificationService);
  router = inject(Router);
  notificaciones = signal(
    [],
    ...ngDevMode ? [{ debugName: "notificaciones" }] : (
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
  noLeidas = signal(
    0,
    ...ngDevMode ? [{ debugName: "noLeidas" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    this.cargar();
  }
  cargar() {
    this.cargando.set(true);
    this.operaciones.notificaciones().subscribe({
      next: (data) => {
        this.notificaciones.set(data);
        this.noLeidas.set(data.filter((n) => !n.leida).length);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false)
    });
  }
  icono(tipo) {
    switch (tipo) {
      case "RESERVA_CREADA":
        return "\u{1F4C5}";
      case "CHECK_IN":
        return "\u2705";
      case "CHECK_OUT":
        return "\u{1F44B}";
      case "CANCELACION":
        return "\u274C";
      case "PAGO_RECIBIDO":
        return "\u{1F4B0}";
      case "HABITACION_PENDIENTE":
        return "\u{1F9F9}";
      default:
        return "\u{1F514}";
    }
  }
  abrir(n) {
    if (!n.leida) {
      this.operaciones.marcarLeida(n.id).subscribe({
        next: () => {
          this.notificaciones.update((lista) => lista.map((x) => x.id === n.id ? __spreadProps(__spreadValues({}, x), { leida: true }) : x));
          this.noLeidas.update((c) => Math.max(0, c - 1));
        }
      });
    }
    if (n.referenciaTipo === "RESERVA" && n.referenciaId) {
      void this.router.navigate(["/reservas", n.referenciaId]);
    } else if (n.referenciaTipo === "HABITACION") {
      void this.router.navigate(["/admin/habitaciones"]);
    } else if (n.referenciaTipo === "PAGO") {
      void this.router.navigate(["/admin/pagos"]);
    }
  }
  marcarTodas() {
    const pendientes = this.notificaciones().filter((n) => !n.leida);
    for (const n of pendientes) {
      this.operaciones.marcarLeida(n.id).subscribe();
    }
    this.notificaciones.update((lista) => lista.map((n) => __spreadProps(__spreadValues({}, n), { leida: true })));
    this.noLeidas.set(0);
    this.notify.info("Notificaciones marcadas como le\xEDdas.");
  }
  static \u0275fac = function NotificacionesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificacionesPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotificacionesPage, selectors: [["app-notificaciones"]], decls: 13, vars: 4, consts: [[1, "container-page", "py-10"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "eyebrow"], [1, "section-title", "mt-2"], [1, "section-subtitle"], ["type", "button", 1, "btn-secondary", "btn-sm"], [1, "mt-8", "space-y-3"], [1, "mt-8"], [1, "mt-8", "space-y-2"], ["type", "button", 1, "btn-secondary", "btn-sm", 3, "click"], [1, "card", "h-20", "animate-pulse"], ["icono", "\u{1F514}", "titulo", "Sin notificaciones", "mensaje", "Aqu\xED ver\xE1s cambios de reserva, pagos y alertas de operaci\xF3n."], [1, "card", "cursor-pointer", "p-4", "transition", "hover:border-ink-300", 3, "border-l-4", "border-l-brand-500"], [1, "card", "cursor-pointer", "p-4", "transition", "hover:border-ink-300", 3, "click"], [1, "flex", "items-start", "gap-3"], [1, "mt-0.5", "text-lg"], [1, "min-w-0", "flex-1"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "text-[13px]", "font-semibold", "text-ink-900"], [1, "h-2", "w-2", "shrink-0", "rounded-full", "bg-brand-500"], [1, "mt-1", "text-[12px]", "leading-relaxed", "text-ink-600"], [1, "mt-1.5", "text-[10px]", "text-ink-400"]], template: function NotificacionesPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "span", 2);
      \u0275\u0275text(4, "Mi cuenta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, "Notificaciones");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 4);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(9, NotificacionesPage_Conditional_9_Template, 2, 0, "button", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(10, NotificacionesPage_Conditional_10_Template, 3, 1, "div", 6)(11, NotificacionesPage_Conditional_11_Template, 2, 0, "div", 7)(12, NotificacionesPage_Conditional_12_Template, 3, 0, "div", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate2(" ", ctx.noLeidas(), " sin leer de ", ctx.notificaciones().length, " en total. ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.noLeidas() > 0 ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 10 : ctx.notificaciones().length === 0 ? 11 : 12);
    }
  }, dependencies: [CommonModule, EmptyStateComponent, FechaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificacionesPage, [{
    type: Component,
    args: [{
      selector: "app-notificaciones",
      standalone: true,
      imports: [CommonModule, FechaPipe, EmptyStateComponent],
      template: `
    <div class="container-page py-10">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span class="eyebrow">Mi cuenta</span>
          <h1 class="section-title mt-2">Notificaciones</h1>
          <p class="section-subtitle">
            {{ noLeidas() }} sin leer de {{ notificaciones().length }} en total.
          </p>
        </div>

        @if (noLeidas() > 0) {
          <button type="button" class="btn-secondary btn-sm" (click)="marcarTodas()">
            Marcar todas como le\xEDdas
          </button>
        }
      </div>

      @if (cargando()) {
        <div class="mt-8 space-y-3">
          @for (n of [1, 2, 3]; track n) { <div class="card h-20 animate-pulse"></div> }
        </div>
      } @else if (notificaciones().length === 0) {
        <div class="mt-8">
          <app-empty-state icono="\u{1F514}" titulo="Sin notificaciones"
            mensaje="Aqu\xED ver\xE1s cambios de reserva, pagos y alertas de operaci\xF3n." />
        </div>
      } @else {
        <div class="mt-8 space-y-2">
          @for (n of notificaciones(); track n.id) {
            <article
              class="card cursor-pointer p-4 transition hover:border-ink-300"
              [class.border-l-4]="!n.leida"
              [class.border-l-brand-500]="!n.leida"
              (click)="abrir(n)"
            >
              <div class="flex items-start gap-3">
                <span class="mt-0.5 text-lg">{{ icono(n.tipo) }}</span>

                <div class="min-w-0 flex-1">
                  <div class="flex items-start justify-between gap-3">
                    <p class="text-[13px] font-semibold text-ink-900">{{ n.titulo }}</p>
                    @if (!n.leida) {
                      <span class="h-2 w-2 shrink-0 rounded-full bg-brand-500"></span>
                    }
                  </div>
                  <p class="mt-1 text-[12px] leading-relaxed text-ink-600">{{ n.mensaje }}</p>
                  <p class="mt-1.5 text-[10px] text-ink-400">{{ n.creadoEn | fecha }}</p>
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotificacionesPage, { className: "NotificacionesPage", filePath: "src/app/features/cuenta/notificaciones.page.ts", lineNumber: 76 });
})();
export {
  NotificacionesPage
};
//# debugId=82fa06bb-1fc4-554b-8eba-d1312f31c74d
//# sourceMappingURL=chunk-77U7UZUO.js.map
