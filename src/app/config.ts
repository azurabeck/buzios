import { Lang } from './textos';

export interface VideoIdioma {
  tablet: string;
  celular: string;
}

const video = (lang: Lang): VideoIdioma => ({
  tablet: `video/filme-${lang}-tablet.mp4`,
  celular: `video/filme-${lang}-celular.mp4`,
});

/** Edite aqui. O resto do site se ajusta sozinho. */
export const CONFIG = {
  /** só números, com 55 + DDD */
  whatsapp: '5521975803541',
  /** só o nome do perfil, sem @ */
  instagram: '',
  /** false: o site mostra valores e contato, sem formulário de reserva */
  agendamentoOnline: false,
  /** pacotes mostrados no site */
  pacotesAtivos: ['bate', 'trecho'] as ('bate' | 'dia' | 'noite' | 'trecho')[],
  /** endereço publicado. Ex.: 'https://meusite.com' */
  siteUrl: '',
  /** quem presta o serviço; aparece nos termos (exigido pelo Decreto 7.962/2013) */
  contratada: { nome: '', documento: '', endereco: '', contato: '' },
  videos: { pt: video('pt'), en: video('en'), es: video('es') } as Record<Lang, VideoIdioma>,
  /** imagem enquanto o vídeo não carrega (Unsplash, Ronaldo Gouvêa) */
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
