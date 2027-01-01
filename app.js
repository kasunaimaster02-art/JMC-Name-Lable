/* =====================================================================
   JMC Book Label Studio — Interactive Editor & 300-DPI Export Engine
   ===================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'jmc_book_label_state_v2';
  const PRESETS_KEY = 'jmc_book_label_presets_v1';
  const CURRENT_YEAR = String(new Date().getFullYear());

  // ==================== BILINGUAL UI DICTIONARY ====================
  const I18N = {
    si: {
      viewSheet: 'A4 කොළය',
      viewSingle: 'තනි ලේබලය',
      btnPng: 'PNG',
      btnPdf: 'PDF',
      btnPrint: 'Print A4',
      tabDetails: 'විස්තර',
      tabImages: 'පින්තූර',
      tabDesign: 'විලාසය',
      tabSheet: 'මුද්‍රණය',
      secHeader: 'අමතර ශීර්ෂ තීරුව (Optional)',
      lblHeaderTitle: 'මාතෘකාව / පාසල් නම',
      lblYearBadge: 'වර්ෂය / ලාංඡනය',
      lblShowHeader: 'ඉහළ ශීර්ෂ තීරුව පෙන්වන්න',
      optShow: 'පෙන්වන්න',
      secStudent: 'ශිෂ්‍ය තොරතුරු',
      fldName: 'නම',
      fldSchool: 'පාසල',
      fldGrade: 'ශ්‍රේණිය',
      fldYear: 'වර්ෂය',
      fldSubject: 'විෂය',
      fldRoll: 'ඇතුළත් අංකය',
      fldPhone: 'දුරකථන',
      fldTeacher: 'ගුරුතුමා / ගුරුතුමිය',
      lblBlankLines: 'හිස් තැන් වල ලියන්න ඉරි තබන්න',
      secBatchSubjects: 'විවිධ විෂයන් ලේබල්',
      lblBatchMode: 'එක A4 කොළයට විෂයන් වෙනස් කරන්න',
      hintBatchSubjects: 'පේළියකට එක විෂය බැගින් ලියන්න. පේළි ගණන අඩු නම් නැවත පුරවයි.',
      btnClear: 'හිස් කරන්න',
      secFieldConfig: 'පෙන්වන තොරතුරු හා නම්',
      btnAutoLang: 'ස්වයංක්‍රීය',
      secStudentPhoto: 'ශිෂ්‍ය ඡායාරූපය',
      lblShowPhoto: 'පින්තූරය පෙන්වන්න',
      dropPhotoTitle: 'ඡායාරූපය මෙතැනට දමන්න හෝ තෝරන්න',
      lblActiveImg: 'සක්‍රිය පින්තූරය',
      btnSample: 'නියැදි',
      btnRemove: 'ඉවත්',
      lblPhotoShape: 'රාමුවේ හැඩය',
      shapeCircle: 'රවුම් (Circle)',
      shapeRounded: 'වටකුරු කොටු (Rounded)',
      shapeOval: 'ඕවලාකාර (Oval)',
      shapeArch: 'ආරුක්කු (Arch)',
      shapeSquare: 'චතුරස්‍ර (Square)',
      lblPhotoSize: 'රාමුවේ ප්‍රමාණය',
      lblPhotoZoom: 'ඡායාරූප Zoom',
      lblPhotoX: 'වම / දකුණ',
      lblPhotoY: 'ඉහළ / පහළ',
      lblBorderColor: 'මායිම් වර්ණය',
      lblBorderWidth: 'මායිම් ඝනකම',
      secCrest: 'පාසල් ලාංඡනය / Sticker',
      lblShowCrest: 'ලාංඡනය පෙන්වන්න',
      dropCrestTitle: 'ලෝගෝ / Crest Upload කරන්න',
      secCustomBg: 'පසුබිම් පින්තූරය (මුළු ලේබලයම)',
      dropBgTitle: 'ඔබේ කාටූන් / පසුබිම් පින්තූරය Upload කරන්න',
      lblBgOverlay: 'පසුබිම් සුදු ආවරණය',
      lblCardOpacity: 'අකුරු පෙට්ටියේ පසුබිම',
      secThemes: 'සූදානම් තේමාවන් (Themes)',
      secLayout: 'ලේබල් සැකැස්ම (Layout)',
      layLeft: 'පින්තූරය වම',
      layRight: 'පින්තූරය දකුණ',
      layTop: 'පින්තූරය උඩ',
      layCard: 'මැද කාඩ් (No Photo)',
      secColors: 'වර්ණ (Colors)',
      clrPrimary: 'ප්‍රධාන වර්ණය (Banner)',
      clrAccent: 'විශේෂ වර්ණය (Year Pill)',
      clrText: 'අකුරු වර්ණය',
      clrCardBg: 'පෙළ පසුබිම් වර්ණය',
      clrBorder: 'ලේබල් මායිම් වර්ණය',
      secTypography: 'අකුරු සහ මායිම්',
      lblFont: 'අකුරු වර්ගය (Font)',
      lblFontScale: 'අකුරු ප්‍රමාණය',
      lblLineStyle: 'ඉරි විලාසය',
      lineDotted: 'තිත් ඉරි',
      lineSolid: 'තනි ඉරි',
      lineNone: 'ඉරි නැත',
      lblAlign: 'පෙළ පිහිටුම',
      alignLeft: 'වම්පස',
      alignCenter: 'මැද', alignRight: 'දකුණුපස',
      lblBorderStyle: 'මායිම් විලාසය',
      bdrSolid: 'තනි රේඛා',
      bdrDashed: 'කඩ ඉරි',
      bdrDouble: 'ද්විත්ව රේඛා',
      bdrNone: 'නැත',
      lblBorderThick: 'ඝනකම',
      lblRadius: 'කොන් වටකුරු බව (Radius)',
      secGrid: 'A4 කොළයේ සැකැස්ම',
      lblOrientation: 'කොළයේ දිශාව',
      oriPortrait: 'Portrait (සිරස් 210 × 297 mm)',
      oriLandscape: 'Landscape (තිරස් 297 × 210 mm)',
      lblGridPreset: 'ලේබල් ගණන (A4 එකකට)',
      lblCols: 'තීරු (Columns)',
      lblRows: 'පේළි (Rows)',
      lblMargin: 'පිටුවේ මායිම (mm)',
      lblGap: 'ලේබල් අතර පරතරය (mm)',
      lblSingleSize: 'එක ලේබලයක ප්‍රමාණය',
      lblCutMarks: 'කැපුම් ඉරි (Cut Marks) පෙන්වන්න',
      btnSinglePng: 'තනි ලේබලය PNG ලෙස බාගන්න',
      secSaved: 'සුරැකි නිර්මාණ (Saved Presets)',
      btnSavePreset: 'නිර්මාණය සුරකින්න',
      btnExportJson: 'JSON Backup',
      btnImportJson: 'Import',
      secReset: 'සැකසුම් නැවත සකසන්න',
      btnResetAll: 'මුල් තත්ත්වයට පත් කරන්න',
      btnFit: 'Fit',
      toastSaved: 'නිර්මාණය සුරකින ලදී!',
      toastLoaded: 'නිර්මාණය විවෘත කළා!',
      toastDeleted: 'සුරැකි නිර්මාණය ඉවත් කළා',
      toastExportedPng: 'High-Res PNG බාගත වුණා!',
      toastExportedPdf: 'Print-Ready A4 PDF බාගත වුණා!',
      toastExportError: 'Export කිරීමේදී ගැටලුවක් ඇති වුණා. Print A4 භාවිතා කරන්න.',
      toastReset: 'මුල් සැකසුම් වලට මාරු කළා',
      toastNoPresets: 'තවම සුරැකි නිර්මාණ නැත',
      toastStorageFull: 'පින්තූරය විශාල නිසා browser මතකයේ සුරැකිය නොහැක (මුද්‍රණය/Export කළ හැක).'
    },
    en: {
      viewSheet: 'A4 Sheet',
      viewSingle: 'Single Label',
      btnPng: 'PNG',
      btnPdf: 'PDF',
      btnPrint: 'Print A4',
      tabDetails: 'Details',
      tabImages: 'Images',
      tabDesign: 'Design',
      tabSheet: 'Print',
      secHeader: 'Optional Top Banner',
      lblHeaderTitle: 'Title / School Heading',
      lblYearBadge: 'Year / Badge',
      lblShowHeader: 'Show Top Banner',
      optShow: 'Visible',
      secStudent: 'Student Details',
      fldName: 'Name',
      fldSchool: 'School',
      fldGrade: 'Grade',
      fldYear: 'Year',
      fldSubject: 'Subject',
      fldRoll: 'Index / Roll No',
      fldPhone: 'Contact No',
      fldTeacher: 'Teacher',
      lblBlankLines: 'Show writable lines when blank',
      secBatchSubjects: 'Multi-Subject Batch',
      lblBatchMode: 'Different subject per label on A4',
      hintBatchSubjects: 'Enter one subject per line. Extra labels repeat from the top.',
      btnClear: 'Clear',
      secFieldConfig: 'Visible Fields & Labels',
      btnAutoLang: 'Auto',
      secStudentPhoto: 'Student Photo',
      lblShowPhoto: 'Show Photo',
      dropPhotoTitle: 'Drop photo here or click to browse',
      lblActiveImg: 'Active image',
      btnSample: 'Sample',
      btnRemove: 'Remove',
      lblPhotoShape: 'Frame Shape',
      shapeCircle: 'Circle',
      shapeRounded: 'Rounded Square',
      shapeOval: 'Oval',
      shapeArch: 'Arch',
      shapeSquare: 'Square',
      lblPhotoSize: 'Frame Size',
      lblPhotoZoom: 'Photo Zoom',
      lblPhotoX: 'Left / Right',
      lblPhotoY: 'Up / Down',
      lblBorderColor: 'Border Color',
      lblBorderWidth: 'Border Width',
      secCrest: 'School Crest / Sticker',
      lblShowCrest: 'Show Crest / Logo',
      dropCrestTitle: 'Upload School Crest / Logo',
      secCustomBg: 'Custom Background Image',
      dropBgTitle: 'Upload your cartoon or theme image',
      lblBgOverlay: 'Background White Wash',
      lblCardOpacity: 'Text Box Opacity',
      secThemes: 'Ready-Made Themes',
      secLayout: 'Label Layout',
      layLeft: 'Photo Left',
      layRight: 'Photo Right',
      layTop: 'Photo Top',
      layCard: 'Center Card (No Photo)',
      secColors: 'Colors',
      clrPrimary: 'Primary (Banner)',
      clrAccent: 'Accent (Year Pill)',
      clrText: 'Text Color',
      clrCardBg: 'Text Box Fill',
      clrBorder: 'Label Border',
      secTypography: 'Typography & Border',
      lblFont: 'Font Family',
      lblFontScale: 'Font Size',
      lblLineStyle: 'Field Line Style',
      lineDotted: 'Dotted',
      lineSolid: 'Solid',
      lineNone: 'None',
      lblAlign: 'Text Alignment',
      alignLeft: 'Left',
      alignCenter: 'Center', alignRight: 'Right',
      lblBorderStyle: 'Border Style',
      bdrSolid: 'Solid',
      bdrDashed: 'Dashed',
      bdrDouble: 'Double',
      bdrNone: 'None',
      lblBorderThick: 'Thickness',
      lblRadius: 'Corner Radius',
      secGrid: 'A4 Sheet Layout',
      lblOrientation: 'Page Orientation',
      oriPortrait: 'Portrait (210 × 297 mm)',
      oriLandscape: 'Landscape (297 × 210 mm)',
      lblGridPreset: 'Labels per A4 Sheet',
      lblCols: 'Columns',
      lblRows: 'Rows',
      lblMargin: 'Page Margin (mm)',
      lblGap: 'Gap Between Labels (mm)',
      lblSingleSize: 'Single Label Size',
      lblCutMarks: 'Show dashed cut marks',
      btnSinglePng: 'Download Single Label PNG',
      secSaved: 'Saved Presets',
      btnSavePreset: 'Save Design',
      btnExportJson: 'JSON Backup',
      btnImportJson: 'Import',
      secReset: 'Reset Studio',
      btnResetAll: 'Reset to Defaults',
      btnFit: 'Fit',
      toastSaved: 'Design saved!',
      toastLoaded: 'Design loaded!',
      toastDeleted: 'Preset removed',
      toastExportedPng: 'High-Res PNG downloaded!',
      toastExportedPdf: 'Print-Ready A4 PDF downloaded!',
      toastExportError: 'Export failed. Please use Print A4.',
      toastReset: 'Reset to defaults',
      toastNoPresets: 'No saved presets yet',
      toastStorageFull: 'Image is too large for browser storage (still exports & prints fine).'
    }
  };

  function createDefaultState() {
    const theme = JMC_THEMES[0];
    return {
      lang: 'si',
      viewMode: 'sheet',
      zoom: 0.72,
      // Header (off by default for a clean photo-first label)
      showHeader: false,
      headerTitle: 'පොත් ලේබලය',
      yearBadge: CURRENT_YEAR,
      // Fields
      fieldsData: {
        name: 'කවිඳු සංකල්ප',
        school: 'මධ්‍ය මහා විද්‍යාලය',
        grade: '5 - A',
        year: CURRENT_YEAR,
        subject: 'ගණිතය',
        nameEn: '',
        schoolEn: '',
        roll: '',
        teacher: '',
        phone: ''
      },
      showEmptyFields: true,
      fieldsConfig: JMC_FIELD_DEFAULTS.map((f) => ({
        key: f.key,
        label: f.labelSi,
        visible: f.visible
      })),
      // Batch Subjects
      batchMode: false,
      batchSubjects: JMC_SUBJECT_PRESETS.si.slice(0, 10).join('\n'),
      // Images
      showPhoto: true,
      photoSrc: 'assets/sample-student.svg',
      photoName: 'Sample Student',
      photoShape: 'circle',
      photoSize: 66,
      photoZoom: 100,
      photoX: 0,
      photoY: 0,
      photoBorderColor: theme.photoBorder,
      photoBorderWidth: 4,
      showCrest: true,
      crestSrc: 'assets/sample-crest.svg',
      crestName: 'Sample Crest',
      customBgSrc: '',
      customBgName: '',
      bgTint: 0,
      // Theme & Style
      themeId: theme.id,
      layout: 'left',
      primaryColor: theme.primary,
      accentColor: theme.accent,
      textColor: theme.textColor,
      ink: {}, // the person's own letter colours; empty follows the theme
      cardBg: theme.cardBg,
      cardOpacity: Math.round(theme.cardOpacity * 100),
      borderColor: theme.borderColor,
      borderStyle: 'solid',
      borderWidth: 2,
      radius: 10,
      fontId: 'Noto Sans Sinhala',
      fontScale: 100,
      art: { src: '', name: '', size: 70, x: 80, y: 60, opacity: 100, line: 3, lineColor: '#1e293b', cut: 0 },
      text: { x: 0, y: 0, w: 100 },
      bg: { zoom: 100, x: 50, y: 50 },
      pack: [],
      frameColors: [],
      frameW: 100,
      frameH: 100,
      labelWcm: 9,
      labelHcm: 5,
      labelCount: 0,
      artAdj: {},
      labelEdits: {},
      showFieldNames: false,
      enFontId: 'times',
      boldText: true,
      sizes: { title: 100, name: 100, school: 100, grade: 100, subject: 100, other: 100 },
      lineStyle: 'dotted',
      align: 'left',
      // Sheet
      orientation: 'portrait',
      gridPreset: '2x5',
      cols: 2,
      rows: 5,
      marginMm: 6,
      gapMm: 3.5,
      cutMarks: true
    };
  }

  // Designs saved earlier still hold the old wording.
  function updateWording(s) {
    const fix = (text) => String(text || '')
      .replace('ශ්‍රේණිය / පන්තිය', 'ශ්‍රේණිය')
      .replace('Grade / Class', 'Grade')
      .replace(/^ඉංග්‍රීසි$/gm, 'English');
    s.fieldsConfig = s.fieldsConfig.map((f) => ({ ...f, label: fix(f.label) }));
    s.fieldsData = { ...s.fieldsData, subject: fix(s.fieldsData.subject) };
    s.batchSubjects = fix(s.batchSubjects);
    // A photo saved in the old framed slot moves to the free, unframed layer.
    if (String(s.photoSrc).startsWith('data:') && !(s.art && s.art.src)) {
      s.art = { ...createDefaultState().art, ...s.art, src: s.photoSrc, name: s.photoName, before: { cardOpacity: s.cardOpacity, showPhoto: true } };
      Object.assign(s, { photoSrc: 'assets/sample-student.svg', photoName: 'Sample Student', showPhoto: false, cardOpacity: 0 });
    }
    return s;
  }

  // v46: the quick photo card was removed; clear a photo added through it once,
  // before updateWording can move it into the free art layer.
  let state = loadState();
  try {
    if (!localStorage.getItem('jmc_v46_photo_removed')) {
      if (String(state.photoSrc).startsWith('data:')) {
        Object.assign(state, { photoSrc: 'assets/sample-student.svg', photoName: 'Sample Student', showPhoto: false });
      }
      if (state.art && String(state.art.src).startsWith('data:')) {
        state.art = { ...state.art, src: '', name: '' };
      }
      localStorage.setItem('jmc_v46_photo_removed', '1');
    }
  } catch {}
  state = updateWording(state);
  const imageCache = new Map();

  // ==================== UTILITIES ====================
  // Lines on the label: name, subject, grade, school. Older saved work is put in the same order.
  function orderFields(list) {
    const rank = (f) => JMC_FIELD_DEFAULTS.findIndex((d) => d.key === f.key);
    return [...list].sort((a, b) => rank(a) - rank(b));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        ...base,
        ...parsed,
        fieldsData: { ...base.fieldsData, ...(parsed.fieldsData || {}) },
        art: { ...base.art, ...(parsed.art || {}) },
        fieldsConfig: Array.isArray(parsed.fieldsConfig) && parsed.fieldsConfig.length
          ? orderFields(parsed.fieldsConfig)
          : base.fieldsConfig
      };
    } catch {
      return createDefaultState();
    }
  }

  let saveTimer = null;
  function persistState() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      remember();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        showToast(t('toastStorageFull'));
      }
    }, 250);
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function getActiveTheme() {
    return JMC_THEMES.find((x) => x.id === state.themeId) || JMC_THEMES[0];
  }

  const blobUrls = new Map();
  function toShortUrl(src) {
    if (!src.startsWith('data:')) return src;
    if (!blobUrls.has(src)) {
      const comma = src.indexOf(',');
      const meta = src.slice(5, comma);
      const data = src.slice(comma + 1);
      const body = meta.endsWith(';base64')
        ? Uint8Array.from(atob(data), (ch) => ch.charCodeAt(0))
        : decodeURIComponent(data);
      blobUrls.set(src, URL.createObjectURL(new Blob([body], { type: meta.split(';')[0] })));
    }
    return blobUrls.get(src);
  }

  function resolveAsset(src) {
    if (!src) return '';
    if (window.JMC_ASSET_URIS && window.JMC_ASSET_URIS[src]) {
      return toShortUrl(window.JMC_ASSET_URIS[src]);
    }
    return toShortUrl(src);
  }

  function getActiveBgSrc() {
    if (state.customBgSrc) return resolveAsset(state.customBgSrc);
    return resolveAsset(getActiveTheme().bgImage || '');
  }

  // Cartoon themes show their character until the user uploads a photo.
  function getPhotoSrc() {
    // The built-in sample student is never drawn: only a theme's cartoon or a real upload.
    return state.photoSrc === 'assets/sample-student.svg' ? getActiveTheme().mascot || '' : state.photoSrc;
  }

  function sizeOf(key) {
    const sizes = state.sizes || {};
    return (Number(sizes[key in sizes ? key : 'other']) || 100) / 100;
  }

  // Per-field sizes in % of label height, shrunk together only if the rows would not fit.
  // Set by getRowSizes: big letters need the rows packed closer together.
  let tightRows = false;
  const measurer = document.createElement('canvas').getContext('2d');

  function isFramed() {
    const theme = getActiveTheme();
    return (theme.stretch && !state.customBgSrc) || !!theme.lines || state.borderStyle === 'double';
  }

  function titleBandHeight() {
    return Math.max(9, 6 * ((Number(state.fontScale) || 100) / 100) * sizeOf('title') * 1.4) + 4;
  }

  function getRowSizes(fields, subject) {
    const n = fields.length;
    const scale = (Number(state.fontScale) || 100) / 100;
    const base = (n <= 3 ? 6.4 : n === 4 ? 5.6 : n === 5 ? 4.9 : 4.35) * scale;
    let sizes = fields.map((f) => base * sizeOf(f.key));
    const shrunk = 100 - (Number(state.frameH) || 100);
    const sum = sizes.reduce((a, b) => a + b, 0);
    const photoOnTop = state.layout === 'top' && state.showPhoto && !!getPhotoSrc();
    // A smaller frame leaves less height for the rows.
    let room = (state.showHeader ? 56 : 74) - shrunk;
    if (photoOnTop) room *= 0.55;
    tightRows = sum * 1.48 > room;
    let line = 1.48;
    if (tightRows) {
      line = 1.25;
      room = 97 - 2 * (isFramed() ? 8.5 : 3) - (state.showHeader ? titleBandHeight() + 1.5 : 0) - 0.4 * (n - 1) - shrunk;
      if (photoOnTop) room *= 0.55;
    }
    const fit = sum * line > room ? room / (sum * line) : 1;
    sizes = sizes.map((v) => v * fit);

    // Enlarged text must not be cut off: a long row shrinks just enough to fit the width.
    const dim = getSheetDimensionsMm();
    const aspect = dim.labelW / dim.labelH;
    const sidePhoto = (state.layout === 'left' || state.layout === 'right') && state.showPhoto && !!getPhotoSrc();
    const avail = 100 * aspect * ((Number(state.frameW) || 100) / 100) * (isFramed() ? 0.79 : 0.82) *
      (sidePhoto ? 0.6 : 1) * (state.text.w / 100) - 1.8 * aspect;
    const active = getActiveFont();
    const font = labelFontStack(active);
    const undo = active.legacy ? window.JMC_LEGACY.onCanvas(measurer, active.legacy) : null;
    const width = (text, weight) => {
      measurer.font = `${state.boldText === false ? 400 : weight} 100px ${font}`;
      return measurer.measureText(text).width / 100;
    };
    const named = state.showFieldNames === true;
    const widestLabel = named && state.align !== 'left' ? Math.max(0, ...fields.map((f) => width(`${f.label} :`, 700))) : 0;
    const fitted = sizes.map((v, i) => {
      const f = fields[i];
      if (scale * sizeOf(f.key) <= 1) return v;
      const value = f.key === 'subject' ? subject : (state.fieldsData[f.key] || '');
      const need = (named ? widestLabel || width(`${f.label} :`, 700) : 0) + width(value || '', 600);
      return need > 0 ? Math.min(v, avail / need) : v;
    });
    if (undo) undo();
    return fitted;
  }

  // Several stickers give each label its own picture; otherwise one picture repeats.
  let artIndex = 0;
  const artImages = new Map();
  const artDone = new Map();

  function artAt(i) {
    if (editFor(i).hide.art) return '';
    return state.pack.length ? state.pack[i % state.pack.length] : state.art.src;
  }

  function hasArt() {
    return !!(state.pack.length || state.art.src);
  }

  // Name-tag stickers keep inside the frame: wide ones shrink to fit this width (% of label).
  const isStickerPack = () => state.pack.length > 0 && state.pack[0].startsWith('name-tags/');
  const stickerWidth = (size) => (34 * size) / 72;

  // null: the sliders move every picture. A number: only that label's picture.
  let artPick = null;

  function artPos(i) {
    const { size, x, y } = state.art;
    return { size, x, y, ...(state.artAdj || {})[i] };
  }

  function setArtPos(i, change) {
    state.artAdj = { ...state.artAdj, [i]: { ...artPos(i), ...change } };
  }

  function clearArtAdjust() {
    state.artAdj = {};
    artPick = null;
  }

  function syncArtPicker() {
    const box = document.getElementById('artPickBox');
    box.hidden = !hasArt();
    const dim = getSheetDimensionsMm();
    const total = labelTotal(dim);
    if (artPick !== null && (artPick >= total || !hasArt())) artPick = null;
    const select = document.getElementById('selectArtPick');
    const options = [new Option('සියලුම ලේබල්', '')];
    for (let i = 0; i < total; i++) {
      const own = (state.artAdj || {})[i] ? ' ✓' : '';
      options.push(new Option(`ලේබල් ${i + 1} — ${getSubjectForIndex(i) || ''}${own}`, i));
    }
    select.replaceChildren(...options);
    select.value = artPick === null ? '' : artPick;
    document.getElementById('btnArtOne').hidden = artPick === null || !(state.artAdj || {})[artPick];
    document.getElementById('btnArtAll').hidden = !Object.keys(state.artAdj || {}).length;
  }

  function pickArt(i) {
    artPick = i;
    syncArtControls();
    renderPreview();
  }

  // ---------- Editing a single label ----------
  let editPick = null;
  const editorOpen = () => document.getElementById('labelEditor').open;
  const shownLabel = () => (editorOpen() && editPick !== null ? editPick : artPick || 0);

  function changeEdit(change) {
    const edit = editFor(editPick);
    const next = { hide: { ...edit.hide }, text: { ...edit.text } };
    change(next);
    Object.keys(next.hide).forEach((k) => { if (!next.hide[k]) delete next.hide[k]; });
    Object.keys(next.text).forEach((k) => { if (!next.text[k]) delete next.text[k]; });
    const all = { ...state.labelEdits };
    if (Object.keys(next.hide).length || Object.keys(next.text).length) all[editPick] = next;
    else delete all[editPick];
    state.labelEdits = all;
    syncEditPicker();
    renderPreview();
  }

  function syncEditPicker() {
    const total = labelTotal(getSheetDimensionsMm());
    if (editPick !== null && editPick >= total) editPick = null;
    const select = document.getElementById('selectEditPick');
    const options = [new Option('— ලේබලයක් තෝරන්න —', '')];
    for (let i = 0; i < total; i++) {
      const own = (state.labelEdits || {})[i] ? ' ✓' : '';
      options.push(new Option(`ලේබල් ${i + 1} — ${editFor(i).text.subject || getSubjectForIndex(i) || ''}${own}`, i));
    }
    select.replaceChildren(...options);
    select.value = editPick === null ? '' : editPick;
    document.getElementById('btnEditReset').hidden = editPick === null || !(state.labelEdits || {})[editPick];
    document.getElementById('btnEditResetAll').hidden = !Object.keys(state.labelEdits || {}).length;
  }

  function renderEditRows() {
    const list = document.getElementById('editRows');
    if (editPick === null) { list.replaceChildren(); return; }
    const { hide, text } = editFor(editPick);
    const items = [
      { key: 'title', label: 'මාතෘකාව (උඩ තීරුව)', value: state.headerTitle },
      { key: 'year', label: 'වර්ෂය (කහ කොටුව)', value: state.yearBadge },
      ...state.fieldsConfig.filter((f) => f.visible).map((f) => ({
        key: f.key, label: f.label, value: f.key === 'subject' ? getSubjectForIndex(editPick) : state.fieldsData[f.key]
      }))
    ];
    if (hasArt() || getPhotoSrc()) items.push({ key: 'art', label: 'පින්තූරය' });
    list.replaceChildren(...items.map((item) => {
      const row = document.createElement('div');
      row.className = 'edit-row';
      const head = document.createElement('label');
      head.className = 'toggle-row';
      const title = document.createElement('span');
      title.textContent = item.label;
      const show = document.createElement('input');
      show.type = 'checkbox';
      show.dataset.key = item.key;
      show.checked = !hide[item.key];
      head.append(title, show);
      row.append(head);
      let box = null;
      if (item.key !== 'art') {
        box = document.createElement('input');
        box.type = 'text';
        box.dataset.key = item.key;
        box.value = text[item.key] || '';
        box.placeholder = item.value || '';
        box.disabled = !show.checked;
        box.addEventListener('input', () => changeEdit((e) => { e.text[item.key] = box.value; }));
        row.append(box);
      }
      show.addEventListener('change', () => {
        if (box) box.disabled = !show.checked;
        changeEdit((e) => { e.hide[item.key] = !show.checked; });
      });
      return row;
    }));
  }

  function pickEdit(i) {
    editPick = i;
    syncEditPicker();
    renderEditRows();
    renderPreview();
  }

  function bindLabelEditor() {
    const editor = document.getElementById('labelEditor');
    editor.addEventListener('toggle', () => pickEdit(editPick));
    document.getElementById('selectEditPick').addEventListener('change', (e) => {
      pickEdit(e.target.value === '' ? null : Number(e.target.value));
    });
    document.getElementById('btnEditReset').addEventListener('click', () => {
      delete state.labelEdits[editPick];
      pickEdit(editPick);
    });
    document.getElementById('btnEditResetAll').addEventListener('click', () => {
      state.labelEdits = {};
      pickEdit(editPick);
    });
    document.getElementById('btnEditDone').addEventListener('click', () => {
      editor.open = false;
      editor.scrollIntoView({ block: 'nearest' });
    });
  }

  const detailsOpen = () => document.getElementById('panel-details').classList.contains('active');
  const picking = () => editorOpen() && detailsOpen();

  function bindArtPicker() {
    document.getElementById('selectArtPick').addEventListener('change', (e) => {
      pickArt(e.target.value === '' ? null : Number(e.target.value));
    });
    document.getElementById('btnArtOne').addEventListener('click', () => {
      delete state.artAdj[artPick];
      pickArt(artPick);
    });
    document.getElementById('btnArtAll').addEventListener('click', () => {
      clearArtAdjust();
      pickArt(null);
    });
  }

  function artImage(src) {
    let img = artImages.get(src);
    if (!img) {
      img = new Image();
      img.ready = new Promise((resolve) => {
        img.onload = () => { resolve(); renderPreview(); };
        img.onerror = resolve;
      });
      img.src = resolveAsset(src);
      artImages.set(src, img);
    }
    return img;
  }

  async function artForExport(i) {
    const src = artAt(i);
    if (!src) return null;
    await artImage(src).ready;
    artIndex = i;
    return loadImage(getArtSrc());
  }

  // Erase a plain background: spread inwards from the edges over similar colours, then crop.
  function cutBackground(img, strength) {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, w, h);
    const px = data.data;
    const limit = (strength * 1.6) ** 2;
    const seen = new Uint8Array(w * h);
    const stack = [];
    const push = (i, seed) => {
      if (seen[i]) return;
      const o = i * 4;
      const s = seed * 4;
      const clear = px[o + 3] < 8;
      const d = (px[o] - px[s]) ** 2 + (px[o + 1] - px[s + 1]) ** 2 + (px[o + 2] - px[s + 2]) ** 2;
      if (!clear && d > limit) return;
      seen[i] = 1;
      stack.push(i, seed);
    };
    for (let x = 0; x < w; x++) { push(x, x); push((h - 1) * w + x, (h - 1) * w + x); }
    for (let y = 0; y < h; y++) { push(y * w, y * w); push(y * w + w - 1, y * w + w - 1); }
    // Seed colours must stay readable, so alpha is cleared only after the fill.
    while (stack.length) {
      const seed = stack.pop();
      const i = stack.pop();
      const x = i % w;
      if (x > 0) push(i - 1, seed);
      if (x < w - 1) push(i + 1, seed);
      if (i >= w) push(i - w, seed);
      if (i < w * (h - 1)) push(i + w, seed);
    }
    let left = w, right = -1, top = h, bottom = -1;
    for (let i = 0; i < w * h; i++) {
      if (seen[i]) { px[i * 4 + 3] = 0; continue; }
      const x = i % w;
      const y = (i - x) / w;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
    if (right < 0) return img;
    ctx.putImageData(data, 0, 0);
    const out = document.createElement('canvas');
    out.width = right - left + 1;
    out.height = bottom - top + 1;
    out.getContext('2d').drawImage(canvas, left, top, out.width, out.height, 0, 0, out.width, out.height);
    return out;
  }

  function getArtSrc() {
    const src = artAt(artIndex);
    const { line = 3, lineColor = '#1e293b', cut = 0 } = state.art;
    if (!src || (!line && !cut)) return src;
    const key = `${line}|${lineColor}|${cut}|${src}`;
    if (artDone.has(key)) return artDone.get(key);
    const img = artImage(src);
    if (!img.complete || !img.naturalWidth) return src;

    const pic = cut ? cutBackground(img, cut) : img;
    const w = pic.naturalWidth || pic.width;
    const h = pic.naturalHeight || pic.height;
    const r = Math.round((Math.max(w, h) * line) / 400);
    const shape = document.createElement('canvas');
    shape.width = w;
    shape.height = h;
    const sctx = shape.getContext('2d');
    sctx.drawImage(pic, 0, 0);
    sctx.globalCompositeOperation = 'source-in';
    sctx.fillStyle = lineColor;
    sctx.fillRect(0, 0, w, h);

    const out = document.createElement('canvas');
    out.width = w + r * 2;
    out.height = h + r * 2;
    const ctx = out.getContext('2d');
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      ctx.drawImage(shape, r + Math.cos(a) * r, r + Math.sin(a) * r);
    }
    ctx.drawImage(pic, r, r);
    if (artDone.size > 40) artDone.clear();
    artDone.set(key, out.toDataURL('image/png'));
    return artDone.get(key);
  }

  function textBoxStyle() {
    const { x, y, w } = state.text;
    let css = '';
    if (x || y) css += `transform:translate(${x}cqw, ${y}cqh);`;
    if (w < 100) css += `max-width:${w}%;${state.layout === 'top' || state.layout === 'card' ? 'align-self:flex-start;' : ''}`;
    return css;
  }

  function bgStyle() {
    if (!state.customBgSrc) {
      if (!getActiveTheme().stretch) return '';
      const g = frameGap();
      return `object-fit:fill; left:${g.x}%; top:${g.y}%; width:${frameSize().w}%; height:${frameSize().h}%;`;
    }
    const { zoom, x, y } = state.bg;
    return `object-position:${x}% ${y}%; transform:scale(${zoom / 100}); transform-origin:${x}% ${y}%;`;
  }

  function paintBackground(ctx, img, x, y, w, h) {
    if (!state.customBgSrc && getActiveTheme().stretch) {
      const g = frameGap();
      return ctx.drawImage(img, x + (w * g.x) / 100, y + (h * g.y) / 100, (w * frameSize().w) / 100, (h * frameSize().h) / 100);
    }
    if (!state.customBgSrc) return drawImageCover(ctx, img, x, y, w, h);
    const { zoom, x: px, y: py } = state.bg;
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const ox = x + (w * px) / 100;
    const oy = y + (h * py) / 100;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(zoom / 100, zoom / 100);
    ctx.translate(-ox, -oy);
    ctx.drawImage(img, x + ((w - dw) * px) / 100, y + ((h - dh) * py) / 100, dw, dh);
    ctx.restore();
  }

  // Frame lines: thickness follows the slider (2 = as designed), corners follow the radius.
  function frameLines(theme) {
    const k = (Number(state.borderWidth) || 0) / 2;
    const twin = state.borderStyle === 'double';
    const lines = twin ? [[2.5, 1.1, 'solid'], [5.6, 1.1, 'solid']] : state.borderStyle === 'none' ? theme.lines || [] : [];
    return (k > 0 ? lines : []).map(([inset, width, style]) => ({
      inset, style, width: width * k, radius: Math.max(0, state.radius * 0.45 - inset * 0.5)
    }));
  }

  function frameLinesHtml(theme) {
    return frameLines(theme).map((l) => `<div class="book-label-line" style="inset:calc(${frameGap().y}cqh + ${l.inset}cqh) calc(${frameGap().x}cqw + ${l.inset}cqh); border:${l.width}cqh ${l.style} ${state.borderColor}; border-radius:${l.radius}cqh;"></div>`).join('');
  }

  function paintFrameLines(ctx, theme, x, y, w, h) {
    const u = h / 100;
    frameLines(theme).forEach((l) => {
      const at = (l.inset + l.width / 2) * u;
      const gx = (w * frameGap().x) / 100;
      const gy = (h * frameGap().y) / 100;
      ctx.save();
      ctx.strokeStyle = state.borderColor;
      ctx.lineWidth = l.width * u;
      if (l.style === 'dashed') ctx.setLineDash([l.width * u * 3, l.width * u * 2]);
      if (l.style === 'dotted') {
        ctx.lineCap = 'round';
        ctx.setLineDash([0, l.width * u * 2.2]);
      }
      traceRoundedRect(ctx, x + gx + at, y + gy + at, w - gx * 2 - at * 2, h - gy * 2 - at * 2, Math.max(0, l.radius - l.width / 2) * u);
      ctx.stroke();
      ctx.restore();
    });
  }

  // Largest frame size before the outer line passes the cut mark.
  function frameMax() {
    const theme = getActiveTheme();
    const { labelW, labelH } = getSheetDimensionsMm();
    const lines = frameLines(theme);
    if (lines.length) {
      const inset = Math.min(...lines.map((l) => l.inset));
      return { w: 100 + (2 * inset * labelH) / labelW, h: 100 + 2 * inset };
    }
    // Inner offset of the outer line in the 980 x 530 frame artwork.
    const px = { 'frame-corners': 17, 'frame-double': 9, 'frame-memphis': 20, 'frame-hexa': 15.5, 'frame-arcs': 16 }[theme.id];
    if (theme.stretch && !state.customBgSrc && px && (state.borderStyle === 'none' || !(Number(state.borderWidth) > 0))) {
      return { w: 100 / (1 - (2 * px) / 980), h: 100 / (1 - (2 * px) / 530) };
    }
    return { w: 100, h: 100 };
  }

  function frameSize() {
    const max = frameMax();
    return { w: Math.min(Number(state.frameW) || 100, max.w), h: Math.min(Number(state.frameH) || 100, max.h) };
  }

  // Space left around the frame on each side, in % of the label width / height.
  function frameGap() {
    const size = frameSize();
    return { x: (100 - size.w) / 2, y: (100 - size.h) / 2 };
  }

  // English letters and digits use this font; Sinhala falls through to the main font.
  const EN_FONTS = [
    ['times', 'Times New Roman', "'Times New Roman', Tinos"],
    ['arial', 'Arial', 'Arial, Arimo'],
    ['calibri', 'Calibri', 'Calibri, Carlito'],
    ['georgia', 'Georgia', 'Georgia, Gelasio'],
    ['playfair', 'Playfair Display (Stylish)', "'Playfair Display'"],
    ['comic', 'Comic (Kids)', "'Comic Sans MS', 'Comic Neue'"],
    ['same', 'සිංහල font එකම', '']
  ];

  function labelFontStack(font) {
    const en = EN_FONTS.find((f) => f[0] === state.enFontId) || EN_FONTS[0];
    return en[2] ? `${en[2]}, ${font.family}` : font.family;
  }

  function getActiveFont() {
    const custom = String(state.fontId).startsWith('custom:') && window.JMC_LEGACY.fonts.get(state.fontId.slice(7));
    if (!custom) return JMC_FONTS.find((f) => f.id === state.fontId) || JMC_FONTS[0];
    const family = state.fontId.slice(7);
    // Old-style (FM) fonts have no Sinhala Unicode letters, so text is converted as it is drawn.
    if (custom.unicode) return { id: family, family: `'${family}', 'Noto Sans Sinhala', sans-serif` };
    return { id: 'Noto Sans Sinhala', family: `'Noto Sans Sinhala', sans-serif`, legacy: family };
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || '#ffffff').replace('#', '');
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // Letter colour for one line: its own choice, then "all lines", then the theme's colour.
  function lineInk(key, fallback) {
    const ink = state.ink || {};
    return ink[key] || ink.all || fallback;
  }

  const INK_ROWS = [['all', 'සියලු විස්තර එකවර'], ['name', 'නම'], ['subject', 'විෂය'], ['grade', 'ශ්‍රේණිය'],
    ['school', 'පාසල'], ['title', 'මාතෘකාව'], ['badge', 'වර්ෂය (උඩ කොටුව)']];
  const INK_SWATCHES = ['#000000', '#1e3a8a', '#1d4ed8', '#047857', '#b91c1c', '#7f1d1d', '#6d28d9', '#be185d', '#78350f', '#ffffff'];

  function inkShown(key) {
    const ink = state.ink || {};
    if (key === 'title') return ink.title || getContrastText(state.primaryColor);
    if (key === 'badge') return ink.badge || getContrastText(state.accentColor);
    return lineInk(key, state.textColor);
  }

  function syncInk() {
    document.querySelectorAll('#inkBox input[type=color]').forEach((inp) => { inp.value = inkShown(inp.dataset.ink); });
  }

  function setInk(key, color) {
    const ink = { ...(state.ink || {}) };
    // Choosing one colour for everything replaces the line-by-line choices.
    if (key === 'all') ['name', 'subject', 'grade', 'school'].forEach((k) => delete ink[k]);
    if (color) ink[key] = color; else delete ink[key];
    state.ink = ink;
    renderPreview();
  }

  function bindInk() {
    const box = document.getElementById('inkBox');
    box.innerHTML = `<div class="ink-swatches">${INK_SWATCHES.map((c) =>
      `<button type="button" data-color="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>` +
      INK_ROWS.map(([key, label]) => `<div class="ink-row"><span>${label}</span><input type="color" data-ink="${key}" />` +
        `<button type="button" data-reset="${key}" title="මුල් පාට">↺</button></div>`).join('');
    box.addEventListener('input', (e) => {
      if (e.target.dataset.ink) setInk(e.target.dataset.ink, e.target.value);
    });
    box.addEventListener('change', syncInk);
    box.addEventListener('click', (e) => {
      const { color, reset } = e.target.dataset;
      if (color) setInk('all', color);
      else if (reset) setInk(reset, '');
      else return;
      syncInk();
    });
    ['inputTextColor', 'inputPrimaryColor', 'inputAccentColor'].forEach((id) => {
      document.getElementById(id).addEventListener('input', () => {
        if (id === 'inputTextColor') setInk('all', '');
        syncInk();
      });
    });
    syncInk();
  }

  function getContrastText(hex) {
    const clean = (hex || '#1e3a8a').replace('#', '');
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.62 ? '#0f172a' : '#ffffff';
  }

  function getSheetDimensionsMm() {
    const isLand = state.orientation === 'landscape';
    const pageW = isLand ? 297 : 210;
    const pageH = isLand ? 210 : 297;
    if (state.gridPreset === 'size') {
      // Own size: fit as many as possible, centred, keeping at least 4 mm for the printer edge.
      const gap = Math.max(0, Number(state.gapMm) || 0);
      const labelW = Math.min(pageW - 8, Math.max(20, (Number(state.labelWcm) || 9) * 10));
      const labelH = Math.min(pageH - 8, Math.max(15, (Number(state.labelHcm) || 5) * 10));
      const cols = Math.max(1, Math.floor((pageW - 8 + gap) / (labelW + gap) + 1e-6));
      const rows = Math.max(1, Math.floor((pageH - 8 + gap) / (labelH + gap) + 1e-6));
      const margin = (pageW - cols * labelW - (cols - 1) * gap) / 2;
      const marginY = (pageH - rows * labelH - (rows - 1) * gap) / 2;
      return { pageW, pageH, cols, rows, margin, marginY, gap, labelW, labelH };
    }
    const cols = Math.max(1, Math.min(5, Number(state.cols) || 2));
    const rows = Math.max(1, Math.min(8, Number(state.rows) || 5));
    const margin = Math.max(0, Number(state.marginMm) || 0);
    const gap = Math.max(0, Number(state.gapMm) || 0);
    const labelW = (pageW - margin * 2 - gap * (cols - 1)) / cols;
    const labelH = (pageH - margin * 2 - gap * (rows - 1)) / rows;
    return { pageW, pageH, cols, rows, margin, marginY: margin, gap, labelW: Math.max(10, labelW), labelH: Math.max(10, labelH) };
  }

  function fillCount() {
    const dim = getSheetDimensionsMm();
    return state.labelCount || dim.cols * dim.rows;
  }

  // One entry per line. "ගණිතය x2" means two labels of that subject (x0 leaves it out).
  function subjectEntries() {
    return (state.batchSubjects || '').split(/\r?\n/).map((line, at) => {
      const text = line.trim();
      const m = text.match(/^(.*?\S)\s*(?:\s[xX]|[×*])\s*(\d{1,2})$/);
      return { at, name: m ? m[1] : text, count: m ? Number(m[2]) : 1, counted: !!m };
    }).filter((e) => e.name);
  }

  function subjectLines() {
    return subjectEntries().flatMap((e) => Array(e.count).fill(e.name));
  }

  // An editable row under the box for every subject: name, − count +, remove.
  // What will print, readable while the editor is closed.
  function showSubjectSummary() {
    const picked = subjectEntries().filter((e) => e.count > 0);
    document.getElementById('subjectSummary').textContent = picked.length
      ? picked.map((e) => (e.count > 1 ? `${e.name} ×${e.count}` : e.name)).join(', ')
      : 'විෂයන් තාම දාලා නෑ.';
  }

  function setSubjectLines(lines) {
    state.batchSubjects = lines.join('\n');
    document.getElementById('inputBatchSubjects').value = state.batchSubjects;
    showSubjectSummary();
    renderPreview();
  }

  const subjectLine = (name, count) => (count === 1 || !name ? name : `${name} x${count}`);

  function renderSubjectCounts() {
    showSubjectSummary();
    const list = document.getElementById('subjectCounts');
    const rows = subjectEntries().map((entry) => {
      const row = document.createElement('div');
      row.className = 'count-row';
      const name = document.createElement('input');
      name.type = 'text';
      name.value = entry.name;
      name.setAttribute('aria-label', 'විෂයේ නම');
      name.enterKeyHint = 'done';
      const value = document.createElement('b');
      value.textContent = entry.count;
      const change = (edit) => {
        const lines = state.batchSubjects.split(/\r?\n/);
        edit(lines);
        setSubjectLines(lines);
      };
      const rewrite = () => change((lines) => { lines[entry.at] = subjectLine(name.value.trim(), entry.count); });
      // Typing keeps the row in place; an emptied row goes away when the box is left.
      name.addEventListener('input', rewrite);
      name.addEventListener('keydown', (e) => { if (e.key === 'Enter') name.blur(); });
      name.addEventListener('change', () => {
        if (name.value.trim()) return;
        change((lines) => lines.splice(entry.at, 1));
        renderSubjectCounts();
      });
      const button = (text, label, action) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = text;
        btn.setAttribute('aria-label', label);
        btn.addEventListener('click', action);
        return btn;
      };
      const step = (by) => () => {
        entry.count = Math.max(0, Math.min(20, entry.count + by));
        value.textContent = entry.count;
        rewrite();
      };
      const remove = button('✕', 'විෂය අයින් කරන්න', () => {
        change((lines) => lines.splice(entry.at, 1));
        renderSubjectCounts();
      });
      remove.className = 'count-remove';
      row.append(name, button('−', 'අඩු කරන්න', step(-1)), value, button('+', 'වැඩි කරන්න', step(1)), remove);
      return row;
    });
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'btn btn-sm';
    add.textContent = '＋ අලුත් විෂයක්';
    add.addEventListener('click', () => {
      const lines = state.batchSubjects.split(/\r?\n/).filter((l) => l.trim());
      setSubjectLines([...lines, 'නව විෂය']);
      renderSubjectCounts();
      const boxes = list.querySelectorAll('input');
      boxes[boxes.length - 1].focus();
      boxes[boxes.length - 1].select();
    });
    list.replaceChildren(...rows, add);
  }

  // How many labels to print: the number asked for, else every subject, else one full page.
  function labelTotal(dim) {
    const kids = kidList().length;
    return kids ? Math.min(MAX_LABELS, labelBase(dim) * kids) : labelBase(dim);
  }

  // Labels for one child.
  function labelBase(dim) {
    const perPage = dim.cols * dim.rows;
    const asked = Math.floor(Number(state.labelCount) || 0);
    if (asked > 0) return Math.min(200, asked);
    const subjects = state.batchMode ? subjectLines().length : 0;
    // Once a number has been chosen for a subject, print exactly what was listed.
    if (subjects && subjectEntries().some((e) => e.counted)) return Math.min(200, subjects);
    return subjects > perPage ? Math.min(200, subjects) : perPage;
  }

  function getSubjectForIndex(idx) {
    if (!state.batchMode) return state.fieldsData.subject;
    const lines = subjectLines();
    if (!lines.length) return state.fieldsData.subject;
    const own = kidList().length ? idx % labelBase(getSheetDimensionsMm()) : idx;
    return lines[own % lines.length];
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== BUILD LABEL DOM ====================
  // Sinhala names and schools are spelled in English letters when no English text is typed.
  const EN_WORDS = [
    ['මධ්‍ය මහා විද්‍යාලය', 'Central College'], ['මහා විද්‍යාලය', 'Maha Vidyalaya'], ['කනිෂ්ඨ විද්‍යාලය', 'Junior School'],
    ['ප්‍රාථමික විද්‍යාලය', 'Primary School'], ['ජාතික පාසල', 'National School'], ['බාලිකා', 'Balika'], ['විද්‍යාලය', 'Vidyalaya']
  ];
  const SI_VOWELS = { 'අ': 'a', 'ආ': 'a', 'ඇ': 'a', 'ඈ': 'a', 'ඉ': 'i', 'ඊ': 'i', 'උ': 'u', 'ඌ': 'u', 'එ': 'e', 'ඒ': 'e', 'ඓ': 'ai', 'ඔ': 'o', 'ඕ': 'o', 'ඖ': 'au', 'ඍ': 'ru' };
  const SI_SIGNS = { 'ා': 'a', 'ැ': 'a', 'ෑ': 'a', 'ි': 'i', 'ී': 'i', 'ු': 'u', 'ූ': 'u', 'ෘ': 'ru', 'ෙ': 'e', 'ේ': 'e', 'ෛ': 'ai', 'ො': 'o', 'ෝ': 'o', 'ෞ': 'au', 'ෲ': 'ru' };
  const SI_LETTERS = {
    'ක': 'k', 'ඛ': 'kh', 'ග': 'g', 'ඝ': 'gh', 'ඞ': 'n', 'ඟ': 'ng', 'ච': 'ch', 'ඡ': 'ch', 'ජ': 'j', 'ඣ': 'jh', 'ඤ': 'gn', 'ඥ': 'gn', 'ඦ': 'nj',
    'ට': 't', 'ඨ': 't', 'ඩ': 'd', 'ඪ': 'd', 'ණ': 'n', 'ඬ': 'nd', 'ත': 'th', 'ථ': 'th', 'ද': 'd', 'ධ': 'dh', 'න': 'n', 'ඳ': 'nd',
    'ප': 'p', 'ඵ': 'ph', 'බ': 'b', 'භ': 'bh', 'ම': 'm', 'ඹ': 'mb', 'ය': 'y', 'ර': 'r', 'ල': 'l', 'ව': 'w', 'ශ': 'sh', 'ෂ': 'sh',
    'ස': 's', 'හ': 'h', 'ළ': 'l', 'ෆ': 'f'
  };

  function toEnglish(text) {
    let src = String(text || '');
    EN_WORDS.forEach(([si, en]) => { src = src.split(si).join(en); });
    src = src.replace(/\u200d/g, '');
    let out = '';
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      const next = src[i + 1] || '';
      if (SI_LETTERS[c]) {
        out += SI_LETTERS[c];
        if (next === '්') i++;
        else if (SI_SIGNS[next]) { out += SI_SIGNS[next]; i++; }
        else out += 'a';
      } else if (SI_VOWELS[c]) out += SI_VOWELS[c];
      else if (c === 'ං') out += 'n';
      else if (c === 'ඃ') out += 'h';
      else out += c;
    }
    return out.replace(/(^|[\s.(-])([a-z])/g, (m, gap, letter) => gap + letter.toUpperCase());
  }

  // The label for the English subject is written entirely in English.
  // "5 - A" reads as "5 ශ්‍රේණිය A" or "Grade 5 A" when the "ශ්‍රේණිය :" word is hidden.
  function gradeText(value, english) {
    const bare = String(value || '').replace(/grade|ශ්‍රේණිය|වසර/gi, ' ').trim();
    const m = bare.match(/^(\d{1,2})(?!\d)[\s\-–—\/.,:]*(.*)$/);
    if (!m) return value;
    return (english ? `Grade ${m[1]} ${m[2]}` : `${m[1]} ශ්‍රේණිය ${m[2]}`).trim();
  }

  function inLabelLanguage(subject, draw) {
    const english = /^(english|ඉංග්‍රීසි)$/i.test(String(subject || '').trim());
    const original = state.fieldsData;
    if (state.showFieldNames !== true) {
      state.fieldsData = { ...original, grade: gradeText(original.grade, english || state.lang === 'en') };
    }
    try {
      return english ? inEnglish(draw) : draw();
    } finally {
      state.fieldsData = original;
    }
  }

  function inEnglish(draw) {
    const { fieldsConfig, fieldsData, headerTitle } = state;
    state.fieldsConfig = fieldsConfig.map((f) => {
      const def = JMC_FIELD_DEFAULTS.find((d) => d.key === f.key);
      return def && f.label === def.labelSi ? { ...f, label: def.labelEn } : f;
    });
    state.fieldsData = { ...fieldsData, name: fieldsData.nameEn || toEnglish(fieldsData.name), school: fieldsData.schoolEn || toEnglish(fieldsData.school) };
    if (headerTitle === 'පොත් ලේබලය') state.headerTitle = 'BOOK LABEL';
    try {
      return draw();
    } finally {
      Object.assign(state, { fieldsConfig, fieldsData, headerTitle });
    }
  }

  // Changes made to one label only, by its position on the paper.
  function editFor(i) {
    const e = (state.labelEdits || {})[i] || {};
    return { hide: e.hide || {}, text: e.text || {} };
  }

  // Draw label i with its own changes applied, then put the shared values back.
  function withLabelEdit(i, subject, draw) {
    if (!(state.labelEdits || {})[i]) return draw(subject);
    const { hide, text } = editFor(i);
    const { fieldsData, fieldsConfig, headerTitle, yearBadge, showHeader, showPhoto } = state;
    const data = { ...fieldsData };
    Object.keys(text).forEach((k) => {
      if (k === 'title' || k === 'year' || k === 'subject') return;
      data[k] = text[k];
      if (k === 'name' || k === 'school') data[`${k}En`] = '';
    });
    state.fieldsData = data;
    state.fieldsConfig = fieldsConfig.map((f) => (hide[f.key] ? { ...f, visible: false } : f));
    if (text.title) state.headerTitle = text.title;
    state.yearBadge = hide.year ? '' : text.year || yearBadge;
    if (hide.title) state.showHeader = false;
    if (hide.art) state.showPhoto = false;
    try {
      return draw(text.subject || subject);
    } finally {
      Object.assign(state, { fieldsData, fieldsConfig, headerTitle, yearBadge, showHeader, showPhoto });
    }
  }

  function buildLabelMarkup(subject) {
    const { legacy } = getActiveFont();
    return withKid(artIndex, () => withLabelEdit(artIndex, subject, (own) => inLabelLanguage(own, () => (
      legacy ? window.JMC_LEGACY.inMarkup(labelMarkup(own), legacy) : labelMarkup(own)))));
  }

  function drawLabelToCanvas(ctx, x, y, w, h, subject, assets) {
    const { legacy } = getActiveFont();
    const undo = legacy ? window.JMC_LEGACY.onCanvas(ctx, legacy) : null;
    try {
      return withKid(assets.index || 0, () => withLabelEdit(assets.index || 0, subject, (own) => inLabelLanguage(own, () => paintLabel(ctx, x, y, w, h, own, assets))));
    } finally {
      if (undo) undo();
    }
  }

  function labelMarkup(subjectOverride) {
    const theme = getActiveTheme();
    const bgSrc = getActiveBgSrc();
    const font = getActiveFont();
    const bgColor = !bgSrc ? (theme.bgSolid || '#ffffff') : '#ffffff';
    const bannerText = inkShown('title');
    const pillText = inkShown('badge');
    const tintAlpha = (Number(state.bgTint) || 0) / 100;
    const cardAlpha = (Number(state.cardOpacity) || 0) / 100;
    const scaleFactor = (Number(state.fontScale) || 100) / 100;

    const showPhotoHere = state.showPhoto && !!getPhotoSrc() && state.layout !== 'card';
    const bodyClass = `bl-body layout-${state.layout}`;

    // Calculate photo frame size relative to label container
    const photoPct = Number(state.photoSize) || 56;
    const photoStyle = state.layout === 'top'
      ? `height: ${Math.round(photoPct * 0.72)}%; border: ${state.photoBorderWidth}px solid ${state.photoBorderColor};`
      : `height: ${Math.min(92, Math.round(photoPct * 1.15))}%; max-width: 38%; border: ${state.photoBorderWidth}px solid ${state.photoBorderColor};`;

    const zoomVal = (Number(state.photoZoom) || 100) / 100;
    const panX = Number(state.photoX) || 0;
    const panY = Number(state.photoY) || 0;
    const imgTransform = `translate(${panX}%, ${panY}%) scale(${zoomVal})`;

    // Build fields HTML
    const activeFields = state.fieldsConfig.filter((f) => {
      if (!f.visible) return false;
      const val = f.key === 'subject' ? subjectOverride : (state.fieldsData[f.key] || '');
      return val.trim() !== '' || state.showEmptyFields;
    });

    const rowSizes = getRowSizes(activeFields, subjectOverride);

    const fieldsHtml = activeFields.map((f, i) => {
      const rawVal = f.key === 'subject' ? subjectOverride : (state.fieldsData[f.key] || '');
      const isEmpty = !rawVal.trim();
      const lineCls = state.lineStyle === 'dotted' ? 'line-dotted' : state.lineStyle === 'solid' ? 'line-solid' : '';
      return `
        <div class="bl-field-row" style="font-size: ${rowSizes[i].toFixed(2)}cqh;">
          ${state.showFieldNames === true ? `<span class="bl-field-label" style="color:${lineInk(f.key, state.primaryColor)};">${escapeHtml(f.label)} :</span>` : ''}
          <span class="bl-field-value ${lineCls} ${isEmpty ? 'is-empty' : ''}" style="color:${lineInk(f.key, state.textColor)};">${isEmpty ? '' : escapeHtml(rawVal)}</span>
        </div>
      `;
    }).join('');

    const borderCss = state.borderStyle === 'none' || state.borderStyle === 'double' || Number(state.borderWidth) <= 0
      ? 'none'
      : `${state.borderWidth}px ${state.borderStyle} ${(state.frameColors && state.frameColors.length ? state.frameColors[artIndex % state.frameColors.length] : state.borderColor)}`;

    const headerHtml = state.showHeader ? `
      <div class="bl-header" style="background:${state.primaryColor}; color:${bannerText};">
        <div class="bl-header-left">
          ${state.showCrest && state.crestSrc ? `<img class="bl-crest" src="${escapeHtml(resolveAsset(state.crestSrc))}" alt="" />` : ''}
          <span class="bl-title-text" style="font-size:${(6.0 * scaleFactor * sizeOf('title')).toFixed(2)}cqh;">${escapeHtml(state.headerTitle || ' ')}</span>
        </div>
        ${state.yearBadge ? `<span class="bl-year-pill" style="background:${state.accentColor}; color:${pillText}; font-size:${(4.8 * scaleFactor).toFixed(2)}cqh;">${escapeHtml(state.yearBadge)}</span>` : ''}
      </div>
    ` : '';

    return `
      <div class="book-label${tightRows ? ' tight' : ''}${state.boldText === false ? ' text-regular' : ''}${hasArt() || state.customBgSrc ? ' has-art' : ''}${(theme.stretch && !state.customBgSrc) || theme.lines || state.borderStyle === 'double' ? ' framed' : ''}" style="background-color:${bgColor}; border-radius:${frameGap().y < 0 ? 0 : state.radius}px; font-family:${labelFontStack(font)};">
        ${bgSrc ? `<img class="book-label-bg-img" src="${escapeHtml(bgSrc)}" alt="" style="${bgStyle()}" />` : ''}
        ${tintAlpha > 0 ? `<div class="book-label-tint" style="background:rgba(255,255,255,${tintAlpha.toFixed(2)});"></div>` : ''}
        ${artAt(artIndex) ? `<img class="book-label-art" src="${escapeHtml(resolveAsset(getArtSrc()))}" alt="" style="height:${artPos(artIndex).size}%; ${isStickerPack() ? `width:${stickerWidth(artPos(artIndex).size)}%; max-width:none; object-fit:contain; ` : ''}left:${artPos(artIndex).x}%; top:${artPos(artIndex).y}%; opacity:${state.art.opacity / 100};" />` : ''}
        <div class="book-label-inner" style="margin:${frameGap().y}cqh ${frameGap().x}cqw; width:${frameSize().w}%; height:${frameSize().h}%; flex:0 0 auto;">
          ${headerHtml}
          <div class="${bodyClass}">
            ${showPhotoHere ? `
              <div class="bl-photo-wrap shape-${state.photoShape}" style="${photoStyle}">
                <img src="${escapeHtml(resolveAsset(getPhotoSrc()))}" alt="" style="transform:${imgTransform};" />
              </div>
            ` : ''}
            <div class="bl-fields align-${state.align}${state.showFieldNames === true ? '' : ' values-only'}" style="background:${hexToRgba(state.cardBg, cardAlpha)};${textBoxStyle()}">
              ${fieldsHtml}
            </div>
          </div>
        </div>
        <div class="book-label-border" style="inset:${frameGap().y}cqh ${frameGap().x}cqw; border:${borderCss}; border-radius:${state.radius}px;"></div>
        ${frameLinesHtml(theme)}
      </div>
    `;
  }

  // ==================== RENDER PREVIEW STAGE ====================
  // Draw at most once per screen frame, so dragging a slider stays smooth.
  let renderFrame = 0;
  let typingTimer = 0;
  const isTypingBox = (el) => !!el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && el.type === 'text'));

  function renderPreview() {
    syncEnglishHints();
    clearTimeout(typingTimer);
    typingTimer = 0;
    // Redrawing every label takes a while, so while someone types it waits for a short pause.
    if (isTypingBox(document.activeElement)) {
      typingTimer = setTimeout(() => { typingTimer = 0; renderNow(); }, 350);
    } else if (!renderFrame) renderFrame = requestAnimationFrame(renderNow);
  }

  // Leaving a box shows the change straight away.
  function bindTyping() {
    document.addEventListener('focusout', (e) => {
      if (!typingTimer || !isTypingBox(e.target)) return;
      clearTimeout(typingTimer);
      typingTimer = 0;
      renderNow();
    });
    // Sinhala joins such as ක්‍ර hold an invisible character. Backspace on it looked like nothing
    // happened, so it now goes together with the ් before it.
    document.addEventListener('keydown', (e) => {
      const box = e.target;
      if (e.key !== 'Backspace' || e.isComposing || !isTypingBox(box)) return;
      const at = box.selectionStart;
      if (at !== box.selectionEnd || at < 2 || box.value[at - 1] !== '\u200d') return;
      e.preventDefault();
      box.setRangeText('', at - 2, at, 'end');
      box.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }

  function renderNow(event) {
    const printing = !!event && event.type === 'beforeprint';
    cancelAnimationFrame(renderFrame);
    renderFrame = 0;
    const dim = getSheetDimensionsMm();

    // Update dynamic print @page rule
    const pageRule = document.getElementById('dynamicPageRule');
    pageRule.textContent = `@page { size: A4 ${state.orientation}; margin: 0; }`;

    // Update size readout & toolbar
    const total = labelTotal(dim);
    const perPage = dim.cols * dim.rows;
    const pages = Math.ceil(total / perPage);
    const sizeText = `${dim.labelW.toFixed(1)} × ${dim.labelH.toFixed(1)} mm`;
    document.getElementById('labelSizeReadout').textContent = sizeText;
    document.getElementById('stageMetaLabel').textContent =
      `A4 ${state.orientation === 'landscape' ? 'Landscape' : 'Portrait'} · ${total} Labels · ${pages} Page${pages > 1 ? 's' : ''} (${sizeText})`;
    document.getElementById('fitNote').textContent = `A4 එකකට ${perPage}යි · මුළු ලේබල් ${total} · පිටු ${pages}`;
    syncSizeInputs();
    syncFrameSliders();
    if (editorOpen()) syncEditPicker();

    // Render A4 Sheet (always kept fresh so printing always works!)
    const sheet = document.getElementById('a4Sheet');
    sheet.classList.toggle('landscape', state.orientation === 'landscape');
    sheet.classList.toggle('cut-marks', !!state.cutMarks);
    sheet.style.padding = `${dim.marginY}mm ${dim.margin}mm`;
    sheet.style.gap = `${dim.gap}mm`;
    sheet.style.gridTemplateColumns = `repeat(${dim.cols}, ${dim.labelW}mm)`;
    sheet.style.gridTemplateRows = `repeat(${dim.rows}, ${dim.labelH}mm)`;

    const needSheet = printing || state.viewMode !== 'single';
    const built = new Map();
    const cells = document.createDocumentFragment();
    for (let i = 0; i < (needSheet ? total : 0); i++) {
      const subj = getSubjectForIndex(i);
      artIndex = i;
      const key = `${kidOf(i)}|${subj}|${state.pack.length ? i % state.pack.length : 0}|${JSON.stringify((state.artAdj || {})[i] || '')}|${JSON.stringify((state.labelEdits || {})[i] || '')}`;
      if (!built.has(key)) {
        const cell = document.createElement('div');
        cell.className = 'label-cell';
        cell.innerHTML = buildLabelMarkup(subj);
        built.set(key, cell);
        cells.append(cell);
      } else {
        cells.append(built.get(key).cloneNode(true));
      }
      cells.lastChild.dataset.i = i;
      cells.lastChild.classList.toggle('picked', i === artPick || (editorOpen() && i === editPick));
    }
    if (needSheet) {
      document.querySelectorAll('.a4-sheet.extra').forEach((n) => n.remove());
      const all = [...cells.children];
      sheet.replaceChildren(...all.slice(0, perPage));
      for (let p = 1; p < pages; p++) {
        const page = sheet.cloneNode(false);
        page.removeAttribute('id');
        page.classList.add('extra');
        page.append(...all.slice(p * perPage, (p + 1) * perPage));
        sheet.parentNode.append(page);
      }
    }

    // Render Single Label Zoom preview
    const singleWrap = document.getElementById('singlePreviewWrap');
    const sheetContainer = document.getElementById('printSheetContainer');
    if (state.viewMode === 'single') {
      singleWrap.style.display = 'flex';
      sheetContainer.style.display = 'none';
      const mount = document.getElementById('singleLabelMount');
      const targetW = 620;
      const targetH = Math.round(targetW * (dim.labelH / dim.labelW));
      mount.style.width = `${targetW}px`;
      mount.style.height = `${targetH}px`;
      artIndex = shownLabel();
      mount.innerHTML = buildLabelMarkup(getSubjectForIndex(artIndex));
    } else {
      singleWrap.style.display = 'none';
      sheetContainer.style.display = 'block';
    }

    // Apply preview zoom
    const scaleBox = document.getElementById('stageScaleBox');
    scaleBox.style.transform = `scale(${state.zoom})`;
    // A scaled box keeps its full size in the layout, so take the unused height back.
    scaleBox.style.marginBottom = `${-Math.max(0, scaleBox.offsetHeight * (1 - state.zoom))}px`;
    document.getElementById('zoomVal').textContent = `${Math.round(state.zoom * 100)}%`;

    persistState();
    syncKids();
  }

  function fitZoom() {
    const scroll = document.getElementById('stageScroll');
    const availW = Math.max(280, scroll.clientWidth - 56);
    const availH = Math.max(160, scroll.clientHeight - 40);
    if (state.viewMode === 'single') {
      const dim = getSheetDimensionsMm();
      const targetW = 648;
      const targetH = Math.round(620 * (dim.labelH / dim.labelW)) + 64;
      state.zoom = Math.max(0.35, Math.min(1.4, Math.min(availW / targetW, availH / targetH)));
    } else {
      const isLand = state.orientation === 'landscape';
      const pxW = (isLand ? 297 : 210) * 3.7795275591;
      const pxH = (isLand ? 210 : 297) * 3.7795275591;
      state.zoom = Math.max(0.16, Math.min(1.15, Math.min(availW / pxW, availH / pxH)));
    }
    renderPreview();
  }

  // ==================== UI TRANSLATION & SYNC ====================
  function applyLanguage() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[state.lang][key]) {
        el.textContent = I18N[state.lang][key];
      }
    });
    document.getElementById('langSiBtn').classList.toggle('active', state.lang === 'si');
    document.getElementById('langEnBtn').classList.toggle('active', state.lang === 'en');
    renderThemeGallery();
    renderPackCards();
    populateGridPresets();
    renderPresetsList();
  }

  const readFavs = () => readList('jmc_favs');
  const themeGroup = (id) => (id.startsWith('cartoon-') ? 'cartoon' : id.startsWith('frame-') ? 'frame' : id.startsWith('kids-') ? 'kids' : 'classic');
  let shownGroup = '';

  function renderThemeGallery() {
    const grid = document.getElementById('themeGrid');
    shownGroup = shownGroup || themeGroup(state.themeId);
    document.querySelectorAll('#themeGroups button').forEach((b) => {
      b.classList.toggle('active', b.dataset.group === shownGroup);
      b.onclick = () => { shownGroup = b.dataset.group; renderThemeGallery(); };
    });
    const favs = readFavs();
    const inGroup = (th) => (shownGroup === 'fav' ? favs.includes(th.id) : themeGroup(th.id) === shownGroup);
    grid.innerHTML = JMC_THEMES.filter(inGroup).map((theme) => {
      const active = theme.id === state.themeId ? 'active' : '';
      const bgStyle = theme.bgImage
        ? `background-image:url('${resolveAsset(theme.bgImage)}');`
        : theme.lines ? 'background:#fff;' : `background:${theme.bgSolid || '#fff'}; border-top:6px solid ${theme.primary};`;
      const name = state.lang === 'si' ? theme.nameSi : theme.nameEn;
      return `
        <button type="button" class="theme-card ${active}" data-theme="${theme.id}">
          <div class="theme-thumb" style="${bgStyle.replace(/"/g, '&quot;')}">${theme.mascot ? `<img src="${resolveAsset(theme.mascot)}" alt="" />` : ''}${(theme.lines || []).map(([inset, width, style]) => `<i style="inset:${inset * 1.3}px; border:${Math.max(1, width * 1.2)}px ${style} ${theme.borderColor};"></i>`).join('')}</div>
          <span class="theme-name">${escapeHtml(name)}</span>
          <span class="fav-star${favs.includes(theme.id) ? ' on' : ''}" data-fav="${theme.id}" title="කැමති">★</span>
        </button>
      `;
    }).join('');
    if (shownGroup === 'fav' && !grid.children.length) grid.textContent = 'තවම නෑ. ඕන template එකක ★ ලකුණ ඔබන්න.';
    grid.querySelectorAll('.theme-card').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const star = e.target.dataset.fav;
        if (star) {
          const list = readFavs();
          localStorage.setItem('jmc_favs', JSON.stringify(list.includes(star) ? list.filter((x) => x !== star) : [...list, star]));
          renderThemeGallery();
          return;
        }
        const theme = JMC_THEMES.find((x) => x.id === btn.dataset.theme);
        if (!theme) return;
        state.themeId = theme.id;
        if (state.customBgSrc) state.bgTint = (state.bgBefore && state.bgBefore.bgTint) || 0;
        state.customBgSrc = '';
        state.customBgName = '';
        state.primaryColor = theme.primary;
        state.accentColor = theme.accent;
        state.textColor = theme.textColor;
        state.cardBg = theme.cardBg;
        state.cardOpacity = hasArt() ? 0 : Math.round(theme.cardOpacity * 100);
        state.borderWidth = theme.stretch ? 0 : 2;
        state.borderStyle = theme.lines ? 'none' : 'solid';
        if (theme.lines && state.radius < 6) state.radius = 16;
        state.borderColor = theme.borderColor;
        state.photoBorderColor = theme.photoBorder;
        state.frameColors = theme.frameColors ? [...theme.frameColors] : [];
        if (theme.pack && window.JMC_PACKS && window.JMC_PACKS[theme.pack]) {
          startPictureMode();
          clearArtAdjust();
          state.pack = [...window.JMC_PACKS[theme.pack]];
          state.viewMode = 'sheet';
          state.showHeader = false;
          state.layout = 'card';
          state.showPhoto = false;
          state.cardOpacity = 0;
          state.borderStyle = 'solid';
          state.borderWidth = 4;
          state.radius = 18;
          state.art.size = 72;
          state.art.x = 79;
          state.art.line = 0;
          state.art.y = 57;
          state.text = { ...state.text, w: 68 };
        }
        syncControlsFromState();
        renderThemeGallery();
        renderPreview();
      });
    });
  }

  function renderColorPalettes() {
    const row = document.getElementById('paletteRow');
    row.innerHTML = JMC_COLOR_PALETTES.map((p, idx) => `
      <button type="button" class="palette-swatch" title="${escapeHtml(p.name)}" data-idx="${idx}"
        style="background:linear-gradient(135deg, ${p.primary} 55%, ${p.accent} 55%);"></button>
    `).join('');
    row.querySelectorAll('.palette-swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = JMC_COLOR_PALETTES[Number(btn.dataset.idx)];
        if (!p) return;
        state.primaryColor = p.primary;
        state.accentColor = p.accent;
        state.borderColor = p.border;
        state.photoBorderColor = p.accent;
        syncControlsFromState();
        renderPreview();
      });
    });
  }

  function syncFontRemove(id) {
    // Only fonts the person added can be removed.
    document.getElementById('btnFontRemove').hidden = !id.startsWith('custom:') || window.JMC_LEGACY.builtIn(id.slice(7));
  }

  function populateFonts() {
    const sel = document.getElementById('selectFont');
    const custom = [...window.JMC_LEGACY.fonts].map(([family, f]) => ({ id: `custom:${family}`, label: `⭐ ${f.name}` }));
    sel.innerHTML = [...custom, ...JMC_FONTS]
      .map((f) => `<option value="${escapeHtml(f.id)}">${escapeHtml(f.label)}</option>`).join('');
    sel.value = [...custom, ...JMC_FONTS].some((f) => f.id === state.fontId) ? state.fontId : JMC_FONTS[0].id;
    syncFontRemove(sel.value);
  }

  function bindCustomFonts() {
    const input = document.getElementById('inputFontFile');
    document.getElementById('btnFontAdd').addEventListener('click', () => input.click());
    input.addEventListener('change', async () => {
      let added = '';
      const failed = [];
      for (const file of input.files) {
        try { added = await window.JMC_LEGACY.add(file); } catch (err) { failed.push(file.name); }
      }
      input.value = '';
      if (added) state.fontId = `custom:${added}`;
      populateFonts();
      renderPreview();
      if (failed.length) alert(`මේ ෆොන්ට් එක කියවන්න බැරි වුණා: ${failed.join(', ')}`);
    });
    document.getElementById('btnFontRemove').addEventListener('click', async () => {
      if (!confirm('මේ ෆොන්ට් එක ලැයිස්තුවෙන් අයින් කරන්නද?')) return;
      await window.JMC_LEGACY.remove(state.fontId.slice(7));
      state.fontId = JMC_FONTS[0].id;
      populateFonts();
      renderPreview();
    });
    window.JMC_LEGACY.load().then(() => {
      populateFonts();
      renderPreview();
    });
  }

  function populateGridPresets() {
    const sel = document.getElementById('selectGridPreset');
    const prev = state.gridPreset;
    sel.innerHTML = JMC_GRID_PRESETS.map((g) =>
      `<option value="${g.id}">${escapeHtml(state.lang === 'si' ? g.labelSi : g.labelEn)}</option>`
    ).join('');
    sel.value = prev;
  }

  function renderFieldConfigList() {
    const list = document.getElementById('fieldConfigList');
    list.innerHTML = state.fieldsConfig.map((f, idx) => `
      <div class="field-config-item">
        <input type="checkbox" ${f.visible ? 'checked' : ''} data-fidx="${idx}" class="fc-vis" />
        <input type="text" value="${escapeHtml(f.label)}" data-fidx="${idx}" class="fc-lbl" />
      </div>
    `).join('');

    list.querySelectorAll('.fc-vis').forEach((chk) => {
      chk.addEventListener('change', (e) => {
        const i = Number(e.target.dataset.fidx);
        state.fieldsConfig[i].visible = e.target.checked;
        renderPreview();
      });
    });

    list.querySelectorAll('.fc-lbl').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const i = Number(e.target.dataset.fidx);
        state.fieldsConfig[i].label = e.target.value;
        renderPreview();
      });
    });
  }

  function syncControlsFromState() {
    // View mode buttons
    document.getElementById('viewSheetBtn').classList.toggle('active', state.viewMode === 'sheet');
    document.getElementById('viewSingleBtn').classList.toggle('active', state.viewMode === 'single');

    // Details
    document.getElementById('inputHeaderTitle').value = state.headerTitle;
    document.getElementById('inputYearBadge').value = state.yearBadge;
    document.getElementById('toggleShowHeader').checked = !!state.showHeader;
    const hfw = document.getElementById('headerFieldsWrap');
    if (hfw) hfw.style.display = state.showHeader ? 'grid' : 'none';
    document.getElementById('inputName').value = state.fieldsData.name;
    document.getElementById('inputSchool').value = state.fieldsData.school;
    document.getElementById('inputGrade').value = state.fieldsData.grade;
    document.getElementById('inputYear').value = state.fieldsData.year;
    document.getElementById('inputSubject').value = state.fieldsData.subject;
    document.getElementById('inputRoll').value = state.fieldsData.roll;
    document.getElementById('inputPhone').value = state.fieldsData.phone;
    document.getElementById('inputTeacher').value = state.fieldsData.teacher;
    document.getElementById('toggleShowEmptyFields').checked = !!state.showEmptyFields;

    document.getElementById('toggleBatchSubjects').checked = !!state.batchMode;
    document.getElementById('batchSubjectsBox').style.display = state.batchMode ? 'flex' : 'none';
    document.getElementById('inputBatchSubjects').value = state.batchSubjects;
    renderSubjectCounts();

    // Images
    document.getElementById('toggleShowPhoto').checked = !!state.showPhoto;
    document.getElementById('photoStrip').style.display = state.photoSrc ? 'flex' : 'none';
    if (state.photoSrc) document.getElementById('photoThumb').src = resolveAsset(state.photoSrc);
    document.getElementById('photoName').textContent = state.photoName || 'Student Photo';
    document.getElementById('selectPhotoShape').value = state.photoShape;
    document.getElementById('rangePhotoSize').value = state.photoSize;
    document.getElementById('valPhotoSize').textContent = `${state.photoSize}%`;
    document.getElementById('rangePhotoZoom').value = state.photoZoom;
    document.getElementById('valPhotoZoom').textContent = `${state.photoZoom}%`;
    document.getElementById('rangePhotoX').value = state.photoX;
    document.getElementById('valPhotoX').textContent = `${state.photoX}`;
    document.getElementById('rangePhotoY').value = state.photoY;
    document.getElementById('valPhotoY').textContent = `${state.photoY}`;
    document.getElementById('inputPhotoBorderColor').value = state.photoBorderColor;
    document.getElementById('rangePhotoBorderW').value = state.photoBorderWidth;
    document.getElementById('valPhotoBorderW').textContent = `${state.photoBorderWidth}`;

    document.getElementById('toggleShowCrest').checked = !!state.showCrest;
    if (state.crestSrc) {
      document.getElementById('crestThumb').src = resolveAsset(state.crestSrc);
      document.getElementById('crestThumb').style.visibility = 'visible';
    } else {
      document.getElementById('crestThumb').style.visibility = 'hidden';
    }
    document.getElementById('crestName').textContent = state.crestName || 'None';

    const bgStrip = document.getElementById('bgStrip');
    if (state.customBgSrc) {
      bgStrip.style.display = 'flex';
      document.getElementById('bgThumb').src = state.customBgSrc;
      document.getElementById('bgName').textContent = state.customBgName || 'Custom Background';
    } else {
      bgStrip.style.display = 'none';
    }
    document.getElementById('rangeBgTint').value = state.bgTint;
    document.getElementById('valBgTint').textContent = `${state.bgTint}%`;
    document.getElementById('rangeCardOpacity').value = state.cardOpacity;
    document.getElementById('valCardOpacity').textContent = `${state.cardOpacity}%`;

    // Design
    document.querySelectorAll('#layoutGrid .layout-opt').forEach((b) => {
      b.classList.toggle('active', b.dataset.layout === state.layout);
    });
    document.getElementById('inputPrimaryColor').value = state.primaryColor;
    document.getElementById('inputAccentColor').value = state.accentColor;
    document.getElementById('inputTextColor').value = state.textColor;
    syncInk();
    document.getElementById('inputCardBg').value = state.cardBg;
    document.getElementById('inputBorderColor').value = state.borderColor;
    document.getElementById('selectFont').value = state.fontId;
    const enSel = document.getElementById('selectEnFont');
    enSel.innerHTML = EN_FONTS.map((f) => `<option value="${f[0]}">${f[1]}</option>`).join('');
    enSel.value = state.enFontId;
    document.getElementById('toggleBoldText').checked = state.boldText !== false;
    document.getElementById('rangeFontScale').value = state.fontScale;
    document.getElementById('valFontScale').textContent = `${state.fontScale}%`;
    document.getElementById('selectLineStyle').value = state.lineStyle;
    document.getElementById('selectAlign').value = state.align;
    document.getElementById('toggleFieldNames').checked = state.showFieldNames === true;
    document.getElementById('selectBorderStyle').value = state.borderStyle;
    document.getElementById('rangeBorderWidth').value = state.borderWidth;
    document.getElementById('valBorderWidth').textContent = `${state.borderWidth}`;
    document.getElementById('rangeRadius').value = state.radius;
    document.getElementById('valRadius').textContent = `${state.radius}px`;

    Object.keys(createDefaultState().sizes).forEach((k) => {
      const v = Math.round(sizeOf(k) * 100);
      document.getElementById(`size_${k}`).value = v;
      document.getElementById(`sizeVal_${k}`).textContent = `${v}%`;
    });

    syncArtControls();
    syncExtraControls();

    // Sheet
    document.getElementById('selectOrientation').value = state.orientation;
    document.getElementById('selectGridPreset').value = state.gridPreset;
    document.getElementById('inputCols').value = state.cols;
    document.getElementById('inputRows').value = state.rows;
    document.getElementById('inputMargin').value = state.marginMm;
    document.getElementById('inputGap').value = state.gapMm;
    document.getElementById('toggleCutMarks').checked = !!state.cutMarks;
  }

  // ==================== FILE UPLOAD & DROPZONES ====================
  function bindDropzone(dropId, inputId, onLoad, onMany) {
    const drop = document.getElementById(dropId);
    const input = document.getElementById(inputId);

    drop.addEventListener('click', () => input.click());
    input.addEventListener('change', (e) => {
      const files = [...(e.target.files || [])];
      if (onMany && files.length > 1) onMany(files);
      else if (files[0]) readImageFile(files[0], onLoad);
      input.value = '';
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      drop.addEventListener(evt, (e) => {
        e.preventDefault();
        drop.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      drop.addEventListener(evt, (e) => {
        e.preventDefault();
        drop.classList.remove('dragover');
      });
    });
    drop.addEventListener('drop', (e) => {
      const files = [...e.dataTransfer.files].filter((f) => f.type.startsWith('image/'));
      if (onMany && files.length > 1) onMany(files);
      else if (files[0]) readImageFile(files[0], onLoad);
    });
  }

  // Phone photos are several MB. Shrink them once so every redraw stays light.
  function readImageFile(file, callback, maxSide = 1200) {
    const reader = new FileReader();
    reader.onload = () => {
      const original = reader.result;
      if (file.type === 'image/svg+xml') return callback(original, file.name);
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
        if (scale === 1 && original.length < 600000) return callback(original, file.name);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        const type = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
        callback(canvas.toDataURL(type, 0.88), file.name);
      };
      img.onerror = () => showToast(t('toastExportError'));
      img.src = original;
    };
    reader.readAsDataURL(file);
  }

  // ==================== SAVED PRESETS ====================
  function loadPresets() {
    try {
      const raw = localStorage.getItem(PRESETS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function savePresets(list) {
    try {
      localStorage.setItem(PRESETS_KEY, JSON.stringify(list));
    } catch {
      showToast(t('toastStorageFull'));
    }
  }

  function renderPresetsList() {
    const container = document.getElementById('presetList');
    const presets = loadPresets();
    if (!presets.length) {
      container.innerHTML = `<p class="hint-text">${escapeHtml(t('toastNoPresets'))}</p>`;
      return;
    }
    container.innerHTML = presets.map((p, idx) => `
      <div class="preset-item">
        <div class="preset-item-info">
          <strong>${escapeHtml(p.name)}</strong>
          <small>${escapeHtml(p.date || '')} · ${p.data.cols}×${p.data.rows}</small>
        </div>
        <div class="preset-item-actions">
          <button type="button" class="btn btn-sm" data-load="${idx}">Load</button>
          <button type="button" class="btn btn-sm btn-danger" data-del="${idx}">✕</button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('[data-load]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = loadPresets();
        const item = list[Number(btn.dataset.load)];
        if (!item) return;
        const base = createDefaultState();
        state = {
          ...base,
          ...item.data,
          fieldsData: { ...base.fieldsData, ...(item.data.fieldsData || {}) },
          fieldsConfig: orderFields(item.data.fieldsConfig || base.fieldsConfig)
        };
        state.art = { ...createDefaultState().art, ...state.art };
        updateWording(state);
        applyLanguage();
        renderFieldConfigList();
        syncControlsFromState();
        renderPreview();
        showToast(t('toastLoaded'));
      });
    });

    container.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = loadPresets();
        list.splice(Number(btn.dataset.del), 1);
        savePresets(list);
        renderPresetsList();
        showToast(t('toastDeleted'));
      });
    });
  }

  // ==================== 300-DPI CANVAS EXPORT ENGINE ====================
  function loadImage(src) {
    const resolved = resolveAsset(src);
    if (!resolved) return Promise.resolve(null);
    if (imageCache.has(resolved)) return Promise.resolve(imageCache.get(resolved));
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        imageCache.set(resolved, img);
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = resolved;
    });
  }

  function traceRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, Math.min(w, h) / 2));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function tracePhotoShape(ctx, x, y, w, h, shape) {
    ctx.beginPath();
    if (shape === 'circle' || shape === 'oval') {
      ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      ctx.closePath();
    } else if (shape === 'arch') {
      const rx = w / 2;
      const ry = h * 0.44;
      const br = Math.min(w, h) * 0.1;
      ctx.moveTo(x, y + h - br);
      ctx.lineTo(x, y + ry);
      ctx.ellipse(x + rx, y + ry, rx, ry, 0, Math.PI, Math.PI * 2);
      ctx.lineTo(x + w, y + h - br);
      ctx.arcTo(x + w, y + h, x + w - br, y + h, br);
      ctx.lineTo(x + br, y + h);
      ctx.arcTo(x, y + h, x, y + h - br, br);
      ctx.closePath();
    } else if (shape === 'rounded') {
      traceRoundedRect(ctx, x, y, w, h, Math.min(w, h) * 0.14);
    } else {
      traceRoundedRect(ctx, x, y, w, h, Math.min(w, h) * 0.04);
    }
  }

  function drawImageCover(ctx, img, x, y, w, h, zoom = 1, panXPct = 0, panYPct = 0) {
    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const baseScale = Math.max(w / iw, h / ih);
    const drawW = iw * baseScale * zoom;
    const drawH = ih * baseScale * zoom;
    const dx = x + (w - drawW) / 2 + (w * panXPct) / 100;
    const dy = y + (h - drawH) / 2 + (h * panYPct) / 100;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }

  function drawImageContain(ctx, img, x, y, w, h) {
    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const scale = Math.min(w / iw, h / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    ctx.drawImage(img, x + (w - drawW) / 2, y + (h - drawH) / 2, drawW, drawH);
  }

  // White outline so letters stay readable on top of a picture.
  function inkText(ctx, text, x, y) {
    if ((hasArt() || state.customBgSrc) && ctx.fillStyle !== '#ffffff') {
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineWidth = parseFloat(ctx.font.match(/([\d.]+)px/)[1]) * 0.22;
      ctx.strokeStyle = '#ffffff';
      ctx.strokeText(text, x, y);
      ctx.restore();
    }
    ctx.fillText(text, x, y);
  }

  function drawTruncatedText(ctx, text, x, y, maxW) {
    if (!text) return;
    let out = String(text);
    if (ctx.measureText(out).width <= maxW) {
      inkText(ctx, out, x, y);
      return;
    }
    // Try gentle font scaling down to 76% before truncating
    const origFont = ctx.font;
    const match = origFont.match(/(\d+(?:\.\d+)?)px/);
    if (match) {
      const basePx = parseFloat(match[1]);
      const ratio = Math.max(0.76, maxW / ctx.measureText(out).width);
      const newPx = basePx * ratio;
      ctx.font = origFont.replace(match[0], `${newPx}px`);
      if (ctx.measureText(out).width <= maxW) {
        inkText(ctx, out, x, y);
        ctx.font = origFont;
        return;
      }
    }
    while (out.length > 1 && ctx.measureText(out + '…').width > maxW) {
      out = out.slice(0, -1);
    }
    inkText(ctx, out + '…', x, y);
    ctx.font = origFont;
  }

  function paintLabel(ctx, x, y, w, h, subjectOverride, assets) {
    const theme = getActiveTheme();
    const font = getActiveFont();
    const fontName = labelFontStack({ family: `'${font.id}', 'Noto Sans Sinhala', sans-serif` });
    const wt = (n) => (state.boldText === false ? 400 : n);
    const radiusPx = frameGap().y < 0 ? 0 : Math.min(Math.min(w, h) * 0.25, (state.radius / 10) * (h * 0.045));
    const scaleFactor = (Number(state.fontScale) || 100) / 100;

    ctx.save();
    traceRoundedRect(ctx, x, y, w, h, radiusPx);
    ctx.clip();

    // Base background
    ctx.fillStyle = assets.bg ? '#ffffff' : (theme.bgSolid || '#ffffff');
    ctx.fillRect(x, y, w, h);

    if (assets.bg) {
      paintBackground(ctx, assets.bg, x, y, w, h);
    }

    // Optional white wash tint
    const tintAlpha = (Number(state.bgTint) || 0) / 100;
    if (tintAlpha > 0) {
      ctx.fillStyle = `rgba(255,255,255,${tintAlpha})`;
      ctx.fillRect(x, y, w, h);
    }

    if (assets.art) {
      const pos = assets.artPos || state.art;
      let ah = h * (pos.size / 100);
      let aw = ah * ((assets.art.naturalWidth || 1) / (assets.art.naturalHeight || 1));
      const maxW = (w * stickerWidth(pos.size)) / 100;
      if (isStickerPack() && aw > maxW) {
        ah *= maxW / aw;
        aw = maxW;
      }
      ctx.save();
      ctx.globalAlpha = state.art.opacity / 100;
      ctx.drawImage(assets.art, x + w * (pos.x / 100) - aw / 2, y + h * (pos.y / 100) - ah / 2, aw, ah);
      ctx.restore();
    }

    const activeFields = state.fieldsConfig.filter((f) => {
      if (!f.visible) return false;
      const val = f.key === 'subject' ? subjectOverride : (state.fieldsData[f.key] || '');
      return val.trim() !== '' || state.showEmptyFields;
    });
    const rowPercents = getRowSizes(activeFields, subjectOverride);
    const framed = (theme.stretch && !state.customBgSrc) || !!theme.lines || state.borderStyle === 'double';
    const padX = w * ((framed ? 0.062 : 0.042) * (frameSize().w / 100) + frameGap().x / 100);
    const padY = h * ((framed ? 0.085 : tightRows ? 0.03 : 0.045) * (frameSize().h / 100) + frameGap().y / 100);
    let curY = y + padY;
    const innerW = w - padX * 2;
    const gapY = h * (tightRows ? 0.015 : 0.03);

    // Header Banner
    if (state.showHeader) {
      const headerH = tightRows ? h * (titleBandHeight() / 100) : h * 0.16;
      const hdrRadius = h * 0.025;
      traceRoundedRect(ctx, x + padX, curY, innerW, headerH, hdrRadius);
      ctx.fillStyle = state.primaryColor;
      ctx.fill();

      let titleX = x + padX + w * 0.03;
      if (state.showCrest && assets.crest) {
        const cSize = headerH * 0.72;
        drawImageContain(ctx, assets.crest, titleX - w * 0.008, curY + (headerH - cSize) / 2, cSize, cSize);
        titleX += cSize + w * 0.015;
      }

      // Year Pill
      let rightEdge = x + padX + innerW - w * 0.026;
      if (state.yearBadge) {
        const pillFontSize = h * 0.048 * scaleFactor;
        ctx.font = `${wt(800)} ${pillFontSize}px ${fontName}`;
        const pillTextW = ctx.measureText(state.yearBadge).width;
        const pillW = pillTextW + w * 0.05;
        const pillH = headerH * 0.68;
        const pillX = rightEdge - pillW;
        const pillY = curY + (headerH - pillH) / 2;
        traceRoundedRect(ctx, pillX, pillY, pillW, pillH, pillH / 2);
        ctx.fillStyle = state.accentColor;
        ctx.fill();

        ctx.fillStyle = inkShown('badge');
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(state.yearBadge, pillX + pillW / 2, pillY + pillH / 2 + pillFontSize * 0.05);
        rightEdge = pillX - w * 0.02;
      }

      // Header title
      const titleFontSize = h * 0.06 * scaleFactor * sizeOf('title');
      ctx.font = `${wt(800)} ${titleFontSize}px ${fontName}`;
      ctx.fillStyle = inkShown('title');
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      drawTruncatedText(ctx, state.headerTitle || '', titleX, curY + headerH / 2 + titleFontSize * 0.04, Math.max(20, rightEdge - titleX));

      curY += headerH + gapY;
    }

    // Body area
    const bodyX = x + padX;
    const bodyY = curY;
    const bodyW = innerW;
    const bodyH = (y + h - padY) - curY;

    const showPhotoHere = state.showPhoto && !!assets.photo && state.layout !== 'card';
    let fieldsX = bodyX;
    let fieldsY = bodyY;
    let fieldsW = bodyW;
    let fieldsH = bodyH;

    // Helper for drawing photo
    const renderPhoto = (px, py, pw, ph) => {
      ctx.save();
      tracePhotoShape(ctx, px, py, pw, ph, state.photoShape);
      ctx.fillStyle = '#f1f5f9';
      ctx.fill();
      ctx.clip();
      drawImageCover(
        ctx,
        assets.photo,
        px,
        py,
        pw,
        ph,
        (Number(state.photoZoom) || 100) / 100,
        Number(state.photoX) || 0,
        Number(state.photoY) || 0
      );
      ctx.restore();

      const bw = (Number(state.photoBorderWidth) || 0) * (h / 320);
      if (bw > 0) {
        ctx.save();
        tracePhotoShape(ctx, px, py, pw, ph, state.photoShape);
        ctx.lineWidth = bw;
        ctx.strokeStyle = state.photoBorderColor;
        ctx.stroke();
        ctx.restore();
      }
    };

    const photoRatio = state.photoShape === 'oval' ? 0.82 : state.photoShape === 'arch' ? 0.85 : 1.0;

    if (showPhotoHere && (state.layout === 'left' || state.layout === 'right')) {
      const targetH = Math.min(bodyH * 0.96, h * (Math.min(92, (Number(state.photoSize) || 56) * 1.15) / 100));
      let ph = targetH;
      let pw = ph * photoRatio;
      const maxPw = bodyW * 0.36;
      if (pw > maxPw) {
        pw = maxPw;
        ph = pw / photoRatio;
      }
      const gapX = w * 0.032;
      const py = bodyY + (bodyH - ph) / 2;
      if (state.layout === 'left') {
        renderPhoto(bodyX, py, pw, ph);
        fieldsX = bodyX + pw + gapX;
      } else {
        renderPhoto(bodyX + bodyW - pw, py, pw, ph);
        fieldsX = bodyX;
      }
      fieldsW = bodyW - pw - gapX;
    } else if (showPhotoHere && state.layout === 'top') {
      const targetH = bodyH * 0.38 * ((Number(state.photoSize) || 56) / 56);
      const ph = Math.min(bodyH * 0.44, Math.max(bodyH * 0.24, targetH));
      const pw = ph * photoRatio;
      renderPhoto(bodyX + (bodyW - pw) / 2, bodyY, pw, ph);
      fieldsY = bodyY + ph + h * 0.02;
      fieldsH = bodyH - ph - h * 0.02;
    }

    fieldsW = Math.min(fieldsW, bodyW * (state.text.w / 100));
    fieldsX += w * (state.text.x / 100);
    fieldsY += h * (state.text.y / 100);

    // Fields card background
    const cardAlpha = (Number(state.cardOpacity) || 0) / 100;

    const fPadX = w * 0.032;
    const fPadY = h * (tightRows ? 0.01 : 0.028);
    const line = tightRows ? 1.25 : 1.48;
    const rowGap = tightRows ? h * 0.004 : 0;
    const rowSizes = rowPercents.map((v) => v * (h / 100));
    const rowsH = rowSizes.reduce((a, b) => a + b * line + rowGap, 0);
    const contentBlockH = Math.min(fieldsH, rowsH + fPadY * 2);
    const cardY = fieldsY + (fieldsH - contentBlockH) / 2;

    if (cardAlpha > 0) {
      traceRoundedRect(ctx, fieldsX, cardY, fieldsW, contentBlockH, h * 0.026);
      ctx.fillStyle = hexToRgba(state.cardBg, cardAlpha);
      ctx.fill();
    }

    let rowTop = cardY + (contentBlockH - rowsH) / 2;
    // Centred text moves as one block: labels in a column, values lined up beside them.
    const widest = (weight, pick) => Math.max(0, ...activeFields.map((f, i) => {
      ctx.font = `${wt(weight)} ${rowSizes[i]}px ${fontName}`;
      return pick(f);
    }));
    const lblMax = widest(700, (f) => ctx.measureText(`${f.label} :`).width);
    const valMax = widest(600, (f) => {
      const v = f.key === 'subject' ? subjectOverride : (state.fieldsData[f.key] || '');
      return v.trim() ? ctx.measureText(v).width : (fieldsW - fPadX * 2) * 0.35;
    });
    activeFields.forEach((f, idx) => {
      const rawVal = f.key === 'subject' ? subjectOverride : (state.fieldsData[f.key] || '');
      const rowFontSize = rowSizes[idx];
      const ry = rowTop + rowFontSize * line * 0.56;
      rowTop += rowFontSize * line + rowGap;
      const labelText = `${f.label} :`;
      const availW = fieldsW - fPadX * 2;

      ctx.font = `${wt(700)} ${rowFontSize}px ${fontName}`;
      const lblW = ctx.measureText(labelText).width;
      const gapText = w * 0.016;

      if (state.showFieldNames !== true) {
        ctx.font = `${wt(600)} ${rowFontSize}px ${fontName}`;
        ctx.fillStyle = lineInk(f.key, state.textColor);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        if (rawVal.trim()) {
          const used = Math.min(availW, ctx.measureText(rawVal).width);
          const shift = state.align === 'right' ? availW - used : state.align === 'center' ? (availW - used) / 2 : 0;
          drawTruncatedText(ctx, rawVal, fieldsX + fPadX + shift, ry, availW - shift);
        }
        drawFieldUnderline(ctx, fieldsX + fPadX, ry + rowFontSize * (tightRows ? 0.62 : 0.72), availW, h);
      } else if (state.align !== 'left') {
        const totalW = Math.min(availW, lblMax + gapText + valMax);
        const startX = state.align === 'right' ? fieldsX + fieldsW - fPadX - totalW : fieldsX + (fieldsW - totalW) / 2;

        ctx.font = `${wt(700)} ${rowFontSize}px ${fontName}`;
        ctx.fillStyle = lineInk(f.key, state.primaryColor);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        inkText(ctx, labelText, startX, ry);

        const vx = startX + lblMax + gapText;
        const vw = Math.max(10, startX + totalW - vx);
        if (rawVal.trim()) {
          ctx.font = `${wt(600)} ${rowFontSize}px ${fontName}`;
          ctx.fillStyle = lineInk(f.key, state.textColor);
          drawTruncatedText(ctx, rawVal, vx, ry, vw);
        }
        drawFieldUnderline(ctx, vx, ry + rowFontSize * (tightRows ? 0.62 : 0.72), vw, h);
      } else {
        const lx = fieldsX + fPadX;
        ctx.font = `${wt(700)} ${rowFontSize}px ${fontName}`;
        ctx.fillStyle = lineInk(f.key, state.primaryColor);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        inkText(ctx, labelText, lx, ry);

        const vx = lx + lblW + gapText;
        const vw = Math.max(10, fieldsX + fieldsW - fPadX - vx);
        if (rawVal.trim()) {
          ctx.font = `${wt(600)} ${rowFontSize}px ${fontName}`;
          ctx.fillStyle = lineInk(f.key, state.textColor);
          drawTruncatedText(ctx, rawVal, vx, ry, vw);
        }
        drawFieldUnderline(ctx, vx, ry + rowFontSize * (tightRows ? 0.62 : 0.72), vw, h);
      }
    });

    ctx.restore();

    // Outer label border
    const bw = (Number(state.borderWidth) || 0) * (h / 320);
    const bx = x + (w * frameGap().x) / 100;
    const by = y + (h * frameGap().y) / 100;
    const boxW = (w * frameSize().w) / 100;
    const boxH = (h * frameSize().h) / 100;
    if (state.borderStyle !== 'none' && state.borderStyle !== 'double' && bw > 0) {
      ctx.save();
      ctx.strokeStyle = state.frameColors && state.frameColors.length ? state.frameColors[(assets.index || 0) % state.frameColors.length] : state.borderColor;
      ctx.lineWidth = bw;
      if (state.borderStyle === 'dashed') {
        ctx.setLineDash([bw * 3.5, bw * 2.5]);
      }
      if (state.borderStyle === 'double') {
        traceRoundedRect(ctx, bx + bw / 2, by + bw / 2, boxW - bw, boxH - bw, radiusPx);
        ctx.stroke();
        ctx.lineWidth = Math.max(1, bw * 0.6);
        traceRoundedRect(ctx, bx + bw * 2.4, by + bw * 2.4, boxW - bw * 4.8, boxH - bw * 4.8, Math.max(0, radiusPx - bw * 1.5));
        ctx.stroke();
      } else {
        traceRoundedRect(ctx, bx + bw / 2, by + bw / 2, boxW - bw, boxH - bw, radiusPx);
        ctx.stroke();
      }
      ctx.restore();
    }
    paintFrameLines(ctx, theme, x, y, w, h);
  }

  function drawFieldUnderline(ctx, x, y, w, h) {
    if (state.lineStyle === 'none') return;
    ctx.save();
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.42)';
    ctx.lineWidth = Math.max(1, h * 0.004);
    if (state.lineStyle === 'dotted') {
      ctx.setLineDash([Math.max(2, h * 0.008), Math.max(2, h * 0.01)]);
    }
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
    ctx.restore();
  }

  async function renderSheetToCanvas(page = 0) {
    await document.fonts.ready;
    const dim = getSheetDimensionsMm();
    // 300 DPI: 1 inch = 25.4mm => 300 / 25.4 = 11.8110236 px/mm
    const pxPerMm = 300 / 25.4;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(dim.pageW * pxPerMm);
    canvas.height = Math.round(dim.pageH * pxPerMm);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(offset.x * pxPerMm, offset.y * pxPerMm);

    const assets = {
      bg: await loadImage(getActiveBgSrc()),
      photo: await loadImage(state.showPhoto ? getPhotoSrc() : ''),
      crest: await loadImage(state.showCrest ? state.crestSrc : '')
    };

    const marginPx = dim.margin * pxPerMm;
    const marginYPx = dim.marginY * pxPerMm;
    const gapPx = dim.gap * pxPerMm;
    const labelWPx = dim.labelW * pxPerMm;
    const labelHPx = dim.labelH * pxPerMm;

    const arts = [];
    const perPage = dim.cols * dim.rows;
    const total = labelTotal(dim);
    for (let i = page * perPage; i < total && i < (page + 1) * perPage; i++) arts.push(await artForExport(i));

    let idx = page * perPage;
    for (let r = 0; r < dim.rows; r++) {
      for (let c = 0; c < dim.cols && idx < total; c++) {
        const lx = marginPx + c * (labelWPx + gapPx);
        const ly = marginYPx + r * (labelHPx + gapPx);
        assets.art = arts[idx - page * perPage];
        assets.artPos = artPos(idx);
        assets.index = idx;
        drawLabelToCanvas(ctx, lx, ly, labelWPx, labelHPx, getSubjectForIndex(idx), assets);

        if (state.cutMarks) {
          ctx.save();
          ctx.strokeStyle = 'rgba(100, 116, 139, 0.55)';
          ctx.lineWidth = Math.max(1, 0.25 * pxPerMm);
          ctx.setLineDash([1.6 * pxPerMm, 1.2 * pxPerMm]);
          ctx.strokeRect(lx - 1, ly - 1, labelWPx + 2, labelHPx + 2);
          ctx.restore();
        }
        idx++;
      }
    }
    return { canvas, dim, pages: Math.ceil(total / perPage) };
  }

  async function exportSinglePng() {
    try {
      await document.fonts.ready;
      const dim = getSheetDimensionsMm();
      const targetW = 1400;
      const targetH = Math.round(targetW * (dim.labelH / dim.labelW));
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetW, targetH);

      const assets = {
        bg: await loadImage(getActiveBgSrc()),
        photo: await loadImage(state.showPhoto ? getPhotoSrc() : ''),
        crest: await loadImage(state.showCrest ? state.crestSrc : '')
      };
      const one = shownLabel();
      assets.art = await artForExport(one);
      assets.artPos = artPos(one);
      assets.index = one;
      drawLabelToCanvas(ctx, 0, 0, targetW, targetH, getSubjectForIndex(one), assets);
      triggerDownload(canvas.toDataURL('image/png'), `book-label-${safeSlug(state.fieldsData.name || 'student')}.png`);
      showToast(t('toastExportedPng'));
    } catch (err) {
      console.error(err);
      showToast(t('toastExportError'));
    }
  }

  async function exportSheetPng() {
    try {
      let pages = 1;
      for (let p = 0; p < pages; p++) {
        const out = await renderSheetToCanvas(p);
        pages = out.pages;
        triggerDownload(out.canvas.toDataURL('image/png'), `book-labels-A4-${safeSlug(state.fieldsData.name || 'sheet')}${pages > 1 ? `-${p + 1}` : ''}.png`);
      }
      showToast(t('toastExportedPng'));
    } catch (err) {
      console.error(err);
      showToast(t('toastExportError'));
    }
  }

  async function exportSheetPdf() {
    try {
      if (!window.jspdf || !window.jspdf.jsPDF) {
        window.print();
        return;
      }
      const { canvas, dim, pages } = await renderSheetToCanvas();
      const imgData = canvas.toDataURL('image/jpeg', 0.96);
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({
        orientation: state.orientation,
        unit: 'mm',
        format: 'a4',
        compress: true
      });
      pdf.addImage(imgData, 'JPEG', 0, 0, dim.pageW, dim.pageH, undefined, 'FAST');
      for (let p = 1; p < pages; p++) {
        const next = await renderSheetToCanvas(p);
        pdf.addPage('a4', state.orientation);
        pdf.addImage(next.canvas.toDataURL('image/jpeg', 0.96), 'JPEG', 0, 0, dim.pageW, dim.pageH, undefined, 'FAST');
      }
      pdf.save(`book-labels-A4-${safeSlug(state.fieldsData.name || 'sheet')}.pdf`);
      showToast(t('toastExportedPdf'));
    } catch (err) {
      console.error(err);
      showToast(t('toastExportError'));
    }
  }

  function safeSlug(str) {
    return String(str).trim().replace(/[^\w\u0D80-\u0DFF-]+/g, '-').slice(0, 32) || 'label';
  }

  function triggerDownload(dataUrl, filename) {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        document.querySelectorAll('.tab-panel').forEach((p) => {
          p.classList.toggle('active', p.id === `panel-${btn.dataset.tab}`);
        });
      });
    });

    // Language switch
    const switchLang = (lang) => {
      if (state.lang === lang) return;
      state.lang = lang;
      // Gently switch auto labels if still matching previous language defaults
      state.fieldsConfig.forEach((f) => {
        const def = JMC_FIELD_DEFAULTS.find((d) => d.key === f.key);
        if (!def) return;
        if (f.label === def.labelSi || f.label === def.labelEn) {
          f.label = lang === 'si' ? def.labelSi : def.labelEn;
        }
      });
      if (state.headerTitle === 'පොත් ලේබලය' && lang === 'en') state.headerTitle = 'BOOK LABEL';
      if (state.headerTitle === 'BOOK LABEL' && lang === 'si') state.headerTitle = 'පොත් ලේබලය';
      applyLanguage();
      renderFieldConfigList();
      syncControlsFromState();
      renderPreview();
    };
    document.getElementById('langSiBtn').addEventListener('click', () => switchLang('si'));
    document.getElementById('langEnBtn').addEventListener('click', () => switchLang('en'));

    // View mode switch
    document.getElementById('viewSheetBtn').addEventListener('click', () => {
      state.viewMode = 'sheet';
      syncControlsFromState();
      fitZoom();
    });
    document.getElementById('viewSingleBtn').addEventListener('click', () => {
      state.viewMode = 'single';
      syncControlsFromState();
      fitZoom();
    });

    // Topbar actions
    document.getElementById('btnPrint').addEventListener('click', () => window.print());
    document.getElementById('btnExportPng').addEventListener('click', exportSheetPng);
    document.getElementById('btnExportPdf').addEventListener('click', exportSheetPdf);
    document.getElementById('btnExportSinglePng').addEventListener('click', exportSinglePng);

    // Zoom
    document.getElementById('btnZoomIn').addEventListener('click', () => {
      state.zoom = Math.min(1.6, +(state.zoom + 0.1).toFixed(2));
      renderPreview();
    });
    document.getElementById('btnZoomOut').addEventListener('click', () => {
      state.zoom = Math.max(0.25, +(state.zoom - 0.1).toFixed(2));
      renderPreview();
    });
    document.getElementById('btnZoomFit').addEventListener('click', fitZoom);

    // Header details
    document.getElementById('inputHeaderTitle').addEventListener('input', (e) => {
      state.headerTitle = e.target.value;
      renderPreview();
    });
    document.getElementById('inputYearBadge').addEventListener('input', (e) => {
      state.yearBadge = e.target.value;
      renderPreview();
    });
    document.getElementById('toggleShowHeader').addEventListener('change', (e) => {
      state.showHeader = e.target.checked;
      const hfw = document.getElementById('headerFieldsWrap');
      if (hfw) hfw.style.display = state.showHeader ? 'grid' : 'none';
      renderPreview();
    });

    // Student fields
    const fieldMap = {
      inputName: 'name',
      inputSchool: 'school',
      inputGrade: 'grade',
      inputYear: 'year',
      inputSubject: 'subject',
      inputRoll: 'roll',
      inputPhone: 'phone',
      inputTeacher: 'teacher'
    };
    Object.entries(fieldMap).forEach(([id, key]) => {
      document.getElementById(id).addEventListener('input', (e) => {
        state.fieldsData[key] = e.target.value;
        renderPreview();
      });
    });

    document.getElementById('toggleShowEmptyFields').addEventListener('change', (e) => {
      state.showEmptyFields = e.target.checked;
      renderPreview();
    });

    // Batch subjects
    document.getElementById('toggleBatchSubjects').addEventListener('change', (e) => {
      state.batchMode = e.target.checked;
      document.getElementById('batchSubjectsBox').style.display = state.batchMode ? 'flex' : 'none';
      renderPreview();
    });
    document.getElementById('btnSubjectsDone').addEventListener('click', () => {
      const editor = document.getElementById('subjectEditor');
      editor.open = false;
      editor.scrollIntoView({ block: 'nearest' });
    });
    document.getElementById('inputBatchSubjects').addEventListener('input', (e) => {
      state.batchSubjects = e.target.value;
      renderSubjectCounts();
      renderPreview();
    });
    document.getElementById('btnFillSubjectsSi').addEventListener('click', () => {
      state.batchSubjects = JMC_SUBJECT_PRESETS.si.slice(0, fillCount()).join('\n');
      document.getElementById('inputBatchSubjects').value = state.batchSubjects;
      renderSubjectCounts();
      renderPreview();
    });
    document.getElementById('btnFillSubjectsEn').addEventListener('click', () => {
      state.batchSubjects = JMC_SUBJECT_PRESETS.en.slice(0, fillCount()).join('\n');
      document.getElementById('inputBatchSubjects').value = state.batchSubjects;
      renderSubjectCounts();
      renderPreview();
    });
    document.getElementById('btnClearSubjects').addEventListener('click', () => {
      state.batchSubjects = '';
      document.getElementById('inputBatchSubjects').value = '';
      renderSubjectCounts();
      renderPreview();
    });

    document.getElementById('btnResetFieldLabels').addEventListener('click', () => {
      state.fieldsConfig = state.fieldsConfig.map((f) => {
        const def = JMC_FIELD_DEFAULTS.find((d) => d.key === f.key);
        return { ...f, label: def ? (state.lang === 'si' ? def.labelSi : def.labelEn) : f.label };
      });
      renderFieldConfigList();
      renderPreview();
    });

    // Photo Controls
    document.getElementById('toggleShowPhoto').addEventListener('change', (e) => {
      state.showPhoto = e.target.checked;
      renderPreview();
    });
    bindDropzone('photoDropzone', 'inputPhotoFile', (dataUrl, name) => {
      state.photoSrc = dataUrl;
      state.photoName = name;
      state.showPhoto = true;
      syncControlsFromState();
      renderPreview();
    });
    document.getElementById('btnSamplePhoto').addEventListener('click', () => {
      state.photoSrc = 'assets/sample-student.svg';
      state.photoName = 'Sample Student';
      state.showPhoto = true;
      syncControlsFromState();
      renderPreview();
    });
    document.getElementById('btnRemovePhoto').addEventListener('click', () => {
      state.photoSrc = '';
      state.photoName = '';
      state.showPhoto = false;
      syncControlsFromState();
      renderPreview();
    });
    document.getElementById('selectPhotoShape').addEventListener('change', (e) => {
      state.photoShape = e.target.value;
      renderPreview();
    });
    bindRange('rangePhotoSize', 'valPhotoSize', 'photoSize', (v) => `${v}%`);
    bindRange('rangePhotoZoom', 'valPhotoZoom', 'photoZoom', (v) => `${v}%`);
    bindRange('rangePhotoX', 'valPhotoX', 'photoX', (v) => `${v}`);
    bindRange('rangePhotoY', 'valPhotoY', 'photoY', (v) => `${v}`);
    bindRange('rangePhotoBorderW', 'valPhotoBorderW', 'photoBorderWidth', (v) => `${v}`);
    document.getElementById('inputPhotoBorderColor').addEventListener('input', (e) => {
      state.photoBorderColor = e.target.value;
      renderPreview();
    });

    // Crest Controls
    document.getElementById('toggleShowCrest').addEventListener('change', (e) => {
      state.showCrest = e.target.checked;
      renderPreview();
    });
    bindDropzone('crestDropzone', 'inputCrestFile', (dataUrl, name) => {
      state.crestSrc = dataUrl;
      state.crestName = name;
      state.showCrest = true;
      syncControlsFromState();
      renderPreview();
    });
    document.getElementById('btnSampleCrest').addEventListener('click', () => {
      state.crestSrc = 'assets/sample-crest.svg';
      state.crestName = 'Sample Crest';
      state.showCrest = true;
      syncControlsFromState();
      renderPreview();
    });
    document.getElementById('btnRemoveCrest').addEventListener('click', () => {
      state.crestSrc = '';
      state.crestName = '';
      state.showCrest = false;
      syncControlsFromState();
      renderPreview();
    });

    // Background image controls
    bindDropzone('bgDropzone', 'inputBgFile', (dataUrl, name) => {
      if (!state.customBgSrc) state.bgBefore = { bgTint: state.bgTint, cardOpacity: state.cardOpacity };
      state.bg = createDefaultState().bg;
      state.bgTint = 20;
      state.cardOpacity = hasArt() ? 0 : 60;
      state.customBgSrc = dataUrl;
      state.customBgName = name;
      syncControlsFromState();
      renderPreview();
    });
    document.getElementById('btnRemoveBg').addEventListener('click', () => {
      state.customBgSrc = '';
      state.customBgName = '';
      Object.assign(state, state.bgBefore || { bgTint: 0 });
      if (hasArt()) state.cardOpacity = 0;
      syncControlsFromState();
      renderPreview();
    });
    bindRange('rangeBgTint', 'valBgTint', 'bgTint', (v) => `${v}%`);
    bindRange('rangeCardOpacity', 'valCardOpacity', 'cardOpacity', (v) => `${v}%`);

    // Layout selector
    document.querySelectorAll('#layoutGrid .layout-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.layout = btn.dataset.layout;
        syncControlsFromState();
        renderPreview();
      });
    });

    // Color pickers
    ['inputPrimaryColor', 'inputAccentColor', 'inputTextColor', 'inputCardBg', 'inputBorderColor'].forEach((id) => {
      const key = id.replace('input', '');
      const stateKey = key.charAt(0).toLowerCase() + key.slice(1);
      document.getElementById(id).addEventListener('input', (e) => {
        state[stateKey] = e.target.value;
        renderPreview();
      });
    });

    // Typography & Border
    document.getElementById('selectEnFont').addEventListener('change', (e) => {
      state.enFontId = e.target.value;
      renderPreview();
    });
    document.getElementById('toggleBoldText').addEventListener('change', (e) => {
      state.boldText = e.target.checked;
      renderPreview();
    });
    document.getElementById('selectFont').addEventListener('change', (e) => {
      state.fontId = e.target.value;
      syncFontRemove(state.fontId);
      renderPreview();
    });
    bindRange('rangeFontScale', 'valFontScale', 'fontScale', (v) => `${v}%`);
    Object.keys(createDefaultState().sizes).forEach((k) => {
      document.getElementById(`size_${k}`).addEventListener('input', (e) => {
        state.sizes = { ...createDefaultState().sizes, ...state.sizes, [k]: Number(e.target.value) };
        document.getElementById(`sizeVal_${k}`).textContent = `${e.target.value}%`;
        renderPreview();
      });
    });
    document.getElementById('selectLineStyle').addEventListener('change', (e) => {
      state.lineStyle = e.target.value;
      renderPreview();
    });
    document.getElementById('toggleFieldNames').addEventListener('change', (e) => {
      state.showFieldNames = e.target.checked;
      renderPreview();
    });
    document.getElementById('selectAlign').addEventListener('change', (e) => {
      state.align = e.target.value;
      renderPreview();
    });
    document.getElementById('selectBorderStyle').addEventListener('change', (e) => {
      state.borderStyle = e.target.value;
      if (state.borderStyle === 'double') blackFrame('double');
      renderPreview();
    });
    bindRange('rangeBorderWidth', 'valBorderWidth', 'borderWidth', (v) => `${v}`);
    bindRange('rangeRadius', 'valRadius', 'radius', (v) => `${v}px`);

    // Sheet settings
    document.getElementById('selectOrientation').addEventListener('change', (e) => {
      state.orientation = e.target.value;
      fitZoom();
    });
    document.getElementById('selectGridPreset').addEventListener('change', (e) => {
      const preset = JMC_GRID_PRESETS.find((g) => g.id === e.target.value);
      state.gridPreset = e.target.value;
      if (preset && preset.id !== 'custom') {
        state.cols = preset.cols;
        state.rows = preset.rows;
        state.marginMm = preset.marginMm;
        state.gapMm = preset.gapMm;
      }
      syncControlsFromState();
      renderPreview();
    });
    ['inputCols', 'inputRows', 'inputMargin', 'inputGap'].forEach((id) => {
      document.getElementById(id).addEventListener('input', (e) => {
        const val = Number(e.target.value);
        if (state.gridPreset === 'size') Object.assign(state, { cols: getSheetDimensionsMm().cols, rows: getSheetDimensionsMm().rows, marginMm: 5 });
        if (id === 'inputCols') state.cols = Math.max(1, Math.min(5, val || 1));
        if (id === 'inputRows') state.rows = Math.max(1, Math.min(8, val || 1));
        if (id === 'inputMargin') state.marginMm = Math.max(0, Math.min(25, val));
        if (id === 'inputGap') state.gapMm = Math.max(0, Math.min(15, val));
        state.gridPreset = 'custom';
        document.getElementById('selectGridPreset').value = 'custom';
        renderPreview();
      });
    });
    document.getElementById('toggleCutMarks').addEventListener('change', (e) => {
      state.cutMarks = e.target.checked;
      renderPreview();
    });

    // Saved Presets
    document.getElementById('btnSavePreset').addEventListener('click', () => {
      const nameInput = document.getElementById('inputPresetName');
      const name = nameInput.value.trim() || state.fieldsData.name.trim() || 'Book Label Design';
      const list = loadPresets();
      list.unshift({
        name,
        date: new Date().toLocaleDateString(),
        data: JSON.parse(JSON.stringify(state))
      });
      savePresets(list.slice(0, 20));
      nameInput.value = '';
      renderPresetsList();
      showToast(t('toastSaved'));
    });

    document.getElementById('btnExportJson').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      triggerDownload(url, `jmc-label-${safeSlug(state.fieldsData.name || 'design')}.json`);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    document.getElementById('inputImportJson').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const base = createDefaultState();
          state = {
            ...base,
            ...parsed,
            fieldsData: { ...base.fieldsData, ...(parsed.fieldsData || {}) },
            fieldsConfig: orderFields(parsed.fieldsConfig || base.fieldsConfig)
          };
          state.art = { ...createDefaultState().art, ...state.art };
          updateWording(state);
          applyLanguage();
          renderFieldConfigList();
          syncControlsFromState();
          fitZoom();
          showToast(t('toastLoaded'));
        } catch {
          showToast(t('toastExportError'));
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btnResetAll').addEventListener('click', () => {
      if (!confirm('විස්තර සහ design එක සේරම මුල් තත්ත්වයට දාන්නද?')) return;
      remember(true);
      const keepLang = state.lang;
      state = createDefaultState();
      if (keepLang === 'en') {
        state.lang = 'en';
        state.headerTitle = 'BOOK LABEL';
        state.fieldsConfig = JMC_FIELD_DEFAULTS.map((f) => ({ key: f.key, label: f.labelEn, visible: f.visible }));
      }
      localStorage.removeItem(STORAGE_KEY);
      applyLanguage();
      renderFieldConfigList();
      syncControlsFromState();
      fitZoom();
      showToast(t('toastReset'));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) fitZoom();
    });
  }

  function bindRange(rangeId, badgeId, stateKey, format) {
    document.getElementById(rangeId).addEventListener('input', (e) => {
      const v = Number(e.target.value);
      state[stateKey] = v;
      document.getElementById(badgeId).textContent = format(v);
      renderPreview();
    });
  }

  // Tap the number beside a slider to type an exact value, then press Enter.
  function typeableBadge(badge, input) {
    badge.classList.add('typeable');
    badge.tabIndex = 0;
    badge.setAttribute('role', 'button');
    badge.title = 'ගාණ type කරන්න';
    const open = (e) => {
      e.preventDefault();
      const box = document.createElement('input');
      box.type = 'text';
      box.inputMode = 'decimal';
      box.enterKeyHint = 'done';
      box.className = 'badge-input';
      box.value = Math.round(Number(input.value) * 10) / 10;
      let done = false;
      const close = (apply) => {
        if (done) return;
        done = true;
        const v = parseFloat(box.value.replace(',', '.'));
        box.remove();
        badge.hidden = false;
        if (!apply || !Number.isFinite(v)) return;
        input.value = v; // the slider keeps it inside its own limits
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };
      box.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') { ev.preventDefault(); close(true); }
        if (ev.key === 'Escape') close(false);
      });
      box.addEventListener('blur', () => close(true));
      box.addEventListener('click', (ev) => ev.preventDefault());
      badge.hidden = true;
      badge.after(box);
      box.focus();
      box.select();
    };
    badge.addEventListener('click', open);
    badge.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(e); });
  }

  // − / + buttons around every slider, and a reset for the text sizes.
  function enhanceControls() {
    document.querySelectorAll('input[type="range"]').forEach((input) => {
      const row = document.createElement('div');
      row.className = 'stepper';
      input.before(row);
      // − / + keep their old jumps; typing and dragging can use any whole number.
      const nudge = Number(input.step) || 1;
      if (nudge > 1) input.step = 1;
      const head = row.previousElementSibling;
      const badge = head && head.querySelector('.field-value-badge');
      if (badge) typeableBadge(badge, input);
      const button = (text, dir) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = text;
        b.addEventListener('click', () => {
          input.value = Number(input.value) + dir * nudge;
          input.dispatchEvent(new Event('input', { bubbles: true }));
        });
        return b;
      };
      row.append(button('−', -1), input, button('+', 1));
      // If the page starts scrolling instead, put the old value back.
      let before = input.value;
      input.addEventListener('pointerdown', () => { before = input.value; });
      input.addEventListener('pointercancel', () => {
        input.value = before;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });

    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'btn btn-sm';
    reset.textContent = 'අකුරු ප්‍රමාණ Reset';
    reset.addEventListener('click', () => {
      state.fontScale = 100;
      state.sizes = createDefaultState().sizes;
      syncControlsFromState();
      renderPreview();
    });
    document.getElementById('size_other').closest('.field').append(reset);
    window.addEventListener('beforeprint', renderNow);
  }

  // Free picture layer under the text: upload, sliders, and drag on the single preview.
  const ART_KEYS = ['size', 'x', 'y', 'opacity', 'line', 'cut'];
  const TEXT_KEYS = ['x', 'y', 'w'];
  let dragTarget = 'lock';

  const picturesOpen = () => document.getElementById('art_size').closest('.tab-panel').classList.contains('active');

  function syncTextControls() {
    TEXT_KEYS.forEach((k) => {
      document.getElementById(`text_${k}`).value = state.text[k];
      document.getElementById(`textVal_${k}`).textContent = `${Math.round(state.text[k])}%`;
    });
  }

  function setDragTarget(target) {
    dragTarget = target;
    document.getElementById('dragLockBtn').classList.toggle('active', target === 'lock');
    document.getElementById('dragArtBtn').classList.toggle('active', target === 'art');
    document.getElementById('dragTextBtn').classList.toggle('active', target === 'text');
    document.getElementById('stageScrollMark').dataset.drag = target;
    updateTouch();
  }

  function updateTouch() {
    const on = dragTarget === 'text' || (dragTarget === 'art' && hasArt());
    ['singleLabelMount', 'printSheetContainer'].forEach((id) => {
      document.getElementById(id).style.touchAction = on ? 'none' : '';
    });
  }

  function syncArtControls() {
    syncArtPicker();
    const shown = artPick === null ? state.art : { ...state.art, ...artPos(artPick) };
    ART_KEYS.forEach((k) => {
      document.getElementById(`art_${k}`).value = shown[k];
      document.getElementById(`artVal_${k}`).textContent = `${Math.round(shown[k])}${k === 'line' || k === 'cut' ? '' : '%'}`;
    });
    document.getElementById('art_lineColor').value = state.art.lineColor || '#1e293b';
    const packSize = document.getElementById('rangePackSize');
    if (packSize) {
      packSize.value = state.art.size;
      document.getElementById('packSizeVal').textContent = `${Math.round(state.art.size)}%`;
    }
    const frameThick = document.getElementById('rangeFrameThick');
    if (frameThick) {
      frameThick.value = state.borderWidth;
      document.getElementById('frameThickVal').textContent = `${state.borderWidth}`;
    }
    document.getElementById('artName').textContent = state.pack.length ? `පින්තූර ${state.pack.length}ක් · ලේබල් ${state.cols * state.rows} (එකකට එකක්)` : state.art.name || 'පින්තූරයක් නැත';
    updateTouch();
    syncTextControls();
  }

  function startPictureMode() {
    if (hasArt()) return;
    state.art.before = { cardOpacity: state.cardOpacity, showPhoto: state.showPhoto };
    state.cardOpacity = 0;
    state.showPhoto = false;
  }

  function usePack(items) {
    startPictureMode();
    clearArtAdjust();
    state.pack = items;
    state.viewMode = 'sheet';
    syncControlsFromState();
    fitZoom();
  }

  function renderPackCards() {
    const packGrid = document.getElementById('packGrid');
    if (packGrid && window.JMC_PACK_LIST) {
      packGrid.innerHTML = window.JMC_PACK_LIST.map((pack) => `
        <button type="button" class="pack-card" data-pack="${pack.id}">
          <img src="${resolveAsset(pack.thumb)}" alt="" />
          <span>${escapeHtml(state.lang === 'si' ? pack.nameSi : pack.nameEn)}</span>
          <small>රූප 12</small>
        </button>`).join('');
      packGrid.querySelectorAll('[data-pack]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const theme = JMC_THEMES.find((x) => x.pack === btn.dataset.pack);
          if (theme) {
            state.themeId = theme.id;
            state.frameColors = [...theme.frameColors];
            state.borderColor = theme.borderColor;
            state.primaryColor = theme.primary;
            state.accentColor = theme.accent;
            state.showHeader = false;
            state.layout = 'card';
            state.borderStyle = 'solid';
            state.borderWidth = 4;
            state.radius = 18;
            state.art.size = 72;
            state.art.x = 79;
            state.art.line = 0;
            state.art.y = 57;
            state.text = { ...state.text, w: 68 };
          }
          usePack([...window.JMC_PACKS[btn.dataset.pack]]);
        });
      });
    }
  }

  function bindPack() {
    document.getElementById('btnAnimalPack').addEventListener('click', () => usePack([...window.JMC_PACKS.animals]));
    renderPackCards();
    const packSize = document.getElementById('rangePackSize');
    if (packSize) {
      packSize.addEventListener('input', (e) => {
        state.art.size = Number(e.target.value);
        syncArtControls();
        renderPreview();
      });
    }
    const frameThick = document.getElementById('rangeFrameThick');
    if (frameThick) {
      frameThick.addEventListener('input', (e) => {
        state.borderWidth = Number(e.target.value);
        state.borderStyle = 'solid';
        syncArtControls();
        renderPreview();
      });
    }
    document.getElementById('inputPackFiles').addEventListener('change', (e) => {
      loadPack([...e.target.files]);
      e.target.value = '';
    });
  }

  async function loadPack(list) {
    const files = list.filter((f) => f.type.startsWith('image/')).slice(0, 40);
    if (!files.length) return;
    const items = await Promise.all(files.map((f) => new Promise((resolve) => readImageFile(f, resolve, 420))));
    usePack(items);
    const total = getSheetDimensionsMm().cols * getSheetDimensionsMm().rows;
    showToast(`පින්තූර ${items.length}ක් → ලේබල් ${total}ට`);
  }

  function bindArtLayer() {
    bindArtPicker();
    bindLabelEditor();
    bindDropzone('artDropzone', 'inputArtFile', (dataUrl, name) => {
      startPictureMode();
      clearArtAdjust();
      state.pack = [];
      Object.assign(state.art, { src: dataUrl, name });
      state.viewMode = 'single';
      syncControlsFromState();
      fitZoom();
    }, loadPack);
    document.getElementById('btnRemoveArt').addEventListener('click', () => {
      Object.assign(state, state.art.before || {});
      state.art = createDefaultState().art;
      state.pack = [];
      clearArtAdjust();
      syncControlsFromState();
      renderPreview();
    });
    ART_KEYS.forEach((k) => {
      document.getElementById(`art_${k}`).addEventListener('input', (e) => {
        if (artPick !== null && (k === 'size' || k === 'x' || k === 'y')) setArtPos(artPick, { [k]: Number(e.target.value) });
        else state.art[k] = Number(e.target.value);
        syncArtControls();
        renderPreview();
      });
    });

    document.getElementById('art_lineColor').addEventListener('input', (e) => {
      state.art.lineColor = e.target.value;
      renderPreview();
    });

    document.getElementById('dragLockBtn').addEventListener('click', () => setDragTarget('lock'));
    document.getElementById('dragArtBtn').addEventListener('click', () => setDragTarget('art'));
    document.getElementById('dragTextBtn').addEventListener('click', () => setDragTarget('text'));
    TEXT_KEYS.forEach((k) => {
      document.getElementById(`text_${k}`).addEventListener('input', (e) => {
        state.text = { ...state.text, [k]: Number(e.target.value) };
        syncTextControls();
        renderPreview();
      });
    });
    document.getElementById('btnResetText').addEventListener('click', () => {
      state.text = createDefaultState().text;
      syncTextControls();
      renderPreview();
    });

    // Drag works on the single label and on any label in the A4 sheet.
    let drag = null;
    ['singleLabelMount', 'printSheetContainer'].forEach((id) => {
      const host = document.getElementById(id);
      host.addEventListener('pointerdown', (e) => {
        const label = e.target.closest('.book-label');
        const own = label && label.closest('.label-cell');
        if (own && picking()) { pickEdit(Number(own.dataset.i)); return; }
        if (!label || dragTarget === 'lock' || (dragTarget === 'art' && !hasArt())) return;
        e.preventDefault();
        const cell = label.closest('.label-cell');
        if (dragTarget === 'art' && cell && picturesOpen() && Number(cell.dataset.i) !== artPick) pickArt(Number(cell.dataset.i));
        host.setPointerCapture(e.pointerId);
        const from = dragTarget === 'art' ? (artPick === null ? state.art : artPos(artPick)) : state.text;
        drag = { px: e.clientX, py: e.clientY, x: from.x, y: from.y, box: label.getBoundingClientRect() };
      });
      host.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const min = dragTarget === 'art' ? 0 : -60;
        const max = dragTarget === 'art' ? 100 : 60;
        const clamp = (v) => Math.round(Math.max(min, Math.min(max, v)));
        const x = clamp(drag.x + ((e.clientX - drag.px) / drag.box.width) * 100);
        const y = clamp(drag.y + ((e.clientY - drag.py) / drag.box.height) * 100);
        if (dragTarget === 'art') {
          if (artPick === null) Object.assign(state.art, { x, y });
          else setArtPos(artPick, { x, y });
          syncArtControls();
        } else {
          state.text = { ...state.text, x, y };
          syncTextControls();
        }
        renderPreview();
      });
      ['pointerup', 'pointercancel'].forEach((n) => host.addEventListener(n, () => { drag = null; }));
      // A tap on a label (with the picture tab open) chooses it; a second tap lets go.
      host.addEventListener('click', (e) => {
        const cell = e.target.closest('.label-cell');
        if (cell && picking()) { pickEdit(Number(cell.dataset.i)); return; }
        if (!cell || dragTarget === 'art' || !hasArt() || !picturesOpen()) return;
        const i = Number(cell.dataset.i);
        pickArt(i === artPick ? null : i);
      });
    });
    setDragTarget(window.matchMedia('(pointer: coarse)').matches ? 'lock' : 'art');
  }

  const EXTRA_INPUTS = { inputNameEn: 'nameEn', inputSchoolEn: 'schoolEn' };

  function syncEnglishHints() {
    document.getElementById('inputNameEn').placeholder = toEnglish(state.fieldsData.name);
    document.getElementById('inputSchoolEn').placeholder = toEnglish(state.fieldsData.school);
  }

  const FRAME_KEYS = ['frameW', 'frameH'];

  // The slider's top end is exactly on the cut mark.
  function syncFrameSliders() {
    const max = frameMax();
    const size = frameSize();
    [['frameW', max.w, size.w], ['frameH', max.h, size.h]].forEach(([id, top, value]) => {
      const el = document.getElementById(id);
      el.max = Math.ceil(top * 2) / 2;
      el.value = value >= top ? el.max : value;
      document.getElementById(`${id}Val`).textContent = value >= top && top > 100 ? 'කැපුම් ඉරට' : `${Math.round(value)}%`;
    });
  }

  function syncSizeInputs() {
    ['labelWcm', 'labelHcm', 'labelCount'].forEach((id) => {
      const el = document.getElementById(id);
      if (el !== document.activeElement) el.value = id === 'labelCount' ? state[id] || '' : state[id];
    });
    // With an own size, columns, rows and margin are worked out automatically.
    const auto = state.gridPreset === 'size';
    const dim = getSheetDimensionsMm();
    const shown = { inputCols: auto ? dim.cols : state.cols, inputRows: auto ? dim.rows : state.rows, inputMargin: auto ? Math.round(dim.margin * 10) / 10 : state.marginMm };
    Object.entries(shown).forEach(([id, v]) => {
      const el = document.getElementById(id);
      el.disabled = auto && id === 'inputMargin';
      if (el !== document.activeElement) el.value = v;
    });
  }

  function syncExtraControls() {
    FRAME_KEYS.forEach((k) => {
      document.getElementById(k).value = state[k];
    });
    syncFrameSliders();
    syncSizeInputs();
    Object.entries(EXTRA_INPUTS).forEach(([id, key]) => {
      document.getElementById(id).value = state.fieldsData[key] || '';
      document.getElementById(id).placeholder = toEnglish(state.fieldsData[key.replace('En', '')]);
    });
    ['zoom', 'x', 'y'].forEach((k) => {
      document.getElementById(`bg_${k}`).value = state.bg[k];
      document.getElementById(`bgVal_${k}`).textContent = `${state.bg[k]}%`;
    });
  }

  function blackFrame(style) {
    Object.assign(state, { borderStyle: style, borderColor: '#000000', borderWidth: style === 'double' ? 2 : 3 });
    syncControlsFromState();
    renderPreview();
  }

  function bindSizeControls() {
    ['labelWcm', 'labelHcm'].forEach((id) => {
      const el = document.getElementById(id);
      const apply = () => {
        const v = Number(el.value);
        if (!(v >= (id === 'labelWcm' ? 2 : 1.5) && v <= 29)) return;
        state[id] = v;
        if (state.gridPreset !== 'size') Object.assign(state, { gridPreset: 'size', gapMm: 3 });
        syncControlsFromState();
        fitZoom();
        renderPreview();
      };
      el.addEventListener('input', apply);
      el.addEventListener('change', apply);
      el.addEventListener('blur', syncSizeInputs);
    });
    document.getElementById('labelCount').addEventListener('input', (e) => {
      state.labelCount = Math.max(0, Math.min(200, Math.floor(Number(e.target.value) || 0)));
      renderPreview();
    });
    document.getElementById('btnFrameEdge').addEventListener('click', () => {
      const max = frameMax();
      Object.assign(state, { frameW: Math.ceil(max.w * 2) / 2, frameH: Math.ceil(max.h * 2) / 2 });
      syncExtraControls();
      renderPreview();
    });
  }

  function bindExtraControls() {
    bindSizeControls();
    FRAME_KEYS.forEach((k) => {
      document.getElementById(k).addEventListener('input', (e) => {
        state[k] = Number(e.target.value);
        syncExtraControls();
        renderPreview();
      });
    });
    document.getElementById('btnBlackSingle').addEventListener('click', () => blackFrame('solid'));
    document.getElementById('btnBlackDouble').addEventListener('click', () => blackFrame('double'));
    Object.entries(EXTRA_INPUTS).forEach(([id, key]) => {
      document.getElementById(id).addEventListener('input', (e) => {
        state.fieldsData[key] = e.target.value;
        renderPreview();
      });
    });
    ['zoom', 'x', 'y'].forEach((k) => {
      document.getElementById(`bg_${k}`).addEventListener('input', (e) => {
        state.bg = { ...state.bg, [k]: Number(e.target.value) };
        syncExtraControls();
        renderPreview();
      });
    });
  }

  // ==================== INIT ====================
  // ==================== MANY CHILDREN ====================
  // One line per child: name, grade, English name. Each child gets a full set of labels.
  function kidList() {
    if (!state.kidsOn) return [];
    return String(state.kidsText || '').split(/\r?\n/).map((line) => {
      const [name = '', grade = '', nameEn = ''] = line.split(/[,\t]/).map((v) => v.trim());
      return { name, grade, nameEn };
    }).filter((k) => k.name);
  }

  const MAX_LABELS = 360;

  function kidOf(i) {
    const kids = kidList();
    return kids.length ? Math.min(kids.length - 1, Math.floor(i / labelBase(getSheetDimensionsMm()))) : -1;
  }

  function withKid(i, draw) {
    const n = kidOf(i);
    if (n < 0) return draw();
    const kid = kidList()[n];
    const { fieldsData } = state;
    state.fieldsData = { ...fieldsData, name: kid.name, nameEn: kid.nameEn, grade: kid.grade || fieldsData.grade };
    try {
      return draw();
    } finally {
      state.fieldsData = fieldsData;
    }
  }

  function syncKids() {
    document.getElementById('toggleKids').checked = !!state.kidsOn;
    document.getElementById('kidsBox').hidden = !state.kidsOn;
    const box = document.getElementById('inputKids');
    if (box !== document.activeElement) box.value = state.kidsText || '';
    const n = kidList().length;
    const each = labelBase(getSheetDimensionsMm());
    document.getElementById('kidsNote').textContent = n
      ? `ළමයි ${n} × ලේබල් ${each} = ${n * each}${n * each > MAX_LABELS ? ` (එකවර උපරිම ${MAX_LABELS}යි)` : ''}`
      : 'එක පේළියකට එක ළමයෙක්: නම, ශ්‍රේණිය, English නම (අන්තිම දෙක අවශ්‍ය නෑ)';
  }

  // ==================== UNDO ====================
  const past = [];
  let lastSaved = '';
  let lastPushAt = 0;
  let quietUntil = 0;

  function remember(force) {
    const json = JSON.stringify(state);
    if (json === lastSaved) return;
    const now = Date.now();
    // Quick changes in a row (dragging a slider) count as one step.
    if (lastSaved && now > quietUntil && (force || now - lastPushAt > 900)) {
      past.push(lastSaved);
      // Pictures make each step big, so the oldest ones are dropped.
      while (past.length > 1 && (past.length > 40 || past.reduce((n, s) => n + s.length, 0) > 2e7)) past.shift();
    }
    lastPushAt = now;
    lastSaved = json;
    document.getElementById('btnUndo').disabled = !past.length;
  }

  function refreshEverything() {
    artPick = null;
    editPick = null;
    applyLanguage();
    renderFieldConfigList();
    syncControlsFromState();
    renderThemeGallery();
    renderEditRows();
    syncKids();
    renderPreview();
  }

  function undo() {
    remember(true);
    if (!past.length) return;
    lastSaved = past.pop();
    quietUntil = Date.now() + 1500;
    state = JSON.parse(lastSaved);
    refreshEverything();
    document.getElementById('btnUndo').disabled = !past.length;
    showToast('↶ කලින් තත්ත්වයට ගත්තා');
  }

  // ==================== SAVED ORDERS ====================
  const ORDERS_KEY = 'jmc_orders';

  function readList(key) {
    try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
  }

  function saveOrder() {
    const kids = kidList();
    const { name, school, grade } = state.fieldsData;
    const title = kids.length ? `${kids[0].name}${kids.length > 1 ? ` +${kids.length - 1}` : ''}` : String(name || '').trim();
    if (!title) return false;
    // Photos are too big to keep for every child; the words and the design are kept.
    const data = JSON.parse(JSON.stringify(state));
    ['pack', 'crestSrc', 'customBgSrc', 'customBgName'].forEach((k) => delete data[k]);
    if (String(data.photoSrc).startsWith('data:')) { delete data.photoSrc; delete data.photoName; }
    if (data.art && String(data.art.src).startsWith('data:')) delete data.art;
    const key = `${title}|${school}|${grade}`;
    const list = [{ key, title, school, grade, at: Date.now(), data }, ...readList(ORDERS_KEY).filter((o) => o.key !== key)].slice(0, 150);
    while (list.length) {
      try { localStorage.setItem(ORDERS_KEY, JSON.stringify(list)); break; } catch { list.pop(); }
    }
    renderOrders();
    return list.length > 0;
  }

  // Pictures uploaded for one child must not follow to the next.
  function dropChildPictures() {
    if (state.art && String(state.art.src).startsWith('data:')) document.getElementById('btnRemoveArt').click();
    if (String(state.photoSrc).startsWith('data:')) document.getElementById('btnRemovePhoto').click();
  }

  function openOrder(order) {
    remember(true);
    dropChildPictures();
    state = {
      ...state,
      ...order.data,
      fieldsData: { ...createDefaultState().fieldsData, ...order.data.fieldsData },
      fieldsConfig: orderFields(order.data.fieldsConfig || state.fieldsConfig)
    };
    refreshEverything();
    showToast(`${order.title} — ආයේ ගත්තා`);
  }

  function renderOrders() {
    const orders = readList(ORDERS_KEY);
    const find = document.getElementById('inputOrderFind').value.trim().toLowerCase();
    document.getElementById('orderCount').textContent = orders.length;
    const shown = orders.filter((o) => `${o.title} ${o.school} ${o.grade}`.toLowerCase().includes(find)).slice(0, 40);
    document.getElementById('orderList').replaceChildren(...shown.map((o) => {
      const row = document.createElement('div');
      row.className = 'order-row';
      const open = document.createElement('button');
      open.type = 'button';
      const name = document.createElement('b');
      name.textContent = o.title;
      const info = document.createElement('small');
      info.textContent = [o.grade, o.school, new Date(o.at).toLocaleDateString('en-GB')].filter(Boolean).join(' · ');
      open.append(name, info);
      open.addEventListener('click', () => openOrder(o));
      const del = document.createElement('button');
      del.type = 'button';
      del.textContent = '🗑';
      del.setAttribute('aria-label', 'මකන්න');
      del.addEventListener('click', () => {
        if (!confirm(`"${o.title}" ලැයිස්තුවෙන් මකන්නද?`)) return;
        localStorage.setItem(ORDERS_KEY, JSON.stringify(readList(ORDERS_KEY).filter((x) => x.key !== o.key)));
        renderOrders();
      });
      row.append(open, del);
      return row;
    }));
  }

  function newChild() {
    remember(true);
    const kept = saveOrder();
    dropChildPictures();
    const fieldsData = { ...state.fieldsData };
    ['name', 'nameEn', 'school', 'schoolEn', 'grade', 'roll', 'phone', 'teacher'].forEach((k) => { fieldsData[k] = ''; });
    Object.assign(state, { fieldsData, labelEdits: {}, artAdj: {}, kidsText: '', kidsOn: false });
    refreshEverything();
    showToast(kept ? 'කලින් ළමයා සුරැකුවා. අලුත් විස්තර දාන්න' : 'අලුත් විස්තර දාන්න');
    document.getElementById('inputName').focus();
  }

  // ==================== PRINTER ALIGNMENT ====================
  // Kept apart from the design: it belongs to this printer.
  const OFFSET_KEY = 'jmc_print_offset';
  let offset = { x: 0, y: 0 };

  function setOffset(next) {
    const limit = (v) => Math.max(-10, Math.min(10, Number(v) || 0));
    offset = { x: limit(next.x), y: limit(next.y) };
    document.documentElement.style.setProperty('--print-dx', `${offset.x}mm`);
    document.documentElement.style.setProperty('--print-dy', `${offset.y}mm`);
    try { localStorage.setItem(OFFSET_KEY, JSON.stringify(offset)); } catch { /* not kept */ }
  }

  function testPrint() {
    document.body.classList.add('test-print');
    window.addEventListener('afterprint', () => document.body.classList.remove('test-print'), { once: true });
    renderNow({ type: 'beforeprint' });
    window.print();
  }

  function bindExtras() {
    document.getElementById('btnUndo').addEventListener('click', undo);
    document.addEventListener('keydown', (e) => {
      // Inside a text box Ctrl+Z stays the browser's own undo.
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && !isTypingBox(e.target)) {
        e.preventDefault();
        undo();
      }
    });
    document.getElementById('btnNewChild').addEventListener('click', newChild);
    document.getElementById('toggleKids').addEventListener('change', (e) => {
      state.kidsOn = e.target.checked;
      syncKids();
      renderPreview();
    });
    document.getElementById('inputKids').addEventListener('input', (e) => {
      state.kidsText = e.target.value;
      syncKids();
      renderPreview();
    });
    document.getElementById('inputOrderFind').addEventListener('input', renderOrders);
    document.getElementById('btnSaveOrder').addEventListener('click', () => {
      showToast(saveOrder() ? 'සුරැකුවා' : 'මුලින් නමක් type කරන්න');
    });
    ['btnPrint', 'btnExportPng', 'btnExportPdf', 'btnExportSinglePng'].forEach((id) => {
      document.getElementById(id).addEventListener('click', saveOrder);
    });
    offset = { x: 0, y: 0, ...(readList(OFFSET_KEY) || {}) };
    setOffset(offset);
    ['x', 'y'].forEach((k) => {
      const el = document.getElementById(`offset_${k}`);
      el.value = offset[k];
      el.addEventListener('input', () => setOffset({ ...offset, [k]: el.value }));
    });
    document.getElementById('btnTestPrint').addEventListener('click', testPrint);
    syncKids();
    renderOrders();
    // What the app sets up while opening is not something to undo.
    lastSaved = JSON.stringify(state);
    quietUntil = Date.now() + 1500;
  }

  function init() {
    populateFonts();
    enhanceControls();
    bindArtLayer();
    bindPack();
    bindExtraControls();
    renderColorPalettes();
    applyLanguage();
    renderFieldConfigList();
    syncControlsFromState();
    bindEvents();
    bindCustomFonts();
    bindInk();
    bindTyping();
    bindExtras();
    renderPreview();
    requestAnimationFrame(fitZoom);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
