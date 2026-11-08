import {
  AuthService
} from "./chunk-FKG5DFTJ.js";
import {
  OperacionesService,
  ReporteService
} from "./chunk-NS3O5NHL.js";
import {
  RouterLink
} from "./chunk-DJ6P6BD5.js";
import {
  InventarioService
} from "./chunk-D3FJW2DC.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-AZY5T3L4.js";
import {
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
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-JB7QPBK4.js";

// src/app/features/admin/admin-dashboard.page.ts
var _c0 = () => [1, 2, 3, 4];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.sedeId;
function AdminDashboardPage_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sede_r1 = ctx.$implicit;
    \u0275\u0275property("ngValue", sede_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(sede_r1.nombre);
  }
}
function AdminDashboardPage_Conditional_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 9);
  }
}
function AdminDashboardPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275repeaterCreate(1, AdminDashboardPage_Conditional_12_For_2_Template, 1, 0, "div", 9, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function AdminDashboardPage_Conditional_13_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 19);
    \u0275\u0275text(1, " Ver reportes \u2192 ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardPage_Conditional_13_Conditional_38_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.sedeNombre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.habitaciones);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.ocupadas);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(s_r2.porcentaje > 70 ? "badge-brand" : s_r2.porcentaje > 30 ? "badge-warn" : "badge-neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r2.porcentaje, "% ");
  }
}
function AdminDashboardPage_Conditional_13_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 21)(2, "h2", 22);
    \u0275\u0275text(3, "Ocupaci\xF3n por sede");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "table", 23)(5, "thead")(6, "tr")(7, "th");
    \u0275\u0275text(8, "Sede");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Habitaciones");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Ocupadas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Ocupaci\xF3n");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275repeaterCreate(16, AdminDashboardPage_Conditional_13_Conditional_38_For_17_Template, 10, 6, "tr", null, _forTrack1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(16);
    \u0275\u0275repeater(d_r3.porSede);
  }
}
function AdminDashboardPage_Conditional_13_Conditional_39_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 29)(1, "div")(2, "p", 30);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 31);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Habitaci\xF3n ", t_r4.habitacionNumero);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", t_r4.tipo, " \xB7 ", t_r4.prioridad);
    \u0275\u0275advance();
    \u0275\u0275classMap(t_r4.prioridad === "URGENTE" ? "badge-danger" : "badge-neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4.estado);
  }
}
function AdminDashboardPage_Conditional_13_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 26)(2, "h2", 22);
    \u0275\u0275text(3, "Limpieza pendiente");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 27);
    \u0275\u0275text(5, "Ver todas");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "ul", 28);
    \u0275\u0275repeaterCreate(7, AdminDashboardPage_Conditional_13_Conditional_39_For_8_Template, 8, 6, "li", 29, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r4.tareas().slice(0, 5));
  }
}
function AdminDashboardPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 10)(2, "p", 11);
    \u0275\u0275text(3, "Ocupaci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 12);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 13);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 14);
    \u0275\u0275element(9, "div", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 10)(11, "p", 11);
    \u0275\u0275text(12, "Llegadas hoy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 12);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 13);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "a", 16);
    \u0275\u0275text(18, " Ver reservas \u2192 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 10)(20, "p", 11);
    \u0275\u0275text(21, "Por cobrar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 17);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 13);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "a", 16);
    \u0275\u0275text(28, " Gestionar \u2192 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 10)(30, "p", 11);
    \u0275\u0275text(31, "Ingresos del mes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "p", 18);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "p", 13);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(37, AdminDashboardPage_Conditional_13_Conditional_37_Template, 2, 0, "a", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(38, AdminDashboardPage_Conditional_13_Conditional_38_Template, 18, 0, "div", 20);
    \u0275\u0275conditionalCreate(39, AdminDashboardPage_Conditional_13_Conditional_39_Template, 9, 0, "div", 20);
  }
  if (rf & 2) {
    const d_r3 = ctx;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", d_r3.porcentajeOcupacion, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", d_r3.habitacionesOcupadas, " de ", d_r3.totalHabitaciones, " habitaciones ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", d_r3.porcentajeOcupacion, "%");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r3.llegadasHoy);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Salidas: ", d_r3.salidasHoy);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 14, d_r3.cuentasPorCobrar), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", d_r3.reservasPendientes, " reservas pendientes");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 16, d_r3.ingresosMes), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", d_r3.tareasPendientes, " tareas de limpieza");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.auth.esAdmin() || ctx_r4.auth.esGerente() ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r3.porSede.length > 1 ? 38 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.tareas().length > 0 ? 39 : -1);
  }
}
function AdminDashboardPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1, " No se pudo cargar el dashboard. ");
    \u0275\u0275elementEnd();
  }
}
var AdminDashboardPage = class _AdminDashboardPage {
  auth = inject(AuthService);
  reportes = inject(ReporteService);
  inventario = inject(InventarioService);
  operaciones = inject(OperacionesService);
  dashboard = signal(
    null,
    ...ngDevMode ? [{ debugName: "dashboard" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sedes = signal(
    [],
    ...ngDevMode ? [{ debugName: "sedes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tareas = signal(
    [],
    ...ngDevMode ? [{ debugName: "tareas" }] : (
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
  sedeId = 1;
  ngOnInit() {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0) {
        this.sedeId = this.auth.sedePrincipal()?.id ?? data[0].id;
      }
      this.cargar();
    });
  }
  cargar() {
    this.cargando.set(true);
    this.reportes.dashboard(this.sedeId).subscribe({
      next: (d) => {
        this.dashboard.set(d);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false)
    });
    this.operaciones.tareas("PENDIENTE").subscribe({
      next: (t) => this.tareas.set(t),
      error: () => this.tareas.set([])
    });
  }
  static \u0275fac = function AdminDashboardPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDashboardPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDashboardPage, selectors: [["app-admin-dashboard"]], decls: 15, vars: 4, consts: [[1, "space-y-6"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-3"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-brand-700"], [1, "mt-1", "font-display", "text-[26px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-1", "text-[13px]", "text-ink-500"], [1, "field", "!w-auto", "!min-h-0", "!py-2", "text-[12px]", 3, "ngModelChange", "change", "ngModel"], [3, "ngValue"], [1, "grid", "gap-4", "sm:grid-cols-2", "xl:grid-cols-4"], [1, "card", "p-8", "text-center", "text-[13px]", "text-ink-500"], [1, "card", "h-28", "animate-pulse"], [1, "card", "p-5"], [1, "text-[11px]", "uppercase", "tracking-wider", "text-ink-400"], [1, "mt-1", "font-display", "text-[30px]", "font-semibold", "leading-none", "text-ink-900"], [1, "mt-1", "text-[11px]", "text-ink-500"], [1, "mt-3", "h-1.5", "overflow-hidden", "rounded-full", "bg-ink-100"], [1, "h-full", "rounded-full", "bg-brand-600", "transition-all"], ["routerLink", "/admin/reservas", 1, "mt-3", "inline-block", "text-[11px]", "font-semibold", "text-brand-700", "hover:underline"], [1, "mt-1", "font-display", "text-[24px]", "font-semibold", "leading-none", "text-warn-700"], [1, "mt-1", "font-display", "text-[24px]", "font-semibold", "leading-none", "text-brand-700"], ["routerLink", "/admin/reportes", 1, "mt-3", "inline-block", "text-[11px]", "font-semibold", "text-brand-700", "hover:underline"], [1, "card", "overflow-hidden"], [1, "border-b", "border-ink-100", "px-5", "py-4"], [1, "text-[12px]", "font-bold", "uppercase", "tracking-wider", "text-ink-900"], [1, "data-table"], [1, "font-medium"], [1, "tabular-nums"], [1, "flex", "items-center", "justify-between", "border-b", "border-ink-100", "px-5", "py-4"], ["routerLink", "/admin/tareas", 1, "text-[11px]", "font-semibold", "text-brand-700", "hover:underline"], [1, "divide-y", "divide-ink-100"], [1, "flex", "items-center", "justify-between", "px-5", "py-3"], [1, "text-[12px]", "font-semibold", "text-ink-900"], [1, "text-[10px]", "text-ink-400"]], template: function AdminDashboardPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
      \u0275\u0275text(4, "Operaci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, "Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 4);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "select", 5);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminDashboardPage_Template_select_ngModelChange_9_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.sedeId, $event) || (ctx.sedeId = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminDashboardPage_Template_select_change_9_listener() {
        return ctx.cargar();
      });
      \u0275\u0275repeaterCreate(10, AdminDashboardPage_For_11_Template, 2, 2, "option", 6, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(12, AdminDashboardPage_Conditional_12_Template, 3, 1, "div", 7)(13, AdminDashboardPage_Conditional_13_Template, 40, 18)(14, AdminDashboardPage_Conditional_14_Template, 2, 0, "div", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_4_0;
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate2(" ", ctx.auth.usuario()?.nombre, " \xB7 ", ctx.auth.roles().join(" / "), " ");
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.sedeId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.sedes());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.cargando() ? 12 : (tmp_4_0 = ctx.dashboard()) ? 13 : 14, tmp_4_0);
    }
  }, dependencies: [CommonModule, RouterLink, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, SelectControlValueAccessor, NgControlStatus, NgModel, SolesPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDashboardPage, [{
    type: Component,
    args: [{
      selector: "app-admin-dashboard",
      standalone: true,
      imports: [CommonModule, RouterLink, FormsModule, SolesPipe],
      template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Operaci\xF3n</p>
          <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Dashboard</h1>
          <p class="mt-1 text-[13px] text-ink-500">
            {{ auth.usuario()?.nombre }} \xB7 {{ auth.roles().join(' / ') }}
          </p>
        </div>

        <select class="field !w-auto !min-h-0 !py-2 text-[12px]" [(ngModel)]="sedeId" (change)="cargar()">
          @for (sede of sedes(); track sede.id) {
            <option [ngValue]="sede.id">{{ sede.nombre }}</option>
          }
        </select>
      </div>

      @if (cargando()) {
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          @for (n of [1, 2, 3, 4]; track n) {
            <div class="card h-28 animate-pulse"></div>
          }
        </div>
      } @else if (dashboard(); as d) {
        <!-- KPIs -->
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div class="card p-5">
            <p class="text-[11px] uppercase tracking-wider text-ink-400">Ocupaci\xF3n</p>
            <p class="mt-1 font-display text-[30px] font-semibold leading-none text-ink-900">
              {{ d.porcentajeOcupacion }}%
            </p>
            <p class="mt-1 text-[11px] text-ink-500">
              {{ d.habitacionesOcupadas }} de {{ d.totalHabitaciones }} habitaciones
            </p>
            <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-100">
              <div class="h-full rounded-full bg-brand-600 transition-all"
                   [style.width.%]="d.porcentajeOcupacion"></div>
            </div>
          </div>

          <div class="card p-5">
            <p class="text-[11px] uppercase tracking-wider text-ink-400">Llegadas hoy</p>
            <p class="mt-1 font-display text-[30px] font-semibold leading-none text-ink-900">{{ d.llegadasHoy }}</p>
            <p class="mt-1 text-[11px] text-ink-500">Salidas: {{ d.salidasHoy }}</p>
            <a routerLink="/admin/reservas" class="mt-3 inline-block text-[11px] font-semibold text-brand-700 hover:underline">
              Ver reservas \u2192
            </a>
          </div>

          <div class="card p-5">
            <p class="text-[11px] uppercase tracking-wider text-ink-400">Por cobrar</p>
            <p class="mt-1 font-display text-[24px] font-semibold leading-none text-warn-700">
              {{ d.cuentasPorCobrar | soles }}
            </p>
            <p class="mt-1 text-[11px] text-ink-500">{{ d.reservasPendientes }} reservas pendientes</p>
            <a routerLink="/admin/reservas" class="mt-3 inline-block text-[11px] font-semibold text-brand-700 hover:underline">
              Gestionar \u2192
            </a>
          </div>

          <div class="card p-5">
            <p class="text-[11px] uppercase tracking-wider text-ink-400">Ingresos del mes</p>
            <p class="mt-1 font-display text-[24px] font-semibold leading-none text-brand-700">
              {{ d.ingresosMes | soles }}
            </p>
            <p class="mt-1 text-[11px] text-ink-500">{{ d.tareasPendientes }} tareas de limpieza</p>
            @if (auth.esAdmin() || auth.esGerente()) {
              <a routerLink="/admin/reportes" class="mt-3 inline-block text-[11px] font-semibold text-brand-700 hover:underline">
                Ver reportes \u2192
              </a>
            }
          </div>
        </div>

        <!-- Ocupaci\xF3n por sede -->
        @if (d.porSede.length > 1) {
          <div class="card overflow-hidden">
            <div class="border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Ocupaci\xF3n por sede</h2>
            </div>
            <table class="data-table">
              <thead>
                <tr><th>Sede</th><th>Habitaciones</th><th>Ocupadas</th><th>Ocupaci\xF3n</th></tr>
              </thead>
              <tbody>
                @for (s of d.porSede; track s.sedeId) {
                  <tr>
                    <td class="font-medium">{{ s.sedeNombre }}</td>
                    <td class="tabular-nums">{{ s.habitaciones }}</td>
                    <td class="tabular-nums">{{ s.ocupadas }}</td>
                    <td>
                      <span [class]="s.porcentaje > 70 ? 'badge-brand' : s.porcentaje > 30 ? 'badge-warn' : 'badge-neutral'">
                        {{ s.porcentaje }}%
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        <!-- Tareas pendientes -->
        @if (tareas().length > 0) {
          <div class="card overflow-hidden">
            <div class="flex items-center justify-between border-b border-ink-100 px-5 py-4">
              <h2 class="text-[12px] font-bold uppercase tracking-wider text-ink-900">Limpieza pendiente</h2>
              <a routerLink="/admin/tareas" class="text-[11px] font-semibold text-brand-700 hover:underline">Ver todas</a>
            </div>
            <ul class="divide-y divide-ink-100">
              @for (t of tareas().slice(0, 5); track t.id) {
                <li class="flex items-center justify-between px-5 py-3">
                  <div>
                    <p class="text-[12px] font-semibold text-ink-900">Habitaci\xF3n {{ t.habitacionNumero }}</p>
                    <p class="text-[10px] text-ink-400">{{ t.tipo }} \xB7 {{ t.prioridad }}</p>
                  </div>
                  <span [class]="t.prioridad === 'URGENTE' ? 'badge-danger' : 'badge-neutral'">{{ t.estado }}</span>
                </li>
              }
            </ul>
          </div>
        }
      } @else {
        <div class="card p-8 text-center text-[13px] text-ink-500">
          No se pudo cargar el dashboard.
        </div>
      }
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDashboardPage, { className: "AdminDashboardPage", filePath: "src/app/features/admin/admin-dashboard.page.ts", lineNumber: 148 });
})();
export {
  AdminDashboardPage
};
//# debugId=a8609e78-3fbd-5599-a0fd-80d7d9fadacf
//# sourceMappingURL=chunk-MXSNMYKA.js.map
