# Dirección de arte — FireWings Tarija

Fecha: `2026-11-30`  
Estado: Propuesta conceptual para `preview` (reemplazar o ajustar si el cliente entrega manual de identidad oficial)

## 1. Concepto en una oración

**Brasa Editorial:** una presencia gastronómica nocturna de alto contraste donde el carbón mate deja todo el protagonismo al brillo del glaseado, la textura crocante y una tipografía condensada directa que guía al pedido sin ruido visual.

## 2. Dirección principal (seleccionada): Brasa Editorial

- **Público y momento de uso:** comensales locales en Tarija que deciden qué comer en horarios de tarde/noche desde el teléfono (enlaces desde redes, búsqueda local o recomendación directa).
- **Atmósfera:** cocina cálida, limpia y contemporánea; superficie oscura mate (`#11100F` / `#1D1A17`), crema hueso legible (`#FAF5EC`) y acento brasa controlado (`#FF693D`) reservado para acciones primarias y señales editoriales puntuales.
- **Composición:**
  - Hero asimétrico 6/6 en escritorio (texto editorial a la izquierda, fotografía protagonista 3:2 a la derecha con proporción reservada) y apilado limpio en móvil sin forzar `100vh`.
  - Alternancia rítmica entre superficies oscuras (`--color-bg` y `--color-surface`) y una franja narrativa clara (`--color-light-bg` `#F7EFE4` con texto `#201A16`) en la sección de historia/proceso para romper la monotonía sin perder cohesión.
  - Uso deliberado de espacio negativo y líneas divisorias sutiles (`1px`) en lugar de encerrar cada bloque en tarjetas pesadas.

### Alternativa considerada (descartada para el MVP): Taller Urbano Claro

- **Concepto:** base crema papel (`#F7EFE4`), tinta carbón (`#201A16`) y acento rojo brasa oscuro (`#C8421B`).
- **Motivo de descarte para la propuesta principal:** aunque ofrece excelente legibilidad diurna, el consumo de alitas en Tarija es predominantemente vespertino/nocturno y la fotografía gastronómica con iluminación cálida gana profundidad y contraste en una base carbón mate. Se conserva `--color-light-bg` únicamente como contrapunto editorial de una sección intermedia.

## 3. Sistema de color y verificación WCAG 2.2 AA

Todos los tokens viven en `src/styles/tokens.css` y se exponen a Tailwind 4 mediante `@theme inline`. Ningún componente usa valores hexadecimales directos.

| Token semántico         | Hex       | Uso                                            | Contraste aproximado verificado                             |
| ----------------------- | --------- | ---------------------------------------------- | ----------------------------------------------------------- |
| `--color-bg`            | `#11100F` | Fondo oscuro principal                         | Base                                                        |
| `--color-surface`       | `#1D1A17` | Superficie elevada y paneles                   | Base elevada                                                |
| `--color-text`          | `#FAF5EC` | Texto primario sobre oscuro                    | `~17.3:1` sobre `#11100F` / `~15.6:1` sobre `#1D1A17` (AAA) |
| `--color-text-muted`    | `#C0B6AA` | Texto secundario sobre oscuro                  | `~9.4:1` sobre `#11100F` / `~8.4:1` sobre `#1D1A17` (AAA)   |
| `--color-accent`        | `#FF693D` | Botón primario y señal editorial               | Usado con texto oscuro `#11100F` (`~6.7:1`, AA+)            |
| `--color-on-accent`     | `#11100F` | Texto e icono sobre `--color-accent`           | `~6.7:1` sobre `#FF693D` (AA texto normal)                  |
| `--color-accent-hover`  | `#FF815C` | Estado hover del CTA primario                  | `~7.9:1` con `#11100F` (AAA)                                |
| `--color-accent-ink`    | `#A63210` | Acento tipográfico sobre fondo claro `#F7EFE4` | `~6.1:1` sobre `#F7EFE4` (AA+)                              |
| `--color-border`        | `#73685E` | Bordes útiles de controles y divisores activos | `~3.4:1` sobre `#11100F` (cumple 3:1 para límites UI)       |
| `--color-border-subtle` | `#332D28` | Divisores estructurales no críticos            | Decorativo estructural                                      |
| `--color-light-bg`      | `#F7EFE4` | Sección clara de contraste narrativo           | Base clara                                                  |
| `--color-light-text`    | `#201A16` | Texto primario sobre sección clara             | `~15.1:1` sobre `#F7EFE4` (AAA)                             |
| `--color-light-muted`   | `#574D45` | Texto secundario sobre sección clara           | `~7.1:1` sobre `#F7EFE4` (AAA)                              |
| `--color-focus`         | `#FFD08A` | Anillo de foco sobre superficies oscuras       | `~12.9:1` sobre `#11100F`                                   |
| `--color-focus-dark`    | `#201A16` | Anillo de foco sobre superficies claras        | `~15.1:1` sobre `#F7EFE4`                                   |
| `--color-danger`        | `#FF8A80` | Estado de aviso/error sobre oscuro             | `~8.1:1` sobre `#11100F`                                    |

