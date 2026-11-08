import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ReservaService } from './reserva.service';
import { CrearReservaRequest, Reserva } from '../models/api.models';

/**
 * Fachada entre el buscador de la landing y el modulo de reservas.
 *
 * Existe para que la landing no dependa de los detalles del modulo de reservas
 * y para centralizar la navegacion al pago tras crear una reserva.
 */
@Injectable({ providedIn: 'root' })
export class ReservationSearchService {
  private readonly reservas = inject(ReservaService);
  private readonly router = inject(Router);

  crearReserva(request: CrearReservaRequest): Observable<Reserva> {
    return this.reservas.crear(request);
  }

  irAPago(reservaId: number): Promise<boolean> {
    return this.router.navigate(['/reservas', reservaId], {
      queryParams: { pagar: '1' },
    });
  }
}
