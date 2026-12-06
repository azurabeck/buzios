import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IdiomaService } from '../../../idioma.service';
import { InfoService } from '../../../info.service';
import { ReservaService } from '../../../reserva.service';
import { regrasImportantes } from '../../../termos';

/** Passo do aceite: pontos importantes em destaque e as confirmações. */
@Component({
  selector: 'app-regras',
  imports: [FormsModule],
  templateUrl: './regras.html',
  styleUrl: './regras.scss',
})
export class Regras {
  protected readonly idioma = inject(IdiomaService);
  protected readonly reserva = inject(ReservaService);
  protected readonly info = inject(InfoService);
  protected readonly erro = signal('');

  protected readonly importantes = computed(() => regrasImportantes(this.idioma.lang()));

  protected continuar() {
    const p = this.reserva.pedido();
    if (p.maior && p.termos) this.reserva.tela.set('resumo');
    else this.erro.set(this.idioma.t().erroAceite);
  }
}
