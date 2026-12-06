import {
  Component,
  computed,
  ElementRef,
  effect,
  inject,
  input,
  output,
  untracked,
  viewChild,
} from '@angular/core';
import { IdiomaService } from '../../idioma.service';

/** Janela de tela cheia com os botões Voltar e Início sempre visíveis. */
@Component({
  selector: 'app-janela',
  templateUrl: './janela.html',
  styleUrl: './janela.scss',
})
export class Janela {
  protected readonly idioma = inject(IdiomaService);

  readonly aberta = input.required<boolean>();
  readonly titulo = input.required<string>();
  /** quando muda, a rolagem volta ao topo */
  readonly chave = input<unknown>();
  /** no tablet, a lista não volta ao topo ao trocar de tela */
  readonly manterLista = input(false);
  /** largura da foto à esquerda, ex.: '66%'; vazio usa a tela inteira */
  readonly lado = input('');
  /** altura da foto no tablet em pé */
  readonly ladoEmPe = input('46dvh');
  /** no celular, a foto vem depois do conteúdo */
  readonly fotoDepois = input(false);
  protected readonly dividida = computed(() => !!this.lado());
  /** passo atual e total; 0 esconde a barra de passos */
  readonly passo = input(0);
  readonly passos = input(0);

  readonly voltar = output<void>();
  readonly sair = output<void>();

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');
  private readonly conteudo = viewChild.required<ElementRef<HTMLElement>>('conteudo');

  constructor() {
    effect(() => {
      const aberta = this.aberta();
      const dialogo = this.dialogo().nativeElement;
      if (aberta && !dialogo.open) untracked(() => dialogo.showModal());
      else if (!aberta && dialogo.open) dialogo.close();
    });
    effect(() => {
      this.chave();
      const celular = matchMedia('(max-width: 699px)').matches;
      if (celular) this.dialogo().nativeElement.scrollTop = 0;
      else if (!this.manterLista()) this.conteudo().nativeElement.scrollTop = 0;
    });
  }

  /** Esc e o Voltar do Android voltam uma tela, sem sair do site. */
  protected aoCancelar(evento: Event) {
    evento.preventDefault();
    this.voltar.emit();
  }

  /** O navegador fechou sem deixar cancelar: volta uma tela e reabre se ainda houver o que mostrar. */
  protected aoFechar() {
    const dialogo = this.dialogo().nativeElement;
    if (dialogo.open || !this.aberta()) return;
    this.voltar.emit();
    setTimeout(() => {
      if (this.aberta() && !dialogo.open) dialogo.showModal();
    }, 50);
  }

  protected lista() {
    return Array.from({ length: this.passos() }, (_, i) => i + 1);
  }
}
