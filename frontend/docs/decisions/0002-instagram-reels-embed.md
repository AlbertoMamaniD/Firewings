# ADR 0002 — Inserción embebida diferida de Reels oficiales de Instagram

- **Estado:** Aceptado
- **Fecha:** `2026-11-30`
- **Responsable:** Arquitectura frontend

## Contexto

El usuario solicitó explícitamente que los tres Reels oficiales de `@firewingsbol` (`DYYQBRPA72q`, `DaG0oNQsPIQ`, `DL3ckfCRFx1`) se muestren y reproduzcan directamente dentro de la página sin requerir salir primero a Instagram. Al mismo tiempo, el contrato en `AGENTS.md` (sección 10) exige proteger el LCP, evitar scripts SDK pesados de terceros en carga inicial y mantener cero scraping no autorizado.

## Decisión

- Usar los endpoints oficiales embebibles `https://www.instagram.com/reel/<shortcode>/embed/` dentro de elementos `<iframe loading="lazy">` generados y validados por la función pura `buildInstagramReelEmbedUrl`.
- No cargar el script externo `instagram.com/embed.js` en el documento principal.
- Mantener los 3 marcos debajo del pliegue (`#comunidad`) con `aspect-ratio` reservado para evitar CLS, `title` descriptivo para WCAG 2.2 AA, `referrerpolicy="strict-origin-when-cross-origin"` y un enlace directo de respaldo `Abrir en Instagram` por si el navegador o red del visitante restringe contenido de terceros.
- En pruebas E2E automatizadas (`tests/e2e/landing.spec.ts`), interceptar las solicitudes a `https://www.instagram.com/reel/*/embed/` mediante mock local para no enviar tráfico a terceros durante CI.

## Consecuencias

- **Positivas:** los visitantes ven y reproducen los Reels oficiales directamente en la página; cero JS adicional en nuestro bundle; el Hero y la carta cargan sin bloqueo gracias a `loading="lazy"`.
- **Compromisos:** la disponibilidad y apariencia interna del reproductor dependen del servicio de embeds de Instagram; el enlace directo en cada tarjeta asegura degradación limpia.
