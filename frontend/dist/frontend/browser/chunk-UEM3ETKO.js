import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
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
  Component,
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-JB7QPBK4.js";

// src/app/features/auth/registro.page.ts
function RegistroPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.mensajeError("nombre"));
  }
}
function RegistroPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.mensajeError("email"));
  }
}
function RegistroPage_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.mensajeError("password"));
  }
}
function RegistroPage_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "Las contrase\xF1as no coinciden.");
    \u0275\u0275elementEnd();
  }
}
function RegistroPage_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorServidor(), " ");
  }
}
function RegistroPage_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 21);
    \u0275\u0275text(1, " Creando cuenta... ");
  }
}
function RegistroPage_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Crear cuenta ");
  }
}
var RegistroPage = class _RegistroPage {
  fb = inject(FormBuilder);
  auth = inject(AuthService);
  router = inject(Router);
  notify = inject(NotificationService);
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
  form = this.fb.nonNullable.group({
    nombre: ["", [Validators.required, Validators.minLength(3)]],
    email: ["", [Validators.required, Validators.email]],
    telefono: [""],
    password: ["", [Validators.required, Validators.minLength(8)]],
    confirmar: ["", [Validators.required]]
  }, { validators: this.coinciden });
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
    if (control.errors["minlength"]) {
      return `Debe tener al menos ${control.errors["minlength"].requiredLength} caracteres.`;
    }
    return "Valor inv\xE1lido.";
  }
  enviar() {
    if (this.cargando())
      return;
    this.errorServidor.set("");
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { nombre, email, telefono, password } = this.form.getRawValue();
    this.cargando.set(true);
    this.auth.registrar({ nombre, email, password, telefono: telefono || void 0 }).subscribe({
      next: () => {
        this.notify.exito("Cuenta creada. \xA1Bienvenido!");
        void this.router.navigate(["/"]);
      },
      error: (err) => {
        this.cargando.set(false);
        this.errorServidor.set(err?.error?.message ?? "No se pudo crear la cuenta.");
      }
    });
  }
  coinciden(group) {
    const password = group.get("password")?.value;
    const confirmar = group.get("confirmar")?.value;
    return password === confirmar ? null : { noCoinciden: true };
  }
  static \u0275fac = function RegistroPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RegistroPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegistroPage, selectors: [["app-registro-page"]], decls: 42, vars: 8, consts: [[1, "mx-auto", "flex", "min-h-screen", "max-w-md", "flex-col", "justify-center", "px-6", "py-12"], ["routerLink", "/", 1, "mb-8", "flex", "items-center", "gap-2", "text-[13px]", "text-ink-500", "hover:text-ink-800"], [1, "font-display", "text-[27px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-2", "text-[13px]", "text-ink-500"], ["novalidate", "", 1, "mt-8", "space-y-4", 3, "ngSubmit", "formGroup"], ["for", "nombre", 1, "label"], ["id", "nombre", "formControlName", "nombre", "autocomplete", "name", "placeholder", "Juan P\xE9rez", 1, "field"], [1, "hint-error"], ["for", "email", 1, "label"], ["id", "email", "type", "email", "formControlName", "email", "autocomplete", "email", "placeholder", "tu@correo.com", 1, "field"], ["for", "telefono", 1, "label"], [1, "font-normal", "text-ink-400"], ["id", "telefono", "type", "tel", "formControlName", "telefono", "autocomplete", "tel", "placeholder", "999 888 777", 1, "field"], ["for", "password", 1, "label"], ["id", "password", "type", "password", "formControlName", "password", "autocomplete", "new-password", "placeholder", "M\xEDnimo 8 caracteres", 1, "field"], ["for", "confirmar", 1, "label"], ["id", "confirmar", "type", "password", "formControlName", "confirmar", "autocomplete", "new-password", 1, "field"], [1, "rounded-xl", "border", "border-danger-200", "bg-danger-50", "px-3.5", "py-3", "text-[12px]", "text-danger-700"], ["type", "submit", 1, "btn-primary", "w-full", 3, "disabled"], [1, "text-center", "text-[12px]", "text-ink-500"], ["routerLink", "/auth/login", 1, "font-semibold", "text-brand-700", "hover:underline"], [1, "h-4", "w-4", "animate-spin", "rounded-full", "border-2", "border-white/30", "border-t-white"]], template: function RegistroPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "a", 1);
      \u0275\u0275text(2, " \u2190 Volver al inicio ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "h1", 2);
      \u0275\u0275text(4, "Crea tu cuenta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, " Reserva en nuestros hoteles de Piura, Trujillo y Lima. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "form", 4);
      \u0275\u0275listener("ngSubmit", function RegistroPage_Template_form_ngSubmit_7_listener() {
        return ctx.enviar();
      });
      \u0275\u0275elementStart(8, "div")(9, "label", 5);
      \u0275\u0275text(10, "Nombre completo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "input", 6);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(12, RegistroPage_Conditional_12_Template, 2, 1, "p", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div")(14, "label", 8);
      \u0275\u0275text(15, "Correo electr\xF3nico");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 9);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(17, RegistroPage_Conditional_17_Template, 2, 1, "p", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div")(19, "label", 10);
      \u0275\u0275text(20, "Tel\xE9fono ");
      \u0275\u0275elementStart(21, "span", 11);
      \u0275\u0275text(22, "(opcional)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "input", 12);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div")(25, "label", 13);
      \u0275\u0275text(26, "Contrase\xF1a");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "input", 14);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(28, RegistroPage_Conditional_28_Template, 2, 1, "p", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "div")(30, "label", 15);
      \u0275\u0275text(31, "Confirmar contrase\xF1a");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "input", 16);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(33, RegistroPage_Conditional_33_Template, 2, 0, "p", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(34, RegistroPage_Conditional_34_Template, 2, 1, "div", 17);
      \u0275\u0275elementStart(35, "button", 18);
      \u0275\u0275conditionalCreate(36, RegistroPage_Conditional_36_Template, 2, 0)(37, RegistroPage_Conditional_37_Template, 1, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "p", 19);
      \u0275\u0275text(39, " \xBFYa tienes cuenta? ");
      \u0275\u0275elementStart(40, "a", 20);
      \u0275\u0275text(41, "Inicia sesi\xF3n");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalido("nombre") ? 12 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalido("email") ? 17 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalido("password") ? 28 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.form.errors?.["noCoinciden"] && ctx.form.touched ? 33 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.errorServidor() ? 34 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.cargando());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 36 : 37);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegistroPage, [{
    type: Component,
    args: [{
      selector: "app-registro-page",
      standalone: true,
      imports: [ReactiveFormsModule, RouterLink],
      template: `
    <div class="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <a routerLink="/" class="mb-8 flex items-center gap-2 text-[13px] text-ink-500 hover:text-ink-800">
        \u2190 Volver al inicio
      </a>

      <h1 class="font-display text-[27px] font-semibold tracking-tight text-ink-900">Crea tu cuenta</h1>
      <p class="mt-2 text-[13px] text-ink-500">
        Reserva en nuestros hoteles de Piura, Trujillo y Lima.
      </p>

      <form class="mt-8 space-y-4" [formGroup]="form" (ngSubmit)="enviar()" novalidate>
        <div>
          <label for="nombre" class="label">Nombre completo</label>
          <input id="nombre" class="field" formControlName="nombre" autocomplete="name" placeholder="Juan P\xE9rez" />
          @if (invalido('nombre')) { <p class="hint-error">{{ mensajeError('nombre') }}</p> }
        </div>

        <div>
          <label for="email" class="label">Correo electr\xF3nico</label>
          <input id="email" type="email" class="field" formControlName="email" autocomplete="email" placeholder="tu@correo.com" />
          @if (invalido('email')) { <p class="hint-error">{{ mensajeError('email') }}</p> }
        </div>

        <div>
          <label for="telefono" class="label">Tel\xE9fono <span class="font-normal text-ink-400">(opcional)</span></label>
          <input id="telefono" type="tel" class="field" formControlName="telefono" autocomplete="tel" placeholder="999 888 777" />
        </div>

        <div>
          <label for="password" class="label">Contrase\xF1a</label>
          <input id="password" type="password" class="field" formControlName="password" autocomplete="new-password" placeholder="M\xEDnimo 8 caracteres" />
          @if (invalido('password')) { <p class="hint-error">{{ mensajeError('password') }}</p> }
        </div>

        <div>
          <label for="confirmar" class="label">Confirmar contrase\xF1a</label>
          <input id="confirmar" type="password" class="field" formControlName="confirmar" autocomplete="new-password" />
          @if (form.errors?.['noCoinciden'] && form.touched) {
            <p class="hint-error">Las contrase\xF1as no coinciden.</p>
          }
        </div>

        @if (errorServidor()) {
          <div class="rounded-xl border border-danger-200 bg-danger-50 px-3.5 py-3 text-[12px] text-danger-700">
            {{ errorServidor() }}
          </div>
        }

        <button type="submit" class="btn-primary w-full" [disabled]="cargando()">
          @if (cargando()) {
            <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
            Creando cuenta...
          } @else {
            Crear cuenta
          }
        </button>

        <p class="text-center text-[12px] text-ink-500">
          \xBFYa tienes cuenta?
          <a routerLink="/auth/login" class="font-semibold text-brand-700 hover:underline">Inicia sesi\xF3n</a>
        </p>
      </form>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegistroPage, { className: "RegistroPage", filePath: "src/app/features/auth/registro.page.ts", lineNumber: 79 });
})();
export {
  RegistroPage
};
//# debugId=00d15cf2-06b2-51b4-858f-3753d9bb96dc
//# sourceMappingURL=chunk-UEM3ETKO.js.map