Nota sobre texto sobre acento: nunca se utiliza texto blanco pequeño sobre `#FF693D`; siempre se emplea `--color-on-accent` (`#11100F`) para garantizar contraste holgado >= 4.5:1.

## 4. Tipografía

- **Display:** `Barlow Condensed` (pesos `700` y `800`), licencia `OFL-1.1`, servido localmente en formato `WOFF2` desde `public/fonts/`. Fallback: `'Arial Narrow', system-ui, sans-serif`.
- **Cuerpo y UI:** `Manrope` (pesos `400`, `500`, `600`, `700`), licencia `OFL-1.1`, servido localmente en formato `WOFF2` desde `public/fonts/`. Fallback: `system-ui, -apple-system, 'Segoe UI', sans-serif`.
- **Soporte español:** subconjuntos `latin` + `latin-ext` verificados para tildes (`á, é, í, ó, ú`), `ñ`, signos (`¿`, `¡`) y cifras locales (`Bs`).
- **Escala fluida:** definida con `rem` y `clamp()` en `src/styles/typography.css` sin bloquear zoom del navegador ni fijar `html { font-size: px }`. Ancho máximo de párrafos entre `45ch` y `65ch`.

## 5. Espaciado, geometría e iconografía

- **Ritmo:** escala basada en múltiplos de `4px` / `8px` (`0.25rem` a `9rem`), contenedor máximo `80rem` (`1280px`), gutters progresivos (`1rem` móvil, `1.5rem–2rem` tablet, `2.5rem–3.5rem` escritorio).
- **Radios:** `6px` controles compactos, `12px` bloques funcionales y tarjetas de oferta, `20px` contenedores fotográficos grandes.
- **Iconografía:** `@lucide/astro` (SVG inline con importación selectiva, trazo `1.75`–`2px`, `aria-hidden="true"` en iconos decorativos). Cero emojis en todo el repositorio.

## 6. Fotografía y etiqueta de propuesta conceptual

- En `preview`, las 4 imágenes editoriales (`hero-wings-concept.jpg`, `offer-wings-concept.jpg`, `offer-fries-concept.jpg`, `offer-combo-concept.jpg`) ilustran la dirección fotográfica propuesta y llevan una nota visible y transparente de «Imagen conceptual de propuesta» para no suplantar fotografías reales del local o productos de FireWings.
- Optimización mediante `<Picture>` de Astro en formatos `avif` y `webp` con `widths` responsivos y `sizes` ajustados a la grilla real.
- Se evita estrictamente: gradientes genéricos púrpura/neón, glassmorphism repetido, iconos de llama decorativos por toda la página, sombras pesadas en todos los bloques, carruseles automáticos y vídeos de fondo.
