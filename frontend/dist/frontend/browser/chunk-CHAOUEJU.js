import {
  CommonModule,
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-JB7QPBK4.js";

// src/app/shared/ui/modal.component.ts
var _c0 = ["*"];
function ModalComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.subtitulo);
  }
}
function ModalComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 0)(1, "button", 1);
    \u0275\u0275domListener("click", function ModalComponent_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cerrar.emit());
    });
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(2, "div", 2)(3, "header", 3)(4, "div", 4)(5, "h2", 5);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(7, ModalComponent_Conditional_0_Conditional_7_Template, 2, 1, "p", 6);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "button", 7);
    \u0275\u0275domListener("click", function ModalComponent_Conditional_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cerrar.emit());
    });
    \u0275\u0275text(9, " \u2715 ");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(10, "div", 8);
    \u0275\u0275projection(11);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r1.anchoClase);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.titulo, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.subtitulo ? 7 : -1);
  }
}
var ModalComponent = class _ModalComponent {
  abierto = false;
  titulo = "";
  subtitulo = "";
  ancho = "md";
  cerrar = new EventEmitter();
  get anchoClase() {
    switch (this.ancho) {
      case "sm":
        return "sm:max-w-md";
      case "lg":
        return "sm:max-w-2xl";
      case "xl":
        return "sm:max-w-4xl";
      default:
        return "sm:max-w-xl";
    }
  }
  static \u0275fac = function ModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalComponent, selectors: [["app-modal"]], hostBindings: function ModalComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown.escape", function ModalComponent_keydown_escape_HostBindingHandler() {
        return ctx.cerrar.emit();
      }, \u0275\u0275resolveDocument);
    }
  }, inputs: { abierto: "abierto", titulo: "titulo", subtitulo: "subtitulo", ancho: "ancho" }, outputs: { cerrar: "cerrar" }, ngContentSelectors: _c0, decls: 1, vars: 1, consts: [[1, "fixed", "inset-0", "z-50", "flex", "items-end", "justify-center", "p-0", "sm:items-center", "sm:p-6"], ["type", "button", "aria-label", "Cerrar", 1, "absolute", "inset-0", "bg-ink-950/45", "backdrop-blur-[2px]", "animate-fade-in", 3, "click"], ["role", "dialog", "aria-modal", "true", 1, "relative", "z-10", "max-h-[92vh]", "w-full", "overflow-y-auto", "rounded-t-2xl", "bg-white", "shadow-2xl", "animate-scale-in", "sm:rounded-2xl"], [1, "sticky", "top-0", "z-10", "flex", "items-start", "justify-between", "gap-4", "border-b", "border-ink-100", "bg-white/95", "px-5", "py-4", "backdrop-blur"], [1, "min-w-0"], [1, "font-display", "text-[17px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-0.5", "text-[12px]", "text-ink-500"], ["type", "button", "aria-label", "Cerrar", 1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "text-ink-400", "transition", "hover:bg-ink-100", "hover:text-ink-700", 3, "click"], [1, "px-5", "py-5"]], template: function ModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275projectionDef();
      \u0275\u0275conditionalCreate(0, ModalComponent_Conditional_0_Template, 12, 4, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.abierto ? 0 : -1);
    }
  }, dependencies: [CommonModule], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalComponent, [{
    type: Component,
    args: [{
      selector: "app-modal",
      standalone: true,
      imports: [CommonModule],
      host: { "(document:keydown.escape)": "cerrar.emit()" },
      template: `
    @if (abierto) {
      <div class="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
        <button
          type="button"
          class="absolute inset-0 bg-ink-950/45 backdrop-blur-[2px] animate-fade-in"
          (click)="cerrar.emit()"
          aria-label="Cerrar"
        ></button>

        <div
          class="relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl animate-scale-in sm:rounded-2xl"
          [class]="anchoClase"
          role="dialog"
          aria-modal="true"
        >
          <header class="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ink-100 bg-white/95 px-5 py-4 backdrop-blur">
            <div class="min-w-0">
              <h2 class="font-display text-[17px] font-semibold tracking-tight text-ink-900">
                {{ titulo }}
              </h2>
              @if (subtitulo) {
                <p class="mt-0.5 text-[12px] text-ink-500">{{ subtitulo }}</p>
              }
            </div>
            <button
              type="button"
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
              (click)="cerrar.emit()"
              aria-label="Cerrar"
            >
              \u2715
            </button>
          </header>

          <div class="px-5 py-5">
            <ng-content />
          </div>
        </div>
      </div>
    }
  `
    }]
  }], null, { abierto: [{
    type: Input
  }], titulo: [{
    type: Input
  }], subtitulo: [{
    type: Input
  }], ancho: [{
    type: Input
  }], cerrar: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalComponent, { className: "ModalComponent", filePath: "src/app/shared/ui/modal.component.ts", lineNumber: 53 });
})();

export {
  ModalComponent
};
//# debugId=6bbbc4dd-8f85-5c28-b1e2-1850f89f5843
//# sourceMappingURL=chunk-CHAOUEJU.js.map
