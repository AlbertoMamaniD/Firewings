import type { BrandPillar, BusinessProfile, SignatureFeature } from '@/domain/business';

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
    value:
      'https://www.google.com/maps/search/?api=1&query=Green+Plaza+Calle+Bolivar+OConnor+Junin+Tarija+Bolivia',
    status: 'verified',
    sourceIds: ['instagram-firewingsbol-2026-11-30'],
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
  // Production gate stays blocked until original vector files, real photo session, and written sign-off exist.
  logoApproved: false,
  photographyApproved: false,
};

export const heroContent = {
  eyebrow: 'Green Plaza · Tarija, Bolivia',
  headline: 'Alitas con sabor intenso.',
  lead: 'Crujientes por fuera, bañadas en salsas intensas y servidas con papas rústicas, bastones de zanahoria y dips de la casa. En Green Plaza o directo por WhatsApp.',
  primaryCta: 'Pedir por WhatsApp',
  secondaryCta: 'Ver la carta',
  heroImageAlt:
    'Imagen conceptual de alitas de pollo crocantes con glaseado ahumado, papas fritas rústicas y dos salsas servidas en plato oscuro de cerámica.',
  heroImageCaption:
    'Fotografía conceptual de propuesta (preview). Los platos definitivos se actualizan con sesión propia de Fire Wings.',
} as const;

export const signatureFeatures: readonly SignatureFeature[] = [
  {
    id: 'alitas-al-momento',
    icon: 'flame',
    title: 'Sabor intenso',
    detail: 'Alitas crocantes glaseadas al pedido para mantener textura y temperatura.',
  },
  {
    id: 'acompanamiento-completo',
    icon: 'utensils',
    title: 'Combo completo',
    detail: 'Servidas con papas rústicas sazonadas, bastones de zanahoria y salsas.',
  },
  {
    id: 'green-plaza',
    icon: 'map-pin',
    title: 'Green Plaza Tarija',
    detail: "Calle Bolívar entre O'Connor y Junín, espacio de comida y mini golf.",
  },
  {
    id: 'pedido-directo',
    icon: 'message-circle',
    title: 'WhatsApp 64301298',
    detail: 'Atención directa de 17:30 a 22:30 para pedidos en local, recojo o entrega.',
  },
];

export const brandStoryContent = {
  eyebrow: 'La experiencia Fire Wings',
  heading: 'Misma pasión, mismo sabor, ahora en Green Plaza.',
  lead: 'Llevamos nuestra receta de alitas al corazón de Tarija en un espacio pensado para pasarla bien con amigos, familia o pedir directo a casa sin complicaciones.',
  pillars: [
    {
      id: 'textura-y-glaseado',
      index: '01',
      title: 'Crocante real y salsas con carácter',
      description:
        'Cada porción sale recién hecha y glaseada al momento, acompañada de papas doradas, bastones frescos de zanahoria y salsas para combinar a tu gusto.',
      note: 'Consultá las variedades de salsas y promociones vigentes del día por WhatsApp.',
    },
    {
      id: 'punto-en-green-plaza',
      index: '02',
      title: 'Un plan completo en pleno centro',
      description:
        "Nos encontrás en Green Plaza (Calle Bolívar entre O'Connor y Junín), integrando alitas recién servidas con el ambiente nocturno de Mini Golf & Food en Tarija.",
      note: 'Horario publicado de atención: 17:30 a 22:30 (hora de Bolivia).',
    },
    {
      id: 'pedido-sin-vueltas',
      index: '03',
      title: 'Elegís en segundos y pedís directo',
      description:
        'Sin registros ni formularios eternos: abrís WhatsApp al 64301298, confirmás tus combos y salsas del día, y coordinás consumo en mesa, recojo o entrega.',
      note: 'Novedades y promociones por tiempo limitado en @firewingsbol.',
    },
  ] satisfies readonly BrandPillar[],
} as const;

export const contactContent = {
  eyebrow: 'Ubicación y pedidos',
  heading: 'Visitanos en Green Plaza o pedí directo por WhatsApp.',
  lead: 'Estamos en el centro de Tarija listos para tu tarde y noche. Escribinos directo para conocer la carta del día, salsas disponibles y promociones vigentes.',
  cardTitle: 'Pedí directo o vení a Green Plaza',
  cardSubtitle:
    'Confirmá combos, variedades de salsas y disponibilidad al instante por WhatsApp o mirá nuestras últimas novedades en Instagram.',
  previewFootnote:
    'Versión preview privada (noindex): los datos de contacto, ubicación y horario provienen de @firewingsbol. Las fotografías de platos y carta con precios completos se actualizan al confirmar el lanzamiento.',
} as const;

export const previewBannerContent = {
  label: 'Propuesta web (preview)',
  detail:
    'Demo privada no indexable con datos verificados de @firewingsbol. Fotos de platos referenciales y carta completa sujetas a aprobación final.',
} as const;
