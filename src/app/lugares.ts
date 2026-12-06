import { Lang } from './textos';

export type Grupo = 'praias' | 'cidade' | 'perto';
export const GRUPOS: Grupo[] = ['praias', 'cidade', 'perto'];

export interface TextoLugar {
  nome: string;
  /** frase curta do cartão */
  resumo: string;
  texto: string;
  dica: string;
}

export interface Lugar {
  id: string;
  grupo: Grupo;
  foto: string;
  credito: string;
  /** minutos de carro saindo do centro de Búzios, sem trânsito */
  minutos?: number;
  textos: Record<Lang, TextoLugar>;
}

const SA4 = 'CC BY-SA 4.0';
const SA3 = 'CC BY-SA 3.0';

export const LUGARES: Lugar[] = [
  {
    id: 'joao',
    grupo: 'praias',
    foto: 'fotos/joao.jpg',
    credito: `Lorraineoli / ${SA4}`,
    minutos: 5,
    textos: {
      pt: {
        nome: 'João Fernandes',
        resumo: 'Água clara e clima animado',
        texto:
          'Uma das praias mais procuradas de Búzios. A água é clara, com ondas pequenas, e o clima é animado. É uma boa escolha para mergulhar com máscara e snorkel.',
        dica: 'Chegue cedo no verão: enche rápido.',
      },
      en: {
        nome: 'João Fernandes',
        resumo: 'Clear water and a lively mood',
        texto:
          'One of the most popular beaches in Búzios. The water is clear with small waves, and the mood is lively. A good choice for snorkelling.',
        dica: 'Arrive early in summer: it fills up quickly.',
      },
      es: {
        nome: 'João Fernandes',
        resumo: 'Agua clara y ambiente animado',
        texto:
          'Una de las playas más buscadas de Búzios. El agua es clara, con olas pequeñas, y el ambiente es animado. Buena opción para hacer snorkel.',
        dica: 'Llega temprano en verano: se llena rápido.',
      },
    },
  },
  {
    id: 'tartaruga',
    grupo: 'praias',
    foto: 'fotos/tartaruga.jpg',
    credito: `Gledson Agra de Carvalho / ${SA4}`,
    minutos: 10,
    textos: {
      pt: {
        nome: 'Tartaruga',
        resumo: 'Mar calmo e belo fim de tarde',
        texto:
          'Praia de mar calmo, ótima para nadar, remar de stand up ou caiaque e mergulhar. O fim de tarde é um dos seus melhores momentos.',
        dica: 'Fique para ver o sol baixar.',
      },
      en: {
        nome: 'Tartaruga',
        resumo: 'Calm sea and lovely late afternoons',
        texto:
          'A calm beach, great for swimming, stand-up paddle, kayaking and diving. Late afternoon is one of its best moments.',
        dica: 'Stay to watch the sun go down.',
      },
      es: {
        nome: 'Tartaruga',
        resumo: 'Mar tranquilo y bello atardecer',
        texto:
          'Playa de mar tranquilo, ideal para nadar, hacer stand up paddle o kayak y bucear. El final de la tarde es uno de sus mejores momentos.',
        dica: 'Quédate a ver caer el sol.',
      },
    },
  },
  {
    id: 'ferradura',
    grupo: 'praias',
    foto: 'fotos/ferradura.jpg',
    credito: `Alberto1939 / ${SA4}`,
    minutos: 5,
    textos: {
      pt: {
        nome: 'Ferradura',
        resumo: 'Enseada tranquila para a família',
        texto:
          'Uma enseada protegida, em forma de ferradura, com água calma e rasa. O acesso é fácil, sem ladeiras nem escadas, o que agrada a quem viaja com crianças.',
        dica: 'Boa para um primeiro passeio de stand up.',
      },
      en: {
        nome: 'Ferradura',
        resumo: 'A quiet bay for families',
        texto:
          'A sheltered, horseshoe-shaped bay with calm, shallow water. Access is easy, with no slopes or stairs, which suits people travelling with children.',
        dica: 'Good for trying stand-up paddle.',
      },
      es: {
        nome: 'Ferradura',
        resumo: 'Bahía tranquila para la familia',
        texto:
          'Una bahía protegida, en forma de herradura, con agua tranquila y poco profunda. El acceso es fácil, sin cuestas ni escaleras, ideal para viajar con niños.',
        dica: 'Buena para probar el stand up paddle.',
      },
    },
  },
  {
    id: 'ferradurinha',
    grupo: 'praias',
    foto: 'fotos/ferradurinha.jpg',
    credito: 'Pexels',
    minutos: 10,
    textos: {
      pt: {
        nome: 'Ferradurinha',
        resumo: 'Pequena, entre pedras e água turquesa',
        texto:
          'Uma enseada pequena ao lado de Geribá, cercada por pedras e vegetação. A água costuma ser calma e muito bonita vista do alto.',
        dica: 'Combine com uma visita a Geribá.',
      },
      en: {
        nome: 'Ferradurinha',
        resumo: 'Small, with rocks and turquoise water',
        texto:
          'A small cove next to Geribá, surrounded by rocks and greenery. The water is usually calm and looks beautiful from above.',
        dica: 'Combine it with a visit to Geribá.',
      },
      es: {
        nome: 'Ferradurinha',
        resumo: 'Pequeña, entre rocas y agua turquesa',
        texto:
          'Una cala pequeña junto a Geribá, rodeada de rocas y vegetación. El agua suele ser tranquila y se ve preciosa desde lo alto.',
        dica: 'Combínala con una visita a Geribá.',
      },
    },
  },
  {
    id: 'geriba',
    grupo: 'praias',
    foto: 'fotos/geriba.jpg',
    credito: `AnnaClGS / ${SA4}`,
    minutos: 10,
    textos: {
      pt: {
        nome: 'Geribá',
        resumo: 'A praia da badalação e do surfe',
        texto:
          'Cerca de 2 km de areia, ondas para surfe, beach clubs e muito movimento. É o ponto de encontro de quem quer praia cheia e animada.',
        dica: 'Boa para quem quer aprender a surfar.',
      },
      en: {
        nome: 'Geribá',
        resumo: 'The beach for surf and a buzz',
        texto:
          'About 2 km of sand, surf waves, beach clubs and plenty going on. It is the meeting point for anyone who wants a busy, lively beach.',
        dica: 'Good for learning to surf.',
      },
      es: {
        nome: 'Geribá',
        resumo: 'La playa del surf y el movimiento',
        texto:
          'Cerca de 2 km de arena, olas para surf, beach clubs y mucho movimiento. Es el punto de encuentro de quien busca una playa animada.',
        dica: 'Buena para aprender a surfear.',
      },
    },
  },
  {
    id: 'forno',
    grupo: 'praias',
    foto: 'fotos/forno.jpg',
    credito: `Fulviusbsas / ${SA3}`,
    minutos: 5,
    textos: {
      pt: {
        nome: 'Praia do Forno',
        resumo: 'Sossego e areia avermelhada',
        texto:
          'Praia pequena e sossegada de Búzios, conhecida pela areia de tom avermelhado. O trecho final é feito por uma trilha curta.',
        dica: 'Vá de tênis ou sandália firme. Não é a Praia do Forno de Arraial.',
      },
      en: {
        nome: 'Praia do Forno',
        resumo: 'Peace and reddish sand',
        texto:
          'A small, quiet beach in Búzios, known for its reddish sand. The last stretch is a short trail.',
        dica: 'Wear firm shoes. This is not the Praia do Forno in Arraial.',
      },
      es: {
        nome: 'Praia do Forno',
        resumo: 'Calma y arena rojiza',
        texto:
          'Playa pequeña y tranquila de Búzios, conocida por su arena de tono rojizo. El último tramo es un sendero corto.',
        dica: 'Usa calzado firme. No es la Praia do Forno de Arraial.',
      },
    },
  },
  {
    id: 'rua',
    grupo: 'cidade',
    foto: 'fotos/rua.jpg',
    credito: `Fulviusbsas / ${SA3}`,
    textos: {
      pt: {
        nome: 'Rua das Pedras',
        resumo: 'O coração de Búzios',
        texto:
          'A rua mais famosa da cidade, com calçamento de pedras irregulares, lojas, bares e restaurantes. É o passeio clássico do fim de tarde e da noite.',
        dica: 'Prefira sapato baixo: o piso é irregular.',
      },
      en: {
        nome: 'Rua das Pedras',
        resumo: 'The heart of Búzios',
        texto:
          'The town’s most famous street, paved with uneven stones and lined with shops, bars and restaurants. The classic late-afternoon and evening stroll.',
        dica: 'Wear flat shoes: the paving is uneven.',
      },
      es: {
        nome: 'Rua das Pedras',
        resumo: 'El corazón de Búzios',
        texto:
          'La calle más famosa de la ciudad, con piedras irregulares, tiendas, bares y restaurantes. Es el paseo clásico del atardecer y de la noche.',
        dica: 'Mejor calzado bajo: el piso es irregular.',
      },
    },
  },
  {
    id: 'gastronomia',
    grupo: 'cidade',
    foto: 'fotos/prato.jpg',
    credito: 'Pexels · imagem ilustrativa',
    textos: {
      pt: {
        nome: 'Alta gastronomia',
        resumo: 'Frutos do mar e cozinha autoral',
        texto:
          'Búzios reúne de bistrôs a casas de frutos do mar e cozinha autoral. A maior parte fica entre a Rua das Pedras, a Orla Bardot e o Porto da Barra.',
        dica: 'Na alta temporada, reserve mesa.',
      },
      en: {
        nome: 'Fine dining',
        resumo: 'Seafood and creative cooking',
        texto:
          'Búzios has everything from bistros to seafood houses and creative cuisine. Most are around Rua das Pedras, Orla Bardot and Porto da Barra.',
        dica: 'Book a table in high season.',
      },
      es: {
        nome: 'Alta gastronomía',
        resumo: 'Mariscos y cocina de autor',
        texto:
          'Búzios reúne desde bistrós hasta casas de mariscos y cocina de autor. La mayoría está entre la Rua das Pedras, la Orla Bardot y el Porto da Barra.',
        dica: 'En temporada alta, reserva mesa.',
      },
    },
  },
  {
    id: 'porto',
    grupo: 'cidade',
    foto: 'fotos/pier.jpg',
    credito: 'Martín Nicolás D’Alessandro / Pexels',
    minutos: 10,
    textos: {
      pt: {
        nome: 'Porto da Barra',
        resumo: 'Jantar com pôr do sol em Manguinhos',
        texto:
          'Polo gastronômico à beira-mar, em Manguinhos, com restaurantes voltados para a água. O pôr do sol na região é um dos mais bonitos da cidade.',
        dica: 'Chegue um pouco antes do sol se pôr.',
      },
      en: {
        nome: 'Porto da Barra',
        resumo: 'Sunset dinner in Manguinhos',
        texto:
          'A waterfront dining area in Manguinhos, with restaurants facing the sea. The sunset here is one of the prettiest in town.',
        dica: 'Arrive a little before sunset.',
      },
      es: {
        nome: 'Porto da Barra',
        resumo: 'Cena con atardecer en Manguinhos',
        texto:
          'Polo gastronómico frente al mar, en Manguinhos, con restaurantes que miran al agua. El atardecer de la zona es uno de los más lindos de la ciudad.',
        dica: 'Llega un poco antes de que caiga el sol.',
      },
    },
  },
  {
    id: 'noite',
    grupo: 'cidade',
    foto: 'fotos/noite.jpg',
    credito: `Dogor / ${SA3}`,
    textos: {
      pt: {
        nome: 'Noite boêmia',
        resumo: 'Bares, música e gente na rua',
        texto:
          'Quando escurece, o centro se enche. Bares, música e mesas na calçada deixam a Rua das Pedras e a orla animadas, sobretudo no verão e nos fins de semana.',
        dica: 'Vai beber? Veja nos termos a regra para o retorno.',
      },
      en: {
        nome: 'Nightlife',
        resumo: 'Bars, music and busy streets',
        texto:
          'After dark the centre fills up. Bars, music and outdoor tables keep Rua das Pedras and the seafront lively, especially in summer and at weekends.',
        dica: 'Drinking? Check the return rule in the terms.',
      },
      es: {
        nome: 'Noche bohemia',
        resumo: 'Bares, música y gente en la calle',
        texto:
          'Al anochecer el centro se llena. Bares, música y mesas en la vereda animan la Rua das Pedras y la costanera, sobre todo en verano y los fines de semana.',
        dica: '¿Vas a beber? Mira en los términos la regla del regreso.',
      },
    },
  },
  {
    id: 'orla',
    grupo: 'cidade',
    foto: 'fotos/orla.jpg',
    credito: `Fulviusbsas / ${SA3}`,
    textos: {
      pt: {
        nome: 'Orla Bardot',
        resumo: 'Caminhada à beira-mar no centro',
        texto:
          'Calçadão no centro que homenageia Brigitte Bardot, a atriz que ajudou a tornar Búzios famosa nos anos 1960. A estátua dela é parada certa para foto.',
        dica: 'A caminhada termina na Rua das Pedras.',
      },
      en: {
        nome: 'Orla Bardot',
        resumo: 'A seaside walk in the centre',
        texto:
          'A promenade named after Brigitte Bardot, the actress who helped make Búzios famous in the 1960s. Her statue is a classic photo stop.',
        dica: 'The walk ends at Rua das Pedras.',
      },
      es: {
        nome: 'Orla Bardot',
        resumo: 'Paseo frente al mar en el centro',
        texto:
          'Costanera que homenajea a Brigitte Bardot, la actriz que ayudó a hacer famosa a Búzios en los años 60. Su estatua es parada segura para la foto.',
        dica: 'El paseo termina en la Rua das Pedras.',
      },
    },
  },
  {
    id: 'japones',
    grupo: 'perto',
    foto: 'fotos/japones.jpg',
    credito: 'Pexels',
    minutos: 40,
    textos: {
      pt: {
        nome: 'Cabo Frio · Ilha do Japonês',
        resumo: 'Água rasa e transparente',
        texto:
          'Ilha no canal de Cabo Frio com água rasa e clara, boa para relaxar e para crianças brincarem. A travessia costuma ser feita de táxi-barco.',
        dica: 'O deslocamento até Cabo Frio não está incluso nos pacotes. Consulte.',
      },
      en: {
        nome: 'Cabo Frio · Ilha do Japonês',
        resumo: 'Shallow, transparent water',
        texto:
          'An island in the Cabo Frio channel with shallow, clear water, good for relaxing and for children to play. The crossing is usually by taxi boat.',
        dica: 'Travel to Cabo Frio is not included in the packages. Ask us.',
      },
      es: {
        nome: 'Cabo Frio · Ilha do Japonês',
        resumo: 'Agua poco profunda y transparente',
        texto:
          'Isla en el canal de Cabo Frio con agua poco profunda y clara, ideal para relajarse y para que jueguen los niños. El cruce suele hacerse en taxi-bote.',
        dica: 'El traslado a Cabo Frio no está incluido en los paquetes. Consulta.',
      },
    },
  },
  {
    id: 'pontal',
    grupo: 'perto',
    foto: 'fotos/pontal.jpg',
    credito: `Antônio André Lopes de Oliveira / ${SA4}`,
    minutos: 60,
    textos: {
      pt: {
        nome: 'Arraial do Cabo · Pontal do Atalaia',
        resumo: 'Entre as 50 melhores praias do mundo',
        texto:
          'Mar turquesa e areia branca nas Prainhas do Pontal, que entraram no ranking The World’s 50 Best Beaches 2026. Arraial também ficou em 2º lugar entre as cidades turísticas mais amadas no prêmio da VEJA RIO.',
        dica: 'O deslocamento até Arraial não está incluso nos pacotes. Consulte.',
      },
      en: {
        nome: 'Arraial do Cabo · Pontal do Atalaia',
        resumo: 'Among the world’s 50 best beaches',
        texto:
          'Turquoise sea and white sand at Prainhas do Pontal, listed in The World’s 50 Best Beaches 2026. Arraial also came second among the most-loved tourist towns in the VEJA RIO award.',
        dica: 'Travel to Arraial is not included in the packages. Ask us.',
      },
      es: {
        nome: 'Arraial do Cabo · Pontal do Atalaia',
        resumo: 'Entre las 50 mejores playas del mundo',
        texto:
          'Mar turquesa y arena blanca en las Prainhas do Pontal, que entraron en el ranking The World’s 50 Best Beaches 2026. Arraial también quedó 2º entre las ciudades turísticas más amadas en el premio de VEJA RIO.',
        dica: 'El traslado a Arraial no está incluido en los paquetes. Consulta.',
      },
    },
  },
];
