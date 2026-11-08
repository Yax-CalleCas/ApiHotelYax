import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-DJ6P6BD5.js";
import {
  NotificationService
} from "./chunk-FN6B43VB.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-AZY5T3L4.js";
import {
  CuentaRegresivaPipe
} from "./chunk-HOQGO56U.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3
} from "./chunk-JB7QPBK4.js";

// src/app/features/auth/login.page.ts
function LoginPage_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 13)(1, "span", 35);
    \u0275\u0275text(2, "\u2713");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", f_r1, " ");
  }
}
function LoginPage_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.mensajeError("email"));
  }
}
function LoginPage_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.mensajeError("password"));
  }
}
function LoginPage_Conditional_46_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" Te queda", ctx_r1.intentosRestantes() === 1 ? "" : "n", " ", ctx_r1.intentosRestantes(), " intento", ctx_r1.intentosRestantes() === 1 ? "" : "s", " antes del bloqueo temporal. ");
  }
}
function LoginPage_Conditional_46_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1, " Podr\xE1s reintentar en ");
    \u0275\u0275elementStart(2, "strong", 42);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "cuentaRegresiva");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, ctx_r1.segundosBloqueo()));
  }
}
function LoginPage_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 36)(2, "span", 37);
    \u0275\u0275text(3, "\u26A0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 38)(5, "p", 39);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, LoginPage_Conditional_46_Conditional_7_Template, 2, 3, "p", 40);
    \u0275\u0275conditionalCreate(8, LoginPage_Conditional_46_Conditional_8_Template, 5, 3, "p", 41);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.errorServidor());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.intentosRestantes() !== null && ctx_r1.intentosRestantes() > 0 ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.segundosBloqueo() > 0 ? 8 : -1);
  }
}
function LoginPage_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 43);
    \u0275\u0275text(1, " Ingresando... ");
  }
}
function LoginPage_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u{1F512} Cuenta bloqueada ");
  }
}
function LoginPage_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Iniciar sesi\xF3n \u2192 ");
  }
}
var LoginPage = class _LoginPage {
  fb = inject(FormBuilder);
  auth = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  notify = inject(NotificationService);
  verPassword = signal(
    false,
    ...ngDevMode ? [{ debugName: "verPassword" }] : (
      /* istanbul ignore next */
      []
    )
  );
  cargando = signal(
    false,
    ...ngDevMode ? [{ debugName: "cargando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  errorServidor = signal(
    "",
    ...ngDevMode ? [{ debugName: "errorServidor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  intentosRestantes = signal(
    null,
    ...ngDevMode ? [{ debugName: "intentosRestantes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  segundosBloqueo = signal(
    0,
    ...ngDevMode ? [{ debugName: "segundosBloqueo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  caracteristicas = [
    "Multi-sede con inventario independiente",
    "Anti-sobreventa verificado en base de datos",
    "Housekeeping con doble control",
    "Folio con cargos y pagos auditados"
  ];
  intervalo;
  form = this.fb.nonNullable.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6)]]
  });
  invalido(campo) {
    const control = this.form.get(campo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }
  mensajeError(campo) {
    const control = this.form.get(campo);
    if (!control?.errors)
      return "";
    if (control.errors["required"])
      return "Este campo es obligatorio.";
    if (control.errors["email"])
      return "Ingresa un correo v\xE1lido.";
    if (control.errors["minlength"])
      return "La contrase\xF1a debe tener al menos 6 caracteres.";
    return "Valor inv\xE1lido.";
  }
  enviar() {
    if (this.cargando() || this.segundosBloqueo() > 0)
      return;
    this.errorServidor.set("");
    this.intentosRestantes.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.cargando.set(true);
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.notify.exito("Sesi\xF3n iniciada.");
        const redirect = this.route.snapshot.queryParamMap.get("redirect");
        void this.router.navigateByUrl(redirect ?? this.rutaInicio());
      },
      error: (err) => {
        this.cargando.set(false);
        const detalle = err?.error ?? null;
        this.intentosRestantes.set(detalle?.intentosRestantes ?? null);
        if (err?.status === 429) {
          this.errorServidor.set("Cuenta bloqueada temporalmente por demasiados intentos.");
          this.iniciarCountdown(detalle?.reintentarEnSegundos ?? 60);
          return;
        }
        this.errorServidor.set(detalle?.message ?? "No se pudo iniciar sesi\xF3n.");
      }
    });
  }
  rutaInicio() {
    const roles = this.auth.roles();
    if (roles.includes("ADMIN") || roles.includes("GERENTE") || roles.includes("RECEPCIONISTA")) {
      return "/admin";
    }
    if (roles.includes("HOUSEKEEPING")) {
      return "/admin/tareas";
    }
    return "/";
  }
  iniciarCountdown(segundos) {
    if (this.intervalo)
      clearInterval(this.intervalo);
    this.segundosBloqueo.set(Math.max(0, Math.floor(segundos)));
    this.intervalo = setInterval(() => {
      const restante = this.segundosBloqueo() - 1;
      this.segundosBloqueo.set(Math.max(0, restante));
      if (restante <= 0 && this.intervalo) {
        clearInterval(this.intervalo);
        this.intervalo = void 0;
        this.errorServidor.set("Ya puedes intentar iniciar sesi\xF3n nuevamente.");
      }
    }, 1e3);
  }
  static \u0275fac = function LoginPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginPage, selectors: [["app-login-page"]], decls: 71, vars: 13, consts: [[1, "grid", "min-h-screen", "lg:grid-cols-2"], [1, "relative", "hidden", "overflow-hidden", "bg-ink-950", "p-12", "text-white", "lg:flex", "lg:flex-col"], ["aria-hidden", "true", 1, "absolute", "inset-0", "opacity-40", "surface-grid"], ["aria-hidden", "true", 1, "absolute", "-right-24", "-top-24", "h-80", "w-80", "rounded-full", "bg-brand-500/20", "blur-3xl"], [1, "relative", "z-10", "flex", "items-center", "gap-3"], [1, "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-xl", "bg-gradient-to-br", "from-brand-500", "to-brand-800", "text-xl", "ring-1", "ring-inset", "ring-white/20"], [1, "font-display", "text-[17px]", "font-semibold", "leading-none"], [1, "mt-1", "text-[10px]", "font-bold", "uppercase", "tracking-[0.22em]", "text-brand-400"], [1, "relative", "z-10", "mt-auto"], [1, "font-display", "text-[34px]", "font-semibold", "leading-[1.08]", "tracking-tight"], [1, "text-brand-300"], [1, "mt-5", "max-w-sm", "text-[13px]", "leading-relaxed", "text-brand-100/60"], [1, "mt-9", "space-y-3"], [1, "flex", "items-center", "gap-2.5", "text-[12px]", "text-brand-100/75"], [1, "flex", "items-center", "justify-center", "bg-white", "px-6", "py-12"], [1, "w-full", "max-w-sm"], [1, "mb-8", "lg:hidden"], [1, "text-3xl"], [1, "font-display", "text-[27px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-2", "text-[13px]", "text-ink-500"], ["novalidate", "", 1, "mt-8", "space-y-4", 3, "ngSubmit", "formGroup"], ["for", "email", 1, "label"], ["id", "email", "type", "email", "formControlName", "email", "autocomplete", "email", "placeholder", "admin@hotel.com", 1, "field"], [1, "hint-error"], ["for", "password", 1, "label"], [1, "relative"], ["id", "password", "formControlName", "password", "autocomplete", "current-password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 1, "field", "pr-11", 3, "type"], ["type", "button", 1, "absolute", "inset-y-0", "right-0", "flex", "w-11", "items-center", "justify-center", "text-ink-400", "transition", "hover:text-ink-700", 3, "click"], [1, "rounded-xl", "border", "border-danger-200", "bg-danger-50", "px-3.5", "py-3"], ["type", "submit", 1, "btn-primary", "mt-2", "w-full", 3, "disabled"], [1, "pt-2", "text-center", "text-[12px]", "text-ink-500"], ["routerLink", "/auth/registro", 1, "font-semibold", "text-brand-700", "hover:underline"], [1, "mt-8", "rounded-xl", "border", "border-ink-200", "bg-ink-50/70", "px-3.5", "py-3"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-ink-400"], [1, "mt-2", "space-y-1", "text-[11px]", "text-ink-600"], [1, "flex", "h-5", "w-5", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-brand-500/20", "text-[10px]", "text-brand-300"], [1, "flex", "items-start", "gap-2.5"], [1, "mt-0.5", "text-danger-700"], [1, "min-w-0", "flex-1"], [1, "text-[12px]", "leading-relaxed", "text-danger-700"], [1, "mt-1", "text-[11px]", "font-semibold", "text-danger-800"], [1, "mt-1.5", "text-[11px]", "text-danger-800"], [1, "tabular-nums"], [1, "h-4", "w-4", "animate-spin", "rounded-full", "border-2", "border-white/30", "border-t-white"]], template: function LoginPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "aside", 1);
      \u0275\u0275element(2, "div", 2)(3, "div", 3);
      \u0275\u0275elementStart(4, "div", 4)(5, "span", 5);
      \u0275\u0275text(6, " \u{1F3E8} ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div")(8, "p", 6);
      \u0275\u0275text(9, "Hotel PMS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p", 7);
      \u0275\u0275text(11, "Piura \xB7 Per\xFA");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "div", 8)(13, "h2", 9);
      \u0275\u0275text(14, " Toda la operaci\xF3n");
      \u0275\u0275element(15, "br");
      \u0275\u0275elementStart(16, "span", 10);
      \u0275\u0275text(17, "en un solo lugar.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "p", 11);
      \u0275\u0275text(19, " Reservas, check-in, housekeeping, folios y reportes. Multi-sede, con control de acceso por rol y auditor\xEDa completa. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "ul", 12);
      \u0275\u0275repeaterCreate(21, LoginPage_For_22_Template, 4, 1, "li", 13, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 14)(24, "div", 15)(25, "div", 16)(26, "span", 17);
      \u0275\u0275text(27, "\u{1F3E8}");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "h1", 18);
      \u0275\u0275text(29, " Bienvenido de vuelta ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "p", 19);
      \u0275\u0275text(31, " Accede para gestionar reservas y operaci\xF3n. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "form", 20);
      \u0275\u0275listener("ngSubmit", function LoginPage_Template_form_ngSubmit_32_listener() {
        return ctx.enviar();
      });
      \u0275\u0275elementStart(33, "div")(34, "label", 21);
      \u0275\u0275text(35, "Correo electr\xF3nico");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "input", 22);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(37, LoginPage_Conditional_37_Template, 2, 1, "p", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div")(39, "label", 24);
      \u0275\u0275text(40, "Contrase\xF1a");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "div", 25)(42, "input", 26);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "button", 27);
      \u0275\u0275listener("click", function LoginPage_Template_button_click_43_listener() {
        return ctx.verPassword.set(!ctx.verPassword());
      });
      \u0275\u0275text(44);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(45, LoginPage_Conditional_45_Template, 2, 1, "p", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(46, LoginPage_Conditional_46_Template, 9, 3, "div", 28);
      \u0275\u0275elementStart(47, "button", 29);
      \u0275\u0275conditionalCreate(48, LoginPage_Conditional_48_Template, 2, 0)(49, LoginPage_Conditional_49_Template, 1, 0)(50, LoginPage_Conditional_50_Template, 1, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "p", 30);
      \u0275\u0275text(52, " \xBFNo tienes cuenta? ");
      \u0275\u0275elementStart(53, "a", 31);
      \u0275\u0275text(54, "Reg\xEDstrate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(55, "div", 32)(56, "p", 33);
      \u0275\u0275text(57, "Acceso demo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "div", 34)(59, "p")(60, "strong");
      \u0275\u0275text(61, "admin@hotel.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(62, " \xB7 Hotel2026");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "p")(64, "strong");
      \u0275\u0275text(65, "recepcion@hotel.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(66, " \xB7 Hotel2026");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "p")(68, "strong");
      \u0275\u0275text(69, "cliente@hotel.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(70, " \xB7 Hotel2026");
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(21);
      \u0275\u0275repeater(ctx.caracteristicas);
      \u0275\u0275advance(11);
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("field-invalid", ctx.invalido("email"));
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalido("email") ? 37 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("field-invalid", ctx.invalido("password"));
      \u0275\u0275property("type", ctx.verPassword() ? "text" : "password");
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-label", ctx.verPassword() ? "Ocultar" : "Mostrar");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.verPassword() ? "\u{1F648}" : "\u{1F441}", " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalido("password") ? 45 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.errorServidor() ? 46 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.cargando() || ctx.segundosBloqueo() > 0);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 48 : ctx.segundosBloqueo() > 0 ? 49 : 50);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink, CuentaRegresivaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginPage, [{
    type: Component,
    args: [{
      selector: "app-login-page",
      standalone: true,
      imports: [ReactiveFormsModule, RouterLink, CuentaRegresivaPipe],
      template: `
    <div class="grid min-h-screen lg:grid-cols-2">
      <!-- Panel de marca -->
      <aside class="relative hidden overflow-hidden bg-ink-950 p-12 text-white lg:flex lg:flex-col">
        <div class="absolute inset-0 opacity-40 surface-grid" aria-hidden="true"></div>
        <div class="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true"></div>

        <div class="relative z-10 flex items-center gap-3">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-xl ring-1 ring-inset ring-white/20">
            \u{1F3E8}
          </span>
          <div>
            <p class="font-display text-[17px] font-semibold leading-none">Hotel PMS</p>
            <p class="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-400">Piura \xB7 Per\xFA</p>
          </div>
        </div>

        <div class="relative z-10 mt-auto">
          <h2 class="font-display text-[34px] font-semibold leading-[1.08] tracking-tight">
            Toda la operaci\xF3n<br />
            <span class="text-brand-300">en un solo lugar.</span>
          </h2>
          <p class="mt-5 max-w-sm text-[13px] leading-relaxed text-brand-100/60">
            Reservas, check-in, housekeeping, folios y reportes.
            Multi-sede, con control de acceso por rol y auditor\xEDa completa.
          </p>

          <ul class="mt-9 space-y-3">
            @for (f of caracteristicas; track f) {
              <li class="flex items-center gap-2.5 text-[12px] text-brand-100/75">
                <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-[10px] text-brand-300">\u2713</span>
                {{ f }}
              </li>
            }
          </ul>
        </div>
      </aside>

      <!-- Formulario -->
      <div class="flex items-center justify-center bg-white px-6 py-12">
        <div class="w-full max-w-sm">
          <div class="mb-8 lg:hidden">
            <span class="text-3xl">\u{1F3E8}</span>
          </div>

          <h1 class="font-display text-[27px] font-semibold tracking-tight text-ink-900">
            Bienvenido de vuelta
          </h1>
          <p class="mt-2 text-[13px] text-ink-500">
            Accede para gestionar reservas y operaci\xF3n.
          </p>

          <form class="mt-8 space-y-4" [formGroup]="form" (ngSubmit)="enviar()" novalidate>
            <div>
              <label for="email" class="label">Correo electr\xF3nico</label>
              <input
                id="email"
                type="email"
                class="field"
                [class.field-invalid]="invalido('email')"
                formControlName="email"
                autocomplete="email"
                placeholder="admin@hotel.com"
              />
              @if (invalido('email')) {
                <p class="hint-error">{{ mensajeError('email') }}</p>
              }
            </div>

            <div>
              <label for="password" class="label">Contrase\xF1a</label>
              <div class="relative">
                <input
                  id="password"
                  [type]="verPassword() ? 'text' : 'password'"
                  class="field pr-11"
                  [class.field-invalid]="invalido('password')"
                  formControlName="password"
                  autocomplete="current-password"
                  placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                />
                <button
                  type="button"
                  class="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-400 transition hover:text-ink-700"
                  (click)="verPassword.set(!verPassword())"
                  [attr.aria-label]="verPassword() ? 'Ocultar' : 'Mostrar'"
                >
                  {{ verPassword() ? '\u{1F648}' : '\u{1F441}' }}
                </button>
              </div>
              @if (invalido('password')) {
                <p class="hint-error">{{ mensajeError('password') }}</p>
              }
            </div>

            @if (errorServidor()) {
              <div class="rounded-xl border border-danger-200 bg-danger-50 px-3.5 py-3">
                <div class="flex items-start gap-2.5">
                  <span class="mt-0.5 text-danger-700">\u26A0</span>
                  <div class="min-w-0 flex-1">
                    <p class="text-[12px] leading-relaxed text-danger-700">{{ errorServidor() }}</p>

                    @if (intentosRestantes() !== null && intentosRestantes()! > 0) {
                      <p class="mt-1 text-[11px] font-semibold text-danger-800">
                        Te queda{{ intentosRestantes() === 1 ? '' : 'n' }}
                        {{ intentosRestantes() }} intento{{ intentosRestantes() === 1 ? '' : 's' }}
                        antes del bloqueo temporal.
                      </p>
                    }

                    @if (segundosBloqueo() > 0) {
                      <p class="mt-1.5 text-[11px] text-danger-800">
                        Podr\xE1s reintentar en
                        <strong class="tabular-nums">{{ segundosBloqueo() | cuentaRegresiva }}</strong>
                      </p>
                    }
                  </div>
                </div>
              </div>
            }

            <button
              type="submit"
              class="btn-primary mt-2 w-full"
              [disabled]="cargando() || segundosBloqueo() > 0"
            >
              @if (cargando()) {
                <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                Ingresando...
              } @else if (segundosBloqueo() > 0) {
                \u{1F512} Cuenta bloqueada
              } @else {
                Iniciar sesi\xF3n \u2192
              }
            </button>

            <p class="pt-2 text-center text-[12px] text-ink-500">
              \xBFNo tienes cuenta?
              <a routerLink="/auth/registro" class="font-semibold text-brand-700 hover:underline">Reg\xEDstrate</a>
            </p>
          </form>

          <div class="mt-8 rounded-xl border border-ink-200 bg-ink-50/70 px-3.5 py-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-ink-400">Acceso demo</p>
            <div class="mt-2 space-y-1 text-[11px] text-ink-600">
              <p><strong>admin&#64;hotel.com</strong> \xB7 Hotel2026</p>
              <p><strong>recepcion&#64;hotel.com</strong> \xB7 Hotel2026</p>
              <p><strong>cliente&#64;hotel.com</strong> \xB7 Hotel2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginPage, { className: "LoginPage", filePath: "src/app/features/auth/login.page.ts", lineNumber: 172 });
})();
export {
  LoginPage
};
//# debugId=d0e5dfe0-4263-5840-b77e-6c18ce974caa
//# sourceMappingURL=chunk-TLJLZ3GX.js.map
