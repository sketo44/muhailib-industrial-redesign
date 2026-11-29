// Factories, crushers and offices as published on the two official websites.
//   services: only where an official source names the product for that plant (Google Maps listing name,
//   SASO licence, or S2 text about the Tabuk precast department). Empty = not published.
// Sources:
//   S1 = https://mgcgroup-sa.com (region pages: القصيم / الرياض / الشرقية / المدينة المنورة / تبوك / الكسارات)
//   S2 = https://almuhailibgroup.com.sa/ar/ (branch list with Google Maps links and phone numbers)
//   PDF = company profile https://almuhailibgroup.com.sa/images/document/11188175/PROFILEprint.pdf
// Coordinates:
//   precision "exact" = coordinates read from the official Google Maps link on S1/S2 (resolved short link).
//   precision "city"  = the official link only gives a street address; the pin is placed on the city
//                       centre and the UI labels it "approximate". No coordinates were invented.
//   lat/lng null      = no location published -> listed in the panel, no pin on the map.

/** @typedef {{ar:string,en:string}} T */

export const regions = {
  'SA-05': { slug: 'qassim', ar: 'منطقة القصيم', en: 'Al-Qassim Region' },
  'SA-01': { slug: 'riyadh', ar: 'منطقة الرياض', en: 'Riyadh Region' },
  'SA-04': { slug: 'eastern', ar: 'المنطقة الشرقية', en: 'Eastern Province' },
  'SA-03': { slug: 'madinah', ar: 'منطقة المدينة المنورة', en: 'Al-Madinah Region' },
  'SA-07': { slug: 'tabuk', ar: 'منطقة تبوك', en: 'Tabuk Region' },
  'SA-06': { slug: 'hail', ar: 'منطقة حائل', en: "Ha'il Region" },
};

export const headOffice = {
  name: { ar: 'الإدارة العامة — بريدة', en: 'Head Office — Buraydah' },
  address: {
    ar: 'القصيم، بريدة، حي الريان، غرب طريق الإمام البخاري — 4468, 8044, Ar Rayan, Buraydah 52379',
    en: '4468, 8044, Ar Rayan, Buraydah 52379, Al-Qassim (west of Imam Al-Bukhari Rd)',
  },
  lat: 26.3983354, lng: 43.9142738, precision: 'exact',
  maps: 'https://maps.app.goo.gl/WowLpC479xRdQ9hq7',
  phones: [
    { number: '+966573797615', label: { ar: 'المبيعات / واتساب', en: 'Sales / WhatsApp' }, src: 'S1' },
    { number: '+966163810271', label: { ar: 'الشكاوى والاقتراحات (تحويلة 117)', en: 'Complaints & suggestions (ext. 117)' }, src: 'S2' },
    { number: '+966163810363', label: { ar: 'هاتف الملف التعريفي', en: 'Company profile line' }, src: 'PDF' },
  ],
  emails: ['Info@almuhailibgroup.com.sa'],
};

