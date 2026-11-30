# Checklist de entrega y liberación — FireWings Tarija

Fecha de última verificación: `2026-11-30`  
Modo actual del repositorio: `preview` (propuesta comercial conceptual)

## A. Puerta de `preview` (propuesta privada)

- [x] Rubro confirmado por dos señales independientes (`boliviahub.com` / registro comercial + `pedidosya.com.bo`) y propuesta claramente etiquetada como conceptual; homónimo `Firewings Sucre` descartado.
- [x] Rótulo discreto pero visible de propuesta conceptual en el encabezado superior, en el bloque de contacto y en todas las imágenes ilustrativas.
- [x] Cero enlaces activos a números de WhatsApp, redes sociales o plataformas sin autorización del titular (`a[href*="wa.me"]` = 0 en E2E).
- [x] Cero precios inventados, reseñas falsas, horarios inventados o contadores artificiales.
- [x] `<meta name="robots" content="noindex, nofollow">` activo en `preview` y sin `<link rel="canonical">` que suplante dominios ajenos.
- [x] Arquitectura por capas (`pages`, `layouts`, `components`, `features`, `content`, `config`, `domain`, `lib`, `scripts`, `styles`) con TypeScript `strictest` (`astro check`: 0 errores, 0 advertencias).
- [x] Tokens semánticos de color, tipografía local WOFF2 (`Barlow Condensed` + `Manrope`, `68.11 KB` latin inicial <= `100 KB`), iconografía SVG selectiva (`@lucide/astro`), cero emojis.
- [x] Sin scroll horizontal entre `320px` y `1920px`; navegación funcional con teclado, `Escape`, foco visible, `prefers-reduced-motion` y sin JavaScript; auditoría `axe-core` WCAG 2.2 AA con 0 violaciones; inspección visual realizada en capturas de `390px`, `768px` y `1440px`.
- [x] `corepack pnpm format:check`, `corepack pnpm lint`, `corepack pnpm check`, `corepack pnpm test` (14/14), `corepack pnpm build` y `corepack pnpm test:e2e` (14/14) ejecutados con resultados aprobados.
- [x] Build en modo `PUBLIC_SITE_MODE=production` comprobado como bloqueado (exit code `1`) con errores accionables mientras falten evidencias del cliente.

## B. Puerta de `production` (BLOQUEADA hasta aprobación del cliente)

- [ ] Confirmación formal del propietario de FireWings Tarija (identidad, razón comercial, dirección de atención al público).
- [ ] Número oficial de WhatsApp verificado y autorizado (`status: 'verified'`).
- [ ] Carta real con categorías, salsas, descripciones y precios en BOB aprobados.
- [ ] Horarios reales verificados en zona horaria `America/La_Paz`.
- [ ] Logotipo vectorial oficial y fotografías auténticas con permiso de uso documentado en `docs/research/brand-evidence.md`.
- [ ] Dominio autorizado configurado en `PUBLIC_SITE_URL` y `PUBLIC_SITE_MODE=production` con `PUBLIC_OWNER_APPROVED=true`.
- [ ] Revisión final de `robots.txt`, sitemap, Open Graph `1200x630`, JSON-LD `FastFoodRestaurant` solo con campos comprobados y headers de seguridad en el hosting elegido.
