import { Component, computed, inject } from '@angular/core';
import { QrCode } from '../../../componentes/qr-code/qr-code';
import { CONFIG, enderecoSite } from '../../../config';
import { IdiomaService } from '../../../idioma.service';
import { InfoService } from '../../../info.service';
import { TERMOS, VERSAO_TERMOS } from '../../../termos';

@Component({
  selector: 'app-termos',
  imports: [QrCode],
  templateUrl: './termos.html',
  styleUrl: './termos.scss',
})
export class Termos {
  protected readonly idioma = inject(IdiomaService);
  protected readonly info = inject(InfoService);

  protected readonly versao = VERSAO_TERMOS;
  protected readonly contratada = CONFIG.contratada;
  /** link para a pessoa guardar os termos no próprio celular */
  protected readonly copia = enderecoSite() ? enderecoSite() + '#termos' : '';
  protected readonly secoes = computed(() => TERMOS[this.idioma.lang()]);
}
