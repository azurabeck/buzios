import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { CONFIG } from '../../config';
import { IdiomaService } from '../../idioma.service';

/** Código de vídeo do YouTube: 11 letras, números, - ou _. */
const CODIGO = /^[\w-]{11}$/;

/**
 * Vídeo da página inicial, vindo do YouTube (não pesa no site).
 * Sem controles e sem clique: o passageiro não sai do site pelo vídeo.
 */
@Component({
  selector: 'app-filme',
  templateUrl: './filme.html',
  styleUrl: './filme.scss',
})
export class Filme {
  protected readonly idioma = inject(IdiomaService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly quadro = viewChild<ElementRef<HTMLIFrameElement>>('quadro');

  protected readonly capa = `url("${CONFIG.capa}")`;
  protected readonly tocando = signal(true);
  protected readonly carregou = signal(false);

  protected readonly codigo = computed(() => {
    const c = CONFIG.youtube[this.idioma.lang()].trim();
    return CODIGO.test(c) ? c : '';
  });

  /** O código foi validado acima, então o endereço é seguro. */
  protected readonly endereco = computed(() => {
    const c = this.codigo();
    if (!c) return null;
    const p = new URLSearchParams({
      autoplay: '1',
      mute: '1',
      loop: '1',
      playlist: c, // necessário para o loop
      controls: '0',
      disablekb: '1',
      fs: '0',
      iv_load_policy: '3',
      playsinline: '1',
      rel: '0',
      enablejsapi: '1',
      origin: location.origin,
    });
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${c}?${p}`,
    );
  });

  /** Volta a tocar (quando o tablet fica parado e o site reinicia). */
  tocar() {
    if (!this.tocando()) this.comando('playVideo');
  }

  protected alternar() {
    this.comando(this.tocando() ? 'pauseVideo' : 'playVideo');
  }

  private comando(func: 'playVideo' | 'pauseVideo') {
    this.quadro()?.nativeElement.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      'https://www.youtube-nocookie.com',
    );
    this.tocando.set(func === 'playVideo');
  }
}
