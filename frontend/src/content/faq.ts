import type { FaqItem } from '@/domain/business';

export const faqSectionContent = {
  eyebrow: 'Preguntas frecuentes',
  heading: 'Todo lo que necesitás saber antes de pedir.',
  lead: 'Información directa sobre nuestra ubicación en Tarija, horario habitual y cómo consultar la carta vigente.',
} as const;

export const faqItems: readonly FaqItem[] = [
  {
    id: 'faq-ubicacion',
    question: '¿Dónde queda Fire Wings en Tarija?',
    answer:
      "Estamos ubicados en Green Plaza (Mini Golf & Food), sobre Calle Bolívar entre O'Connor y Junín, en Tarija, Bolivia. Podés abrir la ruta directa desde el enlace de Google Maps en la sección de ubicación.",
  },
  {
    id: 'faq-horario',
    question: '¿En qué horario atienden?',
    answer:
      'Nuestro horario publicado es de 17:30 a 22:30 (hora de Bolivia). Te recomendamos escribir por WhatsApp al 64301298 o revisar @firewingsbol en Instagram para confirmar días especiales o disponibilidad del día.',
  },
  {
    id: 'faq-pedido-whatsapp',
    question: '¿Cómo hago un pedido para llevar o delivery?',
    answer:
      'Tocá cualquier botón de «Pedir por WhatsApp» para abrir conversación directa al +591 64301298. Allí te pasamos la carta del día, elegís porciones y salsas, y coordinás recojo en Green Plaza o entrega.',
  },
  {
    id: 'faq-promos-y-salsas',
    question: '¿Dónde veo los precios y promociones vigentes hoy?',
    answer:
      'Las promociones por tiempo limitado se publican en @firewingsbol en Instagram y la carta con precios vigentes en bolivianos (Bs) se confirma al instante por WhatsApp antes de preparar tu pedido.',
  },
];
