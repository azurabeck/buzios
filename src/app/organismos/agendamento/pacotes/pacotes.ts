import { Component, inject } from '@angular/core';
import { CONFIG } from '../../../config';
import { IdiomaService } from '../../../idioma.service';
import { PACOTES, PacoteId, ReservaService, reais } from '../../../reserva.service';

@Component({
  selector: 'app-pacotes',
  templateUrl: './pacotes.html',
  styleUrl: './pacotes.scss',
})
export class Pacotes {
  protected readonly idioma = inject(IdiomaService);
  private readonly reserva = inject(ReservaService);

  protected readonly ids = PACOTES.filter((id) => CONFIG.pacotesAtivos.includes(id));
  protected readonly precos = CONFIG.precos;
  protected readonly reais = reais;

  protected escolher(pacote: PacoteId) {
    this.reserva.mudar({ pacote });
    this.reserva.tela.set('quando');
  }
}
