import { Injectable, computed, inject, signal } from '@angular/core';
import { CONFIG, enderecoSite } from './config';
import { IdiomaService } from './idioma.service';
import { VERSAO_TERMOS } from './termos';
import { Lang, TEXTOS } from './textos';

export const PACOTES = ['bate', 'dia', 'noite', 'trecho'] as const;
export type PacoteId = (typeof PACOTES)[number];

export const PASSOS = ['pacotes', 'quando', 'dados', 'regras', 'resumo'] as const;
export type Passo = (typeof PASSOS)[number];
/** 'opcoes' é só a lista de pacotes, sem numeração de passo. */
export type Tela = 'opcoes' | Passo;

export interface Pedido {
  pacote: PacoteId;
  data: string;
  pessoas: number;
  /** ocupa um dos lugares do carro */
  pet: boolean;
  /** hora de retorno ou 'amanha' (só no Dia com motorista) */
  retorno: number | 'amanha';
  sentido: 'ida' | 'volta';
  hora: string;
  nome: string;
  embarque: string;
  verificado: boolean;
  /** responsável com 18 anos ou mais */
  maior: boolean;
  termos: boolean;
}

const novoPedido = (): Pedido => ({
  pacote: 'bate',
  data: '',
  pessoas: 2,
  pet: false,
  retorno: 18,
  sentido: 'ida',
  hora: '',
  nome: '',
  embarque: '',
  verificado: false,
  maior: false,
  termos: false,
});

export const reais = (valor: number) => 'R$ ' + valor.toLocaleString('pt-BR');

export const horaTxt = (hora: number, lang: Lang) =>
  lang === 'en' ? `${hora - 12} pm` : lang === 'es' ? `${hora} h` : `${hora}h`;

/** Primeira data que pode ser escolhida (aaaa-mm-dd). */
export function amanha() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const dois = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
}

/** Estado do agendamento: tela aberta, pedido, total e mensagem. */
@Injectable({ providedIn: 'root' })
export class ReservaService {
  private readonly idioma = inject(IdiomaService);

  readonly tela = signal<Tela | null>(null);
  readonly pedido = signal(novoPedido());

  readonly total = computed(() => this.calcular(this.pedido()));
  readonly linhas = computed(() => this.montarLinhas(this.idioma.lang()));

  /** A mensagem chega sempre em português para o motorista. */
  readonly linkWhats = computed(() => {
    const msg = [
      'Pedido Búzios',
      ...this.montarLinhas('pt').map(([campo, valor]) => `${campo}: ${valor}`),
      'Uber Verificado: sim (a conferir)',
      'Responsável: maior de 18 anos',
      `Termos de serviço: aceitos (versão ${VERSAO_TERMOS})${enderecoSite() ? ' ' + enderecoSite() + '#termos' : ''}`,
      'Idioma: ' + this.idioma.lang().toUpperCase(),
    ].join('\n');
    return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  });

  mudar(parte: Partial<Pedido>) {
    this.pedido.update((atual) => ({ ...atual, ...parte }));
  }

  /** Pessoas e pet cabem no carro? */
  cabe(p: Pedido) {
    return p.pessoas + (p.pet ? 1 : 0) <= CONFIG.maxPessoas;
  }

  voltar() {
    const i = PASSOS.indexOf(this.tela() as Passo);
    if (i > 0) this.tela.set(PASSOS[i - 1]);
    else this.fechar();
  }

  /** Fecha e apaga os dados. */
  fechar() {
    this.tela.set(null);
    this.pedido.set(novoPedido());
  }

  calcular(p: Pedido) {
    const precos = CONFIG.precos;
    if (p.pacote !== 'dia') return precos[p.pacote];
    return (
      precos.dia + (p.retorno === 'amanha' ? precos.remarcar : (p.retorno - 18) * precos.horaExtra)
    );
  }

  private montarLinhas(lang: Lang): [string, string][] {
    const t = TEXTOS[lang];
    const p = this.pedido();
    const data = p.data
      ? new Date(p.data + 'T12:00').toLocaleDateString(t.locale, {
          weekday: 'short',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        })
      : '';
    const linhas: [string, string][] = [
      [t.translado, t[p.pacote].n],
      [t.data, data],
      [t.pessoas, String(p.pessoas)],
      [t.pet, p.pet ? t.petResumo : t.nao],
    ];
    if (p.pacote === 'dia') {
      linhas.push([t.retorno, p.retorno === 'amanha' ? t.amanha : horaTxt(p.retorno, lang)]);
    }
    if (p.pacote === 'trecho') linhas.push([t.sentido, t[p.sentido]], [t.hora, p.hora]);
    linhas.push([t.nome, p.nome], [t.embarque, p.embarque], [t.total, reais(this.calcular(p))]);
    return linhas;
  }
}
