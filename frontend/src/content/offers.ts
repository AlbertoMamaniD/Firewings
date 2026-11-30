import type { OfferItem } from '@/domain/business';

export const offerSectionContent = {
  eyebrow: 'Estructura de carta',
  heading: 'Tres líneas claras para decidir rápido.',
  lead: 'La arquitectura de oferta organiza las categorías principales confirmadas del rubro —alitas, papas y opciones para compartir— con espacio reservado para salsas, porciones y precios reales en Bs.',
} as const;

export const offerItems: readonly OfferItem[] = [
  {
    id: 'alitas-glaseadas',
    eyebrow: 'Línea principal',
    title: 'Alitas de pollo y salsas',
    summary:
      'Bloque protagonista para presentar porciones individuales o medianas, nivel de picante y selección de salsas disponibles en el local.',
    highlights: [
      'Espacio para porciones confirmadas (ej. unidad, media o completa según carta real)',
      'Etiquetas claras para variedad de salsas e intensidad',
      'Precio oficial en bolivianos visible solo tras validación',
    ],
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
    id: 'papas-y-acompanamientos',
    eyebrow: 'Acompañamientos',
    title: 'Papas fritas y salsas aparte',
    summary:
      'Presentación directa de guarniciones crocantes y dips adicionales que complementan cada pedido tanto en local como en entrega a domicilio.',
    highlights: [
      'Detalle de porciones de papas sazonadas y extras reales',
      'Aclaración de salsas incluidas o adicionales según carta',
      'Descripción breve pensada para lectura rápida en móvil',
    ],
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
    eyebrow: 'Para grupo o noche en casa',
    title: 'Porciones y combos para compartir',
    summary:
      'Sección dedicada a combinaciones de alitas, papas y acompañamientos ideales para pedidos grupales en Tarija o entregas por delivery.',
    highlights: [
      'Resumen escaneable de lo que incluye cada combinación real',
      'Indicación clara de consumo en local, recojo o delivery confirmado',
      'Acceso directo al botón de consulta por WhatsApp al activarse',
    ],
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
