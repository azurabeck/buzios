import { Component, inject, input } from '@angular/core';
import { IdiomaService } from '../../../idioma.service';
import { PacoteId, ReservaService, reais } from '../../../reserva.service';

const FOTOS: Record<PacoteId, string> = {
  bate: 'fotos/joao.jpg',
  dia: 'fotos/tartaruga.jpg',
  noite: 'fotos/pier.jpg',
  trecho: 'fotos/abertura.jpg',
};

/** Foto com o resumo do pedido, que muda a cada escolha. */
@Component({
  selector: 'app-seu-pedido',
  templateUrl: './seu-pedido.html',
  styleUrl: './seu-pedido.scss',
})
export class SeuPedido {
  protected readonly idioma = inject(IdiomaService);
  protected readonly reserva = inject(ReservaService);
  protected readonly reais = reais;
  protected readonly fotos = FOTOS;

  /** antes de escolher o pacote */
  readonly vazio = input(false);
}
