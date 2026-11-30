# ADR 0001 — Stack estático con Astro, Tailwind CSS 4 y puerta de validación preview/production

- **Estado:** Aceptado
- **Fecha:** `2026-11-30`
- **Responsable:** Arquitectura frontend

## Contexto

La landing comercial de FireWings Tarija tiene un objetivo concreto: presentar una propuesta de marca sólida, cargar de forma casi instantánea en teléfonos con redes móviles bolivianas, cumplir WCAG 2.2 AA, y prevenir estrictamente la publicación de datos comerciales no confirmados (teléfono sin autorización, precios inventados, dirección sin confirmar como local público o imágenes conceptuales tomadas como reales).

## Opciones consideradas

1. **Next.js / React SPA:** introduce hidratación innecesaria para una página informativa de una sola ruta y eleva el presupuesto de JavaScript inicial por encima de los 35 KB gzip objetivo.
2. **HTML/CSS plano sin bundler:** dificulta la optimización automática de imágenes responsivas (AVIF/WebP + `srcset`), tipado estricto de contratos de contenido y pruebas automatizadas de validación.
3. **Astro (estático) + TypeScript estricto + Tailwind CSS 4 (`@tailwindcss/vite`) + CSS nativo de tokens + vanilla TypeScript para interacción mínima:** entrega HTML estático por defecto, optimización nativa con `<Picture>`, cero runtime de framework UI y control exacto sobre el peso cliente.

## Decisión

Se adopta la **opción 3**:

- **Astro 7** en modo estático (`output: 'static'`), sin React/Preact en el MVP.
- **TypeScript en modo `strictest`** con contratos explícitos (`VerifiedField<T>`, `SiteMode`, `BusinessProfile`) en `src/domain/`.
- **Tailwind CSS 4** vía `@tailwindcss/vite`, consumiendo exclusivamente tokens semánticos declarados en `src/styles/tokens.css` y mapeados con `@theme inline`.
- **Puerta de publicación en código (`validateReleaseGate`)**: invocada en el punto de entrada de configuración y compilación. En `preview` permite renderizar la propuesta conceptual con `noindex` y desactiva enlaces externos no autorizados; en `production` lanza error descriptivo y aborta el build si falta confirmación de identidad, CTA principal verificado, dominio autorizado o aprobación explícita.
- **Interacción progresiva ligera:** solo dos módulos pequeños (`src/scripts/navigation.ts` y `src/scripts/reveal.ts`), con funcionamiento íntegro sin JS.

## Consecuencias

- **Positivas:** JS inicial muy por debajo de 15 KB gzip; HTML semántico y accesible desde el primer byte; imposibilidad accidental de desplegar una versión de `production` con datos conceptuales o enlaces ficticios.
- **Compromisos:** si en una fase futura se incorporan pedidos en línea, reservas o carrito, será necesario abrir un nuevo ADR antes de añadir islas de framework o backend.

## Criterio de medición y reversión

- Verificar mediante `pnpm build` que el bundle JS cliente permanezca <= 15 KB gzip y que `SITE_MODE=production` falle de forma determinista con los datos actuales no verificados.
- Si Tailwind 4 presentase incompatibilidad futura con el toolchain de Astro, los tokens semánticos en `src/styles/tokens.css` permiten migrar a CSS nativo sin reescribir la paleta ni la tipografía.
