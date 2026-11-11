import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../config/environment';
import {
  CheckInRequest,
  CrearCargoRequest,
  CrearPagoRequest,
  CrearReservaRequest,
  Estadia,
  Folio,
  Pago,
  PagoQr,
  Reserva,
  ReservaResumen,
} from '../models/api.models';

/** Reservas, check-in/out, folio y pagos. */
@Injectable({ providedIn: 'root' })
export class ReservaService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  // ---- Reservas ----

  listar(filtros: {
    sedeId?: number;
    estado?: string;
    desde?: string;
    hasta?: string;
  } = {}): Observable<ReservaResumen[]> {
    let params = new HttpParams();
    if (filtros.sedeId) params = params.set('sedeId', filtros.sedeId);
    if (filtros.estado) params = params.set('estado', filtros.estado);
    if (filtros.desde) params = params.set('desde', filtros.desde);
    if (filtros.hasta) params = params.set('hasta', filtros.hasta);
    return this.http.get<ReservaResumen[]>(`${this.base}/reservas`, { params });
  }

  misReservas(): Observable<ReservaResumen[]> {
    return this.http.get<ReservaResumen[]>(`${this.base}/reservas/mias`);
  }

  obtener(id: number): Observable<Reserva> {
    return this.http.get<Reserva>(`${this.base}/reservas/${id}`);
  }

  porCodigo(codigo: string): Observable<Reserva> {
    return this.http.get<Reserva>(`${this.base}/reservas/codigo/${codigo}`);
  }

  crear(request: CrearReservaRequest): Observable<Reserva> {
    return this.http.post<Reserva>(`${this.base}/reservas`, request);
  }

  cancelar(id: number, motivo?: string): Observable<Reserva> {
    return this.http.post<Reserva>(`${this.base}/reservas/${id}/cancelar`, { motivo });
  }

  // ---- Estadia ----

  checkIn(reservaId: number, request: CheckInRequest): Observable<Estadia> {
    return this.http.post<Estadia>(`${this.base}/reservas/${reservaId}/check-in`, request);
  }

  checkOut(estadiaId: number, observaciones?: string): Observable<Estadia> {
    return this.http.post<Estadia>(`${this.base}/estadias/${estadiaId}/check-out`, {
      observaciones,
      cerrarFolio: true,
    });
  }

  estadiasActivas(): Observable<Estadia[]> {
    return this.http.get<Estadia[]>(`${this.base}/estadias/activas`);
  }

  // ---- Folio ----

  folio(reservaId: number): Observable<Folio> {
    return this.http.get<Folio>(`${this.base}/reservas/${reservaId}/folio`);
  }

  agregarCargo(reservaId: number, request: CrearCargoRequest): Observable<any> {
    return this.http.post(`${this.base}/reservas/${reservaId}/cargos`, request);
  }

  anularCargo(cargoId: number, motivo: string): Observable<any> {
    return this.http.post(`${this.base}/cargos/${cargoId}/anular`, { motivo });
  }

  // ---- Pagos ----

  registrarPago(reservaId: number, request: CrearPagoRequest): Observable<Pago> {
    return this.http.post<Pago>(`${this.base}/reservas/${reservaId}/pagos`, request);
  }

  /**
   * Genera el QR del depósito (pasarela simulada).
   * Es idempotente: pedirlo dos veces reutiliza el pago pendiente.
   */
  qrDeposito(reservaId: number): Observable<PagoQr> {
    return this.http.get<PagoQr>(`${this.base}/reservas/${reservaId}/pago/qr`);
  }

  aprobarPago(pagoId: number, codigoOperacion?: string): Observable<Pago> {
    return this.http.post<Pago>(`${this.base}/pagos/${pagoId}/aprobar`, { codigoOperacion });
  }

  rechazarPago(pagoId: number, motivo: string, observacion?: string): Observable<Pago> {
    return this.http.post<Pago>(`${this.base}/pagos/${pagoId}/rechazar`, { motivo, observacion });
  }

  pagosPendientes(): Observable<Pago[]> {
    return this.http.get<Pago[]>(`${this.base}/pagos/pendientes`);
  }
}
