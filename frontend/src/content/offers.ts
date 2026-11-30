import type { OfferItem } from '@/domain/business';

export const offerSectionContent = {
  eyebrow: 'La carta',
  heading: 'Alitas, papas y combos hechos para compartir.',
  lead: 'Elegí cómo querés disfrutar Fire Wings hoy. Consultá por WhatsApp las variedades de salsas, porciones y promociones vigentes del día.',
} as const;

export const offerItems: readonly OfferItem[] = [
  {
    id: 'combos-de-alitas',
    eyebrow: 'Especialidad de la casa',
    title: 'Combos de alitas glaseadas',
    summary:
      'Nuestra combinación insignia: alitas crocantes con salsa intensa acompañadas de papas fritas rústicas, bastones de zanahoria y dips.',
    components: ['Alitas glaseadas', 'Papas rústicas', 'Bastones de zanahoria', 'Salsas'],
    highlights: [
      'Preparadas al momento para conservar la textura crocante',
      'Salsas de la casa disponibles según carta del día',
      'Ideal para disfrutar en mesa en Green Plaza o pedir a casa',
    ],
    whatsappQuery:
      'Hola Fire Wings Tarija, quiero consultar los combos de alitas, salsas y precios de hoy.',
    priceBobCents: {
      value: null,
      status: 'unverified',
      sourceIds: [],
      checkedAt: '2026-11-30',
    },
    imageKey: 'wings',
    imageAlt:
      'Imagen conceptual de alitas crocantes recién glaseadas con salsa ahumada sobre plato negro mate.',
    isConceptualImage: true,
  },
  {
    id: 'papas-y-salsas',
    eyebrow: 'Guarniciones y dips',
    title: 'Papas rústicas y salsas aparte',
    summary:
      'Papas doradas de corte grueso sazonadas al punto justo, pensadas para acompañar cada porción con dips extra de la casa.',
    components: ['Papas sazonadas', 'Dips de la casa', 'Bastones frescos'],
    highlights: [
      'Papas crocantes ideales para sumar a cualquier pedido',
      'Opciones de salsas adicionales para combinar sabores',
      'Porciones pensadas tanto para individual como para mesa',
    ],
    whatsappQuery:
      'Hola Fire Wings Tarija, quiero consultar porciones de papas y salsas disponibles hoy.',
    priceBobCents: {
      value: null,
      status: 'unverified',
      sourceIds: [],
      checkedAt: '2026-11-30',
    },
    imageKey: 'fries',
    imageAlt:
      'Imagen conceptual de papas fritas rústicas doradas con condimento suave acompañadas de dos salsas en cuencos oscuros.',
    isConceptualImage: true,
  },
  {
    id: 'combos-para-compartir',
    eyebrow: 'Para amigos y familia',
    title: 'Opciones y promos para compartir',
    summary:
      'Combinaciones de varios combos o bandejas para mesa en Green Plaza y noches en casa. Preguntá por nuestras promociones por tiempo limitado.',
    components: ['Varios sabores', 'Papas para compartir', 'Salsas surtidas'],
    highlights: [
      'Combiná distintos glaseados en un mismo pedido',
      'Promociones especiales anunciadas en @firewingsbol',
      'Coordinación rápida para recojo en local o entrega',
    ],
    whatsappQuery:
      'Hola Fire Wings Tarija, quiero consultar las opciones y promociones vigentes para compartir.',
    priceBobCents: {
      value: null,
      status: 'unverified',
      sourceIds: [],
      checkedAt: '2026-11-30',
    },
    imageKey: 'combo',
    imageAlt:
      'Imagen conceptual de bandeja oscura para compartir con alitas en dos glaseados, papas fritas doradas y tres salsas.',
    isConceptualImage: true,
  },
];