/** Factories. phones: every number published, tagged with its source. */
export const factories = [
  {
    slug: 'buraydah-north', region: 'SA-05', type: 'factory',
    name: { ar: 'مصنع الشمال — بريدة', en: 'North Plant — Buraydah' },
    address: { ar: '5786، بريدة 52265', en: '5786, Buraydah 52265' },
    lat: 26.326, lng: 43.975, precision: 'city', city: { ar: 'بريدة', en: 'Buraydah' },
    maps: 'https://maps.app.goo.gl/4bX7B6AACxiNn19DA',
    phones: [{ number: '0506140324', src: 'S2' }, { number: '0562072861', src: 'S1' }],
    services: [],
  },
  {
    slug: 'buraydah-south', region: 'SA-05', type: 'factory',
    name: { ar: 'مصنع الجنوب — بريدة', en: 'South Plant — Buraydah' },
    address: { ar: 'بريدة، القصيم', en: 'Buraydah, Al-Qassim' },
    lat: 26.2887839, lng: 44.0720096, precision: 'exact', city: { ar: 'بريدة', en: 'Buraydah' },
    maps: 'https://maps.app.goo.gl/fSYJWkwFM8UFu7G28',
    mapsLabel: { ar: 'مصنع المهيلب للبلك والخرسانة الجاهزة', en: 'Al-Muhailib Block & Ready-Mix Plant' },
    phones: [{ number: '0546766805', src: 'S1' }],
    services: ['ready-mix-concrete', 'cement-blocks'],
  },
  {
    slug: 'buraydah-almanar', region: 'SA-05', type: 'factory',
    name: { ar: 'مصنع المنار — بريدة', en: 'Al-Manar Plant — Buraydah' },
    address: { ar: 'بريدة، القصيم', en: 'Buraydah, Al-Qassim' },
    lat: 26.2042942, lng: 43.9297453, precision: 'exact', city: { ar: 'بريدة', en: 'Buraydah' },
    maps: 'https://maps.app.goo.gl/iCLGME59nBFPWm7RA',
    mapsLabel: { ar: 'AL-MUHEILEB BLOCK FACTORY', en: 'AL-MUHEILEB BLOCK FACTORY' },
    phones: [{ number: '0505134660', src: 'S1' }],
    services: ['cement-blocks'],
  },
  {
    slug: 'unaizah', region: 'SA-05', type: 'factory',
    name: { ar: 'مصنع عنيزة', en: 'Unaizah Plant' },
    address: { ar: '8592 طريق الملك عبدالعزيز، حي الجلدة، عنيزة 56266', en: '8592 King Abdulaziz Rd, Al-Jaldah, Unaizah 56266' },
    lat: 26.084, lng: 43.994, precision: 'city', city: { ar: 'عنيزة', en: 'Unaizah' },
    maps: 'https://maps.app.goo.gl/LkUYBh2Mw2YLTgum9',
    mapsLabel: { ar: 'مصنع المهيلب للأسمنت والخرسانة', en: 'Al-Muhailib Cement & Concrete Plant' },
    phones: [{ number: '0562154578', src: 'S2' }, { number: '0543070747', src: 'S1' }],
    services: ['ready-mix-concrete', 'cement-products'],
  },
  {
    slug: 'bukayriyah', region: 'SA-05', type: 'factory',
    name: { ar: 'مصنع البكيرية', en: 'Al-Bukayriyah Plant' },
    address: { ar: 'شارع محمد بن علي السويلم، البكيرية 52721', en: 'Mohammed bin Ali Al-Suwailem St, Al-Bukayriyah 52721' },
    lat: 26.139, lng: 43.659, precision: 'city', city: { ar: 'البكيرية', en: 'Al-Bukayriyah' },
    maps: 'https://maps.app.goo.gl/EpSfKprTnHPjUmmt7',
    mapsLabel: { ar: 'شركة مصانع المهيلب للخرسانة الجاهزة والمنتجات الإسمنتية', en: 'Al-Muhailib Ready-Mix & Cement Products Plants' },
    phones: [{ number: '0562087613', src: 'S2' }, { number: '0507735927', src: 'S1' }],
    services: ['ready-mix-concrete', 'cement-products'],
  },
  {
    slug: 'riyadh-sulay', region: 'SA-01', type: 'factory',
    name: { ar: 'مصنع الرياض — السلي', en: 'Riyadh Plant — Al-Sulay' },
    address: { ar: 'الرياض (الموقع المسجّل في رخصة SASO: محطة حي المشاعل)', en: 'Riyadh (SASO licence production line: Al-Mashael district station)' },
    lat: 24.6391307, lng: 46.8925593, precision: 'exact', city: { ar: 'الرياض', en: 'Riyadh' },
    maps: 'https://maps.app.goo.gl/WHyFTZDUqvze4bDG6',
    phones: [{ number: '0553972070', src: 'S1' }],
    services: ['ready-mix-concrete'],
    licensed: true,
  },
  {
    slug: 'riyadh-mulham', region: 'SA-01', type: 'factory',
    name: { ar: 'مصنع ملهم — الرياض', en: 'Mulham Plant — Riyadh' },
    address: { ar: 'ملهم، منطقة الرياض', en: 'Mulham, Riyadh Region' },
    lat: null, lng: null, precision: 'none', city: { ar: 'ملهم', en: 'Mulham' },
    maps: null,
    phones: [{ number: '0597986610', src: 'S1' }],
    services: [],
  },
  {
    slug: 'dammam', region: 'SA-04', type: 'factory',
    name: { ar: 'مصنع الدمام — المدينة الصناعية الثانية', en: 'Dammam Plant — 2nd Industrial City' },
    address: { ar: 'المدينة الصناعية الثانية بالدمام 34354', en: '2nd Industrial City, Dammam 34354' },
    lat: 26.392, lng: 50.103, precision: 'city', city: { ar: 'الدمام', en: 'Dammam' },
    maps: 'https://maps.app.goo.gl/7TpbQ2FZ9AcPqzVX7',
    phones: [{ number: '0549117707', src: 'S2' }, { number: '0546242373', src: 'S1' }],
    services: ['ready-mix-concrete'],
  },
  {
    slug: 'madinah', region: 'SA-03', type: 'factory',
    name: { ar: 'مصنع المدينة المنورة', en: 'Al-Madinah Plant' },
    address: { ar: 'المدينة المنورة — طريق تبوك القديم', en: 'Al-Madinah — Old Tabuk Road' },
    lat: 24.601591, lng: 39.662922, precision: 'exact', city: { ar: 'المدينة المنورة', en: 'Al-Madinah' },
    maps: 'https://maps.app.goo.gl/6RHYUnNyCisi4rLr6',
    phones: [{ number: '0568046720', src: 'S2' }, { number: '0562568326', src: 'S1' }],
    services: [],
  },
  {
    slug: 'tabuk-industrial', region: 'SA-07', type: 'factory',
    name: { ar: 'مصنع تبوك — المنطقة الصناعية', en: 'Tabuk Plant — Industrial Area' },
    address: { ar: 'المنطقة الصناعية، 3672 عبدالله العنبري، تبوك 47723', en: 'Industrial Area, 3672 Abdullah Al-Anbari, Tabuk 47723' },
    lat: 28.383, lng: 36.566, precision: 'city', city: { ar: 'تبوك', en: 'Tabuk' },
    maps: 'https://maps.app.goo.gl/MgbsyKpHYFKGFSHw5',
    phones: [{ number: '0593657774', src: 'S2' }, { number: '0506590069', src: 'S1' }],
    services: ['precast'],
  },
  {
    slug: 'tabuk-modon', region: 'SA-07', type: 'factory',
    name: { ar: 'مصنع مدن — تبوك', en: 'MODON Plant — Tabuk' },
    address: { ar: 'مدينة تبوك الصناعية (مدن)', en: 'Tabuk Industrial City (MODON)' },
    lat: null, lng: null, precision: 'none', city: { ar: 'تبوك', en: 'Tabuk' },
    maps: null,
    phones: [{ number: '0506590069', src: 'S1' }],
    services: [],
  },
  {
    slug: 'neom', region: 'SA-07', type: 'factory',
    name: { ar: 'مصنع نيوم', en: 'NEOM Plant' },
    address: { ar: 'منطقة نيوم', en: 'NEOM area' },
    lat: 28.100279, lng: 35.339493, precision: 'exact', city: { ar: 'نيوم', en: 'NEOM' },
    maps: 'https://maps.app.goo.gl/kfTVJHALd4uTVNPE9',
    phones: [{ number: '0556897486', src: 'S2' }],
    services: [],
    onlyS2: true,
  },
];

