import {
  RouterLink
} from "./chunk-DJ6P6BD5.js";
import {
  InventarioService
} from "./chunk-D3FJW2DC.js";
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
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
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
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-JB7QPBK4.js";

// src/app/features/admin/admin-reservas.page.ts
var _c0 = () => [1, 2, 3];
var _c1 = (a0) => ["/reservas", a0];
var _forTrack0 = ($index, $item) => $item.id;
function AdminReservasPage_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    \u0275\u0275property("ngValue", s_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r1.nombre);
  }
}
function AdminReservasPage_Conditional_40_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 24);
  }
}
function AdminReservasPage_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275repeaterCreate(1, AdminReservasPage_Conditional_40_For_2_Template, 1, 0, "div", 24, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function AdminReservasPage_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 22);
  }
}
function AdminReservasPage_Conditional_42_For_17_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r2.huespedTelefono);
  }
}
function AdminReservasPage_Conditional_42_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "p", 28);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, AdminReservasPage_Conditional_42_For_17_Conditional_6_Template, 2, 1, "p", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 30);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "fechaCorta");
    \u0275\u0275pipe(10, "fechaCorta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td")(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "estadoReserva");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 31);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "soles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td", 26)(19, "a", 32);
    \u0275\u0275text(20, "Ver");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r2.codigo);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r2.huespedNombre);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r2.huespedTelefono ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(9, 10, r_r2.checkIn), " \u2192 ", \u0275\u0275pipeBind1(10, 12, r_r2.checkOut), " ");
    \u0275\u0275advance(4);
    \u0275\u0275classMap(ctx_r2.claseEstado(r_r2.estado));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 14, r_r2.estado));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 16, r_r2.montoTotal));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(18, _c1, r_r2.id));
  }
}
function AdminReservasPage_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "table", 25)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "C\xF3digo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Hu\xE9sped");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Fechas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Estado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 26);
    \u0275\u0275text(13, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275repeaterCreate(16, AdminReservasPage_Conditional_42_For_17_Template, 21, 20, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(16);
    \u0275\u0275repeater(ctx_r2.reservas());
  }
}
var AdminReservasPage = class _AdminReservasPage {
  reservasService = inject(ReservaService);
  inventario = inject(InventarioService);
  notify = inject(NotificationService);
  reservas = signal(
    [],
    ...ngDevMode ? [{ debugName: "reservas" }] : (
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
  cargando = signal(
    true,
    ...ngDevMode ? [{ debugName: "cargando" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sedeId = 1;
  estado = "";
  desde = "";
  hasta = "";
  ngOnInit() {
    this.inventario.sedes().subscribe((data) => {
      this.sedes.set(data);
      if (data.length > 0)
        this.sedeId = data[0].id;
      this.cargar();
    });
  }
  cargar() {
    this.cargando.set(true);
    this.reservasService.listar({
      sedeId: this.sedeId,
      estado: this.estado || void 0,
      desde: this.desde || void 0,
      hasta: this.hasta || void 0
    }).subscribe({
      next: (data) => {
        this.reservas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
        this.notify.error("No se pudieron cargar las reservas.");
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
        return "badge-brand";
      case "COMPLETADA":
        return "badge-neutral";
      case "CANCELADA":
        return "badge-danger";
      default:
        return "badge-neutral";
    }
  }
  static \u0275fac = function AdminReservasPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminReservasPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminReservasPage, selectors: [["app-admin-reservas"]], decls: 43, vars: 5, consts: [[1, "space-y-5"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-brand-700"], [1, "mt-1", "font-display", "text-[26px]", "font-semibold", "tracking-tight", "text-ink-900"], [1, "mt-1", "text-[13px]", "text-ink-500"], [1, "card", "p-4"], [1, "grid", "gap-3", "sm:grid-cols-4"], ["for", "sede", 1, "label", "text-[11px]"], ["id", "sede", 1, "field", 3, "ngModelChange", "change", "ngModel"], [3, "ngValue"], ["for", "estado", 1, "label", "text-[11px]"], ["id", "estado", 1, "field", 3, "ngModelChange", "change", "ngModel"], ["value", ""], ["value", "PENDIENTE"], ["value", "CONFIRMADA"], ["value", "EN_CURSO"], ["value", "COMPLETADA"], ["value", "CANCELADA"], ["for", "desde", 1, "label", "text-[11px]"], ["id", "desde", "type", "date", 1, "field", 3, "ngModelChange", "change", "ngModel"], ["for", "hasta", 1, "label", "text-[11px]"], ["id", "hasta", "type", "date", 1, "field", 3, "ngModelChange", "change", "ngModel"], [1, "space-y-3"], ["icono", "\u{1F4CB}", "titulo", "Sin reservas", "mensaje", "No hay reservas con los filtros seleccionados."], [1, "table-wrap"], [1, "card", "h-24", "animate-pulse"], [1, "data-table", "min-w-[900px]"], [1, "text-right"], [1, "font-mono", "text-[11px]", "font-semibold"], [1, "text-[12px]", "font-medium", "text-ink-900"], [1, "text-[10px]", "text-ink-400"], [1, "whitespace-nowrap", "text-[11px]", "text-ink-600"], [1, "text-right", "font-medium", "tabular-nums"], [1, "btn-ghost", "btn-sm", 3, "routerLink"]], template: function AdminReservasPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "p", 1);
      \u0275\u0275text(3, "Operaci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1", 2);
      \u0275\u0275text(5, "Reservas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 3);
      \u0275\u0275text(7, "Llegadas, salidas y gesti\xF3n del ciclo de reserva.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "div")(11, "label", 6);
      \u0275\u0275text(12, "Sede");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "select", 7);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminReservasPage_Template_select_ngModelChange_13_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.sedeId, $event) || (ctx.sedeId = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminReservasPage_Template_select_change_13_listener() {
        return ctx.cargar();
      });
      \u0275\u0275repeaterCreate(14, AdminReservasPage_For_15_Template, 2, 2, "option", 8, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div")(17, "label", 9);
      \u0275\u0275text(18, "Estado");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "select", 10);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminReservasPage_Template_select_ngModelChange_19_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.estado, $event) || (ctx.estado = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminReservasPage_Template_select_change_19_listener() {
        return ctx.cargar();
      });
      \u0275\u0275elementStart(20, "option", 11);
      \u0275\u0275text(21, "Todos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "option", 12);
      \u0275\u0275text(23, "Pendientes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "option", 13);
      \u0275\u0275text(25, "Confirmadas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "option", 14);
      \u0275\u0275text(27, "En curso");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "option", 15);
      \u0275\u0275text(29, "Completadas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "option", 16);
      \u0275\u0275text(31, "Canceladas");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(32, "div")(33, "label", 17);
      \u0275\u0275text(34, "Desde");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "input", 18);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminReservasPage_Template_input_ngModelChange_35_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.desde, $event) || (ctx.desde = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminReservasPage_Template_input_change_35_listener() {
        return ctx.cargar();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div")(37, "label", 19);
      \u0275\u0275text(38, "Hasta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "input", 20);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AdminReservasPage_Template_input_ngModelChange_39_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.hasta, $event) || (ctx.hasta = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminReservasPage_Template_input_change_39_listener() {
        return ctx.cargar();
      });
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(40, AdminReservasPage_Conditional_40_Template, 3, 1, "div", 21)(41, AdminReservasPage_Conditional_41_Template, 1, 0, "app-empty-state", 22)(42, AdminReservasPage_Conditional_42_Template, 18, 0, "div", 23);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.sedeId);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.sedes());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.estado);
      \u0275\u0275control();
      \u0275\u0275advance(16);
      \u0275\u0275twoWayProperty("ngModel", ctx.desde);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.hasta);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 40 : ctx.reservas().length === 0 ? 41 : 42);
    }
  }, dependencies: [CommonModule, RouterLink, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, EmptyStateComponent, SolesPipe, FechaCortaPipe, EstadoReservaPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminReservasPage, [{
    type: Component,
    args: [{
      selector: "app-admin-reservas",
      standalone: true,
      imports: [CommonModule, RouterLink, FormsModule, SolesPipe, FechaCortaPipe, EstadoReservaPipe, EmptyStateComponent],
      template: `
    <div class="space-y-5">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">Operaci\xF3n</p>
        <h1 class="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink-900">Reservas</h1>
        <p class="mt-1 text-[13px] text-ink-500">Llegadas, salidas y gesti\xF3n del ciclo de reserva.</p>
      </div>

      <!-- Filtros -->
      <div class="card p-4">
        <div class="grid gap-3 sm:grid-cols-4">
          <div>
            <label for="sede" class="label text-[11px]">Sede</label>
            <select id="sede" class="field" [(ngModel)]="sedeId" (change)="cargar()">
              @for (s of sedes(); track s.id) {
                <option [ngValue]="s.id">{{ s.nombre }}</option>
              }
            </select>
          </div>
          <div>
            <label for="estado" class="label text-[11px]">Estado</label>
            <select id="estado" class="field" [(ngModel)]="estado" (change)="cargar()">
              <option value="">Todos</option>
              <option value="PENDIENTE">Pendientes</option>
              <option value="CONFIRMADA">Confirmadas</option>
              <option value="EN_CURSO">En curso</option>
              <option value="COMPLETADA">Completadas</option>
              <option value="CANCELADA">Canceladas</option>
            </select>
          </div>
          <div>
            <label for="desde" class="label text-[11px]">Desde</label>
            <input id="desde" type="date" class="field" [(ngModel)]="desde" (change)="cargar()" />
          </div>
          <div>
            <label for="hasta" class="label text-[11px]">Hasta</label>
            <input id="hasta" type="date" class="field" [(ngModel)]="hasta" (change)="cargar()" />
          </div>
        </div>
      </div>

      @if (cargando()) {
        <div class="space-y-3">
          @for (n of [1, 2, 3]; track n) {
            <div class="card h-24 animate-pulse"></div>
          }
        </div>
      } @else if (reservas().length === 0) {
        <app-empty-state icono="\u{1F4CB}" titulo="Sin reservas" mensaje="No hay reservas con los filtros seleccionados." />
      } @else {
        <div class="table-wrap">
          <table class="data-table min-w-[900px]">
            <thead>
              <tr>
                <th>C\xF3digo</th>
                <th>Hu\xE9sped</th>
                <th>Fechas</th>
                <th>Estado</th>
                <th class="text-right">Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              @for (r of reservas(); track r.id) {
                <tr>
                  <td class="font-mono text-[11px] font-semibold">{{ r.codigo }}</td>
                  <td>
                    <p class="text-[12px] font-medium text-ink-900">{{ r.huespedNombre }}</p>
                    @if (r.huespedTelefono) {
                      <p class="text-[10px] text-ink-400">{{ r.huespedTelefono }}</p>
                    }
                  </td>
                  <td class="whitespace-nowrap text-[11px] text-ink-600">
                    {{ r.checkIn | fechaCorta }} \u2192 {{ r.checkOut | fechaCorta }}
                  </td>
                  <td>
                    <span [class]="claseEstado(r.estado)">{{ r.estado | estadoReserva }}</span>
                  </td>
                  <td class="text-right font-medium tabular-nums">{{ r.montoTotal | soles }}</td>
                  <td class="text-right">
                    <a [routerLink]="['/reservas', r.id]" class="btn-ghost btn-sm">Ver</a>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminReservasPage, { className: "AdminReservasPage", filePath: "src/app/features/admin/admin-reservas.page.ts", lineNumber: 108 });
})();
export {
  AdminReservasPage
};
//# debugId=0c0dd6e4-e01a-56c8-bb59-31d8c3e73680
//# sourceMappingURL=chunk-JOKDRKVK.js.map
