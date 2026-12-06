import { Component, computed, inject } from '@angular/core';
import { CONFIG } from '../../../config';
import { IdiomaService } from '../../../idioma.service';
import { InfoService } from '../../../info.service';
import { reais } from '../../../reserva.service';
import { regrasImportantes } from '../../../termos';

/** Valores dos pacotes ativos e as regras principais, sem agendamento. */
@Component({
  selector: 'app-valores',
  templateUrl: './valores.html',
  styleUrl: './valores.scss',
})
export class Valores {
  protected readonly idioma = inject(IdiomaService);
  protected readonly info = inject(InfoService);

  protected readonly pacotes = CONFIG.pacotesAtivos;
  protected readonly precos = CONFIG.precos;
  protected readonly reais = reais;
  protected readonly regras = computed(() => regrasImportantes(this.idioma.lang()));
}
