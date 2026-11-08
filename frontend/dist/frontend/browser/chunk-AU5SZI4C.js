import {
  NotificationService
} from "./chunk-FN6B43VB.js";
import {
  CommonModule,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-JB7QPBK4.js";

// src/app/shared/ui/toast-host.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ToastHostComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 2)(1, "span", 3);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "p", 4);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "button", 5);
    \u0275\u0275domListener("click", function ToastHostComponent_For_2_Template_button_click_5_listener() {
      const toast_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.notify.cerrar(toast_r2.id));
    });
    \u0275\u0275text(6, " \u2715 ");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const toast_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.clase(toast_r2.tipo));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.icono(toast_r2.tipo));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(toast_r2.mensaje);
  }
}
var ToastHostComponent = class _ToastHostComponent {
  notify = inject(NotificationService);
  clase(tipo) {
    switch (tipo) {
      case "exito":
        return "border-emerald-200 bg-emerald-50 text-emerald-900";
      case "error":
        return "border-red-200 bg-red-50 text-red-900";
      default:
        return "border-sky-200 bg-sky-50 text-sky-900";
    }
  }
  icono(tipo) {
    switch (tipo) {
      case "exito":
        return "\u2713";
      case "error":
        return "\u2715";
      default:
        return "\u2139";
    }
  }
  static \u0275fac = function ToastHostComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastHostComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToastHostComponent, selectors: [["app-toast-host"]], decls: 3, vars: 0, consts: [[1, "pointer-events-none", "fixed", "bottom-5", "right-5", "z-[100]", "flex", "w-[min(92vw,380px)]", "flex-col", "gap-2"], [1, "pointer-events-auto", "flex", "items-start", "gap-3", "rounded-xl", "border", "px-4", "py-3", "shadow-lg", "animate-fade-in", 3, "class"], [1, "pointer-events-auto", "flex", "items-start", "gap-3", "rounded-xl", "border", "px-4", "py-3", "shadow-lg", "animate-fade-in"], [1, "mt-0.5", "text-base"], [1, "min-w-0", "flex-1", "text-[13px]", "leading-snug"], ["type", "button", "aria-label", "Cerrar", 1, "shrink-0", "text-xs", "opacity-60", "transition", "hover:opacity-100", 3, "click"]], template: function ToastHostComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275repeaterCreate(1, ToastHostComponent_For_2_Template, 7, 4, "div", 1, _forTrack0);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.notify.toasts());
    }
  }, dependencies: [CommonModule], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastHostComponent, [{
    type: Component,
    args: [{
      selector: "app-toast-host",
      standalone: true,
      imports: [CommonModule],
      template: `
    <div class="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[min(92vw,380px)] flex-col gap-2">
      @for (toast of notify.toasts(); track toast.id) {
        <div
          class="pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg animate-fade-in"
          [class]="clase(toast.tipo)"
        >
          <span class="mt-0.5 text-base">{{ icono(toast.tipo) }}</span>
          <p class="min-w-0 flex-1 text-[13px] leading-snug">{{ toast.mensaje }}</p>
          <button
            type="button"
            class="shrink-0 text-xs opacity-60 transition hover:opacity-100"
            (click)="notify.cerrar(toast.id)"
            aria-label="Cerrar"
          >
            \u2715
          </button>
        </div>
      }
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToastHostComponent, { className: "ToastHostComponent", filePath: "src/app/shared/ui/toast-host.component.ts", lineNumber: 32 });
})();

export {
  ToastHostComponent
};
//# debugId=7c154b19-6571-53cc-99b3-df203d56cf52
//# sourceMappingURL=chunk-AU5SZI4C.js.map
