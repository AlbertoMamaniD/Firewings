import type { BrandPillar, BusinessProfile } from '@/domain/business';

export const businessProfile: BusinessProfile = {
  name: 'FireWings Tarija',
  displayCity: 'Tarija, Bolivia',
  timezone: 'America/La_Paz',
  sector: {
    value: 'food',
    status: 'verified',
    sourceIds: ['boliviahub-registry-2026-11-30', 'pedidosya-bo-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  location: {
    value: 'Tarija, Bolivia',
    status: 'verified',
    sourceIds: ['boliviahub-registry-2026-11-30', 'pedidosya-bo-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  address: {
    value: null,
    status: 'unverified',
    sourceIds: ['boliviahub-registry-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  whatsapp: {
    value: null,
    status: 'unverified',
    sourceIds: ['boliviahub-registry-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  whatsappPrefillText: {
    value: null,
    status: 'unverified',
    sourceIds: [],
    checkedAt: null,
  },
  instagram: {
    value: null,
    status: 'unverified',
    sourceIds: [],
    checkedAt: '2026-11-30',
  },
  facebook: {
    value: null,
    status: 'unverified',
    sourceIds: [],
    checkedAt: '2026-11-30',
  },
  deliveryPlatformUrl: {
    value: null,
    status: 'unverified',
    sourceIds: ['pedidosya-bo-2026-11-30'],
    checkedAt: '2026-11-30',
  },
  hours: {
    value: null,
    status: 'unverified',
    sourceIds: [],
    checkedAt: '2026-11-30',
  },
  logoApproved: false,
  photographyApproved: false,
};

export const heroContent = {
  eyebrow: 'Propuesta web conceptual · Tarija, Bolivia',
  headline: 'Alitas crocantes, salsas intensas y pedido directo sin rodeos.',
  lead: 'Una presentación digital pensada para que quienes descubren FireWings en Tarija vean la propuesta en segundos y pasen directo a consultar o pedir por WhatsApp.',
  primaryCtaPreview: 'Ver activación de contacto',
  primaryCtaProduction: 'Pedir por WhatsApp',
  secondaryCta: 'Explorar la propuesta',
  heroImageAlt:
    'Imagen conceptual de alitas de pollo crocantes con glaseado ahumado, papas fritas sazonadas y dos salsas servidas en plato oscuro de cerámica.',
  heroImageCaption:
    'Imagen conceptual de dirección fotográfica para preview. Se reemplaza por fotografía propia de FireWings antes de publicar.',
} as const;

export const brandStoryContent = {
  eyebrow: 'Enfoque de la propuesta',
  heading: 'Diseñada para convertir visitas nocturnas desde móvil en pedidos reales.',
  lead: 'En Tarija, la mayoría de las búsquedas de comida rápida ocurre desde el teléfono y entre redes sociales. Esta estructura elimina fricción: carga rápida, carta escaneable y un único camino de contacto verificado.',
  pillars: [
    {
      id: 'producto-protagonista',
      index: '01',
      title: 'Producto al frente, sin ruido de plantilla',
      description:
        'Composición editorial oscura que resalta textura crocante, glaseados y porciones. Sin carruseles lentos ni bloques genéricos que distraigan del plato.',
      note: 'Tokens adaptables al manual oficial de FireWings.',
    },
    {
      id: 'lectura-en-movil',
      index: '02',
      title: 'Lectura inmediata en pantallas pequeñas',
      description:
        'Pensada desde 320 px con tipografía local ligera, imágenes optimizadas y botones táctiles amplios para consultar carta, salsas y modalidad de entrega en pocos segundos.',
      note: 'HTML estático, accesible por teclado y funcional sin JavaScript.',
    },
    {
      id: 'datos-verificados',
      index: '03',
      title: 'Publicación gobernada por datos reales',
      description:
        'Ningún precio, horario, reseña ni enlace a WhatsApp se activa sin confirmación del titular. Al aprobar la carta y el canal oficial, el sitio queda listo para producción.',
      note: 'Validación automática antes de cada compilación a producción.',
    },
  ] satisfies readonly BrandPillar[],
} as const;

export const contactContent = {
  eyebrow: 'Ubicación y contacto',
  heading: 'Un canal directo, claro y verificado con el negocio.',
  lead: 'En esta versión privada de propuesta no se habilitan números ni enlaces externos sin autorización escrita. Al confirmar los datos oficiales con FireWings Tarija, este bloque activa el pedido directo.',
  previewNoticeTitle: 'Modo propuesta conceptual (preview)',
  previewNoticeBody:
    'El botón de WhatsApp, la dirección de atención al público, los horarios en hora de Bolivia y los enlaces de redes o delivery se activan únicamente cuando el propietario valida cada dato.',
  pendingChecklist: [
    'Número oficial de WhatsApp autorizado y mensaje prellenado de pedido.',
    'Dirección confirmada de atención en local o punto de recojo en Tarija.',
    'Horarios vigentes de atención (zona horaria America/La_Paz).',
    'Carta oficial con variedades de salsas, porciones y precios en bolivianos (Bs).',
    'Logotipo vectorial y fotografías auténticas de los platos de FireWings.',
  ] as const,
} as const;

export const previewBannerContent = {
  label: 'Propuesta conceptual (preview)',
  detail:
    'Sitio privado no indexable. Precios, horarios, fotos y contacto oficial pendientes de validación con FireWings Tarija.',
} as const;
