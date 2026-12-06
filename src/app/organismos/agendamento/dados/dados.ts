import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IdiomaService } from '../../../idioma.service';
import { ReservaService } from '../../../reserva.service';

@Component({
  selector: 'app-dados',
  imports: [FormsModule],
  templateUrl: './dados.html',
  styleUrl: './dados.scss',
})
export class Dados {
  protected readonly idioma = inject(IdiomaService);
  protected readonly reserva = inject(ReservaService);

  protected readonly erro = signal('');

  protected continuar() {
    const p = this.reserva.pedido();
    const completo = p.nome.trim() && p.embarque.trim() && p.verificado;
    if (completo) this.reserva.tela.set('regras');
    else this.erro.set(this.idioma.t().erro);
  }
}
