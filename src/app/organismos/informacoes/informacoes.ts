import { Component, computed, inject } from '@angular/core';
import { Janela } from '../../componentes/janela/janela';
import { IdiomaService } from '../../idioma.service';
import { InfoService } from '../../info.service';
import { LUGARES } from '../../lugares';
import { ReservaService } from '../../reserva.service';
import { LugarDetalhe } from './lugar-detalhe/lugar-detalhe';
import { Lugares } from './lugares/lugares';
import { Noticia } from './noticia/noticia';
import { Termos } from './termos/termos';
import { ComoFunciona } from './como-funciona/como-funciona';
import { Contato } from './contato/contato';
import { Valores } from './valores/valores';

/** Saiba mais (foto à esquerda, lugares à direita) e, em outra janela, os termos. */
@Component({
  selector: 'app-informacoes',
  imports: [Janela, Lugares, LugarDetalhe, Noticia, Termos, ComoFunciona, Valores, Contato],
  templateUrl: './informacoes.html',
})
export class Informacoes {
  protected readonly idioma = inject(IdiomaService);
  protected readonly info = inject(InfoService);
  private readonly reserva = inject(ReservaService);

  protected readonly lugar = computed(() => {
    const tela = this.info.tela();
    return tela?.startsWith('lugar:') ? LUGARES.find((l) => l.id === tela.slice(6)) : undefined;
  });

  protected readonly explorando = computed(() => {
    const tela = this.info.tela();
    return tela === 'noticia' || !!tela?.startsWith('lugar:');
  });

  /** Fecha também o agendamento, se os termos foram abertos por lá. */
  protected inicio() {
    this.info.tela.set(null);
    this.reserva.fechar();
  }
}
