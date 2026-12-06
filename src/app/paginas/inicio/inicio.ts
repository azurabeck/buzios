import { Component, OnDestroy, effect, inject, untracked, viewChild } from '@angular/core';
import { Filme } from '../../componentes/filme/filme';
import { QrCode } from '../../componentes/qr-code/qr-code';
import { CONFIG, enderecoSite } from '../../config';
import { IdiomaService } from '../../idioma.service';
import { InfoService } from '../../info.service';
import { Agendamento } from '../../organismos/agendamento/agendamento';
import { Informacoes } from '../../organismos/informacoes/informacoes';
import { ReservaService, reais } from '../../reserva.service';
import { Lang } from '../../textos';

@Component({
  selector: 'app-inicio',
  imports: [Filme, QrCode, Agendamento, Informacoes],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
  host: {
    '(document:pointerdown)': 'acordar()',
    '(document:keydown)': 'acordar()',
    '(document:input)': 'acordar()',
  },
})
export class Inicio implements OnDestroy {
  protected readonly idioma = inject(IdiomaService);
  protected readonly reserva = inject(ReservaService);
  protected readonly info = inject(InfoService);
  private readonly filme = viewChild.required(Filme);
  private relogio?: ReturnType<typeof setTimeout>;

  constructor() {
    // link da cópia dos termos
    if (location.hash === '#termos') this.info.tela.set('termos');
    effect(() => {
      this.info.lendoNoticia();
      untracked(() => this.acordar());
    });
  }

  protected readonly idiomas: Lang[] = ['pt', 'en', 'es'];
  protected readonly menorPreco = reais(
    Math.min(...CONFIG.pacotesAtivos.map((id) => CONFIG.precos[id])),
  );
  protected readonly endereco = enderecoSite();
  protected readonly agendamento = CONFIG.agendamentoOnline;

  ngOnDestroy() {
    clearTimeout(this.relogio);
  }

  /** No tablet, apaga os dados e volta ao início se ninguém tocar. */
  protected acordar() {
    clearTimeout(this.relogio);
    const segundos = this.info.lendoNoticia()
      ? CONFIG.segundosLendoNoticia
      : CONFIG.segundosInatividade;
    this.relogio = setTimeout(() => {
      if (!matchMedia('(min-width: 700px)').matches) return;
      this.info.tela.set(null);
      this.reserva.fechar();
      this.idioma.lang.set('pt');
      this.filme().tocar();
    }, segundos * 1000);
  }
}
