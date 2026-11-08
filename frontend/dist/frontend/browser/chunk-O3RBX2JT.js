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
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-AZY5T3L4.js";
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
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-JB7QPBK4.js";

// src/app/features/reservas/buscar-reserva.page.ts
var _forTrack0 = ($index, $item) => $item.id;
function BuscarReservaPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 9);
  }
}
function BuscarReservaPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u{1F50D} Buscar ");
  }
}
function BuscarReservaPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function BuscarReservaPage_Conditional_15_Conditional_41_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 22);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "soles");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", l_r2.categoriaNombre, " \xB7 ", l_r2.habitacionNumero ?? "por asignar");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, l_r2.subtotal));
  }
}
function BuscarReservaPage_Conditional_15_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "p", 26);
    \u0275\u0275text(2, "Habitaciones");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, BuscarReservaPage_Conditional_15_Conditional_41_For_4_Template, 6, 5, "div", 27, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(r_r3.lineas);
  }
}
function BuscarReservaPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 13)(2, "div")(3, "p", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 15);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 16);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 17)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "estadoReserva");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 18);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "soles");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 19)(17, "dl", 20)(18, "div")(19, "dt", 21);
    \u0275\u0275text(20, "Sede");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "dd", 22);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div")(24, "dt", 21);
    \u0275\u0275text(25, "Estad\xEDa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "dd", 22);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "fechaCorta");
    \u0275\u0275pipe(29, "fechaCorta");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div")(31, "dt", 21);
    \u0275\u0275text(32, "Hu\xE9spedes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "dd", 22);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div")(36, "dt", 21);
    \u0275\u0275text(37, "Saldo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "dd", 23);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "soles");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(41, BuscarReservaPage_Conditional_15_Conditional_41_Template, 5, 0, "div", 24);
    \u0275\u0275elementStart(42, "a", 25);
    \u0275\u0275text(43, " Abrir reserva completa ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r3 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(r_r3.codigo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", r_r3.huespedTitular.nombres, " ", r_r3.huespedTitular.apellidos, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", r_r3.huespedTitular.tipoDocumento, " ", r_r3.huespedTitular.numeroDocumento, " ");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.claseEstado(r_r3.estado));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 20, r_r3.estado));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 22, r_r3.montoTotal), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(r_r3.sedeNombre);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind1(28, 24, r_r3.checkIn), " \u2192 ", \u0275\u0275pipeBind1(29, 26, r_r3.checkOut), " (", r_r3.noches, " noches) ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", r_r3.adultos, " adulto(s), ", r_r3.ninos, " ni\xF1o(s)");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("text-danger-700", (r_r3.folio?.saldo ?? 0) > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(40, 28, r_r3.folio?.saldo ?? r_r3.montoTotal), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(r_r3.lineas.length > 0 ? 41 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("href", "/reservas/" + r_r3.id, \u0275\u0275sanitizeUrl);
  }
}
function BuscarReservaPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "app-empty-state", 28);
    \u0275\u0275elementEnd();
  }
}
var BuscarReservaPage = class _BuscarReservaPage {
  reservas = inject(ReservaService);
  notify = inject(NotificationService);
  reserva = signal(
    null,
    ...ngDevMode ? [{ debugName: "reserva" }] : (
      /* istanbul ignore next */
      []
    )
  );
  buscando = signal(
    false,
    ...ngDevMode ? [{ debugName: "buscando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  buscado = signal(
    false,
    ...ngDevMode ? [{ debugName: "buscado" }] : (
      /* istanbul ignore next */
      []
    )
  );
  error = signal(
    "",
    ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  codigo = "";
  buscar() {
    const valor = this.codigo.trim().toUpperCase();
    if (!valor || this.buscando())
      return;
    this.buscando.set(true);
    this.buscado.set(false);
    this.error.set("");
    this.reserva.set(null);
    this.reservas.porCodigo(valor).subscribe({
      next: (r) => {
        this.reserva.set(r);
        this.buscando.set(false);
        this.buscado.set(true);
      },
      error: (err) => {
        this.buscando.set(false);
        this.buscado.set(true);
        this.error.set(err?.status === 404 ? "No existe una reserva con ese c\xF3digo." : err?.error?.message ?? "No se pudo buscar la reserva.");
        this.notify.error(this.error());
      }
    });
  }
  claseEstado(estado) {
    switch (estado) {
      case "PENDIENTE":
        return "badge-warn";
      case "CONFIRMADA":
        return "badge-brand";
      case "EN_CURSO":
        return "badge-info";
      case "COMPLETADA":
        return "badge-neutral";
      case "CANCELADA":
        return "badge-danger";
      default:
        return "badge-neutral";
    }
  }
  static \u0275fac = function BuscarReservaPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BuscarReservaPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BuscarReservaPage, selectors: [["app-buscar-reserva"]], decls: 17, vars: 5, consts: [[1, "container-page", "py-10"], [1, "mx-auto", "max-w-2xl"], [1, "eyebrow"], [1, "section-title", "mt-2"], [1, "section-subtitle"], [1, "mt-6", "card", "p-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", 3, "ngSubmit"], ["name", "codigo", "placeholder", "RES-2026-00001", "autocomplete", "off", 1, "field", "flex-1", "font-mono", "uppercase", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn-primary", 3, "disabled"], [1, "h-4", "w-4", "animate-spin", "rounded-full", "border-2", "border-white/30", "border-t-white"], [1, "mt-3", "text-[12px]", "text-danger-700"], [1, "mt-6", "card", "overflow-hidden", "animate-fade-in"], [1, "mt-6"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3", "border-b", "border-ink-100", "bg-ink-50/50", "px-5", "py-4"], [1, "font-mono", "text-[11px]", "font-bold", "text-ink-400"], [1, "mt-0.5", "text-[15px]", "font-semibold", "text-ink-900"], [1, "text-[11px]", "text-ink-500"], [1, "text-right"], [1, "mt-1.5", "font-display", "text-[20px]", "font-semibold", "text-ink-900"], [1, "p-5"], [1, "grid", "gap-3", "text-[12px]", "sm:grid-cols-2"], [1, "text-[10px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "font-medium"], [1, "font-semibold"], [1, "mt-4", "border-t", "border-ink-100", "pt-3"], [1, "btn-primary", "mt-4", "w-full", 3, "href"], [1, "mb-2", "text-[10px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "flex", "justify-between", "py-1", "text-[12px]"], ["icono", "\u{1F50D}", "titulo", "Reserva no encontrada", "mensaje", "Verifica el c\xF3digo. El formato es RES-YYYY-NNNNN."]], template: function BuscarReservaPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "span", 2);
      \u0275\u0275text(3, "Recepci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1", 3);
      \u0275\u0275text(5, "Buscar reserva");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 4);
      \u0275\u0275text(7, " Ingresa el c\xF3digo de reserva que el hu\xE9sped recibi\xF3 al reservar. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 5)(9, "form", 6);
      \u0275\u0275listener("ngSubmit", function BuscarReservaPage_Template_form_ngSubmit_9_listener() {
        return ctx.buscar();
      });
      \u0275\u0275elementStart(10, "input", 7);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function BuscarReservaPage_Template_input_ngModelChange_10_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.codigo, $event) || (ctx.codigo = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 8);
      \u0275\u0275conditionalCreate(12, BuscarReservaPage_Conditional_12_Template, 1, 0, "span", 9)(13, BuscarReservaPage_Conditional_13_Template, 1, 0);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(14, BuscarReservaPage_Conditional_14_Template, 2, 1, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(15, BuscarReservaPage_Conditional_15_Template, 44, 30, "div", 11)(16, BuscarReservaPage_Conditional_16_Template, 2, 0, "div", 12);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      let tmp_5_0;
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.codigo);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.buscando() || !ctx.codigo.trim());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.buscando() ? 12 : 13);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.error() ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_5_0 = ctx.reserva()) ? 15 : ctx.buscado() && !ctx.buscando() ? 16 : -1, tmp_5_0);
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, EmptyStateComponent, SolesPipe, EstadoReservaPipe, FechaCortaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BuscarReservaPage, [{
    type: Component,
    args: [{
      selector: "app-buscar-reserva",
      standalone: true,
      imports: [CommonModule, FormsModule, SolesPipe, EstadoReservaPipe, FechaCortaPipe, EmptyStateComponent],
      template: `
    <div class="container-page py-10">
      <div class="mx-auto max-w-2xl">
        <span class="eyebrow">Recepci\xF3n</span>
        <h1 class="section-title mt-2">Buscar reserva</h1>
        <p class="section-subtitle">
          Ingresa el c\xF3digo de reserva que el hu\xE9sped recibi\xF3 al reservar.
        </p>

        <div class="mt-6 card p-5">
          <form (ngSubmit)="buscar()" class="flex flex-col gap-3 sm:flex-row">
            <input
              class="field flex-1 font-mono uppercase"
              [(ngModel)]="codigo"
              name="codigo"
              placeholder="RES-2026-00001"
              autocomplete="off"
            />
            <button type="submit" class="btn-primary" [disabled]="buscando() || !codigo.trim()">
              @if (buscando()) {
                <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
              } @else {
                \u{1F50D} Buscar
              }
            </button>
          </form>

          @if (error()) {
            <p class="mt-3 text-[12px] text-danger-700">{{ error() }}</p>
          }
        </div>

        @if (reserva(); as r) {
          <div class="mt-6 card overflow-hidden animate-fade-in">
            <div class="flex flex-wrap items-start justify-between gap-3 border-b border-ink-100 bg-ink-50/50 px-5 py-4">
              <div>
                <p class="font-mono text-[11px] font-bold text-ink-400">{{ r.codigo }}</p>
                <p class="mt-0.5 text-[15px] font-semibold text-ink-900">
                  {{ r.huespedTitular.nombres }} {{ r.huespedTitular.apellidos }}
                </p>
                <p class="text-[11px] text-ink-500">
                  {{ r.huespedTitular.tipoDocumento }} {{ r.huespedTitular.numeroDocumento }}
                </p>
              </div>

              <div class="text-right">
                <span [class]="claseEstado(r.estado)">{{ r.estado | estadoReserva }}</span>
                <p class="mt-1.5 font-display text-[20px] font-semibold text-ink-900">
                  {{ r.montoTotal | soles }}
                </p>
              </div>
            </div>

            <div class="p-5">
              <dl class="grid gap-3 text-[12px] sm:grid-cols-2">
                <div>
                  <dt class="text-[10px] uppercase tracking-wider text-ink-400">Sede</dt>
                  <dd class="font-medium">{{ r.sedeNombre }}</dd>
                </div>
                <div>
                  <dt class="text-[10px] uppercase tracking-wider text-ink-400">Estad\xEDa</dt>
                  <dd class="font-medium">
                    {{ r.checkIn | fechaCorta }} \u2192 {{ r.checkOut | fechaCorta }}
                    ({{ r.noches }} noches)
                  </dd>
                </div>
                <div>
                  <dt class="text-[10px] uppercase tracking-wider text-ink-400">Hu\xE9spedes</dt>
                  <dd class="font-medium">{{ r.adultos }} adulto(s), {{ r.ninos }} ni\xF1o(s)</dd>
                </div>
                <div>
                  <dt class="text-[10px] uppercase tracking-wider text-ink-400">Saldo</dt>
                  <dd class="font-semibold" [class.text-danger-700]="(r.folio?.saldo ?? 0) > 0">
                    {{ r.folio?.saldo ?? r.montoTotal | soles }}
                  </dd>
                </div>
              </dl>

              @if (r.lineas.length > 0) {
                <div class="mt-4 border-t border-ink-100 pt-3">
                  <p class="mb-2 text-[10px] uppercase tracking-wider text-ink-400">Habitaciones</p>
                  @for (l of r.lineas; track l.id) {
                    <div class="flex justify-between py-1 text-[12px]">
                      <span>{{ l.categoriaNombre }} \xB7 {{ l.habitacionNumero ?? 'por asignar' }}</span>
                      <span class="font-medium">{{ l.subtotal | soles }}</span>
                    </div>
                  }
                </div>
              }

              <a [href]="'/reservas/' + r.id" class="btn-primary mt-4 w-full">
                Abrir reserva completa
              </a>
            </div>
          </div>
        } @else if (buscado() && !buscando()) {
          <div class="mt-6">
            <app-empty-state icono="\u{1F50D}" titulo="Reserva no encontrada"
              mensaje="Verifica el c\xF3digo. El formato es RES-YYYY-NNNNN." />
          </div>
        }
      </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BuscarReservaPage, { className: "BuscarReservaPage", filePath: "src/app/features/reservas/buscar-reserva.page.ts", lineNumber: 129 });
})();
export {
  BuscarReservaPage
};
//# debugId=bb6055fd-89a2-5d4d-9d99-8b67e17aaf28
//# sourceMappingURL=chunk-O3RBX2JT.js.map
