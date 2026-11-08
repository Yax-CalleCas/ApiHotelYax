import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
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
  FechaPipe,
  RolPipe
} from "./chunk-HOQGO56U.js";
import {
  CommonModule,
  Component,
  HttpClient,
  environment,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
  ɵɵtextInterpolate1
} from "./chunk-JB7QPBK4.js";

// src/app/features/cuenta/perfil.page.ts
function PerfilPage_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "rol");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rol_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, rol_r1));
  }
}
function PerfilPage_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "dt", 13);
    \u0275\u0275text(2, "Tel\xE9fono");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.auth.usuario()?.telefono);
  }
}
function PerfilPage_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "dt", 13);
    \u0275\u0275text(2, "Sede principal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.nombre);
  }
}
function PerfilPage_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorPassword(), " ");
  }
}
function PerfilPage_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 34);
    \u0275\u0275text(1, " Actualizando... ");
  }
}
function PerfilPage_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Actualizar contrase\xF1a ");
  }
}
function PerfilPage_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 30)(1, "span", 27)(2, "span", 28);
    \u0275\u0275text(3, "\u2699\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Panel de administraci\xF3n ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 29);
    \u0275\u0275text(6, "\u2192");
    \u0275\u0275elementEnd()();
  }
}
function PerfilPage_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "button", 35);
    \u0275\u0275listener("click", function PerfilPage_Conditional_70_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmarSalida.set(false));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 36)(3, "h2", 37);
    \u0275\u0275text(4, "\xBFCerrar sesi\xF3n?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 38);
    \u0275\u0275text(6, "Deber\xE1s iniciar sesi\xF3n nuevamente.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 39)(8, "button", 40);
    \u0275\u0275listener("click", function PerfilPage_Conditional_70_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmarSalida.set(false));
    });
    \u0275\u0275text(9, " Cancelar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 41);
    \u0275\u0275listener("click", function PerfilPage_Conditional_70_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.salir());
    });
    \u0275\u0275text(11, " Cerrar sesi\xF3n ");
    \u0275\u0275elementEnd()()()();
  }
}
var PerfilPage = class _PerfilPage {
  auth = inject(AuthService);
  http = inject(HttpClient);
  fb = inject(FormBuilder);
  notify = inject(NotificationService);
  cambiando = signal(
    false,
    ...ngDevMode ? [{ debugName: "cambiando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  errorPassword = signal(
    "",
    ...ngDevMode ? [{ debugName: "errorPassword" }] : (
      /* istanbul ignore next */
      []
    )
  );
  confirmarSalida = signal(
    false,
    ...ngDevMode ? [{ debugName: "confirmarSalida" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formPassword = this.fb.nonNullable.group({
    actual: ["", [Validators.required]],
    nueva: ["", [Validators.required, Validators.minLength(8)]],
    confirmar: ["", [Validators.required]]
  }, { validators: this.coinciden });
  ngOnInit() {
    this.auth.refrescarPerfil().subscribe({ error: () => {
    } });
  }
  cambiarPassword() {
    if (this.cambiando())
      return;
    if (this.formPassword.invalid) {
      this.formPassword.markAllAsTouched();
      return;
    }
    const { actual, nueva, confirmar } = this.formPassword.getRawValue();
    if (nueva !== confirmar) {
      this.errorPassword.set("Las contrase\xF1as no coinciden.");
      return;
    }
    this.cambiando.set(true);
    this.errorPassword.set("");
    this.http.post(`${environment.apiUrl}/auth/cambiar-password`, {
      passwordActual: actual,
      passwordNueva: nueva
    }).subscribe({
      next: () => {
        this.cambiando.set(false);
        this.formPassword.reset();
        this.notify.exito("Contrase\xF1a actualizada.");
      },
      error: (err) => {
        this.cambiando.set(false);
        this.errorPassword.set(err?.error?.message ?? "No se pudo cambiar la contrase\xF1a.");
      }
    });
  }
  salir() {
    this.confirmarSalida.set(false);
    this.auth.cerrarSesion();
  }
  coinciden(group) {
    const nueva = group.get("nueva")?.value;
    const confirmar = group.get("confirmar")?.value;
    return nueva === confirmar ? null : { noCoinciden: true };
  }
  static \u0275fac = function PerfilPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PerfilPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PerfilPage, selectors: [["app-perfil-page"]], decls: 71, vars: 16, consts: [[1, "container-page", "py-10"], [1, "mx-auto", "max-w-2xl", "space-y-5"], [1, "card", "p-6", "text-center"], [1, "mx-auto", "flex", "h-20", "w-20", "items-center", "justify-center", "rounded-full", "bg-brand-100", "text-[28px]", "font-bold", "text-brand-900"], [1, "mt-4", "font-display", "text-[22px]", "font-semibold", "text-ink-900"], [1, "mt-1", "text-[12px]", "text-ink-500"], [1, "mt-3", "flex", "flex-wrap", "justify-center", "gap-1.5"], [1, "badge-brand"], [1, "card", "overflow-hidden"], [1, "border-b", "border-ink-100", "px-5", "py-4"], [1, "text-[12px]", "font-bold", "uppercase", "tracking-wider", "text-ink-900"], [1, "divide-y", "divide-ink-100"], [1, "flex", "justify-between", "gap-4", "px-5", "py-3", "text-[12px]"], [1, "text-ink-500"], [1, "font-medium", "text-ink-900"], ["novalidate", "", 1, "p-5", 3, "ngSubmit", "formGroup"], [1, "space-y-3"], ["for", "actual", 1, "label"], ["id", "actual", "type", "password", "formControlName", "actual", "autocomplete", "current-password", 1, "field"], ["for", "nueva", 1, "label"], ["id", "nueva", "type", "password", "formControlName", "nueva", "autocomplete", "new-password", "placeholder", "M\xEDnimo 8 caracteres", 1, "field"], ["for", "confirmar", 1, "label"], ["id", "confirmar", "type", "password", "formControlName", "confirmar", "autocomplete", "new-password", 1, "field"], [1, "rounded-lg", "border", "border-danger-200", "bg-danger-50", "px-3", "py-2.5", "text-[12px]", "text-danger-700"], ["type", "submit", 1, "btn-primary", "w-full", 3, "disabled"], [1, "space-y-2"], ["routerLink", "/notificaciones", 1, "flex", "items-center", "justify-between", "rounded-xl", "border", "border-ink-200", "bg-white", "px-4", "py-3.5", "text-[13px]", "transition", "hover:bg-ink-50"], [1, "flex", "items-center", "gap-2.5"], [1, "text-lg"], [1, "text-ink-400"], ["routerLink", "/admin", 1, "flex", "items-center", "justify-between", "rounded-xl", "border", "border-ink-200", "bg-white", "px-4", "py-3.5", "text-[13px]", "transition", "hover:bg-ink-50"], ["type", "button", 1, "w-full", "rounded-xl", "border", "border-danger-200", "bg-danger-50", "px-4", "py-3.5", "text-[13px]", "font-medium", "text-danger-700", "transition", "hover:bg-danger-100", 3, "click"], [1, "text-center", "text-[10px]", "text-ink-400"], [1, "fixed", "inset-0", "z-50", "flex", "items-center", "justify-center", "p-4"], [1, "h-4", "w-4", "animate-spin", "rounded-full", "border-2", "border-white/30", "border-t-white"], ["type", "button", 1, "absolute", "inset-0", "bg-ink-950/45", 3, "click"], [1, "relative", "z-10", "w-full", "max-w-sm", "rounded-2xl", "bg-white", "p-6", "shadow-2xl"], [1, "font-display", "text-[17px]", "font-semibold"], [1, "mt-2", "text-[12px]", "text-ink-500"], [1, "mt-5", "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", "!bg-danger-700", 3, "click"]], template: function PerfilPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 4);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 6);
      \u0275\u0275repeaterCreate(10, PerfilPage_For_11_Template, 3, 3, "span", 7, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "div", 8)(13, "div", 9)(14, "h2", 10);
      \u0275\u0275text(15, "Datos de la cuenta");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "dl", 11)(17, "div", 12)(18, "dt", 13);
      \u0275\u0275text(19, "Nombre");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "dd", 14);
      \u0275\u0275text(21);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 12)(23, "dt", 13);
      \u0275\u0275text(24, "Correo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "dd", 14);
      \u0275\u0275text(26);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(27, PerfilPage_Conditional_27_Template, 5, 1, "div", 12);
      \u0275\u0275conditionalCreate(28, PerfilPage_Conditional_28_Template, 5, 1, "div", 12);
      \u0275\u0275elementStart(29, "div", 12)(30, "dt", 13);
      \u0275\u0275text(31, "\xDAltimo acceso");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "dd", 14);
      \u0275\u0275text(33);
      \u0275\u0275pipe(34, "fecha");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(35, "div", 8)(36, "div", 9)(37, "h2", 10);
      \u0275\u0275text(38, " Cambiar contrase\xF1a ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "form", 15);
      \u0275\u0275listener("ngSubmit", function PerfilPage_Template_form_ngSubmit_39_listener() {
        return ctx.cambiarPassword();
      });
      \u0275\u0275elementStart(40, "div", 16)(41, "div")(42, "label", 17);
      \u0275\u0275text(43, "Contrase\xF1a actual");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "input", 18);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "div")(46, "label", 19);
      \u0275\u0275text(47, "Nueva contrase\xF1a");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "input", 20);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(49, "div")(50, "label", 21);
      \u0275\u0275text(51, "Confirmar nueva contrase\xF1a");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "input", 22);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(53, PerfilPage_Conditional_53_Template, 2, 1, "div", 23);
      \u0275\u0275elementStart(54, "button", 24);
      \u0275\u0275conditionalCreate(55, PerfilPage_Conditional_55_Template, 2, 0)(56, PerfilPage_Conditional_56_Template, 1, 0);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(57, "div", 25)(58, "a", 26)(59, "span", 27)(60, "span", 28);
      \u0275\u0275text(61, "\u{1F514}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(62, " Notificaciones ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "span", 29);
      \u0275\u0275text(64, "\u2192");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(65, PerfilPage_Conditional_65_Template, 7, 0, "a", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "button", 31);
      \u0275\u0275listener("click", function PerfilPage_Template_button_click_66_listener() {
        return ctx.confirmarSalida.set(true);
      });
      \u0275\u0275text(67, " Cerrar sesi\xF3n ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "p", 32);
      \u0275\u0275text(69, "Hotel PMS \xB7 v1.0 \xB7 Piura, Per\xFA");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(70, PerfilPage_Conditional_70_Template, 12, 0, "div", 33);
    }
    if (rf & 2) {
      let tmp_7_0;
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", ctx.auth.iniciales() || "?", " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.auth.usuario()?.nombre, " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.auth.usuario()?.email);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.auth.roles());
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(ctx.auth.usuario()?.nombre);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.auth.usuario()?.email);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.auth.usuario()?.telefono ? 27 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_7_0 = ctx.auth.sedePrincipal()) ? 28 : -1, tmp_7_0);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(34, 14, ctx.auth.usuario()?.ultimoLogin));
      \u0275\u0275advance(6);
      \u0275\u0275property("formGroup", ctx.formPassword);
      \u0275\u0275advance(5);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.errorPassword() ? 53 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.cambiando() || ctx.formPassword.invalid);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cambiando() ? 55 : 56);
      \u0275\u0275advance(10);
      \u0275\u0275conditional(ctx.auth.puedeOperar() ? 65 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.confirmarSalida() ? 70 : -1);
    }
  }, dependencies: [CommonModule, RouterLink, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RolPipe, FechaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PerfilPage, [{
    type: Component,
    args: [{
      selector: "app-perfil-page",
      standalone: true,
      imports: [CommonModule, RouterLink, ReactiveFormsModule, RolPipe, FechaPipe],
      template: `
    <div class="container-page py-10">
      <div class="mx-auto max-w-2xl space-y-5">
        <!-- Cabecera -->
        <div class="card p-6 text-center">
          <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-[28px] font-bold text-brand-900">
            {{ auth.iniciales() || '?' }}
          </div>
          <h1 class="mt-4 font-display text-[22px] font-semibold text-ink-900">
            {{ auth.usuario()?.nombre }}
          </h1>
          <p class="mt-1 text-[12px] text-ink-500">{{ auth.usuario()?.email }}</p>

          <div class="mt-3 flex flex-wrap justify-center gap-1.5">
            @for (rol of auth.roles(); track rol) {
              <span class="badge-brand">{{ rol | rol }}</span>
            }
          </div>
        </div>

        <!-- Datos -->
        <div class="card overflow-hidden">
          <div class="border-b border-ink-100 px-5 py-4">
            <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Datos de la cuenta</h2>
          </div>
          <dl class="divide-y divide-ink-100">
            <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
              <dt class="text-ink-500">Nombre</dt>
              <dd class="font-medium text-ink-900">{{ auth.usuario()?.nombre }}</dd>
            </div>
            <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
              <dt class="text-ink-500">Correo</dt>
              <dd class="font-medium text-ink-900">{{ auth.usuario()?.email }}</dd>
            </div>
            @if (auth.usuario()?.telefono) {
              <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
                <dt class="text-ink-500">Tel\xE9fono</dt>
                <dd class="font-medium text-ink-900">{{ auth.usuario()?.telefono }}</dd>
              </div>
            }
            @if (auth.sedePrincipal(); as sede) {
              <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
                <dt class="text-ink-500">Sede principal</dt>
                <dd class="font-medium text-ink-900">{{ sede.nombre }}</dd>
              </div>
            }
            <div class="flex justify-between gap-4 px-5 py-3 text-[12px]">
              <dt class="text-ink-500">\xDAltimo acceso</dt>
              <dd class="font-medium text-ink-900">{{ auth.usuario()?.ultimoLogin | fecha }}</dd>
            </div>
          </dl>
        </div>

        <!-- Cambiar contrase\xF1a -->
        <div class="card overflow-hidden">
          <div class="border-b border-ink-100 px-5 py-4">
            <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">
              Cambiar contrase\xF1a
            </h2>
          </div>

          <form class="p-5" [formGroup]="formPassword" (ngSubmit)="cambiarPassword()" novalidate>
            <div class="space-y-3">
              <div>
                <label for="actual" class="label">Contrase\xF1a actual</label>
                <input id="actual" type="password" class="field" formControlName="actual"
                       autocomplete="current-password" />
              </div>
              <div>
                <label for="nueva" class="label">Nueva contrase\xF1a</label>
                <input id="nueva" type="password" class="field" formControlName="nueva"
                       autocomplete="new-password" placeholder="M\xEDnimo 8 caracteres" />
              </div>
              <div>
                <label for="confirmar" class="label">Confirmar nueva contrase\xF1a</label>
                <input id="confirmar" type="password" class="field" formControlName="confirmar"
                       autocomplete="new-password" />
              </div>

              @if (errorPassword()) {
                <div class="rounded-lg border border-danger-200 bg-danger-50 px-3 py-2.5 text-[12px] text-danger-700">
                  {{ errorPassword() }}
                </div>
              }

              <button type="submit" class="btn-primary w-full"
                      [disabled]="cambiando() || formPassword.invalid">
                @if (cambiando()) {
                  <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                  Actualizando...
                } @else {
                  Actualizar contrase\xF1a
                }
              </button>
            </div>
          </form>
        </div>

        <!-- Notificaciones y sesi\xF3n -->
        <div class="space-y-2">
          <a routerLink="/notificaciones"
             class="flex items-center justify-between rounded-xl border border-ink-200 bg-white px-4 py-3.5 text-[13px] transition hover:bg-ink-50">
            <span class="flex items-center gap-2.5">
              <span class="text-lg">\u{1F514}</span>
              Notificaciones
            </span>
            <span class="text-ink-400">\u2192</span>
          </a>

          @if (auth.puedeOperar()) {
            <a routerLink="/admin"
               class="flex items-center justify-between rounded-xl border border-ink-200 bg-white px-4 py-3.5 text-[13px] transition hover:bg-ink-50">
              <span class="flex items-center gap-2.5">
                <span class="text-lg">\u2699\uFE0F</span>
                Panel de administraci\xF3n
              </span>
              <span class="text-ink-400">\u2192</span>
            </a>
          }
        </div>

        <button type="button"
                class="w-full rounded-xl border border-danger-200 bg-danger-50 px-4 py-3.5 text-[13px] font-medium text-danger-700 transition hover:bg-danger-100"
                (click)="confirmarSalida.set(true)">
          Cerrar sesi\xF3n
        </button>

        <p class="text-center text-[10px] text-ink-400">Hotel PMS \xB7 v1.0 \xB7 Piura, Per\xFA</p>
      </div>
    </div>

    @if (confirmarSalida()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <button type="button" class="absolute inset-0 bg-ink-950/45"
                (click)="confirmarSalida.set(false)"></button>
        <div class="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
          <h2 class="font-display text-[17px] font-semibold">\xBFCerrar sesi\xF3n?</h2>
          <p class="mt-2 text-[12px] text-ink-500">Deber\xE1s iniciar sesi\xF3n nuevamente.</p>
          <div class="mt-5 flex justify-end gap-2">
            <button type="button" class="btn-secondary" (click)="confirmarSalida.set(false)">
              Cancelar
            </button>
            <button type="button" class="btn-primary !bg-danger-700" (click)="salir()">
              Cerrar sesi\xF3n
            </button>
          </div>
        </div>
      </div>
    }
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PerfilPage, { className: "PerfilPage", filePath: "src/app/features/cuenta/perfil.page.ts", lineNumber: 172 });
})();
export {
  PerfilPage
};
//# debugId=469fa52b-d529-5f1a-adc4-4dcddc2e6b31
//# sourceMappingURL=chunk-WB7JL4IO.js.map
