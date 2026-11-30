# Checklist de entrega y liberación — Fire Wings Tarija

Fecha de última verificación: `2026-11-30`  
Modo actual del repositorio: `preview` (propuesta comercial privada con canales oficiales de `@firewingsbol`)

## A. Puerta de `preview` (propuesta privada)

- [x] Identidad oficial confirmada entre Instagram (`@firewingsbol`) y Facebook (`Fire Wings | Ciudad Tarija`); homónimo `Firewings Sucre` descartado y datos antiguos de directorio marcados `outdated`.
- [x] Emblema oficial de Fire Wings (`Sabor Intenso`), dirección real en Green Plaza (Calle Bolívar entre O'Connor y Junín), horario `17:30 a 22:30` y WhatsApp oficial `+591 64301298` integrados desde fuente única tipada.
- [x] Rótulo discreto pero visible de propuesta `preview` en la franja superior, en la tarjeta de destino y en todas las imágenes conceptuales de platos.
- [x] Cero precios permanentes inventados, reseñas falsas o promociones temporales presentadas como tarifa fija.
- [x] `<meta name="robots" content="noindex, nofollow">` activo en `preview` y sin `<link rel="canonical">` que suplante dominios ajenos.
- [x] Arquitectura por capas (`pages`, `layouts`, `components`, `features`, `content`, `config`, `domain`, `lib`, `scripts`, `styles`) con TypeScript `strictest` (`astro check`: 0 errores, 0 advertencias).
- [x] Tokens semánticos de color alineados al carmesí/brasa de la marca, tipografía local WOFF2 (`Barlow Condensed` + `Manrope`), iconografía SVG selectiva (`@lucide/astro`), cero emojis.
- [x] Sin scroll horizontal entre `320px` y `1920px`; navegación funcional con teclado, `Escape`, foco visible, `prefers-reduced-motion` y sin JavaScript; auditoría `axe-core` WCAG 2.2 AA con 0 violaciones; inspección visual en `390px`, `768px` y `1440px`.
- [x] `corepack pnpm format:check`, `corepack pnpm lint`, `corepack pnpm check`, `corepack pnpm test` (14/14), `corepack pnpm build` y `corepack pnpm test:e2e` (14/14) ejecutados con resultados aprobados.
- [x] Build en modo `PUBLIC_SITE_MODE=production` comprobado como bloqueado (exit code `1`) mientras falten aprobación escrita, original vectorial del logo, sesión fotográfica real y dominio autorizado.

## B. Puerta de `production` (BLOQUEADA hasta aprobación del cliente)

- [ ] Aprobación escrita del propietario de Fire Wings Tarija (`PUBLIC_OWNER_APPROVED=true`).
- [ ] Carta oficial completa con variedades de salsas, días de atención y precios permanentes en BOB.
- [ ] Archivo vectorial original del logotipo (`.svg`/`.ai`) con autorización formal (`logoApproved: true`).
- [ ] Sesión fotográfica real de los platos y del puesto en Green Plaza con permiso de publicación (`photographyApproved: true`).
- [ ] Dominio HTTPS propio configurado en `PUBLIC_SITE_URL` y `PUBLIC_SITE_MODE=production`.
- [ ] Revisión final de `robots.txt`, sitemap, Open Graph `1200x630`, JSON-LD `FastFoodRestaurant` y headers de seguridad en el hosting elegido.
