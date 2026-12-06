import { Component, computed, inject } from '@angular/core';
import { Janela } from '../../componentes/janela/janela';
import { IdiomaService } from '../../idioma.service';
import { PASSOS, Passo, ReservaService } from '../../reserva.service';
import { Dados } from './dados/dados';
import { Pacotes } from './pacotes/pacotes';
import { Quando } from './quando/quando';
import { Regras } from './regras/regras';
import { Resumo } from './resumo/resumo';
import { SeuPedido } from './seu-pedido/seu-pedido';

/** Janela com as opções de translado e o pedido em 5 passos. */
@Component({
  selector: 'app-agendamento',
  imports: [Janela, Pacotes, Quando, Dados, Regras, Resumo, SeuPedido],
  templateUrl: './agendamento.html',
})
export class Agendamento {
  protected readonly reserva = inject(ReservaService);
  private readonly idioma = inject(IdiomaService);

  protected readonly total = PASSOS.length;
  /** 0 quando só mostra as opções */
  protected readonly passo = computed(() => PASSOS.indexOf(this.reserva.tela() as Passo) + 1);

  protected readonly titulo = computed(() => {
    const t = this.idioma.t();
    const nomes = [t.opcoes, t.passo1, t.passo2, t.passo3, t.passo4, t.passo5];
    const i = this.passo();
    return i ? `${i}/${this.total} · ${nomes[i]}` : nomes[0];
  });
}
