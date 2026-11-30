import type { OfferItem, WingFlavor } from '@/domain/business';

export const offerSectionContent = {
  heading: 'Porciones claras y cinco sabores intensos.',
  lead: 'Elegí el tamaño de tu combo y tu glaseado favorito. Precios referenciales en bolivianos; consultá disponibilidad y promociones del día por WhatsApp.',
  flavorsTitle: 'Sabores de la casa',
  flavorsNote: 'Consultá disponibilidad del día o combinación de salsas al pedir por WhatsApp.',
} as const;

export const offerItems: readonly OfferItem[] = [
  {
    id: 'combo-4-alitas',
    portionTag: 'Individual · 4 piezas',
    title: 'Combo 4 Alitas',
    summary:
      'Porción ideal para antojo personal: cuatro alitas recién glaseadas en el sabor que elijas con guarnición crocante y salsa.',
    components: ['4 alitas', 'Media porción de papa', 'Salsa a elección'],
    whatsappQuery: 'Hola Fire Wings Tarija, quiero pedir o consultar el Combo de 4 alitas.',
    priceBobCents: {
      value: 2000,
      status: 'outdated',
      sourceIds: ['historical-menu-flyer-client-2026-11-30'],
      checkedAt: '2026-11-30',
    },
    imageKey: 'wings',
    imageAlt: 'Cuatro alitas crocantes recién glaseadas sobre plato negro de cerámica.',
    isConceptualImage: true,
  },
  {
    id: 'combo-6-alitas',
    portionTag: 'Clásico · 6 piezas',
    title: 'Combo 6 Alitas',
    summary:
      'El punto medio equilibrado con seis alitas bañadas al momento, papas doradas y salsa para acompañar en Green Plaza o en casa.',
    components: ['6 alitas', 'Media porción de papa', 'Salsa a elección'],
    whatsappQuery: 'Hola Fire Wings Tarija, quiero pedir o consultar el Combo de 6 alitas.',
    priceBobCents: {
      value: 3000,
      status: 'outdated',
      sourceIds: ['historical-menu-flyer-client-2026-11-30'],
      checkedAt: '2026-11-30',
    },
    imageKey: 'lemon-pepper',
    imageAlt: 'Seis alitas doradas estilo Lemon Pepper con papas rústicas, zanahoria y salsa.',
    isConceptualImage: true,
  },
  {
    id: 'combo-10-alitas',
    portionTag: 'Contundente · 10 piezas',
    title: 'Combo 10 Alitas',
    summary:
      'Bandeja completa con diez alitas crocantes, porción entera de papas fritas y dos salsas para disfrutar sin quedarte corto.',
    components: ['10 alitas', '1 porción entera de papa', '2 salsas'],
    whatsappQuery: 'Hola Fire Wings Tarija, quiero pedir o consultar el Combo de 10 alitas.',
    priceBobCents: {
      value: 4000,
      status: 'outdated',
      sourceIds: ['historical-menu-flyer-client-2026-11-30'],
      checkedAt: '2026-11-30',
    },
    imageKey: 'ten-wings',
    imageAlt:
      'Bandeja con diez alitas glaseadas en barbacoa, papas fritas, zanahoria y dos salsas.',
    isConceptualImage: true,
  },
  {
    id: 'promos-y-duos',
    portionTag: 'Para compartir · Promos',
    title: 'Dúos y Promos en @firewingsbol',
    summary:
      'Lanzamos promociones por tiempo limitado como combos dobles de alitas, papas y salsas. Consultanos cuál está activa hoy.',
    components: ['Combos dobles', 'Papas rústicas', 'Bastones de zanahoria', 'Salsas'],
    whatsappQuery:
      'Hola Fire Wings Tarija, quiero consultar qué promociones o combos para compartir están vigentes hoy.',
    priceBobCents: {
      value: null,
      status: 'unverified',
      sourceIds: ['instagram-poster-firewings-2026'],
      checkedAt: '2026-11-30',
    },
    imageKey: 'combo',
    imageAlt: 'Bandeja para compartir con dos variedades de alitas glaseadas, papas y tres salsas.',
    isConceptualImage: true,
  },
];

export const wingFlavors: readonly WingFlavor[] = [
  {
    id: 'clasicas',
    name: 'Clásicas',
    profile: 'Fritura dorada y crujiente al punto justo, ideal para dipear con salsas aparte.',
    intensity: 'Suave',
    imageKey: 'clasicas',
    imageAlt: 'Alita dorada crujiente junto a salsa cremosa de la casa con hierbas sobre pizarra.',
  },
  {
    id: 'lemon-pepper',
    name: 'Lemon Pepper',
    profile: 'Toque cítrico fresco con pimienta negra quebrada y mantequilla sazonada.',
    intensity: 'Aromático',
    imageKey: 'lemon-pepper',
    imageAlt:
      'Salsa mantecosa de limón y pimienta negra recién quebrada con ralladura cítrica fresca.',
  },
  {
    id: 'barbacoa',
    name: 'Barbacoa',
    profile: 'Glaseado ahumado y caramelizado de sabor profundo.',
    intensity: 'Ahumado',
    imageKey: 'barbacoa',
    imageAlt: 'Glaseado barbacoa ahumado y brillante en pocillo oscuro junto a alita caramelizada.',
  },
  {
    id: 'lemon-pepper-picante',
    name: 'Lemon Pepper Picante',
    profile: 'El perfil cítrico de la casa elevado con un golpe de picor equilibrado.',
    intensity: 'Picante medio',
    imageKey: 'lemon-pepper-picante',
    imageAlt: 'Glaseado cítrico dorado con hojuelas de ají rojo, pimienta quebrada y limón fresco.',
  },
  {
    id: 'barbacoa-picante',
    name: 'Barbacoa Picante',
    profile: 'Dulzor ahumado con final picante intenso para quienes buscan fuego real.',
    intensity: 'Intenso',
    imageKey: 'barbacoa-picante',
    imageAlt: 'Salsa barbacoa picante color rojo brasa con ajíes secos y glaseado brillante.',
  },
];
