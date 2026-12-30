// Original sticker packs inspired by popular cartoon styles. No copied artwork.
// Every pack has 10 different stickers, so an 8- or 10-label A4 sheet does
// not repeat the same pose. Selecting a pack theme loads its stickers.
(function () {
  const uri = (s) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  const svg = (w, h, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" ${extra}>${body}</svg>`;
  const C = {
    ink: '#1f2937', white: '#ffffff', skin: '#f1c27d', skin2: '#c68642',
    red: '#dc2626', blue: '#2563eb', sky: '#38bdf8', green: '#22c55e',
    yellow: '#facc15', pink: '#ec4899', purple: '#8b5cf6', orange: '#f97316'
  };
  const palettes = [
    ['#fef3c7', '#f59e0b'], ['#dbeafe', '#2563eb'], ['#fce7f3', '#ec4899'],
    ['#dcfce7', '#16a34a'], ['#ede9fe', '#7c3aed'], ['#ffedd5', '#ea580c'],
    ['#cffafe', '#0891b2'], ['#fee2e2', '#dc2626'], ['#fef9c3', '#ca8a04'],
    ['#e0e7ff', '#4f46e5']
  ];
  const dot = (x, y, r, c, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  const ell = (x, y, rx, ry, c, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const path = (d, c, extra = '') => `<path d="${d}" fill="${c}" ${extra}/>`;
  const stroke = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const star = (x, y, r, c) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0-10 2.9-3.1 10-3.1 4.3 1.5 6.2 8.5 0 4.4-6.2 8.5-4.3 1.5-10-3.1-2.9-3.1Z" fill="${c}"/>`;
  const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 14C-28-8-48 8-34 28L0 58 34 28C48 8 28-8 0 14Z" fill="${c}"/>`;
  const snow = (x, y, r, c) => `<g stroke="${c}" stroke-width="5" stroke-linecap="round">${[0, 60, 120].map((a) => `<path d="M${x - r} ${y}H${x + r}" transform="rotate(${a} ${x} ${y})"/>`).join('')}${dot(x, y, 4, c)}</g>`;
  const eyes = (y = 190, dx = 34, wink = false) => wink
    ? dot(200 - dx, y, 9, C.ink) + stroke(`M${200 + dx - 14} ${y}q14 8 28 0`, C.ink, 6)
    : dot(200 - dx, y, 10, C.ink) + dot(200 + dx, y, 10, C.ink) +
      dot(200 - dx + 3, y - 3, 3.5, '#fff') + dot(200 + dx + 3, y - 3, 3.5, '#fff');
  const cheeks = (y = 222) => dot(142, y, 15, '#fb7185', .5) + dot(258, y, 15, '#fb7185', .5);
  const mouth = (kind, y = 226) => kind === 1
    ? ell(200, y + 8, 22, 17, '#7c2d12') + ell(200, y + 17, 13, 7, '#fb7185')
    : kind === 2
      ? stroke(`M174 ${y}q26 24 52 0`, '#7c2d12', 7)
      : path(`M166 ${y}q34 34 68 0q-8 28-34 28t-34-28Z`, '#7c2d12') + path(`M176 ${y + 3}h48l-6 13h-36Z`, '#fff');
  const arms = (kind, c, w = 24) => {
    const poses = [
      `M132 282q-58-18-72-78M268 282q58-18 72-78`,
      `M132 282q-62 28-84-18M268 282q58-52 48-112`,
      `M132 282q-66-48-42-112M268 282q66 24 86-28`,
      `M132 282q-58 54-92 34M268 282q58 54 92 34`,
      `M132 282q-70-8-96-58M268 282q70-8 96-58`
    ];
    return stroke(poses[kind % poses.length], c, w);
  };
  const prop = (kind, accent) => [
    star(326, 92, 28, C.yellow),
    heart(74, 92, .62, C.pink),
    dot(326, 96, 30, accent) + star(326, 96, 17, '#fff'),
    path('M292 62h68l-12 58h-44Z', '#fff', 'stroke="#94a3b8" stroke-width="5"') + stroke('M310 62q16-28 32 0', '#64748b', 7),
    path('M62 58h58v76H62Z', accent) + path('M72 72h38M72 92h38M72 112h26', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round"')
  ][kind % 5];
  const sticker = (body, i, accent) => {
    const [back] = palettes[i % palettes.length];
    const tilt = [-5, 4, -3, 5, 0][i % 5];
    const flip = i % 4 === 3 ? ' translate(400 0) scale(-1 1)' : '';
    return svg(400, 400,
      dot(200, 202, 178, back) + dot(200, 202, 178, 'none') +
      `<circle cx="200" cy="202" r="174" fill="none" stroke="#ffffff" stroke-width="14"/>` +
      star(58, 330, 15, accent) + star(344, 322, 18, accent) + dot(66, 70, 9, accent, .65) +
      `<g transform="rotate(${tilt} 200 205)${flip}">${body}</g>`);
  };

  const bunnyMonster = (i) => {
    const fur = ['#f5e6c8', '#fbcfe8', '#bfdbfe', '#bbf7d0', '#e9d5ff'][i % 5];
    const suit = [C.red, C.blue, C.green, C.purple, C.orange][i % 5];
    const ears = ell(142, 92, 34, 82, fur) + ell(258, 92, 34, 82, fur) +
      ell(142, 100, 16, 56, '#f9a8d4') + ell(258, 100, 16, 56, '#f9a8d4');
    const hat = i % 3 === 0 ? path('M142 128q58-54 116 0l-12 24H154Z', suit) + dot(200, 82, 17, C.yellow)
      : i % 3 === 1 ? heart(286, 104, .55, C.pink) : star(112, 112, 24, C.yellow);
    return ears + arms(i, fur, 30) + ell(200, 310, 82, 76, suit) +
      ell(200, 322, 48, 48, '#fff7ed') + dot(200, 205, 104, fur) +
      ell(200, 238, 66, 48, '#fff7ed') + eyes(190, 36, i === 4) + cheeks(224) +
      path('M158 226q42 38 84 0l-8 34q-34 20-68 0Z', '#7c2d12') +
      [172, 194, 216].map((x) => path(`M${x} 238l10 22 10-22Z`, '#fff')).join('') +
      dot(200, 218, 10, '#be123c') + hat + prop(i, suit);
  };

  const icePrincess = (i) => {
    const dress = ['#38bdf8', '#60a5fa', '#a78bfa', '#22d3ee', '#818cf8'][i % 5];
    const hair = i % 2 ? '#fde68a' : '#e0f2fe';
    if (i === 6) { // friendly snowman sticker in the same pack
      return arms(0, '#92400e', 13) + dot(200, 310, 82, '#fff') + dot(200, 205, 68, '#fff') +
        dot(200, 128, 48, '#fff') + eyes(122, 20) + path('M200 136l58 12-58 14Z', C.orange) +
        mouth(2, 154) + [255, 292, 329].map((y) => dot(200, y, 8, C.ink)).join('') +
        path('M150 176h100l-14 34h-72Z', C.purple) + snow(76, 82, 24, C.sky) + snow(326, 96, 20, C.sky);
    }
    return path('M112 190q-18 150 28 190h120q46-40 28-190q-88-42-176 0Z', hair) +
      arms(i, C.skin, 21) + path('M200 252 104 392h192Z', dress) +
      path('M150 392q50-92 100 0Z', '#e0f2fe', 'opacity=".75"') +
      dot(200, 190, 82, '#f6cfa0') + path('M118 184q8-92 82-92t82 92q-48-54-82-48-38 8-82 48Z', hair) +
      path('M252 132q42 82 18 170l-34-8q24-88 16-162Z', hair) +
      eyes(192, 30, i === 3) + cheeks(220) + mouth(i % 3, 222) +
      path('M158 104l8-42 34 30 34-30 8 42Z', '#e0f2fe', 'stroke="#38bdf8" stroke-width="5"') +
      snow(82, 92, 24, C.sky) + snow(322, 116, 19, '#818cf8') + prop(i, dress);
  };

  const ballPrincess = (i) => {
    const dress = ['#60a5fa', '#93c5fd', '#f9a8d4', '#c4b5fd', '#7dd3fc'][i % 5];
    if (i === 7) { // pumpkin carriage
      return ell(188, 258, 112, 88, C.orange) + stroke('M188 172v172M128 196q60 62 0 124M248 196q-60 62 0 124', '#c2410c', 7) +
        path('M146 190q42-52 84 0l-14 28h-56Z', C.green) + dot(116, 352, 34, C.yellow) + dot(272, 352, 34, C.yellow) +
        dot(116, 352, 13, '#92400e') + dot(272, 352, 13, '#92400e') + star(322, 92, 27, C.yellow) + heart(70, 96, .55, C.pink);
    }
    if (i === 8) { // glass slipper
      return path('M92 282q92 22 142-64l28-48 28 20-34 76q52 8 62 34-92 42-226 18Z', '#bae6fd', 'stroke="#38bdf8" stroke-width="8"') +
        path('M112 318l-16 58h48l14-48Z', '#7dd3fc') + star(300, 92, 30, C.yellow) + star(82, 110, 20, C.pink) + heart(326, 250, .6, C.pink);
    }
    return dot(200, 104, 48, '#92400e') + arms(i, '#f6cfa0', 21) +
      path('M200 248 92 392h216Z', dress) + ell(200, 352, 92, 42, '#dbeafe', 'opacity=".8"') +
      dot(200, 190, 80, '#f6cfa0') + path('M120 188q4-88 80-88t80 88q-44-48-80-44-40 4-80 44Z', '#b45309') +
      path('M132 126q68-34 136 0l-12 22H144Z', '#dbeafe') + eyes(192, 30, i === 2) + cheeks(220) + mouth(i % 3, 222) +
      heart(200, 282, .55, '#fff') + prop(i, dress);
  };

  const roundEarMouse = (i) => {
    const suit = [C.red, C.blue, C.green, C.purple, C.orange][i % 5];
    const bow = i % 2 ? path('M200 82 146 48q-34 42 0 68Zm0 0 54-34q34 42 0 68Z', C.pink) + dot(200, 82, 18, '#be123c') : '';
    return dot(112, 104, 58, C.ink) + dot(288, 104, 58, C.ink) + arms(i, C.ink, 25) +
      ell(200, 314, 78, 72, suit) + dot(172, 300, 13, '#fff') + dot(228, 300, 13, '#fff') +
      ell(132, 386, 48, 22, C.yellow) + ell(268, 386, 48, 22, C.yellow) +
      dot(200, 202, 96, C.ink) + ell(200, 226, 72, 58, '#fde68a') +
      ell(168, 188, 34, 48, '#fde68a') + ell(232, 188, 34, 48, '#fde68a') +
      eyes(190, 28, i === 5) + ell(200, 226, 24, 16, C.ink) + mouth(i % 3, 252) + bow + prop(i, suit);
  };

  const woodpecker = (i) => {
    const body = ['#2563eb', '#0891b2', '#7c3aed', '#0f766e', '#1d4ed8'][i % 5];
    return path('M282 330q78 34 58 62H238q28-30 44-62Z', body) + arms(i, body, 27) +
      ell(200, 306, 84, 82, body) + ell(200, 326, 52, 58, '#fff7ed') +
      path('M132 150q-8-92 62-118 8 48 34 62 34-34 58-84 22 74-22 126Z', C.red) +
      dot(200, 198, 96, '#fff7ed') + path('M112 190q10-92 88-96 70 2 88 76-58-28-96-18-46 10-80 38Z', C.red) +
      eyes(192, 34, i === 1) + cheeks(226) + path('M176 224h92l-58 42-34-24Z', C.yellow) +
      stroke('M184 238h64', '#b45309', 5) + prop(i, body) +
      path('M70 392q130-34 260 0v18H70Z', '#92400e');
  };

  const villageBoy = (i) => {
    const shirt = [C.yellow, '#fff', C.sky, C.green, C.orange][i % 5];
    const sarong = ['#2563eb', '#dc2626', '#0f766e', '#7c3aed', '#b45309'][i % 5];
    const extra = i % 3 === 0
      ? path('M300 54l42 54-42 54-42-54Z', C.red) + stroke('M300 162q-28 70-76 96', C.ink, 4)
      : i % 3 === 1 ? path('M286 76h62v82h-62Z', C.blue) + path('M298 94h38M298 116h38', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round"')
        : dot(316, 104, 34, '#fff', 1) + stroke('M292 82q24 22 48 0M292 126q24-22 48 0', C.red, 6);
    return arms(i, C.skin2, 24) + path('M138 258h124l18 134H120Z', sarong) +
      stroke('M132 306h136M128 348h144', '#fff', 8, 'opacity=".55"') +
      path('M126 392h58M216 392h58', C.skin2, 'stroke-width="24" stroke-linecap="round"') +
      path('M132 258q8-78 68-78t68 78Z', shirt) + dot(200, 182, 82, C.skin2) +
      path('M118 176q6-88 82-88t82 88q-42-42-82-38-44 4-82 38Z', '#111827') +
      eyes(188, 31, i === 6) + cheeks(218) + mouth(i % 3, 220) + extra;
  };

  const alienHero = (i) => {
    if (i >= 5) { // original alien friends: fire, crystal, speed, arms, plant
      const kinds = [
        path('M200 58q58 74 34 128 44-20 42 48-4 92-76 92t-76-92q0-62 38-48-22-58 38-128Z', C.orange) + eyes(205, 32) + mouth(0, 238),
        path('M200 48l72 112-28 176H156l-28-176Z', '#22d3ee') + path('M200 48v288M128 160h144', 'none', 'stroke="#0e7490" stroke-width="7"') + eyes(205, 32) + mouth(2, 238),
        ell(200, 300, 82, 82, '#0f172a') + path('M118 190q10-104 82-104t82 104q-82 34-164 0Z', '#111827') + ell(200, 205, 66, 52, '#e5e7eb') + eyes(198, 28) + mouth(2, 232) + stroke('M72 300h76M52 340h96', C.sky, 12),
        arms(0, C.red, 34) + arms(3, C.red, 30) + ell(200, 310, 86, 82, C.red) + dot(200, 190, 86, '#fca5a5') + eyes(188, 32) + mouth(0, 222),
        ell(200, 310, 84, 82, C.green) + dot(200, 198, 86, '#4ade80') + path('M200 116q-8-64 52-82 8 58-52 82Zm0 0q-58-24-52-82 60 18 52 82Z', '#16a34a') + eyes(198, 32) + mouth(0, 230)
      ];
      return kinds[i - 5] + dot(200, 318, 30, '#111827') + path('M184 318h32l-16 22Z', C.green) + star(76, 92, 22, C.green);
    }
    const jacket = i % 2 ? '#111827' : C.green;
    return arms(i, jacket, 26) + path('M142 292h116l12 100H130Z', '#1e3a8a') +
      path('M128 292q10-92 72-92t72 92Z', jacket) + path('M176 214h48v78h-48Z', '#fff') +
      dot(200, 182, 80, C.skin) + path('M120 176q8-86 80-86t80 86q-38-44-76-40-46 4-84 40Z', '#7c2d12') +
      eyes(188, 31, i === 2) + cheeks(218) + mouth(i % 3, 220) +
      dot(132, 306, 34, '#111827') + path('M116 306h32l-16 22Z', C.green) + prop(i, C.green);
  };

  const webHero = (i) => {
    const suit = i % 3 === 2 ? '#111827' : C.red;
    const web = stroke('M322 58q-70 62-118 92M322 58q-18 82-62 132M322 58q-92 18-150 52', '#e5e7eb', 5);
    return web + arms(i, suit, 27) + path('M142 292h116l16 100H126Z', C.blue) +
      path('M128 292q10-96 72-96t72 96Z', suit) +
      stroke('M150 238h100M142 272h116M200 206v86', '#7f1d1d', 5, 'opacity=".65"') +
      dot(200, 182, 84, suit) +
      stroke('M132 150q68-34 136 0M124 196q76-28 152 0M200 100v166M158 112q-22 74 0 150M242 112q22 74 0 150', '#7f1d1d', 5, 'opacity=".7"') +
      path('M138 188q24-34 48-4-12 34-48 4Zm124 0q-24-34-48-4 12 34 48 4Z', '#fff', 'stroke="#111827" stroke-width="6"') +
      dot(200, 282, 18, '#111827') + stroke('M200 264v36M182 282h36M188 270l24 24M212 270l-24 24', '#111827', 5) +
      prop(i, suit);
  };

  const packDefs = [
    ['labubu', 'Cute Bunny Monster', 'Labubu වගේ pack එක', '#be185d', '#f59e0b', '#fff7ed', '#fce7f3', bunnyMonster],
    ['frozen', 'Ice Princess', 'Frozen වගේ pack එක', '#0369a1', '#38bdf8', '#eff6ff', '#dbeafe', icePrincess],
    ['cinderella', 'Ball Princess', 'Cinderella වගේ pack එක', '#2563eb', '#f59e0b', '#eff6ff', '#fce7f3', ballPrincess],
    ['mickey', 'Round-Ear Mouse', 'Mickey Mouse වගේ pack එක', '#b91c1c', '#facc15', '#fff7ed', '#fee2e2', roundEarMouse],
    ['woody', 'Red-Crest Woodpecker', 'Woody Woodpecker වගේ pack එක', '#1d4ed8', '#dc2626', '#eff6ff', '#fef3c7', woodpecker],
    ['soorapappa', 'Village Boy', 'සූරපප්පා වගේ pack එක', '#15803d', '#f59e0b', '#f0fdf4', '#fef9c3', villageBoy],
    ['ben10', 'Alien Hero', 'Ben 10 වගේ pack එක', '#15803d', '#111827', '#f0fdf4', '#dcfce7', alienHero],
    ['spiderman', 'Web Hero', 'Spider-Man වගේ pack එක', '#b91c1c', '#2563eb', '#fff7ed', '#dbeafe', webHero]
  ];

  window.JMC_ASSET_URIS = window.JMC_ASSET_URIS || {};
  window.JMC_PACKS = window.JMC_PACKS || {};
  window.JMC_PACK_LIST = window.JMC_PACK_LIST || [];

  const bg = (c1, c2, accent) => svg(980, 530,
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>` +
    `<rect width="980" height="530" fill="url(#g)"/>` +
    star(52, 52, 25, accent) + star(928, 58, 30, accent) + star(58, 478, 28, accent) + star(924, 474, 24, accent) +
    dot(490, 34, 12, accent, .55) + dot(490, 500, 12, accent, .55));

  packDefs.forEach(([id, nameEn, nameSi, primary, accent, c1, c2, draw]) => {
    const keys = Array.from({ length: 10 }, (_, i) => {
      const key = `packs/${id}-${i}`;
      window.JMC_ASSET_URIS[key] = uri(sticker(draw(i), i, accent));
      return key;
    });
    window.JMC_PACKS[id] = keys;
    window.JMC_PACK_LIST.push({ id, nameEn, nameSi, thumb: keys[0] });
    const bgKey = `packs/${id}-bg`;
    window.JMC_ASSET_URIS[bgKey] = uri(bg(c1, c2, accent));
    JMC_THEMES.push({
      id: `kids-pack-${id}`, nameEn: `${nameEn} Pack`, nameSi,
      bgImage: bgKey, mascot: keys[0], pack: id,
      primary, accent, textColor: '#0f172a', cardBg: '#ffffff', cardOpacity: 0.9,
      borderColor: primary, photoBorder: accent
    });
  });

  // Modern geometric / Canva-style frames (original artwork).
  const sheet = (body) => svg(980, 530, '<rect width="980" height="530" fill="#fff"/>' + body, 'preserveAspectRatio="none"');
  const rect = (x, y, w, h, c, r = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extra}/>`;
  const frameLine = (inset, c, w, r = 0, extra = '') => `<rect x="${inset}" y="${inset}" width="${980 - inset * 2}" height="${530 - inset * 2}" rx="${r}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const four = (body) => `${body}<g transform="translate(980 0) scale(-1 1)">${body}</g><g transform="translate(0 530) scale(1 -1)">${body}</g><g transform="translate(980 530) scale(-1 -1)">${body}</g>`;
  const tri = (p, c, o = 1) => `<path d="M${p}Z" fill="${c}" opacity="${o}"/>`;
  const scallops = (c) => {
    let s = '';
    for (let x = 35; x < 980; x += 70) s += dot(x, 0, 34, c) + dot(x, 530, 34, c);
    for (let y = 35; y < 530; y += 70) s += dot(0, y, 34, c) + dot(980, y, 34, c);
    return s + rect(28, 28, 924, 474, '#fff', 34);
  };
  const checker = () => {
    let s = '';
    for (let x = 0; x < 980; x += 49) {
      if ((x / 49) % 2 === 0) s += rect(x, 0, 49, 34, '#111827') + rect(x, 496, 49, 34, '#111827');
      else s += rect(x, 0, 49, 34, '#fff') + rect(x, 496, 49, 34, '#fff');
    }
    for (let y = 34; y < 496; y += 49) {
      const odd = Math.round((y - 34) / 49) % 2;
      s += rect(0, y, 34, 49, odd ? '#fff' : '#111827') + rect(946, y, 34, 49, odd ? '#111827' : '#fff');
    }
    return s + frameLine(42, '#111827', 5, 18);
  };
  const frames = [
    ['pastel-rainbow', 'Pastel Rainbow Frame', 'Pastel දේදුනු රාමුව', '#db2777', '#38bdf8',
      rect(0, 0, 980, 530, '#fdf2f8') + four('<path d="M0 190A190 190 0 0 1 190 0" fill="none" stroke="#f9a8d4" stroke-width="34"/><path d="M0 150A150 150 0 0 1 150 0" fill="none" stroke="#fde68a" stroke-width="30"/><path d="M0 112A112 112 0 0 1 112 0" fill="none" stroke="#93c5fd" stroke-width="28"/>') + frameLine(24, '#db2777', 5, 28)],
    ['cloud-bubble', 'Cloud Bubble Frame', 'වලාකුළු රාමුව', '#0284c7', '#f472b6',
      rect(0, 0, 980, 530, '#e0f2fe') + scallops('#bae6fd') + frameLine(42, '#0284c7', 5, 34, 'stroke-dasharray="18 12"') + star(72, 72, 20, '#f59e0b') + star(908, 458, 20, '#ec4899')],
    ['holo-geo', 'Holographic Geometry', 'Holographic ජ්‍යාමිතික', '#7c3aed', '#22d3ee',
      `<defs><linearGradient id="h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f9a8d4"/><stop offset=".35" stop-color="#a5b4fc"/><stop offset=".7" stop-color="#67e8f9"/><stop offset="1" stop-color="#fde68a"/></linearGradient></defs>` +
      rect(0, 0, 980, 530, 'url(#h)') + rect(34, 34, 912, 462, '#fff', 30) + frameLine(48, '#7c3aed', 4, 24) +
      four(tri('34 34H150L34 150', '#ec4899', .75) + dot(88, 88, 22, '#fff', .8))],
    ['bauhaus', 'Bauhaus Shapes', 'Bauhaus හැඩතල', '#111827', '#dc2626',
      rect(0, 0, 980, 530, '#fff7ed') + frameLine(22, '#111827', 7, 8) +
      four(dot(72, 72, 48, '#dc2626') + rect(22, 118, 92, 34, '#2563eb') + tri('118 22 170 22 118 74', '#facc15'))],
    ['origami', 'Origami Facets', 'Origami කොන්', '#0f766e', '#f97316',
      rect(0, 0, 980, 530, '#f0fdfa') + four(tri('0 0H240L0 150', '#99f6e4') + tri('0 0H150L0 240', '#5eead4') + tri('0 0H90L0 90', '#f97316')) + frameLine(26, '#0f766e', 6, 18)],
    ['checker-pop', 'Checker Pop', 'Checker රාමුව', '#111827', '#ec4899', checker()],
    ['neon-grid', 'Neon Grid', 'Neon රාමුව', '#312e81', '#22d3ee',
      rect(0, 0, 980, 530, '#1e1b4b') + rect(38, 38, 904, 454, '#fff', 26) +
      frameLine(24, '#22d3ee', 7, 30) + frameLine(52, '#e879f9', 4, 22) +
      four(stroke('M24 110H110V24', '#facc15', 8))],
    ['arch-modern', 'Modern Arch', 'Modern ආරුක්කු', '#9a3412', '#0f766e',
      rect(0, 0, 980, 530, '#fff7ed') + four(path('M0 210V86A86 86 0 0 1 172 0H0Z', '#fed7aa') + path('M0 150V62A62 62 0 0 1 124 0H0Z', '#fdba74') + dot(58, 58, 24, '#0f766e')) + frameLine(28, '#9a3412', 6, 34)],
    ['dot-frame', 'Confetti Dot Frame', 'තිත් රාමුව', '#4338ca', '#f43f5e',
      rect(0, 0, 980, 530, '#eef2ff') + rect(36, 36, 908, 458, '#fff', 30) +
      Array.from({ length: 42 }, (_, i) => {
        const edge = i % 4; const t = (i * 83) % 900 + 40; const u = (i * 61) % 450 + 40;
        const x = edge < 2 ? t : edge === 2 ? 18 : 962;
        const y = edge === 0 ? 18 : edge === 1 ? 512 : u;
        return dot(x, y, 9 + (i % 3) * 3, ['#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'][i % 5]);
      }).join('') + frameLine(48, '#4338ca', 4, 24, 'stroke-dasharray="4 14" stroke-linecap="round"')],
    ['geo-triangles', 'Geometric Triangles', 'ජ්‍යාමිතික ත්‍රිකෝණ', '#1d4ed8', '#f97316',
      rect(0, 0, 980, 530, '#eff6ff') + four(tri('0 0H260L0 170', '#bfdbfe') + tri('0 0H170L0 260', '#93c5fd') + tri('0 0H105L0 105', '#f97316') + tri('105 0H190L105 85', '#facc15')) + frameLine(30, '#1d4ed8', 6, 16)]
  ];
  frames.forEach(([id, nameEn, nameSi, primary, accent, body]) => {
    const key = `frames/modern-${id}`;
    window.JMC_ASSET_URIS[key] = uri(sheet(body));
    JMC_THEMES.push({
      id: `frame-modern-${id}`, nameEn, nameSi, bgImage: key, stretch: true,
      primary, accent, textColor: '#0f172a', cardBg: '#ffffff', cardOpacity: 0,
      borderColor: primary, photoBorder: accent
    });
  });
})();
