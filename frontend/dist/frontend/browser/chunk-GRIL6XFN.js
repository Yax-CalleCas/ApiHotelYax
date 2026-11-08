import {
  Component,
  Input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-JB7QPBK4.js";

// src/app/shared/ui/empty-state.component.ts
var _c0 = ["*"];
var EmptyStateComponent = class _EmptyStateComponent {
  titulo = "Sin datos";
  mensaje = "";
  icono = "\u{1F4CB}";
  static \u0275fac = function EmptyStateComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmptyStateComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmptyStateComponent, selectors: [["app-empty-state"]], inputs: { titulo: "titulo", mensaje: "mensaje", icono: "icono" }, ngContentSelectors: _c0, decls: 9, vars: 3, consts: [[1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border", "border-dashed", "border-ink-200", "bg-white", "px-6", "py-14", "text-center"], [1, "text-3xl"], [1, "mt-3", "font-display", "text-[16px]", "font-semibold", "text-ink-900"], [1, "mt-1.5", "max-w-md", "text-[13px]", "leading-relaxed", "text-ink-500"], [1, "mt-4"]], template: function EmptyStateComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275projectionDef();
      \u0275\u0275domElementStart(0, "div", 0)(1, "span", 1);
      \u0275\u0275text(2);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "h3", 2);
      \u0275\u0275text(4);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "p", 3);
      \u0275\u0275text(6);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "div", 4);
      \u0275\u0275projection(8);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.icono);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.titulo);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.mensaje);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmptyStateComponent, [{
    type: Component,
    args: [{
      selector: "app-empty-state",
      standalone: true,
      template: `
    <div class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-14 text-center">
      <span class="text-3xl">{{ icono }}</span>
      <h3 class="mt-3 font-display text-[16px] font-semibold text-ink-900">{{ titulo }}</h3>
      <p class="mt-1.5 max-w-md text-[13px] leading-relaxed text-ink-500">{{ mensaje }}</p>
      <div class="mt-4"><ng-content /></div>
    </div>
  `
    }]
  }], null, { titulo: [{
    type: Input
  }], mensaje: [{
    type: Input
  }], icono: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmptyStateComponent, { className: "EmptyStateComponent", filePath: "src/app/shared/ui/empty-state.component.ts", lineNumber: 16 });
})();

export {
  EmptyStateComponent
};
//# debugId=13f90480-f7a8-5dfb-bcc4-a0d60728390c
//# sourceMappingURL=chunk-GRIL6XFN.js.map
