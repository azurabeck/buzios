import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { CONFIG } from '../../config';
import { IdiomaService } from '../../idioma.service';

/** Vídeo da página inicial, com botão de pausa. */
@Component({
  selector: 'app-filme',
  templateUrl: './filme.html',
  styleUrl: './filme.scss',
})
export class Filme {
  protected readonly idioma = inject(IdiomaService);
  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');

  protected readonly capa = `url("${CONFIG.capa}")`;
  protected readonly pronto = signal(false);
  protected readonly falhou = signal(false);
  protected readonly tocando = signal(false);

  /** Um vídeo por idioma, menor no celular. */
  protected readonly fonte = computed(() => {
    const videos = CONFIG.videos[this.idioma.lang()];
    return matchMedia('(max-width: 699px)').matches ? videos.celular : videos.tablet;
  });

  constructor() {
    effect(() => {
      const el = this.video().nativeElement;
      el.muted = true; // sem isso o navegador bloqueia o início automático
      this.falhou.set(false);
      el.src = this.fonte();
      this.tocar();
    });
  }

  tocar() {
    this.video()
      .nativeElement.play()
      .catch(() => {});
  }

  protected alternar() {
    const el = this.video().nativeElement;
    if (el.paused) this.tocar();
    else el.pause();
  }
}
