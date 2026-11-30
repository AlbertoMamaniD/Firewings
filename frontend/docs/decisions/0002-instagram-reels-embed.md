# ADR 0002 — Reproductores locales nativos de video en lugar de embeds de Instagram

- **Estado:** Aceptado (reemplaza embeds de Instagram, `2026-11-30`)
- **Fecha:** `2026-11-30`
- **Responsable:** Arquitectura frontend

## Contexto

Los embeds `<iframe>` de Instagram imponían cabecera y pie blancos y bloqueaban la reproducción directa en página para videos con música comercial licenciada. El usuario entregó los tres archivos `.mp4` descargados localmente y solicitó reproducirlos directamente en el sitio sin enlaces a Instagram ni etiquetas artificiales.

## Decisión

- Alojar los tres videos normalizados con nombres ASCII limpios en `public/videos/` junto a sus portadas `.jpg` extraídas:
  - `public/videos/video-amor-primera-vista.mp4` (`poster-amor-primera-vista.jpg`)
  - `public/videos/video-sabor-intenso.mp4` (`poster-sabor-intenso.jpg`)
  - `public/videos/video-bandeja-alitas.mp4` (`poster-bandeja-alitas.jpg`)
- Renderizar elementos nativos `<video controls playsinline preload="metadata" poster="...">` sin reproducción automática (`autoplay` desactivado), mejorados progresivamente por `src/scripts/video-gallery.ts` con botón táctil centrado y pausa exclusiva entre videos.
- Eliminar completamente los `<iframe>` y enlaces a Instagram dentro de `#videos`.

## Consecuencias

- **Positivas:** cero dependencias o marcos blancos de terceros, los tres videos se reproducen directamente en página con sonido al pulsar reproducir, carga inicial ligera (`preload="metadata"` + portadas JPG) y funcionamiento garantizado sin JavaScript.
- **Compromisos:** los archivos `.mp4` se versionan en `public/videos/` (`~5.2 MB` en total); si se agregan videos mayores en el futuro, considerar compresión H.264/AV1 o alojamiento en CDN de medios.
