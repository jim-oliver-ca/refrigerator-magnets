# CLAUDE.md

This file provides guidance to Claude Code when working in this repository.

## Project Overview

**Refrigerator Magnets** is a zero-dependency browser toy — plain HTML, CSS, and vanilla JavaScript. No framework, no build step, no package manager.

## File Map

| File | Purpose |
|------|---------|
| `index.html` | Page structure: canvas div, SVG fridge illustration, legend bar, scatter button |
| `style.css` | All styling — fridge-door background, magnet tile colors, legend, button |
| `app.js` | Word list, tile creation, scatter logic, drag-and-drop (mouse + touch) |

## Architecture Notes

- All tiles are `position: absolute` divs inside `#canvas`.
- Dragging uses pointer events (mousedown/move/up + touchstart/move/end) — **not** the HTML5 drag-and-drop API, which doesn't allow free positioning.
- `z-index` is incremented per drag so the last-touched tile always floats on top.
- The SVG fridge (`#fridge-art`) is purely decorative — `pointer-events: none`.

## Adding Words

Edit the `WORDS` array in `app.js`. Format:

```js
['word', 'part-of-speech']
```

Valid `part-of-speech` values (each maps to a CSS class): `article`, `noun`, `verb`, `adjective`, `adverb`, `preposition`, `conjunction`.

## Changing Tile Colors

Each part-of-speech CSS class in `style.css` controls background and text color:

```css
.noun { background: #64B5F6; color: #0d2a5c; }
```

## No Build Step

Load directly in a browser (`open index.html`) or with any static server:

```bash
npx serve .
python3 -m http.server 8080
```
