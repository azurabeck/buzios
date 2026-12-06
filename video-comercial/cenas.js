// Roteiro do filme: imagens, tempos e frases. O desenho e a gravação ficam em filme.js.
const WM = 'https://upload.wikimedia.org/wikipedia/commons/', PX = i => `https://images.pexels.com/photos/${i}/pexels-photo-${i}.jpeg`;
// nome: [endereço, crédito, brilho]
const FOTOS = {
  abertura: ['fotos/00-abertura.jpg', 'Ronaldo Gouvêa / Unsplash', 1.04],
  baia: [PX(35586610), 'Pexels', 1.08],
  joao: ['fotos/01-joao-fernandes.jpg', 'Lorraineoli / CC BY-SA 4.0', 1.06],
  tartaruga: ['fotos/02-tartaruga.jpg', 'Gledson Agra de Carvalho / CC BY-SA 4.0', 1.04],
  ferradura: ['fotos/03-ferradura.jpg', 'Alberto1939 / CC BY-SA 4.0', 1],
  ferradurinha: ['fotos/04-ferradurinha.jpg', 'Pexels', 1.15],
  geriba: ['fotos/05-geriba.jpg', 'AnnaClGS / CC BY-SA 4.0', 1.1],
  forno: ['fotos/06-forno.jpg', 'Fulviusbsas / CC BY-SA 3.0', 1.04],
  pier: ['clipes/02-pier-manguinhos.mp4', 'Martín Nicolás D’Alessandro / Pexels', 1.12, 10],
  prato: [PX(24289165), 'Pexels · imagem ilustrativa', 1.08],
  rua: [WM + '3/38/Buzios-RuaPedras2.jpg', 'Fulviusbsas / CC BY-SA 3.0', 1.12],
  mesas: [WM + '9/90/B%C3%9AZIOS_%282986270597%29.jpg', 'alexanpaulo / CC BY 2.0', 1.04],
  noite: [WM + '5/59/Buzios_de_noche.JPG', 'Dogor / CC BY-SA 3.0', 1.35],
  orla: [WM + '3/3a/Buzios-OrlaBardot1.jpg', 'Fulviusbsas / CC BY-SA 3.0', 1.12],
  entardecer: [WM + '4/4d/Sunset_in_B%C3%BAzios.jpg', 'Lq Geor / CC BY-SA 4.0', 1.04],
  japones: ['fotos/07-ilha-do-japones.jpg', 'Pexels', 1.3],
  pontal: ['fotos/08-pontal-do-atalaia.jpg', 'Antônio André Lopes de Oliveira / CC BY-SA 4.0', 1.04],
};
const praia = (foto, nome, fx, fy, dir) => ({ foto, seg: 2.2, fx, fy, dir, t: { pt: [nome], en: [nome], es: [nome] } });
// t: [título, abaixo, menor]. so: idioma em que a cena aparece
const CENAS = [
  { foto: 'abertura', seg: 3.2, fx: .5, fy: .5, dir: 1, t: { pt: ['Búzios', 'Os Mais Amados do Rio'], en: ['Búzios', 'Rio’s Most Loved'], es: ['Búzios', 'Los Más Amados de Río'] } },
  { foto: 'baia', seg: 2.6, fx: .5, fy: .55, dir: -1, t: { pt: ['As praias mais amadas', 'pelos cariocas'], en: ['The beaches', 'Rio locals love most'], es: ['Las playas más amadas', 'por los cariocas'] } },
  praia('joao', 'João Fernandes', .55, .45, 1), praia('tartaruga', 'Tartaruga', .5, .5, -1), praia('ferradura', 'Ferradura', .6, .5, 1),
  praia('ferradurinha', 'Ferradurinha', .5, .4, -1), praia('geriba', 'Geribá', .45, .5, 1), praia('forno', 'Praia do Forno', .5, .4, -1),
  { foto: 'pier', seg: 3.4, fx: .5, fy: .5, dir: 1, t: { pt: ['Porto da Barra', 'Pôr do sol em Manguinhos'], en: ['Porto da Barra', 'Sunset in Manguinhos'], es: ['Porto da Barra', 'Atardecer en Manguinhos'] } },
  { foto: 'prato', seg: 2.6, fx: .45, fy: .5, dir: -1, t: { pt: ['A alta gastronomia', 'de Búzios'], en: ['Fine dining', 'in Búzios'], es: ['La alta gastronomía', 'de Búzios'] } },
  { foto: 'rua', seg: 2.2, fx: .6, fy: .5, dir: 1, t: { pt: ['Rua das Pedras', 'O coração de Búzios'], en: ['Rua das Pedras', 'The heart of Búzios'], es: ['Rua das Pedras', 'El corazón de Búzios'] } },
  { foto: 'mesas', seg: 2.2, fx: .5, fy: .5, dir: -1, t: { pt: ['Rua das Pedras', 'Bares e restaurantes'], en: ['Rua das Pedras', 'Bars and restaurants'], es: ['Rua das Pedras', 'Bares y restaurantes'] } },
  { foto: 'noite', seg: 2.8, fx: .5, fy: .6, dir: -1, t: { pt: ['Noites boêmias e agitadas', 'Centro de Búzios'], en: ['Lively, bohemian nights', 'Downtown Búzios'], es: ['Noches bohemias y llenas de vida', 'Centro de Búzios'] } },
  { foto: 'orla', so: 'es', seg: 2.8, fx: .5, fy: .55, dir: 1, t: { es: ['Un destino excelente', 'para hispanohablantes'] } },
  { foto: 'entardecer', seg: 2.6, fx: .62, fy: .5, dir: 1, t: { pt: ['Vai ficar na cidade?', 'Tem mais por perto'], en: ['Staying in town?', 'There is more nearby'], es: ['¿Te quedas en la ciudad?', 'Hay más muy cerca'] } },
  { foto: 'japones', seg: 3, fx: .5, fy: .62, dir: -1, t: { pt: ['Ilha do Japonês', 'Cabo Frio · cerca de 40 min de carro saindo de Búzios'], en: ['Ilha do Japonês', 'Cabo Frio · about 40 min by car from Búzios'], es: ['Ilha do Japonês', 'Cabo Frio · unos 40 min en auto desde Búzios'] } },
  { foto: 'pontal', seg: 3.4, fx: .5, fy: .5, dir: 1, t: { pt: ['Pontal do Atalaia', 'Arraial do Cabo · cerca de 1 h de carro saindo de Búzios', 'Top 50 do mundo · The World’s 50 Best Beaches 2026'], en: ['Pontal do Atalaia', 'Arraial do Cabo · about 1 h by car from Búzios', 'World top 50 · The World’s 50 Best Beaches 2026'], es: ['Pontal do Atalaia', 'Arraial do Cabo · alrededor de 1 h en auto desde Búzios', 'Top 50 del mundo · The World’s 50 Best Beaches 2026'] } },
  { foto: 'tartaruga', seg: 3.6, fx: .35, fy: .4, dir: -1, t: { pt: ['Seu transfer para Búzios', 'Agende agora'], en: ['Your transfer to Búzios', 'Book now'], es: ['Tu traslado a Búzios', 'Reserva ahora'] } },
];
