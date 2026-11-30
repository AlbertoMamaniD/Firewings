import type { FaqItem } from '@/domain/business';

export const faqSectionContent = {
  heading: 'Preguntas frecuentes antes de hacer tu pedido.',
  lead: 'Respuestas claras sobre nuestra ubicación en Green Plaza, horarios, sabores y pedidos por WhatsApp.',
} as const;

export const faqItems: readonly FaqItem[] = [
  {
    id: 'faq-ubicacion',
    question: '¿Dónde queda Fire Wings en Tarija?',
    answer:
      "Estamos en Green Plaza (Mini Golf & Food), sobre Calle Bolívar entre O'Connor y Junín, en el centro de Tarija. Podés abrir la ubicación exacta con el botón de Google Maps en la sección de ubicación.",
  },
  {
    id: 'faq-horario',
    question: '¿En qué horario atienden?',
    answer:
      'Nuestro horario de atención es de 17:30 a 22:30 (hora de Bolivia). Para feriados o días especiales podés escribirnos directo al WhatsApp 64301298.',
  },
  {
    id: 'faq-sabores',
    question: '¿Qué sabores de alitas preparan?',
    answer:
      'Trabajamos cinco sabores principales: Clásicas, Lemon Pepper, Lemon Pepper Picante, Barbacoa y Barbacoa Picante. Al pedir por WhatsApp te confirmamos al instante las salsas disponibles del día.',
  },
  {
    id: 'faq-precios-guia',
    question: '¿Cómo consulto precios vigentes y promociones del día?',
    answer:
      'Los precios mostrados en la carta son referenciales en bolivianos (Bs 20, Bs 30 y Bs 40 según porción). Al escribirnos al WhatsApp 64301298 te confirmamos precios vigentes y promociones activas antes de preparar tu pedido.',
  },
];
