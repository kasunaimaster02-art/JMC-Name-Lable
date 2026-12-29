// Colourful classic themes. All art is original inline SVG (980 x 530).
(function () {
  const uri = (s) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  const W = 980;
  const H = 530;
  const n = (v) => Math.round(v * 10) / 10;
  const rect = (x, y, w, h, f, r = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
  const dot = (x, y, r, f, o = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${f}" opacity="${o}"/>`;
  const path = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
  const stroke = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const at = (x, y, turn, body, s = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${turn}) scale(${s})">${body}</g>`;
  const ring = (count, make) => Array.from({ length: count }, (_, i) => make(i, (360 / count) * i)).join('');
  const grad = (c1, c2, c3) => `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/>${c3 ? `<stop offset="0.5" stop-color="${c2}"/>` : ''}<stop offset="1" stop-color="${c3 || c2}"/></linearGradient></defs>${rect(0, 0, W, H, 'url(#g)')}`;
  const four = (body) => `${body}<g transform="translate(${W} 0) scale(-1 1)">${body}</g><g transform="translate(0 ${H}) scale(1 -1)">${body}</g><g transform="translate(${W} ${H}) scale(-1 -1)">${body}</g>`;
  const star = (x, y, r, c, o = 1) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0-10 2.9-3.1 10-3.1 4.3 1.5 6.2 8.5 0 4.4-6.2 8.5-4.3 1.5-10-3.1-2.9-3.1Z" fill="${c}" opacity="${o}"/>`;
  const flower = (x, y, r, petal, heart, count = 5) => at(x, y, 0, ring(count, (i, a) => `<ellipse cx="0" cy="${-r * 0.6}" rx="${r * 0.38}" ry="${r * 0.58}" fill="${petal}" transform="rotate(${a})"/>`) + dot(0, 0, r * 0.3, heart));
  const leaf = (x, y, turn, len, c, vein = '#ffffff') => at(x, y, turn, path(`M0 0C${len * 0.3} ${-len * 0.35} ${len * 0.75} ${-len * 0.25} ${len} 0C${len * 0.75} ${len * 0.25} ${len * 0.3} ${len * 0.35} 0 0Z`, c) + stroke(`M4 0H${len * 0.85}`, vein, 3, 'opacity=".55"'));
  const many = (list, make) => list.map((v, i) => make(...v, i)).join('');
  const butterfly = (x, y, turn, s, a, b) => at(x, y, turn,
    path('M0 0C-20-55-75-60-65-20-60 0-30 5 0 0Z', a) + path('M0 0C20-55 75-60 65-20 60 0 30 5 0 0Z', a) +
    path('M0 2C-45 0-55 40-25 42-10 40-3 20 0 2Z', b) + path('M0 2C45 0 55 40 25 42 10 40 3 20 0 2Z', b) +
    dot(-40, -28, 8, '#fff', 0.8) + dot(40, -28, 8, '#fff', 0.8) + rect(-4, -18, 8, 48, '#3f3f46', 4) +
    stroke('M-2-18Q-10-38-22-40M2-18Q10-38 22-40', '#3f3f46', 3), s);
  const balloon = (x, y, c, s = 1) => at(x, y, 0, stroke('M0 44Q-14 70 4 96T0 140', '#64748b', 2.5) + `<ellipse rx="34" ry="43" fill="${c}"/>` + path('M-7 42L0 36 7 42 0 48Z', c) + `<ellipse cx="-12" cy="-16" rx="7" ry="13" fill="#fff" opacity=".55" transform="rotate(30 -12 -16)"/>`, s);
  const scatter = (count, colors, make) => Array.from({ length: count }, (_, i) => {
    // A fixed pattern, weighted to the edges so the writing stays clear.
    const t = i / count;
    const edge = i % 4;
    const along = (t * 7.31) % 1;
    const depth = ((i * 37) % 50) + 8;
    const x = edge < 2 ? along * W : edge === 2 ? depth : W - depth;
    const y = edge === 0 ? depth : edge === 1 ? H - depth : along * H;
    return make(x, y, colors[i % colors.length], i);
  }).join('');
  const hex = (x, y, r, f, o = 1) => path(`M${x - r} ${y}l${r / 2} ${-r * 0.866}h${r}l${r / 2} ${r * 0.866} ${-r / 2} ${r * 0.866}h${-r}Z`, f, `opacity="${o}" stroke="#fff" stroke-width="4"`);
  const pencil = (x, y, turn, c, len = 190) => at(x, y, turn, rect(0, -14, len, 28, c) + rect(0, -5, len, 10, '#ffffff', 0, 'opacity=".25"') +
    path(`M${len} -14L${len + 42} 0 ${len} 14Z`, '#fcd9a5') + path(`M${len + 27} -5L${len + 42} 0 ${len + 27} 5Z`, c) + rect(-26, -14, 26, 28, '#f9a8d4', 8) + rect(-6, -14, 12, 28, '#cbd5e1'));
  const feather = (x, y, turn, s) => at(x, y, turn, stroke('M0 0Q10-80 0-170', '#0f766e', 5) +
    `<ellipse cy="-160" rx="42" ry="62" fill="#14b8a6"/><ellipse cy="-158" rx="30" ry="45" fill="#fbbf24"/><ellipse cy="-154" rx="21" ry="30" fill="#0284c7"/><ellipse cy="-148" rx="11" ry="17" fill="#1e1b4b"/>` +
    stroke('M-4-50Q-30-70-40-100M5-55Q32-75 42-108M-3-25Q-22-35-32-55M4-28Q24-40 34-62', '#2dd4bf', 4), s);

  const THEMES = [
    ['sunset', 'Golden Sunset', 'රන්වන් සවස', '#7c2d12', '#f59e0b',
      grad('#fde68a', '#fdba74', '#f9a8d4') + dot(810, 170, 70, '#fef3c7') +
      path('M0 420Q160 340 330 420T660 415T980 390V530H0Z', '#c084fc') + path('M0 465Q200 400 420 470T980 445V530H0Z', '#7c3aed') +
      many([[70, 448], [120, 462], [885, 440], [935, 430]], (x, y) => path(`M${x} ${y - 70}l26 70h-52Z`, '#4c1d95'))],
    ['butterfly', 'Butterfly Garden', 'සමනල උයන', '#6d28d9', '#ec4899',
      grad('#ecfccb', '#cffafe') + path('M0 470Q240 420 500 475T980 455V530H0Z', '#86efac') +
      many([[60, 485, '#f472b6'], [150, 505, '#facc15'], [250, 490, '#a78bfa'], [760, 495, '#fb7185'], [860, 475, '#38bdf8'], [940, 500, '#f472b6']], (x, y, c) => flower(x, y, 30, c, '#fef08a')) +
      butterfly(70, 160, -18, 0.95, '#f472b6', '#fbbf24') + butterfly(915, 170, 20, 1.05, '#8b5cf6', '#22d3ee') + butterfly(520, 165, 8, 0.6, '#fb923c', '#f43f5e') + butterfly(330, 480, -12, 0.65, '#38bdf8', '#a78bfa')],
    ['balloons', 'Party Balloons', 'බැලුන් සැණකෙළිය', '#be123c', '#f59e0b',
      grad('#e0f2fe', '#fef9c3') + balloon(52, 215, '#ef4444') + balloon(105, 300, '#f59e0b', 0.85) + balloon(40, 385, '#22c55e', 0.75) +
      balloon(930, 200, '#3b82f6') + balloon(878, 300, '#ec4899', 0.85) + balloon(945, 385, '#8b5cf6', 0.75) +
      scatter(30, ['#f43f5e', '#f59e0b', '#10b981', '#6366f1'], (x, y, c, i) => at(x, y, i * 47, rect(-9, -4, 18, 8, c, 2)))],
    ['night', 'Starry Night', 'තරු පිරි රාත්‍රිය', '#4c1d95', '#fbbf24',
      grad('#1e1b4b', '#312e81', '#6d28d9') + path('M880 130a62 62 0 1 0 50 98 75 75 0 0 1-50-98Z', '#fde68a') +
      scatter(48, ['#fde68a', '#ffffff', '#a5f3fc', '#f9a8d4'], (x, y, c, i) => (i % 3 ? dot(x, y, 2 + (i % 4), c) : star(x, y, 7 + (i % 9), c))) +
      path('M0 480Q250 430 500 485T980 465V530H0Z', '#0f172a')],
    ['peacock', 'Peacock Feathers', 'මොණර පිල්', '#115e59', '#d97706',
      grad('#f0fdfa', '#e0f2fe') + feather(20, 540, 8, 1.3) + feather(10, 540, 38, 1.1) + feather(0, 530, 66, 0.85) +
      feather(960, 540, -8, 1.3) + feather(970, 540, -38, 1.1) + feather(980, 530, -66, 0.85)],
    ['tropical', 'Tropical Leaves', 'හරිත පත්‍ර', '#14532d', '#ea580c',
      grad('#fefce8', '#dcfce7') + many([[0, 0, 15, 190, '#16a34a'], [0, 0, 52, 165, '#4ade80'], [0, 0, 84, 140, '#15803d'], [980, 530, 195, 200, '#15803d'], [980, 530, 232, 170, '#4ade80'], [980, 530, 265, 145, '#16a34a'], [0, 530, -20, 170, '#22c55e'], [0, 530, -58, 150, '#166534'], [980, 0, 122, 165, '#22c55e'], [980, 0, 160, 185, '#166534']], (x, y, a, l, c) => leaf(x, y, a, l, c)) +
      flower(95, 462, 36, '#fb923c', '#fde047') + flower(885, 172, 34, '#f472b6', '#fde047')],
    ['watercolor', 'Watercolour', 'දිය සායම්', '#9d174d', '#7c3aed',
      rect(0, 0, W, H, '#fffdfb') + many([[60, 80, 170, '#f472b6'], [180, 20, 110, '#fbbf24'], [920, 90, 160, '#38bdf8'], [820, 20, 100, '#a78bfa'], [70, 470, 150, '#34d399'], [200, 525, 110, '#38bdf8'], [930, 460, 170, '#fb923c'], [790, 530, 100, '#f472b6'], [500, 545, 90, '#a78bfa']], (x, y, r, c) => dot(x, y, r, c, 0.28) + dot(x + 18, y - 10, r * 0.72, c, 0.25) + dot(x - 24, y + 14, r * 0.45, c, 0.3)) +
      scatter(36, ['#db2777', '#0284c7', '#d97706', '#059669'], (x, y, c, i) => dot(x, y, 2 + (i % 5), c, 0.7))],
    ['confetti', 'Confetti', 'පාට කැබලි', '#1d4ed8', '#e11d48',
      rect(0, 0, W, H, '#ffffff') + scatter(130, ['#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'], (x, y, c, i) => (i % 3 === 0 ? dot(x, y, 7, c) : i % 3 === 1 ? at(x, y, i * 53, rect(-10, -5, 20, 10, c, 2)) : at(x, y, i * 31, stroke('M-12 0q6-10 12 0t12 0', c, 5))))],
    ['waves', 'Colour Waves', 'පාට රැළි', '#0c4a6e', '#f97316',
      grad('#f0f9ff', '#fdf4ff') + many([['#f9a8d4', 385], ['#c4b5fd', 415], ['#93c5fd', 445], ['#5eead4', 475], ['#2dd4bf', 505]], (c, y) => path(`M0 ${y}Q123 ${y - 45} 245 ${y}T490 ${y}T735 ${y}T980 ${y}V530H0Z`, c)) +
      many([['#fdba74', 150], ['#fca5a5', 112]], (c, y) => stroke(`M0 ${y}Q123 ${y + 34} 245 ${y}T490 ${y}T735 ${y}T980 ${y}`, c, 14, 'opacity=".55"'))],
    ['arcs', 'Rainbow Arcs', 'දේදුනු චාප', '#4338ca', '#f43f5e',
      grad('#eff6ff', '#fefce8') + many([['#ef4444', 230], ['#f97316', 205], ['#facc15', 180], ['#22c55e', 155], ['#3b82f6', 130], ['#8b5cf6', 105]], (c, r) => stroke(`M0 ${H - r}A${r} ${r} 0 0 1 ${r} ${H}`, c, 24) + stroke(`M${W - r} 0A${r} ${r} 0 0 0 ${W} ${r}`, c, 24)) +
      many([[895, 470], [85, 175]], (x, y) => dot(x, y, 28, '#fff') + dot(x + 34, y + 6, 36, '#fff') + dot(x + 68, y + 12, 22, '#fff') + rect(x - 20, y + 8, 100, 24, '#fff', 12))],
    ['mandala', 'Mandala', 'මණ්ඩල රටා', '#7f1d1d', '#d97706',
      grad('#fff7ed', '#ffedd5') + rect(14, 14, W - 28, H - 28, 'none', 18, 'stroke="#b45309" stroke-width="5"') +
      four(ring(16, (i, a) => `<ellipse cy="-112" rx="17" ry="38" fill="${i % 2 ? '#dc2626' : '#f59e0b'}" transform="rotate(${a})"/>`) + dot(0, 0, 96, '#7f1d1d') +
        ring(12, (i, a) => `<ellipse cy="-62" rx="14" ry="30" fill="${i % 2 ? '#fbbf24' : '#0f766e'}" transform="rotate(${a})"/>`) + dot(0, 0, 40, '#fde68a') + dot(0, 0, 20, '#b91c1c'))],
    ['mosaic', 'Stained Glass', 'වර්ණ වීදුරු', '#1e1b4b', '#f59e0b',
      rect(0, 0, W, H, '#f8fafc') + four(many([['0 0 120 0 60 70', '#ef4444'], ['120 0 240 0 175 55', '#f59e0b'], ['120 0 60 70 175 55', '#facc15'], ['0 0 60 70 0 130', '#3b82f6'], ['240 0 350 0 175 55', '#10b981'], ['0 130 60 70 55 175', '#8b5cf6'], ['0 130 55 175 0 265', '#ec4899'], ['60 70 175 55 110 120', '#06b6d4'], ['60 70 110 120 55 175', '#f97316'], ['350 0 500 0 420 28', '#6366f1']], (p, c) => `<polygon points="${p}" fill="${c}" stroke="#1e1b4b" stroke-width="5" stroke-linejoin="round"/>`))],
    ['sakura', 'Cherry Blossom', 'සකුරා මල්', '#831843', '#e11d48',
      grad('#fff1f2', '#fce7f3') + stroke('M-10 120Q110 130 190 60T330 20M110 108Q125 160 175 185M990 420Q860 420 800 475T650 515M850 437Q830 385 790 370', '#78350f', 11) +
      many([[50, 130, 34], [120, 105, 26], [185, 62, 36], [255, 38, 26], [320, 22, 30], [172, 183, 28], [930, 420, 36], [855, 440, 28], [800, 478, 34], [725, 505, 26], [660, 514, 30], [790, 368, 30], [70, 470, 24], [920, 140, 22]], (x, y, r) => flower(x, y, r, '#f9a8d4', '#e11d48')) +
      scatter(22, ['#f472b6', '#fda4af'], (x, y, c, i) => at(x, y, i * 41, `<ellipse rx="10" ry="6" fill="${c}"/>`))],
    ['sunflower', 'Sunflower', 'සූරියකාන්ත', '#713f12', '#16a34a',
      grad('#e0f2fe', '#fef9c3') + path('M0 480Q250 440 490 485T980 470V530H0Z', '#4ade80') +
      many([[55, 465, 1.15], [180, 505, 0.7], [925, 455, 1.2], [800, 508, 0.7], [930, 160, 0.65]], (x, y, s) => at(x, y, 0, ring(14, (i, a) => `<ellipse cy="-55" rx="15" ry="34" fill="${i % 2 ? '#facc15' : '#f59e0b'}" transform="rotate(${a})"/>`) + dot(0, 0, 34, '#78350f') + dot(0, 0, 22, '#92400e'), s))],
    ['honey', 'Honeycomb', 'මී වද', '#92400e', '#f59e0b',
      grad('#fffbeb', '#fef3c7') + four(many([[30, 26, '#f59e0b'], [90, 61, '#fbbf24'], [150, 26, '#fde68a'], [30, 96, '#fcd34d'], [210, 61, '#f97316'], [30, 166, '#fde68a'], [90, 131, '#d97706']], (x, y, c) => hex(x, y, 40, c))) +
      many([[905, 190, -12], [75, 330, 14]], (x, y, a) => at(x, y, a, `<ellipse cx="-8" cy="-22" rx="14" ry="20" fill="#bae6fd"/><ellipse cx="14" cy="-22" rx="14" ry="20" fill="#e0f2fe"/><ellipse rx="34" ry="23" fill="#facc15"/>` + rect(-10, -22, 9, 44, '#1f2937', 4) + rect(8, -21, 9, 42, '#1f2937', 4) + dot(24, -4, 4, '#1f2937')))],
    ['pencils', 'Colour Pencils', 'පාට පැන්සල්', '#1e40af', '#f97316',
      rect(0, 0, W, H, '#fefce8') + stroke(Array.from({ length: 11 }, (_, i) => `M0 ${40 + i * 46}H980`).join(''), '#bfdbfe', 2) +
      many([['#ef4444', 0], ['#f97316', 1], ['#facc15', 2], ['#22c55e', 3]], (c, i) => pencil(40, 408 + i * 32, 0, c, 150 - i * 18)) +
      many([['#3b82f6', 0], ['#6366f1', 1], ['#a855f7', 2], ['#ec4899', 3]], (c, i) => pencil(940, 408 + i * 32, 180, c, 96 + i * 18)) +
      pencil(10, 170, -38, '#14b8a6', 120) + pencil(970, 170, 218, '#f43f5e', 120)],
    ['bubbles', 'Colour Bubbles', 'පාට බුබුළු', '#5b21b6', '#06b6d4',
      grad('#faf5ff', '#ecfeff', '#fff1f2') + scatter(46, ['#a78bfa', '#22d3ee', '#f472b6', '#facc15', '#4ade80'], (x, y, c, i) => { const r = 12 + ((i * 13) % 34); return dot(x, y, r, c, 0.45) + `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="none" stroke="${c}" stroke-width="3"/>` + dot(x - r * 0.35, y - r * 0.35, r * 0.18, '#fff'); })],
    ['royal', 'Royal Gold', 'රාජකීය රන්', '#7f1d1d', '#ca8a04',
      grad('#7f1d1d', '#991b1b', '#450a0a') + rect(18, 18, W - 36, H - 36, 'none', 14, 'stroke="#fbbf24" stroke-width="6"') + rect(34, 34, W - 68, H - 68, 'none', 8, 'stroke="#fde68a" stroke-width="2"') +
      four(stroke('M34 130Q95 118 90 75T135 40Q150 70 122 80M90 75Q55 70 62 45', '#fbbf24', 5) + dot(62, 45, 8, '#fde68a') + path('M34 34h40L34 74Z', '#fbbf24')) +
      many([[490, 505], [490, 25]], (x, y) => star(x, y, 14, '#fbbf24') + star(x - 40, y, 7, '#fde68a') + star(x + 40, y, 7, '#fde68a'))],
    ['aurora', 'Aurora Sky', 'අරෝරා අහස', '#064e3b', '#22d3ee',
      grad('#0f172a', '#134e4a', '#1e1b4b') + many([['#34d399', 120, 30], ['#22d3ee', 190, -20], ['#a78bfa', 270, 40], ['#f472b6', 420, -35]], (c, y, b) => stroke(`M-40 ${y}C200 ${y - 110 - b} 380 ${y + 90} 560 ${y - 10}S860 ${y - 80 + b} 1020 ${y - 20}`, c, 48, 'opacity=".5"')) +
      scatter(36, ['#ffffff', '#a7f3d0'], (x, y, c, i) => dot(x, y, 1.5 + (i % 3), c)) + path('M0 530V480l90-60 80 55 100-70 110 90 140-30 120 40 130-95 90 70 120-55V530Z', '#020617')],
    ['liyawel', 'Traditional Vine', 'දේශීය ලියවැල', '#9a3412', '#15803d',
      rect(0, 0, W, H, '#fffbeb') + rect(0, 0, W, H, 'none', 0, 'stroke="#9a3412" stroke-width="30"') + rect(52, 52, W - 104, H - 104, 'none', 4, 'stroke="#ca8a04" stroke-width="4"') +
      many([[34, 0], [496, 0]], (y) => Array.from({ length: 11 }, (_, i) => { const x = 50 + i * 80; return stroke(`M${x} ${y}q20 -18 40 0t40 0`, '#15803d', 4) + leaf(x + 20, y - 8, -55, 20, '#16a34a') + leaf(x + 60, y + 8, 55, 20, '#65a30d') + dot(x, y, 6, '#dc2626'); }).join('')) +
      many([[34], [946]], (x) => Array.from({ length: 5 }, (_, i) => { const y = 75 + i * 80; return stroke(`M${x} ${y}q-18 20 0 40t0 40`, '#15803d', 4) + leaf(x - 8, y + 20, -145, 20, '#16a34a') + leaf(x + 8, y + 60, -35, 20, '#65a30d') + dot(x, y, 6, '#dc2626'); }).join('')) +
      four(flower(34, 34, 30, '#f97316', '#7f1d1d', 8))]
,
    ['moonstone', 'Moonstone', 'සඳකඩ පහණ', '#44403c', '#b45309',
      grad('#fafaf9', '#e7e5e4') + rect(16, 16, W - 32, H - 32, 'none', 16, 'stroke="#78716c" stroke-width="4"') +
      [[0, H], [W, H]].map(([x, y]) => [['#a8a29e', 190], ['#f5f5f4', 172], ['#b45309', 160], ['#fef3c7', 148], ['#78716c', 112], ['#fafaf9', 100], ['#a16207', 62], ['#fde68a', 48]].map(([c, r]) => dot(x, y, r, c)).join('') +
        at(x, y, 0, ring(36, (i, a) => `<ellipse cy="-130" rx="7" ry="15" fill="#92400e" transform="rotate(${a})"/>`) + ring(24, (i, a) => `<ellipse cy="-80" rx="7" ry="16" fill="#57534e" transform="rotate(${a})"/>`))).join('') +
      four(stroke('M30 110Q30 30 110 30M46 96Q46 46 96 46', '#78716c', 4))],
    ['batik', 'Batik', 'බතික් කලාව', '#1e3a8a', '#ea580c',
      grad('#fff7ed', '#fef3c7') + [0, H - 62].map((y) => rect(0, y, W, 62, '#1e3a8a') + Array.from({ length: 17 }, (_, i) => flower(i * 62, y + 31, 24, i % 2 ? '#f97316' : '#fbbf24', '#7f1d1d', 8) + dot(i * 62 + 31, y + 14, 5, '#fef3c7') + dot(i * 62 + 31, y + 48, 5, '#fef3c7')).join('') + stroke(`M0 ${y + 3}H${W}M0 ${y + 59}H${W}`, '#f59e0b', 4)).join('') +
      [13, W - 13].map((x) => Array.from({ length: 13 }, (_, i) => dot(x, 80 + i * 31, 7, i % 2 ? '#ea580c' : '#1e3a8a')).join('')).join('')],
    ['lotuspond', 'Lotus Pond', 'නෙළුම් විල', '#9d174d', '#0f766e',
      grad('#ecfeff', '#ccfbf1') + path('M0 440Q250 405 490 445T980 430V530H0Z', '#5eead4') + path('M0 485Q250 455 490 490T980 475V530H0Z', '#2dd4bf') +
      many([[150, 500, 70], [360, 512, 45], [640, 508, 55], [840, 495, 75]], (x, y, r) => path(`M${x} ${y}L${x + r} ${y - r * 0.18}A${r} ${r * 0.36} 0 1 1 ${x + r * 0.7} ${y - r * 0.3}Z`, '#15803d')) +
      many([[75, 462, 1.15], [905, 455, 1.25], [250, 488, 0.65], [745, 490, 0.7], [925, 175, 0.55]], (x, y, s) => at(x, y, 0, many([[-74, '#db2777'], [74, '#db2777'], [-48, '#ec4899'], [48, '#ec4899'], [-23, '#f472b6'], [23, '#f472b6'], [0, '#f9a8d4']], (a, c) => path('M0 0C-24-22-18-55 0-76 18-55 24-22 0 0Z', c, `transform="rotate(${a})" stroke="#fff" stroke-width="2"`)) + dot(0, -10, 10, '#facc15'), s))],
    ['teahills', 'Tea Country', 'තේ කඳුකරය', '#14532d', '#ca8a04',
      grad('#e0f2fe', '#fefce8') + dot(850, 170, 42, '#fde047') + path('M0 350L170 190 330 330 520 180 720 340 860 250 980 320V530H0Z', '#93c5fd', 'opacity=".55"') +
      path('M0 400Q180 290 400 390T980 370V530H0Z', '#4ade80') + path('M0 460Q260 370 540 455T980 430V530H0Z', '#16a34a') +
      Array.from({ length: 5 }, (_, i) => stroke(`M0 ${478 + i * 13}Q260 ${400 + i * 24} 540 ${472 + i * 13}T980 ${450 + i * 17}`, '#14532d', 5, 'stroke-dasharray="2 14"')).join('')],
    ['porcelain', 'Blue Porcelain', 'නිල් පිඟන් මැටි', '#1e40af', '#0ea5e9',
      rect(0, 0, W, H, '#f8fbff') + rect(14, 14, W - 28, H - 28, 'none', 14, 'stroke="#1e40af" stroke-width="10"') + rect(30, 30, W - 60, H - 60, 'none', 8, 'stroke="#60a5fa" stroke-width="3"') +
      four(flower(70, 70, 58, '#1d4ed8', '#bfdbfe', 8) + flower(70, 70, 28, '#93c5fd', '#1e3a8a', 6) + stroke('M135 58Q190 20 230 55T320 52M58 135Q20 190 55 230T52 320', '#2563eb', 6) +
        leaf(172, 46, -20, 42, '#3b82f6') + leaf(248, 58, 25, 36, '#1d4ed8') + leaf(46, 172, 110, 42, '#3b82f6') + leaf(58, 248, 65, 36, '#1d4ed8') + flower(330, 52, 17, '#60a5fa', '#1e3a8a'))],
    ['marble', 'Marble and Gold', 'කිරිගරුඬ සහ රන්', '#1c1917', '#b8860b',
      grad('#ffffff', '#e7e5e4', '#fafaf9') + many([['M-20 120C160 150 200 40 380 70S640 -10 720 30', 7], ['M300 550C380 440 520 500 640 420S900 440 1000 330', 5], ['M-20 380C90 350 110 470 260 480', 3], ['M760 -10C800 90 900 80 1000 190', 3]], (d, w) => stroke(d, '#a8a29e', w, 'opacity=".45"')) +
      path('M0 0H260L0 190Z', '#b8860b') + path('M0 0H205L0 150Z', '#fcd34d') + path('M0 0H150L0 108Z', '#292524') + path('M980 530H720L980 340Z', '#b8860b') + path('M980 530H775L980 380Z', '#fcd34d') + path('M980 530H830L980 422Z', '#292524') +
      rect(22, 22, W - 44, H - 44, 'none', 4, 'stroke="#b8860b" stroke-width="4"')],
    ['parchment', 'Old Parchment', 'පැරණි පත්‍රිකාව', '#5c3310', '#92400e',
      rect(0, 0, W, H, '#e9d3a1') + rect(20, 20, W - 40, H - 40, '#f6e7c1', 26) + scatter(70, ['#b08850', '#c9a465'], (x, y, c, i) => dot(x, y, 2 + (i % 7), c, 0.35)) +
      rect(36, 36, W - 72, H - 72, 'none', 6, 'stroke="#7c4a12" stroke-width="5"') + rect(48, 48, W - 96, H - 96, 'none', 2, 'stroke="#7c4a12" stroke-width="1.5"') +
      four(stroke('M36 150C90 140 100 100 70 92S50 128 82 124M150 36C140 90 100 100 92 70S128 50 124 82M36 36L96 96', '#7c4a12', 4)) +
      many([[490, 500], [490, 30]], (x, y) => stroke(`M${x - 90} ${y}q45 -22 90 0t90 0`, '#7c4a12', 3) + dot(x, y, 9, '#92400e'))],
    ['artdeco', 'Art Deco', 'රන් කිරණ', '#0f172a', '#d4a017',
      grad('#134e4a', '#0f2f3a') + [[0, H], [W, H]].map(([x, y]) => at(x, y, 0, ring(24, (i, a) => path('M0 0L-22-215 22-215Z', i % 2 ? '#d4a017' : '#fde68a', `transform="rotate(${a})"`)) + dot(0, 0, 112, '#134e4a') + dot(0, 0, 100, '#d4a017') + dot(0, 0, 84, '#0f2f3a') + dot(0, 0, 40, '#fde68a'))).join('') +
      rect(20, 20, W - 40, H - 40, 'none', 4, 'stroke="#d4a017" stroke-width="5"') + rect(34, 34, W - 68, H - 68, 'none', 2, 'stroke="#fde68a" stroke-width="1.5"') +
      four(path('M20 20H130L110 40H40V110L20 130Z', '#d4a017'))],
    ['autumn', 'Autumn Leaves', 'සරත් කොළ', '#7c2d12', '#d97706',
      grad('#fffbeb', '#ffedd5') + many([[0, 0, 20, 180, '#dc2626'], [0, 0, 55, 160, '#f59e0b'], [0, 0, 85, 130, '#b45309'], [980, 530, 200, 190, '#c2410c'], [980, 530, 235, 165, '#eab308'], [980, 530, 265, 140, '#dc2626'], [0, 530, -25, 150, '#ea580c'], [0, 530, -60, 135, '#a16207'], [980, 0, 118, 140, '#d97706'], [980, 0, 158, 165, '#b91c1c']], (x, y, a, l, c) => leaf(x, y, a, l, c, '#fff7ed')) +
      many([[250, 500, 40, '#f59e0b'], [420, 508, -30, '#dc2626'], [610, 496, 160, '#ea580c'], [760, 505, 20, '#b45309'], [60, 250, 70, '#eab308'], [915, 300, 115, '#c2410c'], [560, 150, -160, '#f59e0b']], (x, y, a, c) => leaf(x, y, a, 46, c, '#fff7ed'))],
    ['navyfloral', 'Navy Floral', 'රාත්‍රී මල්', '#172554', '#db2777',
      grad('#172554', '#1e1b4b') + rect(18, 18, W - 36, H - 36, 'none', 16, 'stroke="#fcd34d" stroke-width="3"') +
      four(leaf(20, 20, 8, 180, '#0f766e') + leaf(20, 20, 82, 165, '#0d9488') + leaf(20, 20, 45, 190, '#115e59') + stroke('M60 30Q170 20 240 62M30 60Q20 170 62 240', '#fcd34d', 3) +
        flower(78, 78, 66, '#f472b6', '#fde047', 7) + flower(78, 78, 34, '#fbcfe8', '#f59e0b', 6) + flower(188, 46, 30, '#fb923c', '#fef3c7') + flower(46, 188, 30, '#c084fc', '#fef3c7') + dot(244, 62, 8, '#fcd34d') + dot(62, 244, 8, '#fcd34d')) +
      scatter(20, ['#fde68a', '#ffffff'], (x, y, c, i) => dot(x, y, 2 + (i % 3), c, 0.8))]
  ];

  THEMES.forEach(([id, nameEn, nameSi, primary, accent, body]) => {
    const key = `classic/${id}`;
    window.JMC_ASSET_URIS[key] = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${body}</svg>`);
    JMC_THEMES.push({
      id: `classic-${id}`, nameEn, nameSi, bgImage: key,
      primary, accent, textColor: '#111827', cardBg: '#ffffff', cardOpacity: 0.86,
      borderColor: primary, photoBorder: accent
    });
  });
})();
