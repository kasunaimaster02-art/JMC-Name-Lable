// Original kids' cartoon themes (no third-party characters). Art is inline SVG.
(function () {
  const uri = (s) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
  const star = (x, y, r, c) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0-10 2.9-3.1 10-3.1 4.3 1.5 6.2 8.5 0 4.4-6.2 8.5-4.3 1.5-10-3.1-2.9-3.1Z" fill="${c}"/>`;
  const bg = (c1, c2, deco) => svg(980, 530, `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="980" height="530" fill="url(#g)"/>${deco}`);
  const corners = (c) => star(40, 40, 24, c) + star(935, 45, 30, c) + star(45, 490, 28, c) + star(940, 488, 22, c) + star(500, 506, 14, c) + star(505, 22, 12, c);
  const eyes = (y, dx) => [200 - dx, 200 + dx].map((x) => `<circle cx="${x}" cy="${y}" r="13" fill="#1f2937"/><circle cx="${x + 4}" cy="${y - 5}" r="4.5" fill="#fff"/>`).join('');
  const smile = (y) => `<path d="M170 ${y}q30 32 60 0" fill="none" stroke="#7c2d12" stroke-width="8" stroke-linecap="round"/>`;
  const cheeks = (y) => `<circle cx="138" cy="${y}" r="14" fill="#fb7185" opacity=".55"/><circle cx="262" cy="${y}" r="14" fill="#fb7185" opacity=".55"/>`;
  const face = (skin, y) => `<circle cx="200" cy="${y}" r="100" fill="${skin}"/>${eyes(y, 36)}${cheeks(y + 32)}${smile(y + 36)}`;
  const mascot = (back, body) => svg(400, 400, `<rect width="400" height="400" fill="${back}"/>${body}`);

  const hero = (back, cape, suit, hair, extra) => mascot(back,
    `<path d="M110 270 40 400H360L290 270Z" fill="${cape}"/><path d="M125 400q5-115 75-115t75 115Z" fill="${suit}"/>${star(200, 352, 30, '#fde047')}` +
    extra + `<circle cx="200" cy="180" r="112" fill="${hair}"/>` + face('#f1c27d', 195) +
    `<path d="M96 165q20-92 104-90t104 90q-60-10-90-48-35 42-118 48Z" fill="${hair}"/>`);

  const art = {
    hero: hero('#bae6fd', '#dc2626', '#1d4ed8', '#3f2a1d', ''),
    heroGirl: hero('#fbcfe8', '#7c3aed', '#db2777', '#1f2937', '<circle cx="80" cy="180" r="45" fill="#1f2937"/><circle cx="320" cy="180" r="45" fill="#1f2937"/>'),
    princess: mascot('#f5d0fe', '<path d="M90 230q-10-170 110-170t110 170q10 90 30 120H60q20-30 30-120Z" fill="#92400e"/><path d="M95 400q20-110 105-110t105 110Z" fill="#ec4899"/>' + face('#f6cfa0', 200) +
      '<path d="M100 165q30-75 100-75t100 75q-70-5-100-45-30 40-100 45Z" fill="#92400e"/><path d="M135 98 128 32l40 35 32-52 32 52 40-35-7 66Z" fill="#fbbf24" stroke="#b45309" stroke-width="5"/><circle cx="200" cy="72" r="10" fill="#38bdf8"/>'),
    robot: mascot('#cffafe', '<rect x="192" y="40" width="16" height="60" fill="#475569"/><circle cx="200" cy="40" r="22" fill="#ef4444"/><rect x="62" y="165" width="35" height="80" rx="14" fill="#f59e0b"/><rect x="303" y="165" width="35" height="80" rx="14" fill="#f59e0b"/><rect x="88" y="90" width="224" height="210" rx="55" fill="#94a3b8"/><rect x="115" y="125" width="170" height="135" rx="36" fill="#e0f2fe"/>' + eyes(175, 38) + smile(208) + '<rect x="125" y="315" width="150" height="85" rx="24" fill="#64748b"/>' + star(200, 357, 26, '#fde047')),
    unicorn: mascot('#e9d5ff', '<path d="M85 130q-55 90-20 230 60-20 75-100Z" fill="#f472b6"/><path d="M112 130 105 45l70 55ZM288 130l7-85-70 55Z" fill="#fff" stroke="#c084fc" stroke-width="6"/><ellipse cx="200" cy="225" rx="115" ry="125" fill="#fff"/><path d="M180 105 200 10l20 95Z" fill="#fbbf24" stroke="#d97706" stroke-width="4"/><ellipse cx="200" cy="305" rx="72" ry="46" fill="#fbcfe8"/>' + eyes(215, 55) + '<circle cx="175" cy="295" r="7" fill="#9d174d"/><circle cx="225" cy="295" r="7" fill="#9d174d"/>' + smile(312) + '<path d="M115 135q50-70 130-35-35 5-45 45-40-30-85-10Z" fill="#60a5fa"/>'),
    racer: mascot('#fef08a', '<path d="M0 300h400v100H0Z" fill="#475569"/><path d="M20 350h60m70 0h60m70 0h60" stroke="#fff" stroke-width="10"/><path d="M45 270q5-60 60-65l45-70h100l65 70q55 8 55 65v35H45Z" fill="#dc2626"/><path d="M165 155h75l45 52H130Z" fill="#bae6fd"/><circle cx="115" cy="305" r="45" fill="#111827"/><circle cx="115" cy="305" r="19" fill="#cbd5e1"/><circle cx="295" cy="305" r="45" fill="#111827"/><circle cx="295" cy="305" r="19" fill="#cbd5e1"/>' + star(207, 247, 27, '#fde047')),
    lion: mascot('#bbf7d0', '<circle cx="200" cy="200" r="170" fill="#c2410c"/><circle cx="95" cy="105" r="40" fill="#f59e0b"/><circle cx="305" cy="105" r="40" fill="#f59e0b"/><circle cx="200" cy="210" r="125" fill="#fbbf24"/><ellipse cx="200" cy="265" rx="70" ry="52" fill="#fef3c7"/>' + eyes(185, 48) + '<path d="M178 232h44l-22 25Z" fill="#7c2d12"/>' + smile(265))
  };

  const list = [
    ['hero', 'Sky Hero', 'සුපිරි වීරයා', '#1d4ed8', '#dc2626', '#e0f2fe', '#bfdbfe', corners('#f59e0b') + '<path d="M0 430h60v-60h50v90h55v-45h40v115H0ZM980 420h-70v-70h-55v110h-60v70h185Z" fill="#1d4ed8" opacity=".25"/>'],
    ['heroGirl', 'Star Girl', 'තරු වීරිය', '#7c3aed', '#db2777', '#fdf2f8', '#ddd6fe', corners('#db2777')],
    ['princess', 'Princess Castle', 'කුමාරිකාව', '#be185d', '#d97706', '#fdf2f8', '#f5d0fe', corners('#fbbf24') + '<path d="M780 530V420l20-30 20 30v40h40v-80l30-45 30 45v80h40v-40l20-30 0 140Z" fill="#c084fc" opacity=".45"/>'],
    ['robot', 'Robot Friend', 'රොබෝ මිතුරා', '#0e7490', '#f59e0b', '#ecfeff', '#cbd5e1', corners('#0891b2') + '<path d="M0 90h70l30-35h80M980 440h-80l-30 40h-90" fill="none" stroke="#0e7490" stroke-width="7" opacity=".4"/>'],
    ['unicorn', 'Unicorn Dream', 'යුනිකෝන්', '#7e22ce', '#ec4899', '#faf5ff', '#fbcfe8', corners('#a855f7') + '<g fill="none" stroke-width="16" opacity=".55"><path d="M0 150A150 150 0 0 0 150 0" stroke="#f472b6"/><path d="M0 130A130 130 0 0 0 130 0" stroke="#fbbf24"/><path d="M0 110A110 110 0 0 0 110 0" stroke="#38bdf8"/></g>'],
    ['racer', 'Speed Racer', 'රේසින් කාර්', '#b91c1c', '#ca8a04', '#fefce8', '#fed7aa', corners('#dc2626') + '<path d="M760 500h30v30h-30zm60 0h30v30h-30zm60 0h30v30h-30zm60 0h30v30h-30zM790 470h30v30h-30zm60 0h30v30h-30zm60 0h30v30h-30z" fill="#111827" opacity=".55"/>'],
    ['lion', 'Little Lion', 'සිංහ පැටියා', '#15803d', '#ea580c', '#f0fdf4', '#fef08a', corners('#ea580c') + '<path d="M0 470q60-60 120 0t120 0v60H0Z" fill="#22c55e" opacity=".45"/>']
  ];

  window.JMC_ASSET_URIS = window.JMC_ASSET_URIS || {};
  list.forEach(([id, nameEn, nameSi, primary, accent, c1, c2, deco]) => {
    const bgKey = `kids/${id}-bg`;
    const mascotKey = `kids/${id}-mascot`;
    window.JMC_ASSET_URIS[bgKey] = uri(bg(c1, c2, deco));
    window.JMC_ASSET_URIS[mascotKey] = uri(art[id]);
    JMC_THEMES.push({
      id: `kids-${id}`, nameEn, nameSi, bgImage: bgKey, mascot: mascotKey,
      primary, accent, textColor: '#0f172a', cardBg: '#ffffff', cardOpacity: 0.92,
      borderColor: primary, photoBorder: accent
    });
  });

  // Original animal stickers: a different one for every label on a sheet.
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const tri = (p, c) => `<path d="M${p}Z" fill="${c}"/>`;
  const both = (y, dx, r, c) => dot(200 - dx, y, r, c) + dot(200 + dx, y, r, c);
  const beak = tri('170 232h60l-30 40', '#f59e0b');
  const nose = '<ellipse cx="200" cy="238" rx="22" ry="16" fill="#1f2937"/>';
  const animals = [
    both(105, 110, 55, '#92400e') + both(105, 110, 28, '#fbcfe8') + dot(200, 220, 140, '#b45309') + dot(200, 265, 68, '#fde68a') + eyes(195, 55) + nose + smile(268),
    tri('75 150 90 40 175 100', '#f97316') + tri('325 150 310 40 225 100', '#f97316') + dot(200, 220, 138, '#fb923c') + eyes(200, 55) + tri('185 232h30l-15 18', '#be185d') + smile(262) + '<path d="M40 225l75 12M40 270l75-8M360 225l-75 12M360 270l-75-8" stroke="#7c2d12" stroke-width="6"/>',
    '<ellipse cx="140" cy="90" rx="38" ry="88" fill="#e5e7eb"/><ellipse cx="260" cy="90" rx="38" ry="88" fill="#e5e7eb"/><ellipse cx="140" cy="90" rx="18" ry="60" fill="#f9a8d4"/><ellipse cx="260" cy="90" rx="18" ry="60" fill="#f9a8d4"/>' + dot(200, 245, 128, '#f3f4f6') + eyes(225, 48) + cheeks(265) + tri('186 252h28l-14 16', '#db2777') + smile(276),
    both(100, 108, 52, '#111827') + dot(200, 222, 140, '#ffffff') + '<ellipse cx="142" cy="200" rx="40" ry="50" fill="#111827"/><ellipse cx="258" cy="200" rx="40" ry="50" fill="#111827"/>' + both(200, 58, 18, '#fff') + both(202, 56, 10, '#111827') + nose + smile(264),
    both(105, 80, 55, '#22c55e') + '<ellipse cx="200" cy="240" rx="155" ry="125" fill="#4ade80"/>' + both(105, 80, 34, '#fff') + both(108, 80, 16, '#111827') + cheeks(250) + '<path d="M110 260q90 80 180 0" fill="none" stroke="#14532d" stroke-width="10" stroke-linecap="round"/>',
    tri('70 180 75 45 180 110', '#7c3aed') + tri('330 180 325 45 220 110', '#7c3aed') + '<ellipse cx="200" cy="230" rx="135" ry="145" fill="#8b5cf6"/><ellipse cx="200" cy="310" rx="80" ry="65" fill="#ddd6fe"/>' + both(195, 55, 52, '#fff') + both(195, 55, 24, '#111827') + both(186, 48, 8, '#fff') + beak,
    tri('50 200 75 35 190 120', '#ea580c') + tri('350 200 325 35 210 120', '#ea580c') + tri('55 190 200 370 345 190 200 90', '#f97316') + tri('90 225 200 370 310 225 250 215 200 260 150 215', '#fff7ed') + eyes(200, 55) + dot(200, 325, 18, '#1f2937'),
    '<ellipse cx="200" cy="220" rx="135" ry="155" fill="#1e293b"/><path d="M200 140q-50-60-90 10t10 120q35 70 80 75 45-5 80-75t10-120-90-10Z" fill="#fff"/>' + eyes(200, 45) + beak + cheeks(255),
    both(205, 135, 50, '#92400e') + both(205, 135, 26, '#fcd9b6') + dot(200, 205, 135, '#a16207') + '<path d="M200 140q-45-45-85 0t10 90q-10 90 75 95 85-5 75-95 50-45 10-90t-85 0Z" fill="#fcd9b6"/>' + eyes(195, 40) + dot(188, 235, 6, '#7c2d12') + dot(212, 235, 6, '#7c2d12') + smile(258),
    '<ellipse cx="78" cy="200" rx="68" ry="105" fill="#64748b"/><ellipse cx="322" cy="200" rx="68" ry="105" fill="#64748b"/>' + dot(200, 185, 122, '#94a3b8') + '<path d="M170 240q0 130 75 130 40-5 32-42-42 20-47-20V240Z" fill="#94a3b8"/>' + eyes(180, 48) + cheeks(225)
  ];
  window.JMC_PACKS = {
    animals: animals.map((body, i) => {
      window.JMC_ASSET_URIS[`kids/animal-${i}`] = uri(svg(400, 400, body));
      return `kids/animal-${i}`;
    })
  };

  // Modern geometric frames. Stretched to the label so no edge is ever cropped.
  const sheet = (body) => svg(980, 530, '<rect width="980" height="530" fill="#fff"/>' + body).replace('<svg ', '<svg preserveAspectRatio="none" ');
  const rect = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const line = (inset, c, width, r = 0, extra = '') => `<rect x="${inset}" y="${inset}" width="${980 - inset * 2}" height="${530 - inset * 2}" rx="${r}" fill="none" stroke="${c}" stroke-width="${width}" ${extra}/>`;
  // Draws one corner's art in all four corners.
  const four = (body) => `${body}<g transform="translate(980 0) scale(-1 1)">${body}</g><g transform="translate(0 530) scale(1 -1)">${body}</g><g transform="translate(980 530) scale(-1 -1)">${body}</g>`;
  const frames = [
    ['corners', 'Corner Triangles', 'කොන් ත්‍රිකෝණ', '#0f172a', '#f59e0b', line(20, '#0f172a', 6) + four(tri('0 0H120L0 120', '#0f172a') + tri('0 0H70L0 70', '#f59e0b'))],
    ['double', 'Double Line', 'ද්විත්ව රේඛා', '#1e3a8a', '#0ea5e9', line(14, '#1e3a8a', 10) + line(30, '#0ea5e9', 3) + four(rect(0, 0, 48, 48, '#1e3a8a') + rect(14, 14, 20, 20, '#fff'))],
    ['memphis', 'Memphis Pop', 'පාට හැඩතල', '#7c3aed', '#ec4899', line(22, '#111827', 4, 18) + tri('0 0H150L0 90', '#22d3ee') + tri('980 530H830L980 440', '#f472b6') + dot(940, 40, 34, '#facc15') + dot(40, 490, 34, '#a78bfa') + '<path d="M760 22l25 18 25-18 25 18 25-18 25 18M95 508l25-18 25 18 25-18 25 18 25-18" fill="none" stroke="#111827" stroke-width="6"/>'],
    ['hexa', 'Hexagons', 'ෂඩාස්‍ර', '#0f766e', '#14b8a6', line(18, '#0f766e', 5, 10) + four([[30, 28, '#0f766e'], [74, 28, '#5eead4'], [52, 64, '#14b8a6']].map(([x, y, c]) => tri(`${x - 22} ${y - 12}L${x} ${y - 25}L${x + 22} ${y - 12}V${y + 13}L${x} ${y + 25}L${x - 22} ${y + 13}`, c)).join(''))],
    ['stripes', 'Side Stripes', 'පැති තීරු', '#be123c', '#fb7185', rect(0, 0, 18, 530, '#be123c') + rect(24, 0, 8, 530, '#fb7185') + rect(962, 0, 18, 530, '#be123c') + rect(948, 0, 8, 530, '#fb7185') + rect(0, 0, 980, 10, '#be123c') + rect(0, 520, 980, 10, '#be123c')],
    ['arcs', 'Soft Arcs', 'වක්‍ර රටා', '#c2410c', '#fdba74', line(18, '#c2410c', 4, 26) + four('<path d="M0 0H105A105 105 0 0 1 0 105Z" fill="#fed7aa"/><path d="M0 0H68A68 68 0 0 1 0 68Z" fill="#fb923c"/><path d="M0 0H34A34 34 0 0 1 0 34Z" fill="#c2410c"/>')],
    ['bold', 'Bold Block', 'තද රාමුව', '#111827', '#22c55e', rect(0, 0, 980, 530, '#111827') + rect(24, 24, 932, 482, '#fff', 26) + four(tri('24 24H110L24 110', '#22c55e'))],
    ['dash', 'Stitch Frame', 'මැහුම් ඉරි', '#4338ca', '#818cf8', rect(0, 0, 980, 530, '#c7d2fe') + rect(20, 20, 940, 490, '#fff', 22) + line(34, '#4338ca', 4, 16, 'stroke-dasharray="18 12"')]
  ];
  // Plain line frames. Each line is [inset, thickness, style], in % of label height.
  const plain = [
    ['single', 'Single Line', 'තනි රේඛාව', [[4, 1.2, 'solid']]],
    ['thick', 'Thick Line', 'ඝන රේඛාව', [[4, 3, 'solid']]],
    ['twin', 'Twin Lines', 'සමාන්තර රේඛා 2', [[3.5, 1.1, 'solid'], [6.5, 1.1, 'solid']]],
    ['thickthin', 'Thick + Thin', 'ඝන + සිහින්', [[3, 2.6, 'solid'], [7.4, 0.6, 'solid']]],
    ['thinthick', 'Thin + Thick', 'සිහින් + ඝන', [[3, 0.6, 'solid'], [5.2, 2.4, 'solid']]],
    ['triple', 'Triple Lines', 'රේඛා 3', [[3, 0.7, 'solid'], [5.2, 0.7, 'solid'], [7.4, 0.7, 'solid']]],
    ['dashed', 'Dashed', 'කඩ ඉරි', [[4, 1.2, 'dashed']]],
    ['dotted', 'Line + Dots', 'රේඛාව + තිත්', [[3.5, 1.3, 'solid'], [7, 1, 'dotted']]]
  ];
  plain.forEach(([id, nameEn, nameSi, lines]) => {
    JMC_THEMES.push({
      id: `frame-line-${id}`, nameEn, nameSi, bgImage: '', bgSolid: '#ffffff', lines,
      primary: '#111827', accent: '#374151', textColor: '#0f172a', cardBg: '#ffffff', cardOpacity: 0,
      borderColor: '#111827', photoBorder: '#111827'
    });
  });

  frames.forEach(([id, nameEn, nameSi, primary, accent, body]) => {
    const key = `frames/${id}`;
    window.JMC_ASSET_URIS[key] = uri(sheet(body));
    JMC_THEMES.push({
      id: `frame-${id}`, nameEn, nameSi, bgImage: key, stretch: true,
      primary, accent, textColor: '#0f172a', cardBg: '#ffffff', cardOpacity: 0,
      borderColor: primary, photoBorder: accent
    });
  });
})();
