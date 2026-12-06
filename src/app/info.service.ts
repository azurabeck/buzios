import { Injectable, signal } from '@angular/core';
import { LUGARES } from './lugares';

/** 'lugar:<id>' mostra um lugar. */
export type TelaInfo = 'noticia' | 'termos' | 'valores' | 'contato' | `lugar:${string}`;

/** Telas de informação: valores, contato, lugares, notícia e termos. */
@Injectable({ providedIn: 'root' })
export class InfoService {
  readonly tela = signal<TelaInfo | null>(null);
  /** matéria externa aberta dentro da página */
  readonly lendoNoticia = signal(false);
  /** de onde vieram os termos e o contato, para o Voltar */
  private readonly anterior: Partial<Record<'termos' | 'contato', TelaInfo | null>> = {};

  /** Abre o Saiba mais já com o primeiro lugar. */
  explorar() {
    this.abrirLugar(LUGARES[0].id);
  }

  abrirLugar(id: string) {
    this.tela.set(`lugar:${id}`);
  }

  abrirTermos() {
    this.abrir('termos');
  }

  /** Abre termos ou contato lembrando a tela de onde a pessoa veio. */
  abrir(tela: 'termos' | 'contato') {
    const atual = this.tela();
    if (atual !== tela) this.anterior[tela] = atual;
    this.tela.set(tela);
  }

  voltar() {
    const tela = this.tela();
    if (this.lendoNoticia()) this.lendoNoticia.set(false);
    else if (tela === 'termos' || tela === 'contato') this.tela.set(this.anterior[tela] ?? null);
    else this.tela.set(null);
  }
}
