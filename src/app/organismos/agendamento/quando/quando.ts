import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Chips, Opcao } from '../../../componentes/chips/chips';
import { CONFIG } from '../../../config';
import { IdiomaService } from '../../../idioma.service';
import { Pedido, ReservaService, amanha, horaTxt, reais } from '../../../reserva.service';

const HORAS_RETORNO = [18, 19, 20, 21, 22];

@Component({
  selector: 'app-quando',
  imports: [FormsModule, Chips],
  templateUrl: './quando.html',
  styleUrl: './quando.scss',
})
export class Quando {
  protected readonly idioma = inject(IdiomaService);
  protected readonly reserva = inject(ReservaService);

  protected readonly minimo = amanha();
  protected readonly erro = signal('');

  protected readonly pessoas: Opcao<number>[] = Array.from(
    { length: CONFIG.maxPessoas },
    (_, i) => ({ valor: i + 1, texto: String(i + 1) }),
  );

  protected readonly pets = computed<Opcao<boolean>[]>(() => [
    { valor: false, texto: this.idioma.t().nao },
    { valor: true, texto: this.idioma.t().sim },
  ]);

  protected readonly retornos = computed<Opcao<Pedido['retorno']>[]>(() =>
    [...HORAS_RETORNO, 'amanha' as const].map((retorno) => ({
      valor: retorno,
      texto: retorno === 'amanha' ? this.idioma.t().amanha : horaTxt(retorno, this.idioma.lang()),
      detalhe: reais(this.reserva.calcular({ ...this.reserva.pedido(), retorno })),
    })),
  );

  protected readonly sentidos = computed<Opcao<Pedido['sentido']>[]>(() => [
    { valor: 'ida', texto: this.idioma.t().ida },
    { valor: 'volta', texto: this.idioma.t().volta },
  ]);

  protected continuar() {
    const p = this.reserva.pedido();
    const t = this.idioma.t();
    if (!p.data || (p.pacote === 'trecho' && !p.hora)) this.erro.set(t.erro);
    else if (p.data < amanha()) this.erro.set(t.erroData);
    else if (!this.reserva.cabe(p)) this.erro.set(t.erroVagas);
    else this.reserva.tela.set('dados');
  }
}
