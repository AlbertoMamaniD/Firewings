# ADR 0002 — Inserción embebida diferida de Reels oficiales de Instagram

- **Estado:** Aceptado (actualizado `2026-11-30`)
- **Fecha:** `2026-11-30`
- **Responsable:** Arquitectura frontend

## Contexto

El usuario solicitó que los Reels oficiales de `@firewingsbol` se reproduzcan directamente dentro de la página y sin mostrar los bordes blancos (cabecera, pie y barra de desplazamiento interna) del marco por defecto de Instagram. Durante las pruebas en vivo se verificó que los Reels `DYYQBRPA72q` y `DaG0oNQsPIQ` permiten reproducción directa dentro del `<iframe>`, mientras que `DL3ckfCRFx1` utiliza música comercial licenciada (`Bad Bunny · TURiSTA`) cuyo servidor de Instagram bloquea para reproducción embebida (`Ver en Instagram`).

## Decisión

- Mostrar en la sección `#comunidad` únicamente los 2 Reels oficiales con reproducción embebida habilitada por Instagram (`DYYQBRPA72q` y `DaG0oNQsPIQ`), validados por `buildInstagramReelEmbedUrl`, en una grilla centrada de dos columnas con `loading="lazy"` y sin cargar `instagram.com/embed.js`.
- Recortar limpiamente la cabecera blanca fija (`54px`), el pie blanco y cualquier barra de desplazamiento interna mediante un contenedor `aspect-ratio: 4 / 5` con `overflow: hidden` y desplazamiento exacto `top: -55px` / `height: calc(100% + 220px)`, preservando únicamente el área de video oscura dentro de la tarjeta editorial.
- Mantener el enlace superior hacia `https://www.instagram.com/firewingsbol/reels/` y el enlace de respaldo `Abrir en Instagram` en cada tarjeta.

## Consecuencias

- **Positivas:** cero bordes blancos ni scrollbars internos, reproducción real directa dentro de la página en todos los reproductores visibles, cero JS de terceros en carga inicial y protección de LCP.
- **Compromisos:** cualquier futuro Reel que use audio comercial restringido por derechos de autor en Instagram deberá quedar como enlace externo o entregarse en archivo `.mp4` propio del negocio.
