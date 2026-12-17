/* ==========================================================================
   shared/CvetVyb.js
   Curated 50-color catalog and Euclidean RGB distance filter (cvetVyb).
   ========================================================================== */
const DEFAULT_CHROMATIC_SPACE = 175;

const TEAM_COLOR_CATALOG = [
  { id: 'crimson-red',       label: 'Crimson Red',       rgb: [211, 47, 47] },
  { id: 'dark-crimson',      label: 'Dark Crimson',      rgb: [168, 0, 0] },
  { id: 'pure-red',          label: 'Pure Red',          rgb: [255, 0, 0] },
  { id: 'coral-salmon',      label: 'Coral Salmon',      rgb: [255, 135, 87] },
  { id: 'vivid-orange',      label: 'Vivid Orange',      rgb: [255, 111, 0] },
  { id: 'russet-brown',      label: 'Russet Brown',      rgb: [132, 75, 0] },
  { id: 'amber-gold',        label: 'Amber Gold',        rgb: [249, 189, 0] },
  { id: 'muted-khaki',       label: 'Muted Khaki',       rgb: [171, 159, 93] },
  { id: 'lemon-yellow',      label: 'Lemon Yellow',      rgb: [255, 240, 60] },
  { id: 'olive-gold',        label: 'Olive Gold',        rgb: [174, 162, 0] },
  { id: 'pale-sage',         label: 'Pale Sage',         rgb: [219, 231, 159] },
  { id: 'electric-lime',     label: 'Electric Lime',     rgb: [198, 255, 0] },
  { id: 'avocado-green',     label: 'Avocado Green',     rgb: [87, 171, 0] },
  { id: 'spring-chartreuse', label: 'Spring Chartreuse', rgb: [150, 240, 66] },
  { id: 'neon-green',        label: 'Neon Green',        rgb: [69, 255, 0] },
  { id: 'moss-green',        label: 'Moss Green',        rgb: [75, 117, 66] },
  { id: 'kelly-green',       label: 'Kelly Green',       rgb: [0, 168, 0] },
  { id: 'meadow-green',      label: 'Meadow Green',      rgb: [81, 198, 90] },
  { id: 'bright-emerald',    label: 'Bright Emerald',    rgb: [0, 249, 36] },
  { id: 'mint-pastel',       label: 'Mint Pastel',       rgb: [114, 255, 162] },
  { id: 'deep-forest',       label: 'Deep Forest',       rgb: [0, 84, 30] },
  { id: 'jade-green',        label: 'Jade Green',        rgb: [0, 219, 108] },
  { id: 'ice-aquamarine',    label: 'Ice Aquamarine',    rgb: [165, 255, 240] },
  { id: 'turquoise',         label: 'Turquoise',         rgb: [42, 207, 189] },
  { id: 'deep-teal',         label: 'Deep Teal',         rgb: [0, 126, 120] },
  { id: 'pure-cyan',         label: 'Pure Cyan',         rgb: [0, 255, 255] },
  { id: 'electric-sky',      label: 'Electric Sky',      rgb: [84, 252, 255] },
  { id: 'slate-teal',        label: 'Slate Teal',        rgb: [108, 153, 156] },
  { id: 'cerulean-blue',     label: 'Cerulean Blue',     rgb: [0, 177, 255] },
  { id: 'cobalt-blue',       label: 'Cobalt Blue',       rgb: [25, 118, 210] },
  { id: 'periwinkle-sky',    label: 'Periwinkle Sky',    rgb: [120, 177, 255] },
  { id: 'midnight-navy',     label: 'Midnight Navy',     rgb: [0, 24, 126] },
  { id: 'dusk-indigo',       label: 'Dusk Indigo',       rgb: [69, 69, 153] },
  { id: 'pure-blue',         label: 'Pure Blue',         rgb: [0, 0, 255] },
  { id: 'ultramarine',       label: 'Ultramarine',       rgb: [42, 3, 189] },
  { id: 'electric-violet',   label: 'Electric Violet',   rgb: [90, 0, 252] },
  { id: 'soft-lavender',     label: 'Soft Lavender',     rgb: [210, 177, 255] },
  { id: 'amethyst-purple',   label: 'Amethyst Purple',   rgb: [147, 66, 255] },
  { id: 'royal-plum',        label: 'Royal Plum',        rgb: [120, 0, 168] },
  { id: 'neon-orchid',       label: 'Neon Orchid',       rgb: [255, 96, 255] },
  { id: 'pure-magenta',      label: 'Pure Magenta',      rgb: [255, 0, 255] },
  { id: 'fuchsia-berry',     label: 'Fuchsia Berry',     rgb: [195, 42, 186] },
  { id: 'dusty-mauve',       label: 'Dusty Mauve',       rgb: [204, 129, 180] },
  { id: 'deep-berry',        label: 'Deep Berry',        rgb: [180, 0, 108] },
  { id: 'hot-pink',          label: 'Hot Pink',          rgb: [255, 0, 141] },
  { id: 'muted-mulberry',    label: 'Muted Mulberry',    rgb: [147, 75, 114] },
  { id: 'dark-burgundy',     label: 'Dark Burgundy',     rgb: [105, 0, 51] },
  { id: 'flamingo-pink',     label: 'Flamingo Pink',     rgb: [255, 81, 144] },
  { id: 'pure-black',        label: 'Pure Black',        rgb: [0, 0, 0] },
  { id: 'pure-white',        label: 'Pure White',        rgb: [255, 255, 255] }
];