export const crushers = [
  { slug: 'unaizah-1', region: 'SA-05', name: { ar: 'كسارة عنيزة — موقع 1', en: 'Unaizah Crusher — Site 1' }, phones: [{ number: '0551307905', src: 'S1' }] },
  { slug: 'unaizah-2', region: 'SA-05', name: { ar: 'كسارة عنيزة — موقع 2', en: 'Unaizah Crusher — Site 2' }, phones: [{ number: '0551307905', src: 'S1' }] },
  { slug: 'asyah', region: 'SA-05', name: { ar: 'كسارة القصيم — الأسياح', en: 'Al-Qassim Crusher — Al-Asyah' }, phones: [{ number: '0551307905', src: 'S1' }] },
  { slug: 'summan', region: null, name: { ar: 'كسارة مجمع الكسارات بالصمان', en: 'Al-Summan Crusher Complex' }, phones: [{ number: '0593944853', src: 'S1' }] },
  { slug: 'jabal-burk', region: 'SA-07', name: { ar: 'كسارة جبل برك — تبوك', en: 'Jabal Burk Crusher — Tabuk' }, phones: [{ number: '0503761858', src: 'S1' }] },
  { slug: 'madinah-crusher', region: 'SA-03', name: { ar: 'كسارة المدينة — طريق تبوك القديم', en: 'Al-Madinah Crusher — Old Tabuk Road' }, phones: [{ number: '0546971237', src: 'S1' }] },
  { slug: 'hail', region: 'SA-06', name: { ar: 'كسارة مدينة حائل', en: "Ha'il City Crusher" }, phones: [{ number: '0541245424', src: 'S1' }] },
];
