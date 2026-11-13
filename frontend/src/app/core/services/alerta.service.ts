import { Injectable } from '@angular/core';
import Swal, { SweetAlertResult } from 'sweetalert2';

/**
 * Diálogos de confirmación y avisos.
 *
 * Sustituye a `window.confirm` y a los mensajes sueltos: SweetAlert2 da un
 * diálogo consistente, accesible y con el estilo del panel.
 *
 * Los colores replican la paleta del proyecto: negro para acciones normales,
 * rojo solo para lo destructivo (igual que en el resto de la interfaz, donde
 * el rojo está reservado a acciones irreversibles).
 */
@Injectable({ providedIn: 'root' })
export class AlertaService {

  /** Confirmación destructiva: borrar, cancelar, desactivar. */
  async confirmarPeligro(titulo: string, texto: string,
                         boton = 'Sí, continuar'): Promise<boolean> {
    const resultado = await Swal.fire({
      title: titulo,
      text: texto,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: boton,
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#b91c1c',
      cancelButtonColor: '#64748b',
      reverseButtons: true,
      focusCancel: true,
    });

    return resultado.isConfirmed;
  }

  /** Confirmación normal: guardar, aprobar, publicar. */
  async confirmar(titulo: string, texto: string,
                  boton = 'Confirmar'): Promise<boolean> {
    const resultado = await Swal.fire({
      title: titulo,
      text: texto,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: boton,
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#0b1220',
      cancelButtonColor: '#64748b',
      reverseButtons: true,
    });

    return resultado.isConfirmed;
  }

  /** Aviso informativo, sin botón de cancelar. */
  async info(titulo: string, texto: string): Promise<void> {
    await Swal.fire({
      title: titulo,
      text: texto,
      icon: 'info',
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#0b1220',
    });
  }

  async error(titulo: string, texto: string): Promise<void> {
    await Swal.fire({
      title: titulo,
      text: texto,
      icon: 'error',
      confirmButtonText: 'Cerrar',
      confirmButtonColor: '#b91c1c',
    });
  }

  async exito(titulo: string, texto?: string): Promise<void> {
    await Swal.fire({
      title: titulo,
      text: texto,
      icon: 'success',
      confirmButtonText: 'Listo',
      confirmButtonColor: '#a8851c',
      timer: texto ? undefined : 1800,
      timerProgressBar: !texto,
    });
  }

  /** Pide un texto corto (motivo de cancelación, código de operación...). */
  async pedirTexto(titulo: string, etiqueta: string,
                   obligatorio = true): Promise<string | null> {
    const resultado: SweetAlertResult<string> = await Swal.fire({
      title: titulo,
      input: 'text',
      inputLabel: etiqueta,
      inputPlaceholder: etiqueta,
      showCancelButton: true,
      confirmButtonText: 'Aceptar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#0b1220',
      cancelButtonColor: '#64748b',
      reverseButtons: true,
      inputValidator: (valor) => {
        if (!obligatorio) return null;
        return valor && valor.trim().length > 0
          ? null
          : 'Escribe un motivo antes de continuar.';
      },
    });

    if (!resultado.isConfirmed) return null;
    return (resultado.value ?? '').trim();
  }
}
