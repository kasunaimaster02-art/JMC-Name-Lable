/* Shows ordinary (Unicode) Sinhala in FM-style fonts such as the 4u family.
   The font file stays on this device; it is never uploaded anywhere. */
(function () {
  const VOWELS = { 'අ': 'w', 'ආ': 'wd', 'ඇ': 'we', 'ඈ': 'wE', 'ඉ': 'b', 'ඊ': 'B', 'උ': 'W', 'ඌ': 'W!', 'ඍ': 'R', 'ඎ': 'RD',
    'එ': 't', 'ඒ': 'ta', 'ඓ': 'ft', 'ඔ': 'T', 'ඕ': '´', 'ඖ': 'T!' };
  const CONS = { 'ක': 'l', 'ඛ': 'L', 'ග': '.', 'ඝ': '>', 'ඞ': 'X', 'ඟ': 'Õ', 'ච': 'p', 'ඡ': 'P', 'ජ': 'c', 'ඣ': '®', 'ඤ': '[', 'ඥ': '{',
    'ට': 'g', 'ඨ': 'G', 'ඩ': 'v', 'ඪ': 'V', 'ණ': 'K', 'ඬ': '~', 'ත': ';', 'ථ': ':', 'ද': 'o', 'ධ': 'O', 'න': 'k', 'ඳ': '|',
    'ප': 'm', 'ඵ': 'M', 'බ': 'n', 'භ': 'N', 'ම': 'u', 'ඹ': 'U', 'ය': 'h', 'ර': 'r', 'ල': ',', 'ව': 'j', 'ශ': 'Y', 'ෂ': 'I',
    'ස': 'i', 'හ': 'y', 'ළ': '<', 'ෆ': '*' };
  // Letters whose hal, is-pilla and dig is-pilla forms are single glyphs.
  const HAL = { 'ර': '¾', 'ඛ': 'Ä', 'ච': 'É', 'ජ': 'Ê', 'ඡ': 'þ', 'ට': 'Ü', 'ඩ': 'â', 'ධ': 'è', 'බ': 'í', 'ම': 'ï', 'ව': 'õ', 'ඹ': 'ò', 'ඬ': 'å' };
  const I = { 'ර': 'ß', 'ණ': '‚', 'ඣ': '¯', 'ඛ': 'Å', 'ච': 'Ñ', 'ජ': 'ð', 'ඡ': 'ý', 'ට': 'á', 'ඨ': 'À', 'ඩ': 'ä', 'ඪ': 'Î', 'ථ': 'Ó', 'ද': 'È', 'ධ': 'ê', 'ඵ': 'Ý',
    'බ': 'ì', 'ම': 'ñ', 'ව': 'ú', 'ඹ': 'ô', 'ඳ': '¢', 'ඬ': 'ç' };
  const II = { 'ර': 'Í', 'ණ': 'Œ', 'ඣ': '°', 'ඛ': 'Ç', 'ච': 'Ö', 'ජ': 'Ô', 'ට': 'à', 'ඨ': 'Á', 'ඩ': 'ã', 'ඪ': 'Ð', 'ථ': 'Ò', 'ද': '§', 'ධ': 'ë', 'ඵ': 'Ú',
    'බ': 'î', 'ම': 'ó', 'ව': 'ù', 'ඹ': 'ö', 'ඳ': '£', 'ඬ': 'é' };
  const LOW_U = 'කගඟතභශ'; // these take the small pa-pilla
  const SPECIAL = {
    'ර': { 'ු': 're', 'ූ': 'rE', 'ැ': '/', 'ෑ': '?' },
    'ද': { 'ු': 'ÿ', 'ූ': '¥', 'ැ': '±' },
    'ල': { 'ු': '¨', 'ූ': 'Æ' },
    'ළ': { 'ු': '¿' },
    'ඳ': { 'ු': '÷', 'ූ': 'ª', 'ැ': 'ƒ' },
    'ඤ': { 'ු': 'û', 'ූ': 'ü' }
  };
  const SIGNS = { 'ා': 'd', 'ැ': 'e', 'ෑ': 'E', 'ි': 's', 'ී': 'S', 'ු': 'q', 'ූ': 'Q', 'ෘ': 'D', 'ෲ': 'DD', 'ෟ': '!' };
  const HALANT = '්';
  const ZWJ = '‍';

  function convert(text, fix) {
    const s = String(text).normalize('NFC');
    let out = '';
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (VOWELS[c]) { out += VOWELS[c]; i++; }
      else if (CONS[c]) {
        i++;
        let base = CONS[c];
        let letter = c;
        let joined = '';
        if (c === 'ක' && s[i] === HALANT && s[i + 1] === ZWJ && s[i + 2] === 'ෂ') { base = 'Ë'; letter = ''; i += 3; }
        while (s[i] === HALANT && s[i + 1] === ZWJ && (s[i + 2] === 'ර' || s[i + 2] === 'ය')) {
          if (s[i + 2] === 'ර') {
            if (letter === 'ද') base = 'ø'; else joined += '%';
          } else joined += 'H';
          letter = '';
          i += 3;
        }
        // ශ්‍රී has a glyph of its own.
        if (c === 'ශ' && joined === '%' && s[i] === 'ී') { out += '›'; i++; continue; }
        const v = s[i];
        let pre = '';
        let body = base;
        let post = '';
        const hal = () => { if (HAL[letter]) body = HAL[letter]; else post = 'a'; };
        if (v === HALANT) { hal(); i++; }
        else if (v === 'ෙ') { pre = 'f'; i++; }
        else if (v === 'ේ') { pre = 'f'; hal(); i++; }
        else if (v === 'ෛ') { pre = 'ff'; i++; }
        else if (v === 'ො') { pre = 'f'; post = 'd'; i++; }
        else if (v === 'ෝ') { pre = 'f'; post = 'da'; i++; }
        else if (v === 'ෞ') { pre = 'f'; post = '!'; i++; }
        else if (SPECIAL[letter] && SPECIAL[letter][v]) { body = SPECIAL[letter][v]; i++; }
        else if (v === 'ි' && I[letter]) { body = I[letter]; i++; }
        else if (v === 'ී' && II[letter]) { body = II[letter]; i++; }
        else if ((v === 'ු' || v === 'ූ') && letter && LOW_U.includes(letter)) { post = v === 'ු' ? '=' : '+'; i++; }
        else if (SIGNS[v]) { post = SIGNS[v]; i++; }
        out += pre + body + joined + post;
      } else if (c === 'ං') { out += 'x'; i++; }
      else if (c === 'ඃ') { out += '#'; i++; }
      else if (c === ZWJ) { i++; }
      else { out += SIGNS[c] || c; i++; }
    }
    return fix ? Array.from(out, (ch) => fix[ch] || ch).join('') : out;
  }

  // Sinhala stretches get the legacy font; English and numbers keep theirs.
  const RUN = /([඀-෿](?:[඀-෿‍]|[ ](?=[඀-෿]))*)/;
  const runs = (text) => String(text).split(RUN).map((part, i) => ({ part, sinhala: i % 2 === 1 })).filter((r) => r.part);

  const fixFor = (family) => (fonts.get(family) || {}).fix;

  function inMarkup(html, family) {
    const holder = document.createElement('template');
    holder.innerHTML = html;
    const walker = document.createTreeWalker(holder.content, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) if (/[඀-෿]/.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      node.replaceWith(...runs(node.nodeValue).map((r) => {
        if (!r.sinhala) return document.createTextNode(r.part);
        const span = document.createElement('span');
        span.className = 'legacy-text';
        span.style.fontFamily = `'${family}'`;
        span.textContent = convert(r.part, fixFor(family));
        return span;
      }));
    });
    return holder.innerHTML;
  }

  // Make a canvas context measure and draw mixed text the same way. Returns an undo function.
  function onCanvas(ctx, family) {
    const { fillText, strokeText, measureText } = ctx;
    const each = (text, draw) => {
      const font = ctx.font;
      let width = 0;
      runs(text).forEach((r) => {
        const shown = r.sinhala ? convert(r.part, fixFor(family)) : r.part;
        ctx.font = r.sinhala ? font.replace(/^.*?([\d.]+px).*$/, `$1 '${family}'`) : font;
        const w = measureText.call(ctx, shown).width;
        if (draw) draw(shown, width);
        width += w;
        ctx.font = font;
      });
      return width;
    };
    const paint = (method) => (text, x, y) => {
      const align = ctx.textAlign;
      const total = each(text);
      const start = align === 'center' ? x - total / 2 : align === 'right' || align === 'end' ? x - total : x;
      ctx.textAlign = 'left';
      each(text, (shown, at) => method.call(ctx, shown, start + at, y));
      ctx.textAlign = align;
    };
    ctx.measureText = (text) => ({ width: each(text) });
    ctx.fillText = paint(fillText);
    ctx.strokeText = paint(strokeText);
    return () => Object.assign(ctx, { fillText, strokeText, measureText });
  }

  // ---------- Fonts the person added, kept in this browser ----------
  const fonts = new Map(); // family -> name shown in the list
  const open = () => new Promise((resolve, reject) => {
    const req = indexedDB.open('jmc-fonts', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('fonts', { keyPath: 'family' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  async function store(mode, run) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('fonts', mode);
      const req = run(tx.objectStore('fonts'));
      tx.oncomplete = () => { db.close(); resolve(req.result); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }

  async function register(item) {
    const face = new FontFace(item.family, item.data);
    await face.load();
    document.fonts.add(face);
    // A font with its own Sinhala letters is Unicode and needs no converting.
    const ctx = document.createElement('canvas').getContext('2d');
    const width = (fallback) => { ctx.font = `100px '${item.family}', ${fallback}`; return ctx.measureText('අආකමලවශ්‍රී').width; };
    const probe = document.createElement('canvas').getContext('2d');
    probe.font = `100px '${item.family}'`;
    const latin = probe.measureText('wdukA;').width;
    probe.font = '100px serif';
    const unicode = width('serif') === width('monospace') && latin === probe.measureText('wdukA;').width;
    fonts.set(item.family, { name: item.name, unicode, fix: item.fix });
  }

  // Fonts that come with the app, so every device has them without adding a file.
  const built = (id, name, fix) => ({ family: `jmc-${id}`, name, data: `url(${id}.ttf?v=36)`, fix });
  // "fix": letters a font keeps somewhere else, or does not have (then they are built from parts).
  const BUILT_IN = [
    built('4u-amantha', '4u Amantha'),
    built('priyangani', 'Priyangani'),
    built('amarabandu', 'Amarabandu'),
    built('parasathu', 'AM Parasathu', { '‚': 'Ks', 'Œ': 'KS', '›': '•', 'Ë': 'Ì', '~': 'Ë', 'û': '™', 'ü': '[Q' }),
    built('apura', 'Apex A.Pura', { 'Œ': 'KS', 'ƒ': '|e' }),
    built('upeksha', 'Upeksha')
  ];

  window.JMC_LEGACY = {
    convert,
    inMarkup,
    onCanvas,
    fonts,
    builtIn: (family) => BUILT_IN.some((f) => f.family === family),
    async load() {
      for (const item of BUILT_IN) await register(item).catch(() => {});
      try {
        const items = await store('readonly', (s) => s.getAll());
        for (const item of items) if (!this.builtIn(item.family)) await register(item).catch(() => {});
      } catch (err) { /* private window: no stored fonts */ }
    },
    async add(file) {
      const name = file.name.replace(/\.(ttf|otf|woff2?)$/i, '').replace(/[-_ ]*(sinhala[-_ ]*font|by[-_ ]).*$/i, '').replace(/[-_]+/g, ' ').trim() || 'My font';
      const family = `jmc-${name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
      const item = { family, name, data: await file.arrayBuffer() };
      await register(item);
      try { await store('readwrite', (s) => s.put(item)); } catch (err) { /* works until the app is closed */ }
      return family;
    },
    async remove(family) {
      fonts.delete(family);
      try { await store('readwrite', (s) => s.delete(family)); } catch (err) { /* nothing stored */ }
    }
  };
})();
