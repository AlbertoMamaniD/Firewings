import type {
  BrandPillar,
  BusinessProfile,
  SignatureFeature,
  SocialReelCard,
} from '@/domain/business';

export const businessProfile: BusinessProfile = {
  name: 'Fire Wings Tarija',
  displayCity: 'Tarija, Bolivia',
  timezone: 'America/La_Paz',
  slogan: {
    value: 'Alitas con sabor intenso',
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-2026-11-30', 'facebook-firewings-tarija-2026-05-25'],
    checkedAt: '2026-11-30',
  },
  sector: {
    value: 'food',
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-2026-11-30', 'pedidosya-bo-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  location: {
    value: 'Tarija, Bolivia',
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-2026-11-30', 'facebook-firewings-tarija-2026-05-25'],
    checkedAt: '2026-11-30',
  },
  address: {
    value: "Green Plaza, Calle Bolívar entre O'Connor y Junín",
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-2026-11-30', 'instagram-post-green-plaza-2026-06-06'],
    checkedAt: '2026-11-30',
  },
  mapsUrl: {
    value: 'https://maps.app.goo.gl/HLLxP9nEMmBL1nkA6',
    status: 'verified',
    sourceIds: ['client-provided-maps-link-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  whatsapp: {
    value: '+591 64301298',
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-2026-11-30', 'instagram-poster-firewings-2026'],
    checkedAt: '2026-11-30',
  },
  whatsappPrefillText: {
    value: 'Hola Fire Wings Tarija, quiero consultar la carta del día y hacer un pedido.',
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  instagram: {
    value: 'https://www.instagram.com/firewingsbol/',
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  instagramReelsUrl: {
    value: 'https://www.instagram.com/firewingsbol/reels/',
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-reels-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  facebook: {
    value: null,
    status: 'unverified',
    sourceIds: ['facebook-firewings-tarija-2026-05-25'],
    checkedAt: '2026-11-30',
  },
  deliveryPlatformUrl: {
    value: null,
    status: 'unverified',
    sourceIds: ['pedidosya-bo-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  hours: {
    value: ['17:30 a 22:30 (hora de Bolivia)'],
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  logoApproved: false,
  photographyApproved: false,
};

export const heroContent = {
  locationBadge: 'Green Plaza · Tarija, Bolivia',
  headline: 'Alitas con sabor intenso.',
  lead: 'Crujientes por fuera, bañadas al momento en nuestras cinco salsas y servidas con papas rústicas y bastones de zanahoria. En Green Plaza o directo por WhatsApp.',
  primaryCta: 'Pedir por WhatsApp',
  secondaryCta: 'Ver combos y sabores',
  heroImageAlt:
    'Plato de alitas de pollo crocantes con glaseado ahumado, papas fritas rústicas y dos salsas de la casa.',
} as const;

export const signatureFeatures: readonly SignatureFeature[] = [
  {
    id: 'cinco-sabores',
    icon: 'flame',
    title: '5 sabores de la casa',
    detail: 'Lemon Pepper, Barbacoa, versiones picantes y Clásicas recién hechas.',
  },
  {
    id: 'combos-a-medida',
    icon: 'utensils',
    title: 'Combos de 4, 6 y 10',
    detail: 'Porciones individuales o para compartir acompañadas de papas y salsas.',
  },
  {
    id: 'green-plaza',
    icon: 'map-pin',
    title: 'Green Plaza Tarija',
    detail: "Calle Bolívar entre O'Connor y Junín · Mini Golf & Food.",
  },
  {
    id: 'pedido-directo',
    icon: 'message-circle',
    title: 'WhatsApp 64301298',
    detail: 'Atención de 17:30 a 22:30 para mesa, recojo en local o entrega.',
  },
];

export const brandStoryContent = {
  heading: 'Misma pasión, mismo sabor, ahora en Green Plaza.',
  lead: 'Llevamos nuestra receta de alitas al centro de Tarija dentro de Green Plaza Mini Golf & Food: un punto cómodo para caer con amigos, compartir una bandeja recién salida de cocina o pedir directo a casa.',
  ambienceImageAlt:
    'Bandeja de alitas glaseadas, papas fritas y salsas sobre mesa de madera con luces cálidas de fondo.',
  pillars: [
    {
      id: 'textura-y-glaseado',
      title: 'Recién glaseadas, nunca recalentadas',
      description:
        'Cada orden se prepara al momento para conservar la piel crocante bajo glaseados intensos como Lemon Pepper o Barbacoa Picante.',
      note: 'Acompañadas de papas doradas, bastones de zanahoria y dips.',
    },
    {
      id: 'punto-en-green-plaza',
      title: 'En pleno centro sobre Calle Bolívar',
      description:
        "Nos encontrás dentro de Green Plaza (Calle Bolívar entre O'Connor y Junín), combinando buena comida con ambiente de tarde y noche en Tarija.",
      note: 'Horario de atención: 17:30 a 22:30 (hora de Bolivia).',
    },
    {
      id: 'pedido-sin-vueltas',
      title: 'Trato directo por WhatsApp',
      description:
        'Escribís al 64301298, elegís el tamaño de tu combo y tus sabores favoritos, y coordinás al instante consumo en local, recojo o delivery.',
      note: 'Promociones especiales publicadas en @firewingsbol.',
    },
  ] satisfies readonly BrandPillar[],
} as const;

export const socialShowcaseContent = {
  heading: 'Nuestros reels en @firewingsbol.',
  lead: 'Mirá cómo salen nuestras alitas, el ambiente nocturno en Green Plaza y las promociones activas directamente en los reels oficiales de Fire Wings.',
  ctaLabel: 'Ver todos los reels',
  cards: [
    {
      id: 'reel-dyyqbrpa72q',
      tag: 'Reel oficial · @firewingsbol',
      title: 'Sabor intenso recién salido de cocina',
      caption: 'Abrí el reel oficial en Instagram y mirá el glaseado y crocante en detalle.',
      url: {
        value: 'https://www.instagram.com/reel/DYYQBRPA72q/',
        status: 'verified',
        sourceIds: ['client-provided-reel-2026-11-30'],
        checkedAt: '2026-11-30',
      },
      imageKey: 'wings',
      imageAlt: 'Primer plano de alitas glaseadas con salsa intensa sobre plato oscuro.',
    },
    {
      id: 'reel-dag0onqspiq',
      tag: 'Reel oficial · Green Plaza',
      title: 'Noches de alitas y amigos en el centro',
      caption: 'Mirá el reel oficial de Fire Wings en Tarija y vení a disfrutar de 17:30 a 22:30.',
      url: {
        value: 'https://www.instagram.com/reel/DaG0oNQsPIQ/',
        status: 'verified',
        sourceIds: ['client-provided-reel-2026-11-30'],
        checkedAt: '2026-11-30',
      },
      imageKey: 'ambience',
      imageAlt: 'Mesa nocturna con bandeja de alitas crocantes y papas rústicas.',
    },
    {
      id: 'reel-dl3ckfcrfx1',
      tag: 'Reel oficial · Combos y promos',
      title: 'Combos y salsas de la casa',
      caption: 'Tocá para reproducir el reel en Instagram y conocer nuestras combinaciones.',
      url: {
        value: 'https://www.instagram.com/reel/DL3ckfCRFx1/',
        status: 'verified',
        sourceIds: ['client-provided-reel-2026-11-30'],
        checkedAt: '2026-11-30',
      },
      imageKey: 'combo',
      imageAlt: 'Bandeja para compartir con alitas glaseadas, papas doradas y tres salsas.',
    },
  ] satisfies readonly SocialReelCard[],
} as const;

export const contactContent = {
  heading: 'Visitanos en Green Plaza o pedí directo por WhatsApp.',
  lead: 'Abrimos de 17:30 a 22:30 en el corazón de Tarija. Tocá el enlace de Google Maps para llegar directo o escribinos por WhatsApp para confirmar tu pedido.',
  cardTitle: 'Pedí directo o vení a Green Plaza',
  cardSubtitle:
    'Confirmá sabores disponibles, promociones del día y combos vigentes al instante por WhatsApp.',
} as const;