function displayLabelFor(entry, prostCveta = {}) {
  if (!entry) return '';
  if (prostCveta && typeof prostCveta === 'object') {
    const match = Object.entries(prostCveta).find(([, target]) => {
      const t = String(target || '').trim().toLowerCase();
      return t === entry.id || t === entry.label.toLowerCase();
    });
    if (match) {
      const alias = match[0].trim();
      return alias.charAt(0).toUpperCase() + alias.slice(1);
    }
  }
  return entry.label;
}

function resolveProstCvet(idOrLabel, prostCveta = {}) {
  const key = String(idOrLabel || '').trim().toLowerCase();
  if (prostCveta && typeof prostCveta === 'object') {
    // Match alias case-insensitively (e.g. 'red' -> 'crimson-red')
    const aliasMatch = Object.entries(prostCveta).find(
      ([alias]) => alias.trim().toLowerCase() === key
    );
    if (aliasMatch) return aliasMatch[1];
  }
  return idOrLabel;
}

function findCvetColor(idOrLabel, prostCveta = {}) {
  const resolved = resolveProstCvet(idOrLabel, prostCveta);
  if (Array.isArray(resolved) && resolved.length >= 3) {
    const cap = String(idOrLabel).trim();
    return {
      id: cap.toLowerCase(),
      label: cap.charAt(0).toUpperCase() + cap.slice(1),
      rgb: resolved
    };
  }
  const key = String(resolved || '').trim().toLowerCase();
  const found = TEAM_COLOR_CATALOG.find(c => c.id === key || c.label.toLowerCase() === key);
  if (!found) return null;
  return { ...found, label: displayLabelFor(found, prostCveta) };
}

function resolveChannelSpace(spaceInput) {
  // Explicit 3-number array: [rSpace, gSpace, bSpace]
  if (Array.isArray(spaceInput) && spaceInput.length >= 3) {
    return [
      Math.max(1, Number(spaceInput[0]) || 1),
      Math.max(1, Number(spaceInput[1]) || 1),
      Math.max(1, Number(spaceInput[2]) || 1)
    ];
  }

  // Single mean number: auto-adjust per channel by human eye sensitivity (mean weight = 1.0)
  // Green is most sensitive (tighter radius 0.75x), Red is medium (0.95x), Blue is least sensitive (wider radius 1.30x)
  const mean = (typeof spaceInput === 'number' && spaceInput > 0)
    ? spaceInput
    : DEFAULT_CHROMATIC_SPACE;

  return [mean * 0.95, mean * 0.75, mean * 1.30];
}

function normalizeEmployedEntry(item, defaultSpace) {
  if (!item) return null;
  const rawSpace = (typeof item === 'object' && !Array.isArray(item) && item.minDist !== undefined)
    ? item.minDist
    : defaultSpace;
  const spaceVec = resolveChannelSpace(rawSpace);

  const raw = (typeof item === 'object' && !Array.isArray(item)) ? (item.rgb || item.id || item.label) : item;
  if (Array.isArray(raw) && raw.length >= 3) return { rgb: raw, spaceVec };

  if (typeof raw === 'string') {
    const clean = raw.trim().toLowerCase();
    const byCatalog = TEAM_COLOR_CATALOG.find(c => c.id === clean || c.label.toLowerCase() === clean);
    if (byCatalog) return { rgb: byCatalog.rgb, spaceVec };

    const hex = clean.startsWith('#') ? clean.slice(1) : clean;
    if (/^[0-9a-f]{6}$/.test(hex)) {
      return {
        rgb: [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)],
        spaceVec
      };
    }
  }
  return null;
}

function cvetVyb(employedColors = [], chromaticPersonalDistance = DEFAULT_CHROMATIC_SPACE, prostCveta = {}) {
  const constraints = (Array.isArray(employedColors) ? employedColors : [employedColors])
    .map(item => normalizeEmployedEntry(item, chromaticPersonalDistance, prostCveta))
    .filter(Boolean);

  return TEAM_COLOR_CATALOG.filter(candidate =>
    constraints.every(c => {
      const normDist = Math.hypot(
        (candidate.rgb[0] - c.rgb[0]) / c.spaceVec[0],
        (candidate.rgb[1] - c.rgb[1]) / c.spaceVec[1],
        (candidate.rgb[2] - c.rgb[2]) / c.spaceVec[2]
      );
      return normDist >= 1;
    })
  );
}

