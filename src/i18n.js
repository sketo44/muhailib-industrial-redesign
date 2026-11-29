export const LANGS = ['ar', 'en'];
export const langPaths = () => LANGS.map((lang) => ({ params: { lang } }));

/** Pick the language variant of a {ar,en} object (or return strings unchanged). */
export const t = (v, lang) => (v && typeof v === 'object' && 'ar' in v ? v[lang] : v);

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Build an internal URL: url('ar', '/products/') -> /base/ar/products/ */
export const url = (lang, p = '/') => `${BASE}/${lang}${p.startsWith('/') ? p : '/' + p}`.replace(/\/+/g, '/');
export const asset = (p) => `${BASE}/${p.replace(/^\//, '')}`;
export const other = (lang) => (lang === 'ar' ? 'en' : 'ar');

export const fmtNum = (n, lang) => new Intl.NumberFormat(lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-US').format(n);
export const fmtDate = (d, lang) => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(d));

export const ui = {
  nav: {
    home: { ar: 'الرئيسية', en: 'Home' },
    about: { ar: 'من نحن', en: 'About' },
    history: { ar: 'تاريخ المجموعة', en: 'Our History' },
    products: { ar: 'المنتجات', en: 'Products' },
    factories: { ar: 'المصانع والفروع', en: 'Plants & Branches' },
    projects: { ar: 'المشاريع', en: 'Projects' },
    quality: { ar: 'الجودة والاعتمادات', en: 'Quality & Certification' },
    news: { ar: 'الأخبار', en: 'News' },
    careers: { ar: 'الوظائف', en: 'Careers' },
    contact: { ar: 'تواصل معنا', en: 'Contact' },
    sources: { ar: 'المصادر والتحقق', en: 'Sources & verification' },
    quote: { ar: 'طلب عرض سعر', en: 'Request a Quote' },
  },
  disclaimer: {
    ar: 'نموذج تصميم مقترح وغير رسمي — ليس الموقع الرسمي لمجموعة المهيلب. النماذج تجريبية ولا تُرسل أي بيانات.',
    en: 'Unofficial design proposal — not the official Al-Muhaylib Group website. Forms are demos and send no data.',
  },
  langName: { ar: 'English', en: 'العربية' },
  skip: { ar: 'تخطَّ إلى المحتوى', en: 'Skip to content' },
  menu: { ar: 'القائمة', en: 'Menu' },
  close: { ar: 'إغلاق', en: 'Close' },
  quoteList: { ar: 'قائمة التسعير', en: 'Quote list' },
  addToQuote: { ar: 'أضف إلى قائمة التسعير', en: 'Add to quote list' },
  inQuote: { ar: 'في قائمة التسعير', en: 'In quote list' },
  added: { ar: 'أُضيف إلى قائمة التسعير', en: 'Added to your quote list' },
  removed: { ar: 'أُزيل من قائمة التسعير', en: 'Removed from your quote list' },
  emptyList: { ar: 'لم تُضف أي منتجات بعد. تصفّح المنتجات وأضف ما تحتاجه.', en: 'No products yet. Browse products and add what you need.' },
  viewAll: { ar: 'عرض الكل', en: 'View all' },
  details: { ar: 'التفاصيل', en: 'Details' },
  learnMore: { ar: 'اعرف المزيد', en: 'Learn more' },
  callUs: { ar: 'اتصل بالمبيعات', en: 'Call sales' },
  whatsapp: { ar: 'واتساب', en: 'WhatsApp' },
  openMaps: { ar: 'فتح في خرائط Google', en: 'Open in Google Maps' },
  source: { ar: 'المصدر', en: 'Source' },
  illustrative: { ar: 'صورة توضيحية — ليست من مصانع المجموعة', en: 'Illustrative image — not an MGC site' },
  official: { ar: 'صورة من الموقع الرسمي للمجموعة', en: 'Photo from the group’s official website' },
  approx: { ar: 'موقع تقريبي على مستوى المدينة', en: 'Approximate, city-level location' },
  exact: { ar: 'الموقع من رابط الخرائط الرسمي', en: 'Location from the official map link' },
  noPin: { ar: 'لم يُنشر موقع على الخريطة', en: 'No map location published' },
  footerNote: {
    ar: 'جميع المعلومات مأخوذة من الموقعين الرسميين للمجموعة والملف التعريفي المنشور. الشعار والصور الرسمية ملك لمجموعة المهيلب وتُستخدم لأغراض العرض فقط.',
    en: 'All information is taken from the group’s two official websites and its published profile. The logo and official photos belong to Al-Muhaylib Group and are used for presentation only.',
  },
};

/**
 * Number + counted noun with correct agreement.
 * Arabic: 1 → "مصنع واحد", 2 → "مصنعان", 3–10 → "٣ مصانع" (plural), 11+ → "١٢ مصنعًا" (singular accusative).
 */
const NOUNS = {
  plant: { ar: ['مصنع واحد', 'مصنعان', 'مصانع', 'مصنعًا', 'لا توجد مصانع'], en: ['plant', 'plants'] },
  crusher: { ar: ['كسارة واحدة', 'كسارتان', 'كسارات', 'كسارة', 'لا توجد كسارات'], en: ['crusher', 'crushers'] },
  document: { ar: ['وثيقة واحدة', 'وثيقتان', 'وثائق', 'وثيقة', 'لا توجد وثائق'], en: ['document', 'documents'] },
  product: { ar: ['منتج واحد', 'منتجان', 'منتجات', 'منتجًا', 'لا توجد منتجات'], en: ['product', 'products'] },
  project: { ar: ['مشروع واحد', 'مشروعان', 'مشاريع', 'مشروعًا', 'لا توجد مشاريع'], en: ['project', 'projects'] },
  result: { ar: ['نتيجة واحدة', 'نتيجتان', 'نتائج', 'نتيجة', 'لا توجد نتائج'], en: ['result', 'results'] },
  region: { ar: ['منطقة واحدة', 'منطقتان', 'مناطق', 'منطقة', 'لا توجد مناطق'], en: ['region', 'regions'] },
};
export function count(lang, n, kind) {
  const f = NOUNS[kind][lang];
  if (lang === 'en') return `${n} ${n === 1 ? f[0] : f[1]}`;
  if (n === 0) return f[4];
  if (n === 1) return f[0];
  if (n === 2) return f[1];
  if (n <= 10) return `${n} ${f[2]}`;
  return `${n} ${f[3]}`;
}
