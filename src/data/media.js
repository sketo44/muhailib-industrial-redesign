// Image manifest: key -> available widths (must match scripts/build-images.mjs), intrinsic ratio, provenance.
// kind: 'official' (published on mgcgroup-sa.com) | 'illustrative' (supplied for the proposal; not an MGC site)
const official = (widths, ratio, alt) => ({ widths, ratio, kind: 'official', alt });
const illus = (widths, ratio, alt) => ({ widths, ratio, kind: 'illustrative', alt });

export const media = {
  'hero-plant': illus([1760, 1200, 800], 1774 / 887, { ar: 'مشهد توضيحي لمصنع خرسانة عند الغروب', en: 'Illustrative concrete plant at dusk' }),
  'products-still': illus([1600, 1200, 800], 1672 / 941, { ar: 'مشهد توضيحي لمنتجات أسمنتية متنوعة', en: 'Illustrative still life of cement products' }),
  engineer: illus([1600, 1200, 800], 1672 / 941, { ar: 'صورة توضيحية لمهندس في موقع صناعي', en: 'Illustrative engineer on an industrial site' }),
  'plant-mgc': official([1600, 960, 640], 1600 / 796, { ar: 'محطة خلط خرسانة تابعة للمجموعة مع خلاطات MGC', en: 'MGC batching plant with mixer trucks' }),
  fleet: official([1024, 640], 1024 / 509, { ar: 'أسطول خلاطات ومضخات المجموعة وفريق العمل', en: 'The group’s mixer and pump fleet with its team' }),
  lab: official([800, 560], 1, { ar: 'فني في مختبر الجودة يجري فحصًا', en: 'Technician running a test in the quality lab' }),
  'blocks-yard': official([800, 560], 1, { ar: 'صفوف البلوك الأسمنتي في ساحة المصنع', en: 'Rows of cement blocks in the plant yard' }),
  aggregate: official([800, 560], 1, { ar: 'سير ناقل يفرغ الركام في كسارة', en: 'Conveyor discharging aggregate at a crusher' }),
  'concrete-pour': official([800, 560], 1, { ar: 'صب خرسانة جاهزة من مزراب الخلاطة', en: 'Ready-mix concrete pouring from a chute' }),
  'neom-piling': official([800, 560], 1, { ar: 'فريق المجموعة في أعمال الخوازيق — ذا لاين', en: 'Group team at THE LINE piling works' }),
  'neom-branch': official([800, 560], 1, { ar: 'فريق فرع نيوم أمام خلاطة المجموعة', en: 'NEOM branch team beside a group mixer' }),
  'pump-rebar': official([800, 560], 1, { ar: 'مضخة خرسانة فوق حديد التسليح', en: 'Concrete pump over reinforcement' }),
  'mixer-truck': official([800, 560], 1, { ar: 'خلاطة خرسانة تابعة للمجموعة', en: 'Group concrete mixer truck' }),
  'pump-site': official([800, 560], 1, { ar: 'مضخة خرسانة في موقع عمل', en: 'Concrete pump on site' }),
  'pump-residential': official([800, 560], 1, { ar: 'صب خرسانة لمشروع سكني', en: 'Concrete pour for a residential project' }),
  'coverage-infographic': official([1024, 640], 1024 / 576, { ar: 'إنفوجرافيك مواقع عمل المجموعة: 15 مصنعًا و6 كسارات', en: 'Group locations infographic: 15 plants, 6 crushers' }),
  'saudi-german': official([1300, 800], 1300 / 867, { ar: 'موقع مشروع المستشفى السعودي الألماني بالرياض', en: 'Saudi German Hospital project, Riyadh' }),
};
const crop = (ar, en) => illus([800, 560], 4 / 3, { ar, en });
media['still-barrier'] = crop('تفصيل توضيحي: حاجز خرساني', 'Illustrative detail: concrete barrier');
media['still-interlock'] = crop('تفصيل توضيحي: بلاط إنترلوك', 'Illustrative detail: interlock pavers');
media['still-curb'] = crop('تفصيل توضيحي: بردورات خرسانية', 'Illustrative detail: concrete curbstones');
media['still-tiles'] = crop('تفصيل توضيحي: بلاط أسمنتي', 'Illustrative detail: cement tiles');
media['still-blocks'] = crop('تفصيل توضيحي: بلوك أسمنتي مفرغ', 'Illustrative detail: hollow cement blocks');
media['still-texture'] = crop('تفصيل توضيحي: سطح بلوك خرساني', 'Illustrative detail: concrete block surface');
for (const p of ['14', '15', '11', '10', '6-1', '8', '16', '17', '5', '9-1', '7-1', '12-1']) media['proj-' + p] = official([300], 1, { ar: 'صورة أرشيفية للمشروع', en: 'Archive photo of the project' });
for (const c of ['204949', '205048', '205220', '205233', '205248', '20524', '205315', '20531', '205344', '205358', '205410', '205450', '205523', '20559', 'sqm']) media['cert-' + c] = official([900, 420], 0.72, { ar: 'صورة الشهادة', en: 'Certificate image' });

/** Smallest generated file for a key (path relative to site base). */
export const thumbPath = (k) => `media/${k}-${Math.min(...media[k].widths)}.webp`;
export const largePath = (k) => `media/${k}-${Math.max(...media[k].widths)}.webp`;
