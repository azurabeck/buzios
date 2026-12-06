import { Component, inject, input } from '@angular/core';
import { IdiomaService } from '../../../idioma.service';

/** Foto com os passos de como funciona (à esquerda de valores e contato). */
@Component({
  selector: 'app-como-funciona',
  templateUrl: './como-funciona.html',
})
export class ComoFunciona {
  protected readonly idioma = inject(IdiomaService);
  readonly foto = input('fotos/joao.jpg');
  readonly credito = input('Lorraineoli / CC BY-SA 4.0');
}