function rgbDistance(a, b) {
  // Perceptual (Redmean) distance: prevents Pure Blue vs Cobalt Blue or Red vs Dark Crimson
  const rMean = (a[0] + b[0]) / 2;
  const dr = a[0] - b[0];
  const dg = a[1] - b[1];
  const db = a[2] - b[2];
  return Math.sqrt(
    (2 + rMean / 256) * dr * dr +
    4 * dg * dg +
    (2 + (255 - rMean) / 256) * db * db
  );
}

function findCvetColor(idOrLabel, prostCveta = {}) {
  const resolved = resolveProstCvet(idOrLabel, prostCveta);
  if (Array.isArray(resolved) && resolved.length >= 3) {
    const cap = String(idOrLabel).trim();
    return {
      id: cap.toLowerCase(),
      label: cap.charAt(0).toUpperCase() + cap.slice(1),
      rgb: resolved
    };
  }
  const key = String(resolved || '').trim().toLowerCase();
  const found = TEAM_COLOR_CATALOG.find(c => c.id === key || c.label.toLowerCase() === key);
  if (!found) return null;
  return { ...found, label: displayLabelFor(found, prostCveta) };
}

function buildPaletteFromRgb([r, g, b], label) {
  const isDark = document.body.classList.contains('dark-mode');
  const key = String(label || '').trim().toLowerCase();

  if (key === 'crimson red' || key === 'red') {
    return isDark
      ? {
          label: 'Crimson Red',
          rgb: new Array(211, 47, 47),
          solid: '#d32f2f', solidFg: '#ffffff',
          bg: '#4a151b', border: '#ef5350', fg: '#ffcdd2', page: '#1c0d10'
        }
      : {
          label: 'Crimson Red',
          rgb: new Array(211, 47, 47),
          solid: '#d32f2f', solidFg: '#ffffff',
          bg: '#ffcdd2', border: '#ef5350', fg: '#b71c1c', page: '#fff5f5'
        };
  }
  if (key === 'cobalt blue' || key === 'blue') {
    return isDark
      ? {
          label: 'Cobalt Blue',
          rgb: new Array(25, 118, 210),
          solid: '#1976d2', solidFg: '#ffffff',
          bg: '#0f294a', border: '#42a5f5', fg: '#bbdefb', page: '#0b1524'
        }
      : {
          label: 'Cobalt Blue',
          rgb: new Array(25, 118, 210),
          solid: '#1976d2', solidFg: '#ffffff',
          bg: '#bbdefb', border: '#42a5f5', fg: '#0d47a1', page: '#f3f9ff'
        };
  }

  const mix = (c, target, amt) => Math.round(c + (target - c) * amt);
  const toHex = (arr) => '#' + arr.map(v => v.toString(16).padStart(2, '0')).join('');
  const luma = 0.299 * r + 0.587 * g + 0.114 * b;

  if (isDark) {
    return {
      label,
      rgb: [r, g, b],
      solid:   toHex([r, g, b]),
      solidFg: luma > 155 ? '#111111' : '#ffffff',
      bg:      toHex([mix(r, 18, 0.72),  mix(g, 18, 0.72),  mix(b, 18, 0.72)]),
      border:  toHex([mix(r, 255, 0.25), mix(g, 255, 0.25), mix(b, 255, 0.25)]),
      fg:      toHex([mix(r, 255, 0.75), mix(g, 255, 0.75), mix(b, 255, 0.75)]),
      page:    toHex([mix(r, 12, 0.88),  mix(g, 12, 0.88),  mix(b, 12, 0.88)])
    };
  }

  return {
    label,
    rgb: [r, g, b],
    solid:   toHex([r, g, b]),
    solidFg: luma > 155 ? '#111111' : '#ffffff',
    bg:      toHex([mix(r, 255, 0.65), mix(g, 255, 0.65), mix(b, 255, 0.65)]),
    border:  toHex([mix(r, 255, 0.30), mix(g, 255, 0.30), mix(b, 255, 0.30)]),
    fg:      toHex([mix(r, 0, 0.50),   mix(g, 0, 0.50),   mix(b, 0, 0.50)]),
    page:    toHex([mix(r, 255, 0.93), mix(g, 255, 0.93), mix(b, 255, 0.93)])
  };
}

