# FireWings Tarija — Frontend

Landing comercial estática construida para presentar la propuesta web de **FireWings Tarija** (Tarija, Bolivia).

Estado actual: **`preview` (propuesta conceptual privada, `noindex`)**. El build en modo **`production`** está bloqueado por validación automática hasta contar con confirmación directa del propietario, contacto oficial autorizado, carta/precios en BOB, fotografías reales con permiso y dominio propio.

## Requisitos de entorno

- Node.js fijado en `.node-version` (`24.22.1`, compatible con `>= 22.23.4`)
- `pnpm` fijado en `packageManager` (`12.23.0`, disponible vía `corepack pnpm`)

## Inicio rápido

```bash
cd frontend
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

## Variables de entorno

Copiar `.env.example` a `.env` solo cuando sea necesario probar overrides locales. No versionar `.env` ni almacenar secretos en variables `PUBLIC_*`.

| Variable                   | Valores                            | Efecto                                                          |
| -------------------------- | ---------------------------------- | --------------------------------------------------------------- |
| `PUBLIC_SITE_MODE`         | `preview` (defecto) / `production` | Controla `noindex`, aviso conceptual y puerta de validación     |
| `PUBLIC_SITE_URL`          | URL HTTPS autorizada               | Obligatoria en `production`; omitida en `preview`               |
| `PUBLIC_OWNER_APPROVED`    | `false` (defecto) / `true`         | Requiere autorización escrita del propietario para `production` |
| `PUBLIC_ANALYTICS_ENABLED` | `false` (defecto)                  | Analítica desactivada por defecto                               |

## Estructura principal

- `src/pages/`: composición de página principal (`index.astro`) y `404.astro`
- `src/layouts/`: shell semántico, `<head>`, fuentes locales y skip link (`BaseLayout.astro`)
- `src/components/ui/`: primitivas agnósticas de marca (`Container`, `Button`, `SectionHeading`)
- `src/components/layout/`: `Header.astro` y `Footer.astro`
- `src/features/`: secciones cohesionadas (`home`, `offer`, `contact`, `faq`) y helper puro `contact-link.ts`
- `src/content/`: fuente única tipada de copy y perfil (`business.ts`, `navigation.ts`, `offers.ts`, `faq.ts`)
- `src/domain/`: tipos verificables y reglas puras de publicación (`business.ts`, `validation.ts`)
- `src/lib/`: metadata y Schema.org JSON-LD (`seo.ts`)
- `src/scripts/`: interacción progresiva mínima (`navigation.ts`, `reveal.ts`)
- `src/styles/`: sistema de diseño (`tokens.css`, `typography.css`, `motion.css`, `global.css`)
- `docs/`: evidencia de investigación, auditoría de competidores, dirección de arte, especificación de interacción, ADR y checklist de entrega
- `tests/`: pruebas unitarias (`unit/`), E2E + accesibilidad (`e2e/`) y fixtures sintéticos (`fixtures/`)

## Cómo editar contenido

Todo texto comercial, perfil de negocio, categorías y preguntas frecuentes viven en `src/content/`. Para habilitar un campo real (por ejemplo `whatsapp` o `address`), actualizar el campo con `status: 'verified'`, su `value`, `sourceIds` y fecha ISO `checkedAt`, y registrar la fuente y permiso correspondiente en `docs/research/brand-evidence.md`.

## Comandos de verificación

```bash
corepack pnpm format:check
corepack pnpm lint
corepack pnpm check
corepack pnpm test
corepack pnpm build
corepack pnpm test:e2e
corepack pnpm preview
```

## Activos y licencias

- Tipografías locales WOFF2 en `public/fonts/`: `Barlow Condensed` y `Manrope` bajo licencia `SIL Open Font License 1.1` (licencias copiadas en `public/fonts/`).
- Iconos SVG selectivos mediante `@lucide/astro` bajo licencia `ISC`.
- Imágenes en `src/assets/images/`: recursos conceptuales generados exclusivamente para demostración en `preview`; deben reemplazarse por fotografía real autorizada de FireWings antes de habilitar `production`.

## Despliegue autorizado y reversión

1. No publicar en producción ni configurar DNS sin aprobación explícita del cliente.
2. Completar todos los puntos de la sección B de `docs/qa/release-checklist.md`.
3. Ejecutar el build de verificación con `PUBLIC_SITE_MODE=production`, `PUBLIC_OWNER_APPROVED=true` y `PUBLIC_SITE_URL=https://...` verificando que supere `assertReleaseGate` y toda la suite de CI.
4. En el hosting estático elegido (Cloudflare Pages, Netlify o Vercel), desplegar por versión/commit inmutable para permitir reversión inmediata al despliegue anterior ante cualquier incidencia.
