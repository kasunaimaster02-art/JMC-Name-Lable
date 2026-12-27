// Preset themes, color palettes, grid sizes, fonts, and Sri Lankan school subjects.

const JMC_THEMES = [
  {
    id: 'space',
    nameEn: 'Space Adventure',
    nameSi: 'අභ්‍යවකාශය',
    bgImage: 'assets/theme-space.svg',
    primary: '#1e3a8a',
    accent: '#f59e0b',
    textColor: '#0f172a',
    cardBg: '#ffffff',
    cardOpacity: 0.72,
    borderColor: '#1e3a8a',
    photoBorder: '#f59e0b'
  },
  {
    id: 'floral',
    nameEn: 'Pastel Floral',
    nameSi: 'මල් රටා',
    bgImage: 'assets/theme-floral.svg',
    primary: '#be185d',
    accent: '#059669',
    textColor: '#1f2937',
    cardBg: '#ffffff',
    cardOpacity: 0.76,
    borderColor: '#f472b6',
    photoBorder: '#f472b6'
  },
  {
    id: 'ocean',
    nameEn: 'Ocean Friends',
    nameSi: 'සාගර ලෝකය',
    bgImage: 'assets/theme-ocean.svg',
    primary: '#0369a1',
    accent: '#0d9488',
    textColor: '#0f172a',
    cardBg: '#ffffff',
    cardOpacity: 0.74,
    borderColor: '#0284c7',
    photoBorder: '#0ea5e9'
  },
  {
    id: 'dino',
    nameEn: 'Dino Jungle',
    nameSi: 'ඩයිනොසෝර්',
    bgImage: 'assets/theme-dino.svg',
    primary: '#15803d',
    accent: '#ca8a04',
    textColor: '#14532d',
    cardBg: '#ffffff',
    cardOpacity: 0.78,
    borderColor: '#22c55e',
    photoBorder: '#16a34a'
  },
  {
    id: 'rainbow',
    nameEn: 'Rainbow Clouds',
    nameSi: 'දේදුනු වලාකුළු',
    bgImage: 'assets/theme-rainbow.svg',
    primary: '#9333ea',
    accent: '#ec4899',
    textColor: '#1e293b',
    cardBg: '#ffffff',
    cardOpacity: 0.78,
    borderColor: '#c084fc',
    photoBorder: '#f472b6'
  },
  {
    id: 'scholar',
    nameEn: 'Classic Scholar',
    nameSi: 'සම්භාව්‍ය පාසල්',
    bgImage: 'assets/theme-scholar.svg',
    primary: '#1e3a5f',
    accent: '#d97706',
    textColor: '#0f172a',
    cardBg: '#ffffff',
    cardOpacity: 0.85,
    borderColor: '#1e3a5f',
    photoBorder: '#d97706'
  },
  {
    id: 'lotus',
    nameEn: 'Lotus Heritage',
    nameSi: 'නෙළුම් දේශීය',
    bgImage: 'assets/theme-lotus.svg',
    primary: '#7f1d1d',
    accent: '#d97706',
    textColor: '#292524',
    cardBg: '#fffdf9',
    cardOpacity: 0.84,
    borderColor: '#7f1d1d',
    photoBorder: '#d97706'
  },
  {
    id: 'geometric',
    nameEn: 'Modern Geo',
    nameSi: 'නවීන ජ්‍යාමිතික',
    bgImage: 'assets/theme-geometric.svg',
    primary: '#0284c7',
    accent: '#4f46e5',
    textColor: '#0f172a',
    cardBg: '#ffffff',
    cardOpacity: 0.76,
    borderColor: '#0ea5e9',
    photoBorder: '#4f46e5'
  },
  {
    id: 'sport',
    nameEn: 'Sports Energy',
    nameSi: 'ක්‍රීඩා',
    bgImage: 'assets/theme-sport.svg',
    primary: '#0f766e',
    accent: '#ea580c',
    textColor: '#0f172a',
    cardBg: '#ffffff',
    cardOpacity: 0.8,
    borderColor: '#0f766e',
    photoBorder: '#f97316'
  },
  {
    id: 'art',
    nameEn: 'Creative Art',
    nameSi: 'චිත්‍ර කලා',
    bgImage: 'assets/theme-art.svg',
    primary: '#b45309',
    accent: '#e11d48',
    textColor: '#1f2937',
    cardBg: '#ffffff',
    cardOpacity: 0.8,
    borderColor: '#f59e0b',
    photoBorder: '#fb7185'
  },
  {
    id: 'minimal-navy',
    nameEn: 'Minimal Navy',
    nameSi: 'සරල නිල්',
    bgImage: '',
    bgSolid: '#f8fafc',
    primary: '#0f172a',
    accent: '#2563eb',
    textColor: '#0f172a',
    cardBg: '#ffffff',
    cardOpacity: 1,
    borderColor: '#1e3a8a',
    photoBorder: '#2563eb'
  },
  {
    id: 'minimal-cream',
    nameEn: 'Clean White',
    nameSi: 'සුදු / සරල',
    bgImage: '',
    bgSolid: '#ffffff',
    primary: '#334155',
    accent: '#0d9488',
    textColor: '#0f172a',
    cardBg: '#ffffff',
    cardOpacity: 1,
    borderColor: '#cbd5e1',
    photoBorder: '#0d9488'
  }
];

