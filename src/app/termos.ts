import { Lang } from './textos';

/** Mude a data sempre que alterar os termos: ela vai na mensagem do pedido. */
export const VERSAO_TERMOS = '30/11/2026';

/** Números usados nas regras dos 3 idiomas. */
export const REGRAS = {
  sinal: 50, // % para confirmar a reserva
  horasCancelar: 48,
  diasArrependimento: 7,
  retencao: 5, // % máxima, Código Civil, art. 740, § 3º
  tolerancia: 15, // minutos
  espera: 'R$ 25', // a cada 15 minutos (mesmo valor da hora adicional)
  ausencia: 30, // minutos sem contato
  limpeza: ['R$ 50', 'R$ 100'],
  volta: 'R$ 400',
  horaExtra: 'R$ 100',
  guardaObjetos: 30, // dias
};
const R = REGRAS;

export interface SecaoTermos {
  titulo: string;
  /** itens que começam com "!" limitam direitos e aparecem em destaque (CDC, art. 54, § 4º) */
  itens: string[];
}

export const TERMOS: Record<Lang, SecaoTermos[]> = {
  pt: [
    {
      titulo: '1. Quem contrata e como a reserva vale',
      itens: [
        'Quem agenda precisa ter 18 anos ou mais. É o responsável pela viagem, e o contrato fica em seu nome.',
        'O responsável mostra a própria conta da Uber, no seu celular, para conferirmos o selo “Verificado”. Nunca pedimos senha.',
        '!O contato pelo site, WhatsApp, Telegram ou Instagram é um pedido de informação. A reserva só vale depois que confirmarmos por WhatsApp a data, o selo e o sinal.',
        'Junto com a confirmação, você recebe uma cópia destes termos.',
      ],
    },
    {
      titulo: '2. Preço e pagamento',
      itens: [
        'O valor é fechado por carro, até 4 lugares, contando bebês, crianças e pet.',
        `A reserva é confirmada com sinal de ${R.sinal}% por Pix. O restante é pago antes do embarque.`,
        'Inclusos: motorista, combustível do trajeto contratado e pedágios.',
        'Não inclusos: hospedagem, refeições, ingressos, estacionamento pago e passeios a outras cidades.',
      ],
    },
    {
      titulo: '3. Cancelamento e remarcação',
      itens: [
        `Você pode desistir em até ${R.diasArrependimento} dias após contratar, antes da viagem, com devolução total.`,
        `!Após esses ${R.diasArrependimento} dias, avisando com ${R.horasCancelar} horas ou mais de antecedência, devolvemos o valor pago e podemos reter até ${R.retencao}%.`,
        `!Com menos de ${R.horasCancelar} horas, o sinal só é devolvido se conseguirmos ocupar a data com outro passageiro, com retenção de até ${R.retencao}%.`,
        '!Quem não comparece não recebe devolução, salvo se outra pessoa viajar no lugar.',
        `Remarcar é grátis com ${R.horasCancelar} horas de antecedência, conforme a agenda.`,
        'Se nós cancelarmos, você escolhe nova data ou a devolução total.',
      ],
    },
    {
      titulo: '4. Horários e embarque',
      itens: [
        `!A tolerância é de ${R.tolerancia} minutos. Depois, a espera custa ${R.espera} a cada 15 minutos. Após ${R.ausencia} minutos sem contato, consideramos que o passageiro não compareceu.`,
        'O preço inclui um local de embarque e um de desembarque. Outros pontos são combinados antes.',
        'Trânsito, acidentes, chuva e bloqueios podem atrasar a viagem. Esse atraso não é cobrado como hora adicional.',
        'Se o carro tiver problema, providenciamos outro equivalente ou devolvemos o valor do trecho não realizado.',
      ],
    },
    {
      titulo: '5. Segurança no carro',
      itens: [
        'O cinto de segurança é obrigatório para todos, em todo o trajeto.',
        'É proibido fumar, usar vape ou drogas e levar armas ou itens ilegais.',
        'O motorista segue as leis de trânsito e faz as pausas de que precisa. Ele não atende a pedidos que as desrespeitem.',
        '!Em caso de agressão, ameaça ou risco, o motorista pode parar em local seguro, encerrar a viagem e chamar a polícia.',
      ],
    },
    {
      titulo: '6. Crianças e adolescentes',
      itens: [
        'Menores de 18 anos só viajam com um adulto responsável.',
        'Menores de 16 anos viajam com pai, mãe, responsável legal ou parente adulto que comprove o parentesco, ou com adulto autorizado por escrito. Leve os documentos.',
        'A guarda e a supervisão da criança são do adulto responsável durante todo o passeio, e não do motorista.',
        'Criança com menos de 10 anos e de 1,45 m viaja em cadeirinha ou assento adequado, levado pelo responsável.',
      ],
    },
    {
      titulo: '7. Pets',
      itens: [
        'Aceitamos pet avisado na reserva e se houver lugar: ele ocupa um dos 4 lugares.',
        'O passageiro leva cinto de segurança para pet ou caixa de transporte, e proteção para o banco.',
        'O pet deve estar com as vacinas em dia. O tutor cuida da limpeza e do comportamento dele.',
        'Cão-guia é sempre aceito, como manda a lei.',
      ],
    },
    {
      titulo: '8. Bagagem e objetos',
      itens: [
        'Uma mala média e uma mochila por pessoa, conforme o espaço do porta-malas.',
        'Prancha, cadeira de praia, carrinho e volumes grandes devem ser avisados na reserva.',
        `Confira seus pertences ao descer. Guardamos objetos esquecidos por ${R.guardaObjetos} dias. O envio é pago pelo dono.`,
      ],
    },
    {
      titulo: '9. Danos e limpeza',
      itens: [
        '!Dano ao veículo causado por passageiro ou pet é pago pelo responsável pela viagem, pelo valor do reparo.',
        'O dano é registrado com fotos e cobrado com orçamento ou nota. Desgaste natural e defeitos do carro não são cobrados.',
        `!Se o carro for sujo além do uso normal, há taxa de higienização de ${R.limpeza[0]} a ${R.limpeza[1]}, conforme o serviço, com foto.`,
        'Vista roupa seca antes da volta. Comidas e bebidas que sujam ficam para as paradas.',
      ],
    },
    {
      titulo: '10. Paradas e conforto',
      itens: [
        'A viagem é longa: fazemos uma parada de 15 minutos no Oásis da Via Lagos.',
        'A pedido, fazemos mais uma parada, de no máximo 10 minutos.',
        'Recomendamos levar uma troca de roupa e vesti-la antes da volta.',
        'Avise sobre alergias, enjoo, mobilidade reduzida ou outra necessidade.',
      ],
    },
    {
      titulo: '11. Bebida alcoólica',
      itens: [
        'Recomendamos parar de beber 2 horas antes do retorno.',
        `!Passageiro alcoolizado não embarca na volta, por segurança e higiene. O retorno é remarcado, conforme a agenda, com a taxa do transfer de volta (${R.volta}).`,
        'Os demais passageiros podem voltar no horário combinado.',
        'Ninguém em risco fica sem ajuda: avisamos o responsável e, se preciso, chamamos o SAMU (192).',
      ],
    },
    {
      titulo: '12. Responsabilidade',
      itens: [
        'Respondemos pelo transporte na forma da lei. Nada nestes termos reduz direitos do consumidor.',
        'Hotéis, restaurantes, praias e passeios de terceiros são de responsabilidade de quem os oferece.',
        'O serviço é independente, sem vínculo com a Uber ou com a VEJA RIO.',
      ],
    },
    {
      titulo: '13. Seus dados (LGPD)',
      itens: [
        'Usamos nome, embarque, data e a conferência do selo só para organizar a viagem e cumprir obrigações legais.',
        'O site não coleta seus dados: a conversa acontece no WhatsApp, no Telegram ou no Instagram. Não vendemos nem divulgamos.',
        'Você pode pedir acesso, correção ou exclusão pelo WhatsApp.',
      ],
    },
    {
      titulo: '14. Lei e solução de problemas',
      itens: [
        'Vale a lei brasileira. Fale conosco primeiro pelo WhatsApp: tentamos resolver na conversa.',
        'Se não der, vale o foro do domicílio do consumidor.',
        'Em caso de diferença entre idiomas, vale a versão em português.',
      ],
    },
  ],
  en: [
    {
      titulo: '1. Who books and when it is valid',
      itens: [
        'The person booking must be 18 or over. They are responsible for the trip, and the contract is in their name.',
        'That person shows their own Uber account, on their phone, so we can check the “Verified” badge. We never ask for a password.',
        '!Contact through the site, WhatsApp, Telegram or Instagram is an enquiry. The booking is only valid after we confirm the date, the badge and the deposit on WhatsApp.',
        'With the confirmation you receive a copy of these terms.',
      ],
    },
    {
      titulo: '2. Price and payment',
      itens: [
        'The price is fixed per car, up to 4 seats, counting babies, children and pets.',
        `The booking is confirmed with a ${R.sinal}% deposit by Pix. The rest is paid before boarding.`,
        'Included: driver, fuel for the booked route and tolls.',
        'Not included: accommodation, meals, tickets, paid parking and trips to other towns.',
      ],
    },
    {
      titulo: '3. Cancelling and rescheduling',
      itens: [
        `You can withdraw within ${R.diasArrependimento} days of booking, before the trip, with a full refund.`,
        `!After those ${R.diasArrependimento} days, with ${R.horasCancelar} hours’ notice or more, we refund what you paid and may keep up to ${R.retencao}%.`,
        `!With less than ${R.horasCancelar} hours, the deposit is only refunded if we fill the date with another passenger, keeping up to ${R.retencao}%.`,
        '!No-shows are not refunded, unless someone else travels in their place.',
        `Rescheduling is free with ${R.horasCancelar} hours’ notice, subject to availability.`,
        'If we cancel, you choose a new date or a full refund.',
      ],
    },
    {
      titulo: '4. Times and boarding',
      itens: [
        `!There is a ${R.tolerancia}-minute tolerance. After that, waiting costs ${R.espera} per 15 minutes. After ${R.ausencia} minutes without contact, we treat it as a no-show.`,
        'The price includes one pick-up and one drop-off place. Other stops are agreed beforehand.',
        'Traffic, accidents, rain and road closures can delay the trip. Such delays are not charged as extra hours.',
        'If the car has a problem, we arrange an equivalent one or refund the part not travelled.',
      ],
    },
    {
      titulo: '5. Safety in the car',
      itens: [
        'Seat belts are mandatory for everyone, the whole way.',
        'No smoking, vaping or drugs, and no weapons or illegal items.',
        'The driver follows traffic laws and takes the breaks needed, and does not accept requests that break them.',
        '!In case of aggression, threats or risk, the driver may stop somewhere safe, end the trip and call the police.',
      ],
    },
    {
      titulo: '6. Children and teenagers',
      itens: [
        'Under-18s only travel with a responsible adult.',
        'Under-16s travel with a parent, legal guardian or adult relative who can prove kinship, or with an adult authorised in writing. Bring the documents.',
        'Care and supervision of the child belong to the responsible adult throughout the trip, not to the driver.',
        'A child under 10 and under 1.45 m travels in a suitable child seat, brought by the responsible adult.',
      ],
    },
    {
      titulo: '7. Pets',
      itens: [
        'Pets are welcome if declared when booking and if there is room: a pet takes one of the 4 seats.',
        'The passenger brings a pet seat belt or carrier, and a seat cover.',
        'Vaccinations must be up to date. The owner is responsible for cleaning and behaviour.',
        'Guide dogs are always accepted, as required by law.',
      ],
    },
    {
      titulo: '8. Luggage and belongings',
      itens: [
        'One medium suitcase and one backpack per person, subject to boot space.',
        'Surfboards, beach chairs, pushchairs and bulky items must be mentioned when booking.',
        `Check your belongings when leaving. We keep lost items for ${R.guardaObjetos} days. Shipping is paid by the owner.`,
      ],
    },
    {
      titulo: '9. Damage and cleaning',
      itens: [
        '!Damage to the vehicle caused by a passenger or pet is paid by the person responsible for the trip, at the cost of repair.',
        'Damage is recorded with photos and charged with a quote or invoice. Normal wear and car faults are not charged.',
        `!If the car is soiled beyond normal use, a cleaning fee of ${R.limpeza[0]} to ${R.limpeza[1]} applies, depending on the service, with a photo.`,
        'Wear dry clothes for the return. Food and drinks that make a mess are for the stops.',
      ],
    },
    {
      titulo: '10. Stops and comfort',
      itens: [
        'It is a long trip: we make a 15-minute stop at Oásis on Via Lagos.',
        'On request we make one more stop of up to 10 minutes.',
        'We recommend bringing a change of clothes and putting it on before the return.',
        'Tell us about allergies, motion sickness, reduced mobility or other needs.',
      ],
    },
    {
      titulo: '11. Alcohol',
      itens: [
        'We recommend you stop drinking 2 hours before the return.',
        `!An intoxicated passenger does not board the return, for safety and hygiene. The return is rebooked, subject to availability, with the return transfer fee (${R.volta}).`,
        'The other passengers can travel back at the agreed time.',
        'Nobody at risk is left without help: we notify the responsible person and, if needed, call an ambulance (192).',
      ],
    },
    {
      titulo: '12. Liability',
      itens: [
        'We are liable for the transport as the law provides. Nothing here reduces consumer rights.',
        'Hotels, restaurants, beaches and third-party tours are the responsibility of those who offer them.',
        'This is an independent service, not affiliated with Uber or VEJA RIO.',
      ],
    },
    {
      titulo: '13. Your data (LGPD)',
      itens: [
        'We use your name, pick-up place, date and the badge check only to organise the trip and meet legal duties.',
        'The site does not collect your data: the conversation happens on WhatsApp, Telegram or Instagram. We do not sell or disclose it.',
        'You can ask for access, correction or deletion on WhatsApp.',
      ],
    },
    {
      titulo: '14. Law and problem solving',
      itens: [
        'Brazilian law applies. Contact us first on WhatsApp: we try to solve it by talking.',
        'Otherwise, the courts of the consumer’s home apply.',
        'If languages differ, the Portuguese version prevails.',
      ],
    },
  ],
  es: [
    {
      titulo: '1. Quién contrata y cuándo vale la reserva',
      itens: [
        'Quien reserva debe tener 18 años o más. Es el responsable del viaje, y el contrato queda a su nombre.',
        'El responsable muestra su propia cuenta de Uber, en su móvil, para verificar la insignia “Verificado”. Nunca pedimos contraseña.',
        '!El contacto por el sitio, WhatsApp, Telegram o Instagram es una consulta. La reserva solo vale cuando confirmamos por WhatsApp la fecha, la insignia y la seña.',
        'Con la confirmación recibes una copia de estos términos.',
      ],
    },
    {
      titulo: '2. Precio y pago',
      itens: [
        'El valor es cerrado por auto, hasta 4 lugares, contando bebés, niños y mascota.',
        `La reserva se confirma con una seña del ${R.sinal}% por Pix. El resto se paga antes de embarcar.`,
        'Incluidos: conductor, combustible del trayecto contratado y peajes.',
        'No incluidos: alojamiento, comidas, entradas, estacionamiento pago y paseos a otras ciudades.',
      ],
    },
    {
      titulo: '3. Cancelación y cambio de fecha',
      itens: [
        `Puedes desistir hasta ${R.diasArrependimento} días después de contratar, antes del viaje, con devolución total.`,
        `!Pasados esos ${R.diasArrependimento} días, avisando con ${R.horasCancelar} horas o más, devolvemos lo pagado y podemos retener hasta el ${R.retencao}%.`,
        `!Con menos de ${R.horasCancelar} horas, la seña solo se devuelve si ocupamos la fecha con otro pasajero, reteniendo hasta el ${R.retencao}%.`,
        '!Quien no se presenta no recibe devolución, salvo que otra persona viaje en su lugar.',
        `Cambiar la fecha es gratis con ${R.horasCancelar} horas de anticipación, según la agenda.`,
        'Si cancelamos nosotros, eliges nueva fecha o devolución total.',
      ],
    },
    {
      titulo: '4. Horarios y embarque',
      itens: [
        `!La tolerancia es de ${R.tolerancia} minutos. Después, la espera cuesta ${R.espera} cada 15 minutos. Tras ${R.ausencia} minutos sin contacto, se considera que el pasajero no se presentó.`,
        'El precio incluye un lugar de recogida y uno de llegada. Otros puntos se acuerdan antes.',
        'El tráfico, accidentes, lluvia y cortes pueden atrasar el viaje. Ese atraso no se cobra como hora adicional.',
        'Si el auto tiene un problema, conseguimos otro equivalente o devolvemos el valor del tramo no realizado.',
      ],
    },
    {
      titulo: '5. Seguridad en el auto',
      itens: [
        'El cinturón es obligatorio para todos, en todo el trayecto.',
        'Está prohibido fumar, vapear o usar drogas, y llevar armas u objetos ilegales.',
        'El conductor respeta las leyes de tránsito y hace las pausas que necesita. No atiende pedidos que las infrinjan.',
        '!En caso de agresión, amenaza o riesgo, el conductor puede parar en un lugar seguro, terminar el viaje y llamar a la policía.',
      ],
    },
    {
      titulo: '6. Niños y adolescentes',
      itens: [
        'Los menores de 18 años solo viajan con un adulto responsable.',
        'Los menores de 16 viajan con padre, madre, responsable legal o pariente adulto que pruebe el parentesco, o con un adulto autorizado por escrito. Lleva los documentos.',
        'El cuidado y la supervisión del niño son del adulto responsable durante todo el paseo, y no del conductor.',
        'Un niño de menos de 10 años y de 1,45 m viaja en silla adecuada, llevada por el responsable.',
      ],
    },
    {
      titulo: '7. Mascotas',
      itens: [
        'Aceptamos mascota avisada en la reserva y si hay lugar: ocupa uno de los 4 asientos.',
        'El pasajero lleva cinturón para mascota o transportadora, y protección para el asiento.',
        'La mascota debe tener las vacunas al día. El dueño responde por la limpieza y el comportamiento.',
        'El perro guía siempre es aceptado, como manda la ley.',
      ],
    },
    {
      titulo: '8. Equipaje y objetos',
      itens: [
        'Una maleta mediana y una mochila por persona, según el espacio del maletero.',
        'Tablas, sillas de playa, cochecitos y bultos grandes deben avisarse en la reserva.',
        `Revisa tus pertenencias al bajar. Guardamos objetos olvidados por ${R.guardaObjetos} días. El envío lo paga el dueño.`,
      ],
    },
    {
      titulo: '9. Daños y limpieza',
      itens: [
        '!El daño al vehículo causado por un pasajero o mascota lo paga el responsable del viaje, por el valor de la reparación.',
        'El daño se registra con fotos y se cobra con presupuesto o factura. El desgaste natural y los defectos del auto no se cobran.',
        `!Si el auto se ensucia más que por el uso normal, hay una tasa de limpieza de ${R.limpeza[0]} a ${R.limpeza[1]}, según el servicio, con foto.`,
        'Usa ropa seca para el regreso. Comidas y bebidas que ensucian quedan para las paradas.',
      ],
    },
    {
      titulo: '10. Paradas y comodidad',
      itens: [
        'El viaje es largo: hacemos una parada de 15 minutos en el Oásis de la Via Lagos.',
        'A pedido, hacemos otra parada de 10 minutos como máximo.',
        'Recomendamos llevar una muda de ropa y cambiarse antes del regreso.',
        'Avisa sobre alergias, mareos, movilidad reducida u otra necesidad.',
      ],
    },
    {
      titulo: '11. Bebidas alcohólicas',
      itens: [
        'Recomendamos dejar de beber 2 horas antes del regreso.',
        `!El pasajero alcoholizado no embarca al regreso, por seguridad e higiene. El regreso se reprograma, según la agenda, con la tasa del traslado de vuelta (${R.volta}).`,
        'Los demás pasajeros pueden volver en el horario acordado.',
        'Nadie en riesgo queda sin ayuda: avisamos al responsable y, si hace falta, llamamos a emergencias (192).',
      ],
    },
    {
      titulo: '12. Responsabilidad',
      itens: [
        'Respondemos por el transporte según la ley. Nada en estos términos reduce los derechos del consumidor.',
        'Hoteles, restaurantes, playas y paseos de terceros son responsabilidad de quienes los ofrecen.',
        'Es un servicio independiente, sin vínculo con Uber ni con VEJA RIO.',
      ],
    },
    {
      titulo: '13. Tus datos (LGPD)',
      itens: [
        'Usamos nombre, lugar de recogida, fecha y la verificación de la insignia solo para organizar el viaje y cumplir la ley.',
        'El sitio no recoge tus datos: la conversación es por WhatsApp, Telegram o Instagram. No los vendemos ni divulgamos.',
        'Puedes pedir acceso, corrección o eliminación por WhatsApp.',
      ],
    },
    {
      titulo: '14. Ley y solución de problemas',
      itens: [
        'Vale la ley brasileña. Háblanos primero por WhatsApp: intentamos resolver conversando.',
        'Si no se puede, vale el foro del domicilio del consumidor.',
        'Si hay diferencia entre idiomas, vale la versión en portugués.',
      ],
    },
  ],
};

/** Seções com as regras que limitam direitos ou geram cobrança, sem o número. */
export function regrasImportantes(lang: Lang) {
  return TERMOS[lang]
    .map((s) => ({
      titulo: s.titulo.replace(/^\d+\. /, ''),
      itens: s.itens.filter((i) => i.startsWith('!')).map((i) => i.slice(1)),
    }))
    .filter((s) => s.itens.length);
}
