import {
  ToastHostComponent
} from "./chunk-AU5SZI4C.js";
import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-DJ6P6BD5.js";
import "./chunk-FN6B43VB.js";
import {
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
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-JB7QPBK4.js";

// src/app/layout/shell.component.ts
var _c0 = () => ({ exact: true });
function ShellComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 12);
    \u0275\u0275text(1, " Mis reservas ");
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275text(1, " Panel ");
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_Conditional_21_Conditional_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275listener("click", function ShellComponent_Conditional_21_Conditional_8_Conditional_9_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.menuAbierto.set(false));
    });
    \u0275\u0275text(1, " Panel de operaci\xF3n ");
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_Conditional_21_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "a", 23);
    \u0275\u0275listener("click", function ShellComponent_Conditional_21_Conditional_8_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.menuAbierto.set(false));
    });
    \u0275\u0275text(2, " Mis reservas ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 24);
    \u0275\u0275listener("click", function ShellComponent_Conditional_21_Conditional_8_Template_a_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.menuAbierto.set(false));
    });
    \u0275\u0275text(4, " Buscar por c\xF3digo ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 25);
    \u0275\u0275listener("click", function ShellComponent_Conditional_21_Conditional_8_Template_a_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.menuAbierto.set(false));
    });
    \u0275\u0275text(6, " Notificaciones ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 26);
    \u0275\u0275listener("click", function ShellComponent_Conditional_21_Conditional_8_Template_a_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.menuAbierto.set(false));
    });
    \u0275\u0275text(8, " Mi perfil ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, ShellComponent_Conditional_21_Conditional_8_Conditional_9_Template, 2, 0, "a", 27);
    \u0275\u0275elementStart(10, "button", 28);
    \u0275\u0275listener("click", function ShellComponent_Conditional_21_Conditional_8_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.menuAbierto.set(false);
      return \u0275\u0275resetView(ctx_r1.auth.cerrarSesion());
    });
    \u0275\u0275text(11, " Cerrar sesi\xF3n ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r1.auth.puedeOperar() || ctx_r1.auth.esHousekeeping() ? 9 : -1);
  }
}
function ShellComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 18)(1, "span", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 20);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "rol");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 21);
    \u0275\u0275listener("click", function ShellComponent_Conditional_21_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuAbierto.set(!ctx_r1.menuAbierto()));
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, ShellComponent_Conditional_21_Conditional_8_Template, 12, 1, "div", 22);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.auth.usuario()?.nombre, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, ctx_r1.auth.roles()[0]), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.auth.iniciales(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.menuAbierto() ? 8 : -1);
  }
}
function ShellComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 30);
    \u0275\u0275text(1, "Iniciar sesi\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 31);
    \u0275\u0275text(3, "Registrarse");
    \u0275\u0275elementEnd();
  }
}
var ShellComponent = class _ShellComponent {
  auth = inject(AuthService);
  menuAbierto = signal(
    false,
    ...ngDevMode ? [{ debugName: "menuAbierto" }] : (
      /* istanbul ignore next */
      []
    )
  );
  anio = (/* @__PURE__ */ new Date()).getFullYear();
  static \u0275fac = function ShellComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ShellComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShellComponent, selectors: [["app-shell"]], decls: 32, vars: 6, consts: [[1, "flex", "min-h-screen", "flex-col", "bg-ink-50"], [1, "sticky", "top-0", "z-40", "border-b", "border-ink-200/70", "bg-white/85", "backdrop-blur-xl"], [1, "container-page", "flex", "h-16", "items-center", "justify-between", "gap-4"], ["routerLink", "/", 1, "flex", "items-center", "gap-2.5"], [1, "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-xl", "bg-gradient-to-br", "from-brand-500", "to-brand-800", "text-white"], [1, "leading-none"], [1, "block", "font-display", "text-[15px]", "font-semibold", "text-ink-900"], [1, "mt-0.5", "block", "text-[9px]", "font-bold", "uppercase", "tracking-[0.2em]", "text-brand-600"], [1, "hidden", "items-center", "gap-1", "md:flex"], ["routerLink", "/", "routerLinkActive", "text-brand-800 bg-brand-50", 1, "rounded-lg", "px-3", "py-2", "text-[13px]", "font-medium", "text-ink-600", "transition", "hover:bg-ink-50", 3, "routerLinkActiveOptions"], ["routerLink", "/", "fragment", "sedes", 1, "rounded-lg", "px-3", "py-2", "text-[13px]", "font-medium", "text-ink-600", "transition", "hover:bg-ink-50"], ["routerLink", "/", "fragment", "habitaciones", 1, "rounded-lg", "px-3", "py-2", "text-[13px]", "font-medium", "text-ink-600", "transition", "hover:bg-ink-50"], ["routerLink", "/reservas", "routerLinkActive", "text-brand-800 bg-brand-50", 1, "rounded-lg", "px-3", "py-2", "text-[13px]", "font-medium", "text-ink-600", "transition", "hover:bg-ink-50"], ["routerLink", "/admin", 1, "rounded-lg", "px-3", "py-2", "text-[13px]", "font-medium", "text-brand-700", "transition", "hover:bg-brand-50"], [1, "flex", "items-center", "gap-2"], [1, "flex-1"], [1, "border-t", "border-ink-200/70", "bg-white"], [1, "container-page", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "py-6", "text-[11px]", "text-ink-400"], [1, "hidden", "text-right", "sm:block"], [1, "block", "max-w-40", "truncate", "text-[12px]", "font-semibold", "text-ink-900"], [1, "block", "text-[9px]", "font-bold", "uppercase", "tracking-wider", "text-brand-700"], ["type", "button", 1, "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-full", "bg-brand-100", "text-[12px]", "font-bold", "text-brand-900", 3, "click"], [1, "absolute", "right-4", "top-16", "z-50", "w-56", "overflow-hidden", "rounded-xl", "border", "border-ink-200", "bg-white", "shadow-xl"], ["routerLink", "/reservas", 1, "block", "px-4", "py-2.5", "text-[12px]", "text-ink-700", "hover:bg-ink-50", 3, "click"], ["routerLink", "/buscar-reserva", 1, "block", "px-4", "py-2.5", "text-[12px]", "text-ink-700", "hover:bg-ink-50", 3, "click"], ["routerLink", "/notificaciones", 1, "block", "px-4", "py-2.5", "text-[12px]", "text-ink-700", "hover:bg-ink-50", 3, "click"], ["routerLink", "/perfil", 1, "block", "px-4", "py-2.5", "text-[12px]", "text-ink-700", "hover:bg-ink-50", 3, "click"], ["routerLink", "/admin", 1, "block", "px-4", "py-2.5", "text-[12px]", "text-ink-700", "hover:bg-ink-50"], ["type", "button", 1, "block", "w-full", "px-4", "py-2.5", "text-left", "text-[12px]", "text-danger-700", "hover:bg-danger-50", 3, "click"], ["routerLink", "/admin", 1, "block", "px-4", "py-2.5", "text-[12px]", "text-ink-700", "hover:bg-ink-50", 3, "click"], ["routerLink", "/auth/login", 1, "btn-ghost", "btn-sm"], ["routerLink", "/auth/registro", 1, "btn-primary", "btn-sm"]], template: function ShellComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "a", 3)(4, "span", 4);
      \u0275\u0275text(5, " \u{1F3E8} ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span", 5)(7, "span", 6);
      \u0275\u0275text(8, "Hotel PMS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "span", 7);
      \u0275\u0275text(10, " Piura \xB7 Per\xFA ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "nav", 8)(12, "a", 9);
      \u0275\u0275text(13, " Inicio ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "a", 10);
      \u0275\u0275text(15, " Sedes ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "a", 11);
      \u0275\u0275text(17, " Habitaciones ");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(18, ShellComponent_Conditional_18_Template, 2, 0, "a", 12);
      \u0275\u0275conditionalCreate(19, ShellComponent_Conditional_19_Template, 2, 0, "a", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "div", 14);
      \u0275\u0275conditionalCreate(21, ShellComponent_Conditional_21_Template, 9, 6)(22, ShellComponent_Conditional_22_Template, 4, 0);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "main", 15);
      \u0275\u0275element(24, "router-outlet");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "footer", 16)(26, "div", 17)(27, "span");
      \u0275\u0275text(28);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span");
      \u0275\u0275text(30, "Sistema de gesti\xF3n hotelera multi-sede");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(31, "app-toast-host");
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(5, _c0));
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.auth.autenticado() ? 18 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.auth.puedeOperar() || ctx.auth.esHousekeeping() ? 19 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.auth.autenticado() ? 21 : 22);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("\xA9 ", ctx.anio, " Hotel PMS \xB7 Piura, Trujillo y Lima");
    }
  }, dependencies: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, ToastHostComponent, RolPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShellComponent, [{
    type: Component,
    args: [{
      selector: "app-shell",
      standalone: true,
      imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, ToastHostComponent, RolPipe],
      template: `
    <div class="flex min-h-screen flex-col bg-ink-50">
      <header class="sticky top-0 z-40 border-b border-ink-200/70 bg-white/85 backdrop-blur-xl">
        <div class="container-page flex h-16 items-center justify-between gap-4">
          <a routerLink="/" class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white">
              \u{1F3E8}
            </span>
            <span class="leading-none">
              <span class="block font-display text-[15px] font-semibold text-ink-900">Hotel PMS</span>
              <span class="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.2em] text-brand-600">
                Piura \xB7 Per\xFA
              </span>
            </span>
          </a>

          <nav class="hidden items-center gap-1 md:flex">
            <a routerLink="/" routerLinkActive="text-brand-800 bg-brand-50" [routerLinkActiveOptions]="{ exact: true }"
               class="rounded-lg px-3 py-2 text-[13px] font-medium text-ink-600 transition hover:bg-ink-50">
              Inicio
            </a>
            <a routerLink="/" fragment="sedes"
               class="rounded-lg px-3 py-2 text-[13px] font-medium text-ink-600 transition hover:bg-ink-50">
              Sedes
            </a>
            <a routerLink="/" fragment="habitaciones"
               class="rounded-lg px-3 py-2 text-[13px] font-medium text-ink-600 transition hover:bg-ink-50">
              Habitaciones
            </a>
            @if (auth.autenticado()) {
              <a routerLink="/reservas" routerLinkActive="text-brand-800 bg-brand-50"
                 class="rounded-lg px-3 py-2 text-[13px] font-medium text-ink-600 transition hover:bg-ink-50">
                Mis reservas
              </a>
            }
            @if (auth.puedeOperar() || auth.esHousekeeping()) {
              <a routerLink="/admin" class="rounded-lg px-3 py-2 text-[13px] font-medium text-brand-700 transition hover:bg-brand-50">
                Panel
              </a>
            }
          </nav>

          <div class="flex items-center gap-2">
            @if (auth.autenticado()) {
              <span class="hidden text-right sm:block">
                <span class="block max-w-40 truncate text-[12px] font-semibold text-ink-900">
                  {{ auth.usuario()?.nombre }}
                </span>
                <span class="block text-[9px] font-bold uppercase tracking-wider text-brand-700">
                  {{ auth.roles()[0] | rol }}
                </span>
              </span>

              <button
                type="button"
                class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-[12px] font-bold text-brand-900"
                (click)="menuAbierto.set(!menuAbierto())"
              >
                {{ auth.iniciales() }}
              </button>

              @if (menuAbierto()) {
                <div class="absolute right-4 top-16 z-50 w-56 overflow-hidden rounded-xl border border-ink-200 bg-white shadow-xl">
                  <a routerLink="/reservas" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                    Mis reservas
                  </a>
                  <a routerLink="/buscar-reserva" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                    Buscar por c\xF3digo
                  </a>
                  <a routerLink="/notificaciones" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                    Notificaciones
                  </a>
                  <a routerLink="/perfil" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                    Mi perfil
                  </a>
                  @if (auth.puedeOperar() || auth.esHousekeeping()) {
                    <a routerLink="/admin" class="block px-4 py-2.5 text-[12px] text-ink-700 hover:bg-ink-50" (click)="menuAbierto.set(false)">
                      Panel de operaci\xF3n
                    </a>
                  }
                  <button
                    type="button"
                    class="block w-full px-4 py-2.5 text-left text-[12px] text-danger-700 hover:bg-danger-50"
                    (click)="menuAbierto.set(false); auth.cerrarSesion()"
                  >
                    Cerrar sesi\xF3n
                  </button>
                </div>
              }
            } @else {
              <a routerLink="/auth/login" class="btn-ghost btn-sm">Iniciar sesi\xF3n</a>
              <a routerLink="/auth/registro" class="btn-primary btn-sm">Registrarse</a>
            }
          </div>
        </div>
      </header>

      <main class="flex-1">
        <router-outlet />
      </main>

      <footer class="border-t border-ink-200/70 bg-white">
        <div class="container-page flex flex-wrap items-center justify-between gap-3 py-6 text-[11px] text-ink-400">
          <span>\xA9 {{ anio }} Hotel PMS \xB7 Piura, Trujillo y Lima</span>
          <span>Sistema de gesti\xF3n hotelera multi-sede</span>
        </div>
      </footer>
    </div>

    <app-toast-host />
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShellComponent, { className: "ShellComponent", filePath: "src/app/layout/shell.component.ts", lineNumber: 125 });
})();
export {
  ShellComponent
};
//# debugId=59cfd9a8-6e45-5e2a-9677-65c9bc4b9638
//# sourceMappingURL=chunk-J5AH4JSM.js.map
