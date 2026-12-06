import { Component, computed, inject, input } from '@angular/core';
import { IdiomaService } from '../../../idioma.service';
import { InfoService } from '../../../info.service';
import { Lugar } from '../../../lugares';

/** Foto grande e texto de um lugar. */
@Component({
  selector: 'app-lugar-detalhe',
  templateUrl: './lugar-detalhe.html',
  styleUrl: './lugar-detalhe.scss',
})
export class LugarDetalhe {
  protected readonly idioma = inject(IdiomaService);
  protected readonly info = inject(InfoService);

  readonly lugar = input.required<Lugar>();
  protected readonly texto = computed(() => this.lugar().textos[this.idioma.lang()]);
}
