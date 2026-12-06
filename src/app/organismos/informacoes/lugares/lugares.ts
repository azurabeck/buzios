import { Component, inject } from '@angular/core';
import { IdiomaService } from '../../../idioma.service';
import { InfoService } from '../../../info.service';
import { GRUPOS, LUGARES } from '../../../lugares';

/** Fotos dos lugares para escolher, divididas por grupo. */
@Component({
  selector: 'app-lugares',
  templateUrl: './lugares.html',
  styleUrl: './lugares.scss',
})
export class Lugares {
  protected readonly idioma = inject(IdiomaService);
  protected readonly info = inject(InfoService);

  protected readonly grupos = GRUPOS.map((id) => ({
    id,
    lugares: LUGARES.filter((l) => l.grupo === id),
  }));
}
