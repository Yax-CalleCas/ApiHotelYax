import {
  ToastHostComponent
} from "./chunk-AU5SZI4C.js";
import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
  OperacionesService
} from "./chunk-NS3O5NHL.js";
import {
  NavigationEnd,
  Router,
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
  DestroyRef,
  RuntimeError,
  __spreadValues,
  assertInInjectionContext,
  assertNotInReactiveContext,
  computed,
  filter,
  inject,
  map,
  setClassMetadata,
  signal,
  startWith,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-JB7QPBK4.js";

// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
/**
 * @license Angular v22.2.4
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
function toSignal(source, options) {
  typeof ngDevMode !== "undefined" && ngDevMode && assertNotInReactiveContext(toSignal, "Invoking `toSignal` causes new subscriptions every time. Consider moving `toSignal` outside of the reactive context and read the signal value where needed.");
  const requiresCleanup = !options?.manualCleanup;
  if (ngDevMode && requiresCleanup && !options?.injector) {
    assertInInjectionContext(toSignal);
  }
  const cleanupRef = requiresCleanup ? options?.injector?.get(DestroyRef) ?? inject(DestroyRef) : null;
  const equal = makeToSignalEqual(options?.equal);
  let state;
  if (options?.requireSync) {
    state = signal({
      kind: 0
    }, __spreadValues({
      equal
    }, ngDevMode ? createDebugNameObject(options?.debugName, "state") : void 0));
  } else {
    state = signal({
      kind: 1,
      value: options?.initialValue
    }, __spreadValues({
      equal
    }, ngDevMode ? createDebugNameObject(options?.debugName, "state") : void 0));
  }
  let destroyUnregisterFn;
  const sub = source.subscribe({
    next: (value) => state.set({
      kind: 1,
      value
    }),
    error: (error) => {
      state.set({
        kind: 2,
        error
      });
      destroyUnregisterFn?.();
    },
    complete: () => {
      destroyUnregisterFn?.();
    }
  });
  if (options?.requireSync && state().kind === 0) {
    throw new RuntimeError(601, (typeof ngDevMode === "undefined" || ngDevMode) && "`toSignal()` called with `requireSync` but `Observable` did not emit synchronously.");
  }
  destroyUnregisterFn = cleanupRef?.onDestroy(sub.unsubscribe.bind(sub));
  return computed(() => {
    const current = state();
    switch (current.kind) {
      case 1:
        return current.value;
      case 2:
        throw current.error;
      case 0:
        throw new RuntimeError(601, (typeof ngDevMode === "undefined" || ngDevMode) && "`toSignal()` called with `requireSync` but `Observable` did not emit synchronously.");
    }
  }, __spreadValues({
    equal: options?.equal
  }, ngDevMode ? createDebugNameObject(options?.debugName, "source") : void 0));
}
function makeToSignalEqual(userEquality = Object.is) {
  return (a, b) => a.kind === 1 && b.kind === 1 && userEquality(a.value, b.value);
}
function createDebugNameObject(toSignalDebugName, internalSignalDebugName) {
  return {
    debugName: `toSignal${toSignalDebugName ? "#" + toSignalDebugName : ""}.${internalSignalDebugName}`
  };
}

// src/app/layout/admin-layout.component.ts
var _c0 = (a0) => ({ exact: a0 });
var _forTrack0 = ($index, $item) => $item.ruta;
var _forTrack1 = ($index, $item) => $item.id;
function AdminLayoutComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function AdminLayoutComponent_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuAbierto.set(false));
    });
    \u0275\u0275elementEnd();
  }
}
function AdminLayoutComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 41);
    \u0275\u0275listener("click", function AdminLayoutComponent_For_15_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuAbierto.set(false));
    });
    \u0275\u0275elementStart(1, "span", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 43)(4, "span", 44);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 45);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const e_r4 = ctx.$implicit;
    \u0275\u0275property("routerLink", e_r4.ruta)("routerLinkActiveOptions", \u0275\u0275pureFunction1(5, _c0, e_r4.ruta === "/admin"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", e_r4.icono, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(e_r4.etiqueta);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r4.descripcion);
  }
}
function AdminLayoutComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.noLeidas() > 9 ? "9+" : ctx_r1.noLeidas(), " ");
  }
}
function AdminLayoutComponent_Conditional_47_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47);
    \u0275\u0275text(1, "Sin notificaciones");
    \u0275\u0275elementEnd();
  }
}
function AdminLayoutComponent_Conditional_47_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 50)(1, "p", 51);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 52);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r5 = ctx.$implicit;
    \u0275\u0275classProp("bg-brand-50/50", !n_r5.leida);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r5.titulo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r5.mensaje);
  }
}
function AdminLayoutComponent_Conditional_47_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 48);
    \u0275\u0275repeaterCreate(1, AdminLayoutComponent_Conditional_47_Conditional_4_For_2_Template, 5, 4, "li", 49, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.notificaciones());
  }
}
function AdminLayoutComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 46);
    \u0275\u0275text(2, " Notificaciones ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AdminLayoutComponent_Conditional_47_Conditional_3_Template, 2, 0, "p", 47)(4, AdminLayoutComponent_Conditional_47_Conditional_4_Template, 3, 0, "ul", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.notificaciones().length === 0 ? 3 : 4);
  }
}
var AdminLayoutComponent = class _AdminLayoutComponent {
  auth = inject(AuthService);
  operaciones = inject(OperacionesService);
  router = inject(Router);
  menuAbierto = signal(
    false,
    ...ngDevMode ? [{ debugName: "menuAbierto" }] : (
      /* istanbul ignore next */
      []
    )
  );
  mostrarNotifs = signal(
    false,
    ...ngDevMode ? [{ debugName: "mostrarNotifs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  notificaciones = signal(
    [],
    ...ngDevMode ? [{ debugName: "notificaciones" }] : (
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
  anio = (/* @__PURE__ */ new Date()).getFullYear();
  todos = [
    { ruta: "/admin", etiqueta: "Dashboard", icono: "\u{1F4CA}", descripcion: "M\xE9tricas del negocio" },
    { ruta: "/admin/habitaciones", etiqueta: "Habitaciones", icono: "\u{1F6CF}", descripcion: "Tablero e inventario" },
    { ruta: "/admin/estructura", etiqueta: "Estructura", icono: "\u{1F3E2}", descripcion: "Pisos y categor\xEDas", roles: ["ADMIN"] },
    { ruta: "/admin/tarifas", etiqueta: "Tarifas", icono: "\u{1F4B0}", descripcion: "Temporadas y precios", roles: ["ADMIN", "GERENTE"] },
    { ruta: "/admin/reservas", etiqueta: "Reservas", icono: "\u{1F4C5}", descripcion: "Llegadas y salidas" },
    { ruta: "/admin/pagos", etiqueta: "Pagos", icono: "\u{1F4B3}", descripcion: "Conciliaci\xF3n", roles: ["ADMIN", "GERENTE", "RECEPCIONISTA"] },
    { ruta: "/admin/tareas", etiqueta: "Housekeeping", icono: "\u{1F9F9}", descripcion: "Limpieza y verificaci\xF3n" },
    { ruta: "/admin/reportes", etiqueta: "Reportes", icono: "\u{1F4C8}", descripcion: "Ocupaci\xF3n, ADR, RevPAR", roles: ["ADMIN", "GERENTE"] },
    { ruta: "/admin/usuarios", etiqueta: "Usuarios", icono: "\u{1F465}", descripcion: "Roles y accesos", roles: ["ADMIN"] }
  ];
  enlacesVisibles = computed(
    () => this.todos.filter((e) => !e.roles || e.roles.some((r) => this.auth.roles().includes(r))),
    ...ngDevMode ? [{ debugName: "enlacesVisibles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  urlActual = toSignal(this.router.events.pipe(filter((e) => e instanceof NavigationEnd), map((e) => e.urlAfterRedirects), startWith(this.router.url)), { initialValue: this.router.url });
  tituloPagina = computed(
    () => {
      const url = this.urlActual().split("?")[0];
      if (url === "/admin" || url === "/admin/")
        return "Dashboard general";
      const enlace = this.todos.find((e) => e.ruta !== "/admin" && url.startsWith(e.ruta));
      return enlace?.etiqueta ?? "Gesti\xF3n";
    },
    ...ngDevMode ? [{ debugName: "tituloPagina" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    this.cargarNotificaciones();
    setInterval(() => this.cargarNotificaciones(), 3e4);
  }
  cargarNotificaciones() {
    this.operaciones.notificaciones().subscribe({
      next: (n) => this.notificaciones.set(n),
      error: () => {
      }
    });
    this.operaciones.noLeidas().subscribe({
      next: (r) => this.noLeidas.set(r.cantidad),
      error: () => {
      }
    });
  }
  static \u0275fac = function AdminLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminLayoutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminLayoutComponent, selectors: [["app-admin-layout"]], hostBindings: function AdminLayoutComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown.escape", function AdminLayoutComponent_keydown_escape_HostBindingHandler() {
        return ctx.menuAbierto.set(false);
      }, \u0275\u0275resolveDocument);
    }
  }, decls: 67, vars: 14, consts: [[1, "min-h-screen", "bg-ink-50", "lg:flex"], ["type", "button", "aria-label", "Cerrar men\xFA", 1, "fixed", "inset-0", "z-40", "bg-ink-950/50", "lg:hidden"], [1, "fixed", "inset-y-0", "left-0", "z-50", "flex", "w-[268px]", "flex-col", "border-r", "border-white/5", "bg-ink-950", "text-white", "transition-transform", "duration-300", "lg:translate-x-0"], [1, "flex", "h-[68px]", "items-center", "gap-3", "border-b", "border-white/[0.07]", "px-5"], [1, "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-[11px]", "bg-gradient-to-br", "from-brand-500", "to-brand-800", "text-lg", "ring-1", "ring-inset", "ring-white/20"], [1, "leading-none"], [1, "font-display", "text-[15px]", "font-semibold"], [1, "mt-1", "text-[10px]", "font-bold", "uppercase", "tracking-[0.22em]", "text-brand-400"], [1, "flex-1", "space-y-1", "overflow-y-auto", "px-3", "py-4"], [1, "px-3", "pb-2", "text-[10px]", "font-bold", "uppercase", "tracking-[0.16em]", "text-ink-500"], ["routerLinkActive", "bg-white/[0.08] text-white", 1, "group", "flex", "items-start", "gap-3", "rounded-xl", "px-3", "py-2.5", "text-ink-400", "transition", "hover:bg-white/[0.05]", "hover:text-white", 3, "routerLink", "routerLinkActiveOptions"], [1, "border-t", "border-white/[0.07]", "p-3"], ["routerLink", "/", 1, "flex", "items-center", "gap-2.5", "rounded-xl", "px-3", "py-2.5", "text-[12px]", "text-ink-400", "transition", "hover:bg-white/[0.05]", "hover:text-white"], [1, "mt-2", "flex", "items-center", "gap-2", "rounded-xl", "bg-white/[0.04]", "px-3", "py-2.5"], [1, "relative", "flex", "h-2", "w-2"], [1, "absolute", "inline-flex", "h-full", "w-full", "rounded-full", "bg-brand-400", "opacity-75", "animate-ping"], [1, "relative", "inline-flex", "h-2", "w-2", "rounded-full", "bg-brand-500"], [1, "text-[11px]", "text-ink-400"], [1, "flex", "min-w-0", "flex-1", "flex-col", "lg:pl-[268px]"], [1, "sticky", "top-0", "z-30", "flex", "h-[68px]", "items-center", "justify-between", "gap-3", "border-b", "border-ink-200/70", "bg-white/80", "px-4", "backdrop-blur-xl", "sm:px-6"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["type", "button", "aria-label", "Abrir men\xFA", 1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-xl", "text-ink-600", "transition", "hover:bg-ink-100", "lg:hidden", 3, "click"], [1, "min-w-0"], [1, "flex", "items-center", "gap-2", "text-[11px]", "text-ink-400"], [1, "truncate", "text-brand-700"], [1, "truncate", "font-display", "text-[15px]", "font-semibold", "text-ink-900"], [1, "flex", "shrink-0", "items-center", "gap-2"], ["routerLink", "/", 1, "btn-ghost", "btn-sm", "hidden", "sm:inline-flex"], [1, "relative"], ["type", "button", "aria-label", "Notificaciones", 1, "relative", "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-xl", "text-ink-500", "transition", "hover:bg-ink-100", 3, "click"], [1, "absolute", "-right-0.5", "-top-0.5", "flex", "h-4", "min-w-4", "items-center", "justify-center", "rounded-full", "bg-danger-600", "px-1", "text-[9px]", "font-bold", "text-white"], [1, "absolute", "right-0", "top-11", "z-50", "w-80", "overflow-hidden", "rounded-xl", "border", "border-ink-200", "bg-white", "shadow-xl"], [1, "hidden", "text-right", "sm:block"], [1, "block", "max-w-40", "truncate", "text-[12px]", "font-semibold", "text-ink-900"], [1, "block", "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-brand-700"], ["routerLink", "/perfil", 1, "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-full", "bg-gradient-to-br", "from-brand-100", "to-brand-200", "text-[12px]", "font-bold", "text-brand-900"], ["type", "button", "aria-label", "Cerrar sesi\xF3n", 1, "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-xl", "text-ink-500", "transition", "hover:bg-danger-50", "hover:text-danger-700", 3, "click"], [1, "flex-1", "px-4", "py-6", "sm:px-6", "sm:py-8"], [1, "border-t", "border-ink-200/70", "bg-white", "px-6", "py-4", "text-[11px]", "text-ink-400"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], ["type", "button", "aria-label", "Cerrar men\xFA", 1, "fixed", "inset-0", "z-40", "bg-ink-950/50", "lg:hidden", 3, "click"], ["routerLinkActive", "bg-white/[0.08] text-white", 1, "group", "flex", "items-start", "gap-3", "rounded-xl", "px-3", "py-2.5", "text-ink-400", "transition", "hover:bg-white/[0.05]", "hover:text-white", 3, "click", "routerLink", "routerLinkActiveOptions"], [1, "mt-0.5", "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-white/[0.04]", "text-sm"], [1, "min-w-0", "flex-1"], [1, "block", "text-[13px]", "font-semibold", "leading-tight"], [1, "mt-1", "block", "truncate", "text-[11px]", "leading-tight", "text-ink-500"], [1, "border-b", "border-ink-100", "px-4", "py-2.5", "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-ink-500"], [1, "px-4", "py-6", "text-center", "text-[12px]", "text-ink-400"], [1, "max-h-80", "divide-y", "divide-ink-100", "overflow-y-auto"], [1, "px-4", "py-3", 3, "bg-brand-50/50"], [1, "px-4", "py-3"], [1, "text-[12px]", "font-semibold", "text-ink-900"], [1, "mt-0.5", "text-[11px]", "text-ink-500"]], template: function AdminLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, AdminLayoutComponent_Conditional_1_Template, 1, 0, "button", 1);
      \u0275\u0275elementStart(2, "aside", 2)(3, "div", 3)(4, "span", 4);
      \u0275\u0275text(5, " \u{1F3E8} ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 5)(7, "p", 6);
      \u0275\u0275text(8, "Hotel PMS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "p", 7);
      \u0275\u0275text(10, "Administraci\xF3n");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "nav", 8)(12, "p", 9);
      \u0275\u0275text(13, "Operaci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(14, AdminLayoutComponent_For_15_Template, 8, 7, "a", 10, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 11)(17, "a", 12);
      \u0275\u0275text(18, " \u2190 Volver al sitio p\xFAblico ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 13)(20, "span", 14);
      \u0275\u0275element(21, "span", 15)(22, "span", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "span", 17);
      \u0275\u0275text(24, "Sistema operativo");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(25, "div", 18)(26, "header", 19)(27, "div", 20)(28, "button", 21);
      \u0275\u0275listener("click", function AdminLayoutComponent_Template_button_click_28_listener() {
        return ctx.menuAbierto.set(!ctx.menuAbierto());
      });
      \u0275\u0275text(29, " \u2630 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "div", 22)(31, "div", 23)(32, "span");
      \u0275\u0275text(33, "Administraci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "span");
      \u0275\u0275text(35, "\u203A");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "span", 24);
      \u0275\u0275text(37);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "p", 25);
      \u0275\u0275text(39);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(40, "div", 26)(41, "a", 27);
      \u0275\u0275text(42, "Ver tienda");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "div", 28)(44, "button", 29);
      \u0275\u0275listener("click", function AdminLayoutComponent_Template_button_click_44_listener() {
        return ctx.mostrarNotifs.set(!ctx.mostrarNotifs());
      });
      \u0275\u0275text(45, " \u{1F514} ");
      \u0275\u0275conditionalCreate(46, AdminLayoutComponent_Conditional_46_Template, 2, 1, "span", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(47, AdminLayoutComponent_Conditional_47_Template, 5, 1, "div", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "div", 32)(49, "span", 33);
      \u0275\u0275text(50);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "span", 34);
      \u0275\u0275text(52);
      \u0275\u0275pipe(53, "rol");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(54, "a", 35);
      \u0275\u0275text(55);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "button", 36);
      \u0275\u0275listener("click", function AdminLayoutComponent_Template_button_click_56_listener() {
        return ctx.auth.cerrarSesion();
      });
      \u0275\u0275text(57, " \u23FB ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(58, "main", 37);
      \u0275\u0275element(59, "router-outlet");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "footer", 38)(61, "div", 39)(62, "span");
      \u0275\u0275text(63, "Hotel PMS \xB7 Consola de administraci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "span");
      \u0275\u0275text(65);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275element(66, "app-toast-host");
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.menuAbierto() ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275classProp("-translate-x-full", !ctx.menuAbierto());
      \u0275\u0275advance(12);
      \u0275\u0275repeater(ctx.enlacesVisibles());
      \u0275\u0275advance(23);
      \u0275\u0275textInterpolate(ctx.tituloPagina());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.tituloPagina());
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.noLeidas() > 0 ? 46 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.mostrarNotifs() ? 47 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.auth.usuario()?.nombre, " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(53, 12, ctx.auth.roles()[0]), " ");
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-label", "Perfil de " + (ctx.auth.usuario()?.nombre ?? ""));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.auth.iniciales(), " ");
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate1("Piura, Per\xFA \xB7 ", ctx.anio);
    }
  }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, ToastHostComponent, RolPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminLayoutComponent, [{
    type: Component,
    args: [{
      selector: "app-admin-layout",
      standalone: true,
      imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, ToastHostComponent, RolPipe],
      host: { "(document:keydown.escape)": "menuAbierto.set(false)" },
      template: `
    <div class="min-h-screen bg-ink-50 lg:flex">
      @if (menuAbierto()) {
        <button
          type="button"
          class="fixed inset-0 z-40 bg-ink-950/50 lg:hidden"
          (click)="menuAbierto.set(false)"
          aria-label="Cerrar men\xFA"
        ></button>
      }

      <aside
        class="fixed inset-y-0 left-0 z-50 flex w-[268px] flex-col border-r border-white/5 bg-ink-950 text-white transition-transform duration-300 lg:translate-x-0"
        [class.-translate-x-full]="!menuAbierto()"
      >
        <div class="flex h-[68px] items-center gap-3 border-b border-white/[0.07] px-5">
          <span class="flex h-9 w-9 items-center justify-center rounded-[11px] bg-gradient-to-br from-brand-500 to-brand-800 text-lg ring-1 ring-inset ring-white/20">
            \u{1F3E8}
          </span>
          <div class="leading-none">
            <p class="font-display text-[15px] font-semibold">Hotel PMS</p>
            <p class="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-400">Administraci\xF3n</p>
          </div>
        </div>

        <nav class="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p class="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">Operaci\xF3n</p>

          @for (e of enlacesVisibles(); track e.ruta) {
            <a
              [routerLink]="e.ruta"
              routerLinkActive="bg-white/[0.08] text-white"
              [routerLinkActiveOptions]="{ exact: e.ruta === '/admin' }"
              class="group flex items-start gap-3 rounded-xl px-3 py-2.5 text-ink-400 transition hover:bg-white/[0.05] hover:text-white"
              (click)="menuAbierto.set(false)"
            >
              <span class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-sm">
                {{ e.icono }}
              </span>
              <span class="min-w-0 flex-1">
                <span class="block text-[13px] font-semibold leading-tight">{{ e.etiqueta }}</span>
                <span class="mt-1 block truncate text-[11px] leading-tight text-ink-500">{{ e.descripcion }}</span>
              </span>
            </a>
          }
        </nav>

        <div class="border-t border-white/[0.07] p-3">
          <a routerLink="/" class="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[12px] text-ink-400 transition hover:bg-white/[0.05] hover:text-white">
            \u2190 Volver al sitio p\xFAblico
          </a>
          <div class="mt-2 flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2.5">
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75 animate-ping"></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-brand-500"></span>
            </span>
            <span class="text-[11px] text-ink-400">Sistema operativo</span>
          </div>
        </div>
      </aside>

      <div class="flex min-w-0 flex-1 flex-col lg:pl-[268px]">
        <header class="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-3 border-b border-ink-200/70 bg-white/80 px-4 backdrop-blur-xl sm:px-6">
          <div class="flex min-w-0 items-center gap-3">
            <button
              type="button"
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-600 transition hover:bg-ink-100 lg:hidden"
              (click)="menuAbierto.set(!menuAbierto())"
              aria-label="Abrir men\xFA"
            >
              \u2630
            </button>

            <div class="min-w-0">
              <div class="flex items-center gap-2 text-[11px] text-ink-400">
                <span>Administraci\xF3n</span>
                <span>\u203A</span>
                <span class="truncate text-brand-700">{{ tituloPagina() }}</span>
              </div>
              <p class="truncate font-display text-[15px] font-semibold text-ink-900">{{ tituloPagina() }}</p>
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-2">
            <a routerLink="/" class="btn-ghost btn-sm hidden sm:inline-flex">Ver tienda</a>

            <div class="relative">
              <button
                type="button"
                class="relative flex h-9 w-9 items-center justify-center rounded-xl text-ink-500 transition hover:bg-ink-100"
                (click)="mostrarNotifs.set(!mostrarNotifs())"
                aria-label="Notificaciones"
              >
                \u{1F514}
                @if (noLeidas() > 0) {
                  <span class="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-600 px-1 text-[9px] font-bold text-white">
                    {{ noLeidas() > 9 ? '9+' : noLeidas() }}
                  </span>
                }
              </button>

              @if (mostrarNotifs()) {
                <div class="absolute right-0 top-11 z-50 w-80 overflow-hidden rounded-xl border border-ink-200 bg-white shadow-xl">
                  <div class="border-b border-ink-100 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-ink-500">
                    Notificaciones
                  </div>
                  @if (notificaciones().length === 0) {
                    <p class="px-4 py-6 text-center text-[12px] text-ink-400">Sin notificaciones</p>
                  } @else {
                    <ul class="max-h-80 divide-y divide-ink-100 overflow-y-auto">
                      @for (n of notificaciones(); track n.id) {
                        <li class="px-4 py-3" [class.bg-brand-50/50]="!n.leida">
                          <p class="text-[12px] font-semibold text-ink-900">{{ n.titulo }}</p>
                          <p class="mt-0.5 text-[11px] text-ink-500">{{ n.mensaje }}</p>
                        </li>
                      }
                    </ul>
                  }
                </div>
              }
            </div>

            <div class="hidden text-right sm:block">
              <span class="block max-w-40 truncate text-[12px] font-semibold text-ink-900">
                {{ auth.usuario()?.nombre }}
              </span>
              <span class="block text-[10px] font-bold uppercase tracking-wider text-brand-700">
                {{ auth.roles()[0] | rol }}
              </span>
            </div>

            <a
              routerLink="/perfil"
              class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-100 to-brand-200 text-[12px] font-bold text-brand-900"
              [attr.aria-label]="'Perfil de ' + (auth.usuario()?.nombre ?? '')"
            >
              {{ auth.iniciales() }}
            </a>

            <button
              type="button"
              class="flex h-9 w-9 items-center justify-center rounded-xl text-ink-500 transition hover:bg-danger-50 hover:text-danger-700"
              (click)="auth.cerrarSesion()"
              aria-label="Cerrar sesi\xF3n"
            >
              \u23FB
            </button>
          </div>
        </header>

        <main class="flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <router-outlet />
        </main>

        <footer class="border-t border-ink-200/70 bg-white px-6 py-4 text-[11px] text-ink-400">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span>Hotel PMS \xB7 Consola de administraci\xF3n</span>
            <span>Piura, Per\xFA \xB7 {{ anio }}</span>
          </div>
        </footer>
      </div>
    </div>

    <app-toast-host />
  `
    }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminLayoutComponent, { className: "AdminLayoutComponent", filePath: "src/app/layout/admin-layout.component.ts", lineNumber: 191 });
})();
export {
  AdminLayoutComponent
};
//# debugId=c3262ac7-ff6b-5a7b-a088-e6057ff68b41
//# sourceMappingURL=chunk-D4CVM6US.js.map
