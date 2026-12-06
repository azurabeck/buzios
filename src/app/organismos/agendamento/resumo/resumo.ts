import { Component, computed, inject } from '@angular/core';
import { QrCode } from '../../../componentes/qr-code/qr-code';
import { CONFIG } from '../../../config';
import { IdiomaService } from '../../../idioma.service';
import { ReservaService } from '../../../reserva.service';

@Component({
  selector: 'app-resumo',
  imports: [QrCode],
  templateUrl: './resumo.html',
  styleUrl: './resumo.scss',
})
export class Resumo {
  protected readonly idioma = inject(IdiomaService);
  protected readonly reserva = inject(ReservaService);

  protected readonly temWhats = !!CONFIG.whatsapp;

  protected readonly regras = computed(() => {
    const { pacote } = this.reserva.pedido();
    return pacote === 'dia' || pacote === 'noite' ? this.idioma.t()[pacote].d : '';
  });
}
