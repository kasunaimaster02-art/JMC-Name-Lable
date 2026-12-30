// Modern geometric frame themes (original artwork).
(function () {
  const uri = (s) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  const svg = (w, h, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" ${extra}>${body}</svg>`;
  const dot = (x, y, r, c, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  const path = (d, c, extra = '') => `<path d="${d}" fill="${c}" ${extra}/>`;
  const stroke = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const star = (x, y, r, c) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0-10 2.9-3.1 10-3.1 4.3 1.5 6.2 8.5 0 4.4-6.2 8.5-4.3 1.5-10-3.1-2.9-3.1Z" fill="${c}"/>`;
  window.JMC_ASSET_URIS = window.JMC_ASSET_URIS || {};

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
