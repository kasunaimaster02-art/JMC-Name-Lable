// Original name-tag sticker packs based on the style Kasun supplied:
// white label, coloured rounded frame, one cute character at the right.
// Each pack has 12 different characters/poses and 12 frame colours.
(function () {
  const uri = (s) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">${body}</svg>`;
  const dot = (x, y, r, c, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  const ell = (x, y, rx, ry, c, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const path = (d, c, extra = '') => `<path d="${d}" fill="${c}" ${extra}/>`;
  const stroke = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const eyes = (y = 178, dx = 34, wink = false) => wink
    ? dot(200 - dx, y, 10, '#1f2937') + stroke(`M${200 + dx - 15} ${y}q15 9 30 0`, '#1f2937', 7)
    : dot(200 - dx, y, 11, '#1f2937') + dot(200 + dx, y, 11, '#1f2937') +
      dot(200 - dx + 4, y - 4, 4, '#fff') + dot(200 + dx + 4, y - 4, 4, '#fff');
  const cheeks = (y = 210) => dot(140, y, 16, '#fb7185', .5) + dot(260, y, 16, '#fb7185', .5);
  const mouth = (kind, y = 214) => kind === 1
    ? ell(200, y + 8, 23, 18, '#7c2d12') + ell(200, y + 17, 14, 8, '#fb7185')
    : kind === 2 ? stroke(`M174 ${y}q26 25 52 0`, '#7c2d12', 7)
      : path(`M166 ${y}q34 36 68 0q-9 30-34 30t-34-30Z`, '#7c2d12') + path(`M178 ${y + 4}h44l-6 13h-32Z`, '#fff');
  const book = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q28-16 56 0v62q-28-16-56 0Z" fill="${c}"/><path d="M0 0q-28-16-56 0v62q28-16 56 0Z" fill="#fff7ed"/><path d="M0 0v62" stroke="#94a3b8" stroke-width="4"/><path d="M-42 16q20-8 34 0M-42 34q20-8 34 0M10 16q20-8 34 0M10 34q20-8 34 0" stroke="#cbd5e1" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  const pencil = (x, y, turn = 35) => `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-10" y="-58" width="20" height="88" rx="5" fill="#facc15"/><path d="M-10 30h20l-10 30Z" fill="#fcd9a5"/><path d="M-4 48h8l-4 12Z" fill="#1f2937"/><rect x="-10" y="-72" width="20" height="16" rx="5" fill="#f9a8d4"/></g>`;
  const backpack = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="-42" y="-58" width="84" height="112" rx="34" fill="${c}"/><rect x="-28" y="2" width="56" height="42" rx="16" fill="#ffffff" opacity=".45"/><path d="M-24-58q24-30 48 0" fill="none" stroke="${c}" stroke-width="13"/></g>`;
  const apple = (x, y) => dot(x - 18, y + 8, 30, '#dc2626') + dot(x + 18, y + 8, 30, '#ef4444') +
    stroke(`M${x} ${y - 18}q4-24 24-32`, '#92400e', 8) + ell(x + 28, y - 34, 24, 12, '#22c55e');
  const globe = (x, y) => dot(x, y, 48, '#38bdf8') + path(`M${x - 34} ${y - 20}q28-24 48 2-20 22-48-2Zm18 48q34-28 58-4-24 30-58 4Z`, '#22c55e') +
    stroke(`M${x} ${y + 48}v24M${x - 34} ${y + 76}h68`, '#92400e', 10);
  const microscope = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-8-72l24-10 34 76-24 10Z" fill="#475569"/><circle cx="28" cy="8" r="24" fill="#94a3b8"/><path d="M-52 42h104M-34 42v28h76V42" stroke="#334155" stroke-width="13" fill="none" stroke-linecap="round"/><rect x="-58" y="66" width="118" height="16" rx="8" fill="#1e293b"/></g>`;
  const clock = (x, y) => dot(x, y, 50, '#fff') + `<circle cx="${x}" cy="${y}" r="50" fill="none" stroke="#f59e0b" stroke-width="10"/>` +
    stroke(`M${x} ${y}v-32M${x} ${y}l24 16`, '#1f2937', 8) + dot(x, y, 7, '#dc2626');
  const cup = (x, y, c = '#38bdf8') => path(`M${x - 38} ${y - 34}h76l-10 76h-56Z`, c) + stroke(`M${x + 38} ${y - 18}q38 6 24 34t-34 18`, c, 11) +
    stroke(`M${x - 16} ${y - 58}q12-16 0-30M${x + 16} ${y - 58}q12-16 0-30`, '#94a3b8', 7);
  const prop = (kind, accent) => [
    book(200, 292, accent, .92), pencil(318, 250), backpack(316, 272, accent), apple(318, 282),
    globe(312, 268), microscope(306, 272), clock(318, 258), cup(318, 282, accent)
  ][kind % 8];
  const wrap = (body, i) => svg(
    ell(200, 208, 178, 182, '#ffffff', .96) + ell(200, 208, 168, 172, ['#fff7ed', '#eff6ff', '#fdf2f8', '#f0fdf4'][i % 4]) +
    `<g transform="rotate(${[-3, 3, -2, 2][i % 4]} 200 205)">${body}</g>`);

  const kid = (i) => {
    const skin = ['#f1c27d', '#c68642', '#f6cfa0', '#a16207'][i % 4];
    const hair = ['#7c2d12', '#111827', '#f97316', '#92400e', '#db2777'][i % 5];
    const shirt = ['#22c55e', '#8b5cf6', '#facc15', '#38bdf8', '#ef4444'][i % 5];
    const pants = ['#1e3a8a', '#7c2d12', '#0f766e', '#6d28d9'][i % 4];
    const girl = i % 3 === 1;
    const hairShape = girl
      ? dot(282, 150, 48, hair) + path('M112 190q-6-112 88-112t88 112q-44-58-88-52-48 6-88 52Z', hair)
      : path('M112 184q4-104 88-104t88 104q-40-50-78-44-52 8-98 44Z', hair);
    const arms = [
      'M132 282q-62-24-74-86M268 282q62-24 74-86',
      'M132 282q-64 34-88-8M268 282q58-58 44-118',
      'M132 282q-58 58-92 38M268 282q58 58 92 38',
      'M132 282q-70-8-96-58M268 282q70-8 96-58'
    ][i % 4];
    return backpack(292, 282, shirt) + stroke(arms, skin, 25) +
      path('M150 330h42v58h-42Zm58 0h42v58h-42Z', pants) +
      ell(164, 392, 34, 13, '#111827') + ell(236, 392, 34, 13, '#111827') +
      path('M126 330q8-92 74-92t74 92Z', shirt) + dot(200, 182, 88, skin) + hairShape +
      eyes(188, 33, i === 5) + cheeks(218) + mouth(i % 3, 220) + prop(i, shirt) + (i >= 8 ? '<path d="M150 112l14-42 36 28 36-28 14 42Z" fill="#fbbf24" stroke="#b45309" stroke-width="5"/>' : i >= 4 ? '<circle cx="286" cy="104" r="24" fill="#ec4899"/><circle cx="286" cy="104" r="10" fill="#fde047"/>' : '');
  };

  const owl = (i) => {
    const body = ['#9ca3af', '#a8a29e', '#94a3b8', '#cbd5e1'][i % 4];
    const belly = ['#f8fafc', '#fef3c7', '#e0f2fe', '#fce7f3'][i % 4];
    const glasses = i % 4 === 3
      ? `<circle cx="164" cy="184" r="42" fill="none" stroke="#dc2626" stroke-width="9"/><circle cx="236" cy="184" r="42" fill="none" stroke="#dc2626" stroke-width="9"/><path d="M206 184h-12" stroke="#dc2626" stroke-width="9"/>` : '';
    return path('M104 118l34-58 42 42ZM296 118l-34-58-42 42Z', body) +
      ell(92, 272, 48, 92, body) + ell(308, 272, 48, 92, body) +
      ell(200, 252, 122, 142, body) + ell(200, 306, 76, 82, belly) +
      dot(158, 184, 52, '#e0f2fe') + dot(242, 184, 52, '#e0f2fe') +
      dot(158, 188, 24, '#0f766e') + dot(242, 188, 24, '#0f766e') +
      dot(158, 188, 12, '#111827') + dot(242, 188, 12, '#111827') +
      dot(166, 180, 5, '#fff') + dot(250, 180, 5, '#fff') +
      path('M182 224h36l-18 24Z', '#f59e0b') + cheeks(232) + glasses +
      ell(150, 392, 34, 13, '#f59e0b') + ell(250, 392, 34, 13, '#f59e0b') + path('M142 258h116l-16 34h-84Z', ['#dc2626','#2563eb','#16a34a'][Math.floor(i / 4) % 3]) + prop(i + 2, '#2563eb');
  };

  const frog = (i) => {
    const body = ['#4ade80', '#22c55e', '#86efac', '#16a34a'][i % 4];
    const glasses = i % 4 === 2
      ? `<circle cx="158" cy="142" r="38" fill="none" stroke="#7c2d12" stroke-width="8"/><circle cx="242" cy="142" r="38" fill="none" stroke="#7c2d12" stroke-width="8"/>` : '';
    return ell(104, 356, 58, 34, body) + ell(296, 356, 58, 34, body) +
      stroke('M126 282q-62 18-82-34M274 282q62 18 82-34', body, 28) +
      ell(200, 286, 112, 104, body) + ell(200, 322, 70, 66, '#fef9c3') +
      dot(146, 128, 48, body) + dot(254, 128, 48, body) +
      dot(146, 128, 34, '#fff') + dot(254, 128, 34, '#fff') +
      dot(146, 132, 16, '#111827') + dot(254, 132, 16, '#111827') +
      dot(152, 126, 5, '#fff') + dot(260, 126, 5, '#fff') +
      ell(200, 218, 96, 78, body) + cheeks(238) + mouth(i % 3, 232) + glasses + path('M150 118l14-44 36 30 36-30 14 44Z', ['#fbbf24','#38bdf8','#f472b6'][Math.floor(i / 4) % 3]) + prop(i, '#16a34a');
  };

  const animal = (kind, i) => {
    const conf = {
      fox: ['#f97316', '#fff7ed', 'point'], tiger: ['#fb923c', '#fff7ed', 'round'],
      giraffe: ['#facc15', '#fef3c7', 'horn'], zebra: ['#f8fafc', '#e2e8f0', 'mane'],
      bear: ['#b45309', '#fde68a', 'round'], lion: ['#f59e0b', '#fef3c7', 'mane'],
      elephant: ['#94a3b8', '#e2e8f0', 'big'], hippo: ['#a78bfa', '#ede9fe', 'round'],
      monkey: ['#92400e', '#fcd9b6', 'big'], panda: ['#f8fafc', '#ffffff', 'panda'],
      rabbit: ['#e5e7eb', '#ffffff', 'long'], koala: ['#9ca3af', '#f3f4f6', 'big']
    }[kind];
    const [body, belly, ear] = conf;
    const ears = ear === 'point' ? path('M104 150L92 48l88 62ZM296 150l12-102-88 62Z', body) + path('M116 126l-6-48 44 32ZM284 126l6-48-44 32Z', '#7c2d12')
      : ear === 'long' ? ell(140, 82, 34, 78, body) + ell(260, 82, 34, 78, body) + ell(140, 90, 16, 54, '#f9a8d4') + ell(260, 90, 16, 54, '#f9a8d4')
        : ear === 'horn' ? stroke('M146 104l-18-58M254 104l18-58', '#92400e', 16) + dot(126, 42, 20, '#92400e') + dot(274, 42, 20, '#92400e') + ell(104, 128, 38, 28, body) + ell(296, 128, 38, 28, body)
          : ear === 'mane' ? dot(200, 205, 142, kind === 'lion' ? '#c2410c' : '#111827')
            : ear === 'big' ? ell(82, 205, 58, 88, body) + ell(318, 205, 58, 88, body)
              : dot(112, 112, 46, ear === 'panda' ? '#111827' : body) + dot(288, 112, 46, ear === 'panda' ? '#111827' : body);
    const marks = kind === 'tiger' || kind === 'zebra'
      ? stroke('M200 92v54M132 116l34 38M268 116l-34 38M118 300h58M224 300h58', '#111827', 13)
      : kind === 'giraffe' ? dot(138, 150, 24, '#b45309', .75) + dot(268, 190, 30, '#b45309', .75) + dot(150, 316, 28, '#b45309', .75)
        : kind === 'panda' ? ell(158, 188, 36, 46, '#111827') + ell(242, 188, 36, 46, '#111827')
          : '';
    const nose = kind === 'elephant' ? path('M176 238q0 112 62 112 34-4 26-38-36 16-40-18V238Z', body)
      : kind === 'hippo' ? ell(200, 252, 78, 52, '#c4b5fd') + dot(172, 246, 9, '#4c1d95') + dot(228, 246, 9, '#4c1d95')
        : ell(200, 244, 28, 20, '#1f2937');
    return ears + ell(200, 322, 92, 72, body) + ell(200, 338, 56, 48, belly) +
      dot(200, 205, 112, body) + ell(200, 248, 72, 54, belly) + marks +
      (kind === 'panda' ? dot(158, 192, 13, '#fff') + dot(242, 192, 13, '#fff') + dot(158, 194, 7, '#111827') + dot(242, 194, 7, '#111827') : eyes(192, 38, i === 4)) +
      cheeks(232) + nose + (kind === 'elephant' || kind === 'hippo' ? '' : mouth(i % 3, 264)) +
      ell(142, 392, 38, 13, body) + ell(258, 392, 38, 13, body);
  };

  const safari = ['fox', 'tiger', 'giraffe', 'zebra', 'bear', 'lion', 'elephant', 'hippo', 'monkey', 'panda', 'rabbit', 'koala'];
  const packs = [
    ['school-owl', 'School Kids & Owl', 'පාසල් ළමයි + බකමූණා', '#2563eb',
      Array.from({ length: 12 }, (_, i) => i % 2 ? owl(i) : kid(i)),
      ['#8d6e63', '#fb923c', '#0f766e', '#2563eb', '#9333ea', '#38bdf8', '#14b8a6', '#9ca3af', '#dc2626', '#16a34a', '#db2777', '#f59e0b']],
    ['frog-owl', 'Frog & Owl Study', 'ගෙම්බා + බකමූණා', '#16a34a',
      Array.from({ length: 12 }, (_, i) => i % 2 ? owl(i + 3) : frog(i)),
      ['#f59e0b', '#14b8a6', '#eab308', '#65a30d', '#16a34a', '#059669', '#0d9488', '#b45309', '#0284c7', '#db2777', '#7c3aed', '#dc2626']],
    ['study-kids', 'Study Kids', 'ඉගෙන ගන්න ළමයි', '#ea580c',
      Array.from({ length: 12 }, (_, i) => kid(i + 2)),
      ['#f97316', '#f59e0b', '#dc2626', '#65a30d', '#2563eb', '#db2777', '#0d9488', '#7c3aed', '#0891b2', '#16a34a', '#e11d48', '#ca8a04']],
    ['safari', 'Safari Animals', 'සෆාරි සත්තු', '#0d9488',
      safari.map((kind, i) => animal(kind, i)),
      ['#f97316', '#eab308', '#f59e0b', '#64748b', '#b45309', '#0284c7', '#14b8a6', '#8b5cf6', '#92400e', '#111827', '#db2777', '#0f766e']]
  ];

  window.JMC_ASSET_URIS = window.JMC_ASSET_URIS || {};
  window.JMC_PACKS = window.JMC_PACKS || {};
  window.JMC_PACK_LIST = window.JMC_PACK_LIST || [];
  packs.forEach(([id, nameEn, nameSi, primary, bodies, frameColors]) => {
    const keys = bodies.map((body, i) => {
      const key = `name-tags/${id}-${i}`;
      window.JMC_ASSET_URIS[key] = uri(wrap(body, i));
      return key;
    });
    window.JMC_PACKS[id] = keys;
    window.JMC_PACK_LIST.push({ id, nameEn, nameSi, thumb: keys[0] });
    JMC_THEMES.push({
      id: `kids-name-tag-${id}`, nameEn: `${nameEn} Name Tags`, nameSi,
      bgImage: '', bgSolid: '#ffffff', mascot: keys[0], pack: id, frameColors,
      primary, accent: frameColors[1], textColor: '#0f172a', cardBg: '#ffffff', cardOpacity: 0,
      borderColor: frameColors[0], photoBorder: primary
    });
  });
})();
