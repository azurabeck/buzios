import { Component, OnDestroy, inject } from '@angular/core';
import { QrCode } from '../../../componentes/qr-code/qr-code';
import { IdiomaService } from '../../../idioma.service';
import { InfoService } from '../../../info.service';

/**
 * Notícia do prêmio. A VEJA RIO não permite abrir a página dela dentro de outro site,
 * então a matéria da Prefeitura abre aqui e a da revista vai por QR code.
 */
@Component({
  selector: 'app-noticia',
  imports: [QrCode],
  templateUrl: './noticia.html',
  styleUrl: './noticia.scss',
})
export class Noticia implements OnDestroy {
  protected readonly idioma = inject(IdiomaService);
  protected readonly veja = 'https://vejario.abril.com.br/cidade/cerimonia-os-mais-amados/';
  protected readonly aberta = inject(InfoService).lendoNoticia;

  ngOnDestroy() {
    this.aberta.set(false);
  }
}
