import { Injectable, computed, effect, signal } from '@angular/core';
import { Lang, TEXTOS } from './textos';

/** Idioma escolhido e os textos dele. */
@Injectable({ providedIn: 'root' })
export class IdiomaService {
  readonly lang = signal<Lang>('pt');
  readonly t = computed(() => TEXTOS[this.lang()]);

  constructor() {
    effect(() => (document.documentElement.lang = this.t().locale));
  }
}
