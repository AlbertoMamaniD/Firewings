import type { FaqItem } from '@/domain/business';

export const faqSectionContent = {
  eyebrow: 'Preguntas frecuentes',
  heading: 'Detalles claros sobre esta propuesta y su paso a producción.',
  lead: 'Respuestas directas sobre cómo funciona el sitio actual en modo preview y qué se incorpora al momento de aprobar el lanzamiento oficial.',
} as const;

export const faqItems: readonly FaqItem[] = [
  {
    id: 'faq-preview-vs-oficial',
    question: '¿Esta página es el sitio oficial en operación de FireWings Tarija?',
    answer:
      'No todavía. Esta es una propuesta comercial privada en modo preview construida para presentar la dirección visual, la estructura de contenido y el rendimiento técnico. Ningún enlace de pedido externo se activa hasta contar con confirmación del propietario.',
  },
  {
    id: 'faq-precios-horarios',
    question: '¿Por qué no aparecen precios, horarios ni número de WhatsApp activo?',
    answer:
      'Por rigor y respeto a la marca: el proyecto bloquea automáticamente la publicación de precios en Bs, horarios y enlaces de WhatsApp que no hayan sido verificados directamente por FireWings Tarija. Una vez entregados, se cargan en una sola fuente de contenido tipada.',
  },
  {
    id: 'faq-como-se-pide',
    question: '¿Cómo funcionará el pedido cuando el sitio pase a producción?',
    answer:
      'Al confirmarse el número comercial autorizado, el botón principal abre directamente una conversación en WhatsApp con un mensaje corto prellenado para consultar o coordinar el pedido sin instalar aplicaciones ni llenar formularios largos.',
  },
  {
    id: 'faq-fotos-marca',
    question: '¿Las fotografías mostradas corresponden a platos reales del local?',
    answer:
      'No. Las imágenes actuales están etiquetadas como material conceptual de dirección de arte para ilustrar encuadre, iluminación y contraste. Antes de publicar en producción, se reemplazan por fotografías reales y el logotipo oficial de FireWings.',
  },
];
