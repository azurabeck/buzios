import { Lang } from './textos';

/** Edite aqui. O resto do site se ajusta sozinho. */
export const CONFIG = {
  /** só números, com 55 + DDD */
  whatsapp: '5521975803541',
  /** só o nome do perfil, sem @ */
  instagram: '',
  /** nome de usuário do Telegram, sem @; vazio usa o número do WhatsApp */
  telegram: '',
  /** false: o site mostra valores e contato, sem formulário de reserva */
  agendamentoOnline: false,
  /** pacotes mostrados no site */
  pacotesAtivos: ['bate', 'trecho'] as ('bate' | 'dia' | 'noite' | 'trecho')[],
  /** endereço publicado. Ex.: 'https://meusite.com' */
  siteUrl: '',
  /** quem presta o serviço; aparece nos termos (exigido pelo Decreto 7.962/2013) */
  contratada: { nome: '', documento: '', endereco: '', contato: '' },
  /**
   * Vídeo do YouTube de cada idioma: o código depois de "v=" ou de "youtu.be/".
   * Ex.: https://youtu.be/AbCdEfGhIjK → 'AbCdEfGhIjK'. Vazio mostra só a foto.
   * Os vídeos ficam fora do site (Área de trabalho\Videos Buzios) para não pesar na Vercel.
   */
  youtube: { pt: '', en: '', es: '' } as Record<Lang, string>,
  /** foto que aparece enquanto o vídeo carrega ou quando não há vídeo (Unsplash, Ronaldo Gouvêa) */
  capa: 'https://images.unsplash.com/photo-1576721804094-1dbcdb671711?q=80&fm=jpg&w=1600',
  maxPessoas: 4,
  /** no tablet, apaga os dados e volta ao início */
  segundosInatividade: 90,
  /** com a notícia aberta, porque a rolagem dentro dela não conta como toque */
  segundosLendoNoticia: 300,
  precos: { bate: 600, dia: 1000, noite: 700, trecho: 400, horaExtra: 100, remarcar: 400 },
};

/** Endereço do site, vazio enquanto só roda no computador. */
export function enderecoSite() {
  const local = ['localhost', '127.0.0.1', ''].includes(location.hostname);
  return CONFIG.siteUrl || (local ? '' : document.baseURI);
}
