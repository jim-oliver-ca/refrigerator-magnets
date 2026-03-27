const WORDS = [
  // Articles / determiners
  ['the',   'article'],
  ['a',     'article'],
  ['my',    'article'],
  ['your',  'article'],
  ['their', 'article'],
  ['our',   'article'],
  ['its',   'article'],

  // Nouns
  ['cat',       'noun'],
  ['dog',       'noun'],
  ['pizza',     'noun'],
  ['robot',     'noun'],
  ['moon',      'noun'],
  ['pants',     'noun'],
  ['pickle',    'noun'],
  ['taco',      'noun'],
  ['wizard',    'noun'],
  ['hamster',   'noun'],
  ['cheese',    'noun'],
  ['laser',     'noun'],
  ['disco',     'noun'],
  ['toilet',    'noun'],
  ['llama',     'noun'],
  ['penguin',   'noun'],
  ['nugget',    'noun'],
  ['butt',      'noun'],
  ['ghost',     'noun'],
  ['burrito',   'noun'],
  ['goblin',    'noun'],

  // Verbs
  ['loves',      'verb'],
  ['eats',       'verb'],
  ['dreams',     'verb'],
  ['dances',     'verb'],
  ['fights',     'verb'],
  ['rides',      'verb'],
  ['explodes',   'verb'],
  ['wobbles',    'verb'],
  ['haunts',     'verb'],
  ['yells',      'verb'],
  ['licks',      'verb'],
  ['destroys',   'verb'],
  ['serenades',  'verb'],
  ['sneezes',    'verb'],
  ['karate-chops', 'verb'],
  ['summons',    'verb'],

  // Adjectives
  ['tiny',         'adjective'],
  ['fluffy',       'adjective'],
  ['electric',     'adjective'],
  ['mysterious',   'adjective'],
  ['sparkly',      'adjective'],
  ['grumpy',       'adjective'],
  ['invisible',    'adjective'],
  ['enormous',     'adjective'],
  ['soggy',        'adjective'],
  ['majestic',     'adjective'],
  ['spooky',       'adjective'],
  ['radioactive',  'adjective'],
  ['crispy',       'adjective'],
  ['sweaty',       'adjective'],
  ['sentient',     'adjective'],

  // Adverbs
  ['loudly',       'adverb'],
  ['slowly',       'adverb'],
  ['wildly',       'adverb'],
  ['suddenly',     'adverb'],
  ['secretly',     'adverb'],
  ['aggressively', 'adverb'],
  ['awkwardly',    'adverb'],
  ['gently',       'adverb'],
  ['furiously',    'adverb'],
  ['accidentally', 'adverb'],

  // Prepositions
  ['with',    'preposition'],
  ['under',   'preposition'],
  ['above',   'preposition'],
  ['beside',  'preposition'],
  ['through', 'preposition'],
  ['inside',  'preposition'],
  ['beyond',  'preposition'],
  ['against', 'preposition'],

  // Conjunctions
  ['and',      'conjunction'],
  ['but',      'conjunction'],
  ['because',  'conjunction'],
  ['while',    'conjunction'],
  ['or',       'conjunction'],
  ['although', 'conjunction'],
  ['until',    'conjunction'],
];

// ── Scatter all tiles to random positions ──────────────────────────────────
function scatter() {
  const tiles = document.querySelectorAll('.magnet');
  const padding = 60;
  const legendH = 56;

  tiles.forEach(tile => {
    const maxX = window.innerWidth  - tile.offsetWidth  - padding;
    const maxY = window.innerHeight - tile.offsetHeight - legendH - padding;
    tile.style.left = (padding / 2 + Math.random() * maxX) + 'px';
    tile.style.top  = (padding / 2 + Math.random() * maxY) + 'px';
  });
}

// ── Build and inject magnet tiles ──────────────────────────────────────────
function buildTiles() {
  const canvas = document.getElementById('canvas');

  WORDS.forEach(([word, pos]) => {
    const tile = document.createElement('div');
    tile.className = `magnet ${pos}`;
    tile.textContent = word;
    tile.style.left = '0px';
    tile.style.top  = '0px';
    canvas.appendChild(tile);
  });
}

// ── Drag logic (mouse + touch) ─────────────────────────────────────────────
function setupDrag() {
  let active  = null;
  let offX    = 0;
  let offY    = 0;
  let zCounter = 10;

  function startDrag(tile, clientX, clientY) {
    active = tile;
    tile.classList.add('dragging');
    const rect = tile.getBoundingClientRect();
    offX = clientX - rect.left;
    offY = clientY - rect.top;
    tile.style.zIndex = ++zCounter;
  }

  function moveDrag(clientX, clientY) {
    if (!active) return;
    let x = clientX - offX;
    let y = clientY - offY;
    x = Math.max(0, Math.min(window.innerWidth  - active.offsetWidth,  x));
    y = Math.max(0, Math.min(window.innerHeight - active.offsetHeight, y));
    active.style.left = x + 'px';
    active.style.top  = y + 'px';
  }

  function endDrag() {
    if (active) {
      active.classList.remove('dragging');
      active = null;
    }
  }

  // Mouse
  document.addEventListener('mousedown', e => {
    const tile = e.target.closest('.magnet');
    if (tile) { startDrag(tile, e.clientX, e.clientY); e.preventDefault(); }
  });
  document.addEventListener('mousemove', e => moveDrag(e.clientX, e.clientY));
  document.addEventListener('mouseup',   endDrag);

  // Touch
  document.addEventListener('touchstart', e => {
    const tile = e.target.closest('.magnet');
    if (tile) {
      const t = e.touches[0];
      startDrag(tile, t.clientX, t.clientY);
      e.preventDefault();
    }
  }, { passive: false });

  document.addEventListener('touchmove', e => {
    const t = e.touches[0];
    moveDrag(t.clientX, t.clientY);
    e.preventDefault();
  }, { passive: false });

  document.addEventListener('touchend', endDrag);
}

// ── Init ───────────────────────────────────────────────────────────────────
buildTiles();
scatter();
setupDrag();

document.getElementById('scatter-btn').addEventListener('click', scatter);
