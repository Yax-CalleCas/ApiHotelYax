import { Pipe, PipeTransform, inject } from '@angular/core';
import { ImagenService } from '../../core/services/imagen.service';

/**
 * Convierte la ruta guardada en `imagenUrl` a una URL utilizable en `<img>`.
 *
 * El backend y el frontend viven en dominios distintos en Render, así que una
 * ruta relativa como `/api/imagenes/42` apuntaría al sitio estático y daría
 * 404. Este pipe la resuelve contra la URL del API.
 *
 *   <img [src]="categoria.imagenUrl | imagenUrl" />
 */
@Pipe({ name: 'imagenUrl' })
export class ImagenUrlPipe implements PipeTransform {
  private readonly imagenes = inject(ImagenService);

  transform(valor: string | null | undefined): string | null {
    return this.imagenes.urlAbsoluta(valor);
  }
}
