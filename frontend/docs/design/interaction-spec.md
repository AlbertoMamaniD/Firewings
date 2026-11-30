# Especificación de interacción y movimiento — FireWings Tarija

Fecha: `2026-11-30`

## 1. Principio rector

El contenido principal, la navegación y el CTA deben ser completamente legibles y funcionales **en estado estático y sin JavaScript**. El movimiento confirma acciones y aporta continuidad editorial sin retrasar el LCP ni ocultar el hero.

## 2. Tokens de movimiento (`src/styles/motion.css`)

| Token                   | Valor                            | Uso                                               |
| ----------------------- | -------------------------------- | ------------------------------------------------- |
| `--duration-press`      | `100ms`                          | Feedback táctil al presionar botones              |
| `--duration-ui`         | `150ms`                          | Hover y focus en controles y enlaces              |
| `--duration-disclosure` | `220ms`                          | Apertura/cierre del panel de menú móvil           |
| `--duration-reveal`     | `400ms`                          | Entrada editorial única al aparecer en viewport   |
| `--duration-media`      | `320ms`                          | Escalado suave de imagen (`1.03`) en pointer fino |
| `--ease-enter`          | `cubic-bezier(0.22, 1, 0.36, 1)` | Entradas editoriales y apertura de panel          |
| `--ease-ui`             | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Interacciones de controles                        |
| `--ease-exit`           | `cubic-bezier(0.4, 0, 1, 1)`     | Salidas breves                                    |

## 3. Microinteracciones por componente

- **Botones (`Button.astro`):**
  - Hover únicamente en `@media (hover: hover) and (pointer: fine)`: transición de color/borde y elevación leve (`translateY(-1px)`).
  - Active: `scale(0.985)` en `100ms`.
  - Focus-visible: anillo de `2px` con `outline-offset: 3px`, usando `--color-focus` sobre oscuro y `--color-focus-dark` sobre claro.
- **Tarjetas de oferta (`OfferCard.astro`):**
  - Sin enlaces falsos ni tarjetas clicables vacías. En pointer fino, transición sutil del encuadre de imagen (`scale(1.03)` en `320ms`) contenida dentro de `overflow: hidden` local.
- **Acordeón de preguntas frecuentes (`FaqSection.astro`):**
  - Implementado con `<details>` y `<summary>` nativos de HTML5: funciona al 100% sin JavaScript, con teclado y lectores de pantalla. Rotación sutil de `180deg` en el icono indicador al abrir.

## 4. Menú móvil accesible (`src/scripts/navigation.ts`)

- **Patrón:** disclosure no modal accesible en el header + fallback funcional sin JS.
- **Fallback sin JS:** si JavaScript está desactivado, los enlaces de navegación del header permanecen accesibles mediante un enlace directo al índice de navegación en el footer o mediante panel visible en fallback (`noscript` / estado CSS seguro). En particular, la navegación móvil se oculta únicamente cuando `document.documentElement` activa la mejora progresiva (`data-js="enabled"`), garantizando que **sin JS todos los enlaces de navegación estén visibles y utilizables**.
- **Con JS activo:**
  - Botón con `aria-expanded="false|true"` y `aria-controls="mobile-nav-panel"`, tamaño mínimo táctil `48 x 48px`.
  - Cierra al presionar `Escape` (devolviendo foco al botón de menú), al seleccionar cualquier enlace de ancla o al redimensionar por encima del breakpoint de escritorio (`1024px`).

## 5. Reveal editorial (`src/scripts/reveal.ts`)

- Los elementos `[data-reveal]` son visibles por defecto (`opacity: 1; transform: none`).
- Solo si existe JavaScript, `IntersectionObserver` y `prefers-reduced-motion` no está en `reduce`, el script prepara únicamente los elementos **debajo del pliegue inicial** (`rect.top > window.innerHeight * 0.92`) para animar `opacity: 0 -> 1` y `translateY(12px -> 0)` una sola vez.
- El Hero nunca se oculta ni espera al script.
- Cada elemento observado se desobserva inmediatamente tras hacerse visible (`observer.unobserve(entry.target)`).
- Ante cambios en tiempo real de `prefers-reduced-motion: reduce`, se revelan de inmediato todos los elementos pendientes.

## 6. Prohibiciones aplicadas

- Sin scroll hijacking, cursor personalizado, animación infinita de CTA, texto parpadeante, preloaders artificiales, parallax agresivo ni audio automático.
- `prefers-reduced-motion: reduce` desactiva reveals, transiciones de transformación y `scroll-behavior: smooth`, manteniendo visibilidad completa y foco instantáneo.
