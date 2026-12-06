// Edite aqui. O resto do site se ajusta sozinho.
const CONFIG = {
  whatsapp: '',            // só números, com 55 + DDD. Ex.: '5521999999999'
  siteUrl: '',             // endereço publicado. Ex.: 'https://meusite.com'
  // Um vídeo por idioma. Idioma sem vídeo usa o português.
  videos: {
    pt: { tablet: 'video/filme-pt-tablet.mp4', celular: 'video/filme-pt-celular.mp4' },
    en: { tablet: 'video/filme-en-tablet.mp4', celular: 'video/filme-en-celular.mp4' },
    es: { tablet: 'video/filme-es-tablet.mp4', celular: 'video/filme-es-celular.mp4' },
  },
  // Imagem enquanto o vídeo não carrega (Unsplash, Ronaldo Gouvêa)
  capa: 'https://images.unsplash.com/photo-1576721804094-1dbcdb671711?q=80&fm=jpg&w=1600',
  maxPessoas: 4,
  segundosInatividade: 90, // no tablet, apaga os dados e volta ao início
  precos: { bate: 600, dia: 1000, noite: 700, trecho: 400, horaExtra: 100, remarcar: 400 },
};
