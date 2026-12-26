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
})();