function ensureCvetStyles() {
  if (document.getElementById('cvet-picker-styles')) return;
  const style = document.createElement('style');
  style.id = 'cvet-picker-styles';
  style.textContent = `
    .cvet-wrap { position: relative; display: inline-block; }
    .cvet-btn {
      display: inline-flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 7px 10px; font-size: 13px; font-weight: 700; border-radius: 8px;
      border: 1px solid #ccd0d5; cursor: pointer; min-width: 132px;
    }
    .cvet-menu {
      display: none; position: absolute; left: 0; top: calc(100% + 4px); z-index: 3000;
      min-width: 185px; max-height: 240px; overflow-y: auto; padding: 4px;
      background: #fff; border: 1px solid #ccd0d5; border-radius: 10px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.22);
    }
    .cvet-menu.open { display: block; }
    .cvet-opt {
      display: flex; align-items: center; gap: 8px; width: 100%;
      padding: 6px 8px; border: none; border-radius: 6px; background: transparent;
      color: #222; font-size: 13px; font-weight: 500; text-align: left; cursor: pointer;
    }
    .cvet-opt:hover { background: #f0f2f5; }
    .cvet-opt.selected { font-weight: 700; background: #e3f2fd; }
    .cvet-swatch {
      width: 22px; height: 14px; border-radius: 4px; flex-shrink: 0;
      border: 1px solid rgba(0,0,0,0.25);
    }
  `;
  document.head.appendChild(style);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.cvet-wrap')) {
      document.querySelectorAll('.cvet-menu.open').forEach(m => m.classList.remove('open'));
    }
  });
}

function populateCvetSelect(
  selectEl,
  employedColors = [],
  chromaticPersonalSpace = DEFAULT_CHROMATIC_SPACE,
  selectedId = null,
  prostCveta = {}
) {
  if (!selectEl) return;
  ensureCvetStyles();

  const available = cvetVyb(employedColors, chromaticPersonalSpace, prostCveta);
  const current = selectedId ? findCvetColor(selectedId, prostCveta) : null;
  const options = (current && !available.some(c => c.id === current.id))
    ? [current, ...available]
    : available;

  // Keep hidden <select> in sync for existing form/onchange handlers
  selectEl.replaceChildren();
  options.forEach(entry => {
    const opt = document.createElement('option');
    opt.value = entry.id;
    opt.textContent = entry.label;
    opt.selected = !!current && entry.id === current.id;
    selectEl.appendChild(opt);
  });
  selectEl.style.display = 'none';

  // Create or reuse adjacent custom picker wrapper
  let wrap = selectEl.nextElementSibling;
  if (!wrap || !wrap.classList.contains('cvet-wrap')) {
    wrap = document.createElement('div');
    wrap.className = 'cvet-wrap';
    selectEl.insertAdjacentElement('afterend', wrap);
  }
  wrap.replaceChildren();

  const activeEntry = current || options[0];
  const activePal = activeEntry ? buildPaletteFromRgb(activeEntry.rgb, activeEntry.label) : null;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'cvet-btn';
  if (activePal) {
    btn.style.backgroundColor = activePal.solid;
    btn.style.color = activePal.solidFg;
    btn.style.borderColor = activePal.fg;
  }
  const lblSpan = document.createElement('span');
  lblSpan.textContent = activeEntry ? activeEntry.label : 'Select color';
  const caret = document.createElement('span');
  caret.textContent = '▾';
  caret.style.fontSize = '11px';
  btn.append(lblSpan, caret);

  const menu = document.createElement('div');
  menu.className = 'cvet-menu';

  options.forEach(entry => {
    const pal = buildPaletteFromRgb(entry.rgb, entry.label);
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'cvet-opt' + (activeEntry && entry.id === activeEntry.id ? ' selected' : '');

    const swatch = document.createElement('span');
    swatch.className = 'cvet-swatch';
    // Split pill: left half = revealed solid color, right half = unrevealed card tint
    swatch.style.background = `linear-gradient(90deg, ${pal.solid} 50%, ${pal.bg} 50%)`;
    swatch.style.borderColor = pal.fg;

    const text = document.createElement('span');
    text.textContent = entry.label;

    item.append(swatch, text);
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.classList.remove('open');
      selectEl.value = entry.id;
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
    });
    menu.appendChild(item);
  });

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const wasOpen = menu.classList.contains('open');
    document.querySelectorAll('.cvet-menu.open').forEach(m => m.classList.remove('open'));
    if (!wasOpen) menu.classList.add('open');
  });

  wrap.append(btn, menu);
}

window.TEAM_COLOR_CATALOG = TEAM_COLOR_CATALOG;
window.cvetVyb = cvetVyb;
window.findCvetColor = findCvetColor;
window.buildPaletteFromRgb = buildPaletteFromRgb;
window.populateCvetSelect = populateCvetSelect;
