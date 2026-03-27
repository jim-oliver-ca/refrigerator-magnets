# Refrigerator Magnets

A browser-based refrigerator poetry toy. Drag colorful word tiles around the screen to compose silly phrases and sentences — just like the magnetic poetry sets on a real fridge.

## Features

- 80+ words covering seven parts of speech
- Color-coded tiles so you can spot nouns, verbs, adjectives, etc. at a glance
- Smooth drag-and-drop on both desktop (mouse) and mobile (touch)
- **Scatter** button to randomly re-shuffle all the tiles
- Simple line-art refrigerator illustration in the corner
- Zero dependencies — plain HTML, CSS, and JavaScript

## Color key

| Color | Part of speech |
|-------|---------------|
| Yellow | Article / determiner |
| Blue | Noun |
| Red | Verb |
| Green | Adjective |
| Purple | Adverb |
| Orange | Preposition |
| Pink | Conjunction |

## Running locally

No build step needed. Just open `index.html` in any modern browser:

```bash
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

Or serve with any static file server:

```bash
npx serve .
python3 -m http.server 8080
```

## Customizing

To add or remove words, edit the `WORDS` array at the top of `app.js`. Each entry is a two-element array:

```js
['word', 'part-of-speech']
```

Valid parts of speech (each maps to a CSS class): `article`, `noun`, `verb`, `adjective`, `adverb`, `preposition`, `conjunction`.

To change a color, update the matching rule in `style.css` (e.g. `.noun { background: ... }`).