const JMC_GRID_PRESETS = [
  { id: '2x3', labelEn: '6 / A4 (Large CR)', labelSi: '6 / A4 (ලොකු CR)', cols: 2, rows: 3, gapMm: 5, marginMm: 8 },
  { id: '2x4', labelEn: '8 / A4 (Large Book)', labelSi: '8 / A4 (ලොකු පොත්)', cols: 2, rows: 4, gapMm: 4, marginMm: 7 },
  { id: '2x5', labelEn: '10 / A4 (Standard)', labelSi: '10 / A4 (සම්මත)', cols: 2, rows: 5, gapMm: 3.5, marginMm: 6 },
  { id: '3x4', labelEn: '12 / A4 (Medium)', labelSi: '12 / A4 (මධ්‍යම)', cols: 3, rows: 4, gapMm: 3.5, marginMm: 6 },
  { id: '3x5', labelEn: '15 / A4 (Compact)', labelSi: '15 / A4 (කුඩා පොත්)', cols: 3, rows: 5, gapMm: 3, marginMm: 5 },
  { id: 'size', labelEn: 'My own size', labelSi: 'මගේ ප්‍රමාණය (පළල × උස)', cols: 2, rows: 3, gapMm: 3, marginMm: 5 },
  { id: 'custom', labelEn: 'Custom Grid', labelSi: 'අභිරුචි', cols: 2, rows: 5, gapMm: 3.5, marginMm: 6 }
];

const JMC_FONTS = [
  { id: 'Noto Sans Sinhala', label: 'Noto Sans Sinhala (Clean)', family: "'Noto Sans Sinhala', 'Nunito', sans-serif" },
  { id: 'Noto Serif Sinhala', label: 'Noto Serif (පත්තර / පොත් අකුරු)', family: "'Noto Serif Sinhala', serif" },
  { id: 'Yaldevi', label: 'Yaldevi (පටු නවීන)', family: "'Yaldevi', 'Noto Sans Sinhala', sans-serif" },
  { id: 'Maname', label: 'Maname (සාම්ප්‍රදායික අතකුරු)', family: "'Maname', 'Noto Serif Sinhala', serif" },
  { id: 'Stick No Bills', label: 'Stick No Bills (පෝස්ටර් අකුරු)', family: "'Stick No Bills', 'Noto Sans Sinhala', sans-serif" },
  { id: 'Abhaya Libre', label: 'Abhaya Libre (Classic Serif)', family: "'Abhaya Libre', 'Georgia', serif" },
  { id: 'Gemunu Libre', label: 'Gemunu Libre (Bold Modern)', family: "'Gemunu Libre', 'Poppins', sans-serif" },
  { id: 'Fredoka', label: 'Fredoka (Playful Kids)', family: "'Fredoka', 'Noto Sans Sinhala', sans-serif" },
  { id: 'Nunito', label: 'Nunito (Rounded Soft)', family: "'Nunito', 'Noto Sans Sinhala', sans-serif" },
  { id: 'Poppins', label: 'Poppins (Geometric)', family: "'Poppins', 'Noto Sans Sinhala', sans-serif" }
];

const JMC_SUBJECT_PRESETS = {
  si: [
    'සිංහල භාෂාව',
    'ගණිතය',
    'විද්‍යාව',
    'English',
    'බුද්ධ ධර්මය',
    'ඉතිහාසය',
    'පරිසරය',
    'භූගෝල විද්‍යාව',
    'තොරතුරු තාක්ෂණය',
    'සෞඛ්‍යය',
    'චිත්‍ර කලාව',
    'සංගීතය',
    'පුරවැසි අධ්‍යාපනය',
    'දෙමළ',
    'ප්‍රායෝගික හා තාක්ෂණික කුසලතා'
  ],
  en: [
    'Mathematics',
    'Science',
    'English',
    'Sinhala',
    'Buddhism',
    'History',
    'Environment',
    'Geography',
    'ICT',
    'Health & P.E.',
    'Art',
    'Music',
    'Civic Education',
    'Tamil',
    'Drama & Theatre'
  ]
};

const JMC_FIELD_DEFAULTS = [
  { key: 'name', labelEn: 'Name', labelSi: 'නම', visible: true },
  { key: 'school', labelEn: 'School', labelSi: 'පාසල', visible: true },
  { key: 'grade', labelEn: 'Grade', labelSi: 'ශ්‍රේණිය', visible: true },
  { key: 'subject', labelEn: 'Subject', labelSi: 'විෂය', visible: true },
  { key: 'year', labelEn: 'Year', labelSi: 'වර්ෂය', visible: false },
  { key: 'roll', labelEn: 'Index / Roll No', labelSi: 'ඇතුළත් අංකය', visible: false },
  { key: 'teacher', labelEn: 'Teacher', labelSi: 'ගුරුතුමා / ගුරුතුමිය', visible: false },
  { key: 'phone', labelEn: 'Contact No', labelSi: 'දුරකථන', visible: false }
];

const JMC_COLOR_PALETTES = [
  { name: 'Royal Blue', primary: '#1e3a8a', accent: '#f59e0b', border: '#1e3a8a' },
  { name: 'Rose Berry', primary: '#be185d', accent: '#059669', border: '#f472b6' },
  { name: 'Teal Fresh', primary: '#0f766e', accent: '#ea580c', border: '#14b8a6' },
  { name: 'Forest Green', primary: '#15803d', accent: '#eab308', border: '#22c55e' },
  { name: 'Heritage Maroon', primary: '#7f1d1d', accent: '#d97706', border: '#7f1d1d' },
  { name: 'Sky Modern', primary: '#0284c7', accent: '#4f46e5', border: '#38bdf8' },
  { name: 'Plum Soft', primary: '#7e22ce', accent: '#ec4899', border: '#c084fc' },
  { name: 'Ink Slate', primary: '#0f172a', accent: '#2563eb', border: '#475569' }
];
