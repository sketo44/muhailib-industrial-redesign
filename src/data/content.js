// All business content, sourced from the two official websites and the official company profile.
// Every block carries `src` so the fact sheet (docs/webcraft/facts.md) can be audited.
// S1 = mgcgroup-sa.com · S2 = almuhailibgroup.com.sa/ar · PDF = official company profile · CERT = certificate image published on S1
// English text is a faithful translation of the Arabic source unless the source itself is English.

export const SOURCES = {
  S1: 'https://mgcgroup-sa.com/',
  S2: 'https://almuhailibgroup.com.sa/ar/',
  PDF: 'https://almuhailibgroup.com.sa/images/document/11188175/PROFILEprint.pdf',
};

export const company = {
  name: { ar: 'شركة مجموعة المهيلب للمنتجات الأسمنتية', en: 'Al-Muhaylib Group Co. for Cement Products' },
  short: { ar: 'مجموعة المهيلب', en: 'Al-Muhaylib Group' },
  abbr: 'MGC',
  founded: 1976,
  owner: {
    ar: 'يمتلك المجموعة الشيخ إبراهيم بن محمد المهيلب وأبناؤه',
    en: 'The group is owned by Sheikh Ibrahim bin Mohammed Al-Muhaylib and his sons',
  },
  tagline: { ar: 'نبني المستقبل بثقة وجودة', en: 'Building the future with confidence and quality' },
  intro: {
    ar: 'تُعد مجموعة المهيلب للمنتجات الأسمنتية من أبرز المجموعات الوطنية في مجال الصناعات الخرسانية والمنتجات الأسمنتية في المملكة العربية السعودية. منذ تأسيسها عام 1976 تبنّت نهجًا قائمًا على التخصص الدقيق والانضباط التشغيلي والاستثمار المستدام في بنيتها الصناعية، ما مكّنها من بناء منظومة إنتاج متكاملة تخدم المشاريع السكنية والتجارية والحكومية ومشاريع البنية التحتية الكبرى.',
    en: 'Al-Muhaylib Group for Cement Products is one of the prominent national groups in concrete industries and cement products in Saudi Arabia. Since its foundation in 1976 it has followed an approach built on precise specialisation, operational discipline and sustained investment in its industrial base — creating an integrated production system that serves residential, commercial, government and major infrastructure projects.',
  },
  vision: {
    ar: 'نتطلع للوصول لمكانة ريادية على مستوى المملكة من خلال الاستدامة وابتكار الحلول والكفاءات المهنية.',
    en: 'We look forward to a leading position in the Kingdom through sustainability, innovative solutions and professional competencies.',
  },
  vision2: {
    ar: 'أن نكون من شركات مواد البناء الأكثر احترامًا في المملكة، بفضل قوتنا الصناعية وموثوقيتنا ومساهمتنا الوطنية.',
    en: 'To be among the most respected building-materials companies in the Kingdom through our industrial strength, reliability and national contribution.',
  },
  mission: {
    ar: 'البناء على أسس راسخة لأصحاب المشاريع الباحثة عن الجودة والأمانة، وذلك بالاعتماد على أفضل الكفاءات وأحدث التقنيات.',
    en: 'Building on firm foundations for project owners who seek quality and integrity, relying on the best competencies and the latest technologies.',
  },
  missionPoints: [
    { ar: 'تقديم خرسانة جاهزة ومنتجات إسمنتية عالية الأداء وفق المعايير الدولية.', en: 'Deliver high-performance ready-mix concrete and cement products to international standards.' },
    { ar: 'دعم التنمية العمرانية والبنية التحتية في المملكة بقدرات إنتاجية موثوقة.', en: "Support the Kingdom's urban and infrastructure development with reliable production capacity." },
    { ar: 'العمل بانضباط وسلامة ونزاهة في جميع مرافقنا.', en: 'Operate with discipline, safety and integrity across all our facilities.' },
    { ar: 'الاستثمار في القدرات السعودية الفنية والقيادية.', en: 'Invest in Saudi technical and leadership capabilities.' },
    { ar: 'بناء شراكات طويلة الأمد قائمة على الثقة والأداء.', en: 'Build long-term partnerships based on trust and performance.' },
  ],
  pillars: [
    { n: '01', t: { ar: 'التميز الصناعي', en: 'Industrial excellence' }, d: { ar: 'مصانع إنتاجية حديثة مدعومة بأنظمة خلط متقدمة ومختبرات فحص وشبكات لوجستية منظمة.', en: 'Modern plants backed by advanced batching systems, testing laboratories and organised logistics.' } },
    { n: '02', t: { ar: 'المساهمة الوطنية', en: 'National contribution' }, d: { ar: 'الأولوية للتوريد المحلي وتطوير الكفاءات السعودية والمساهمة طويلة الأجل في منظومة البنية التحتية.', en: 'Priority to local sourcing, developing Saudi talent and long-term contribution to national infrastructure.' } },
    { n: '03', t: { ar: 'شراكة العملاء', en: 'Client partnership' }, d: { ar: 'عمل وثيق مع المقاولين والاستشاريين والمطورين لتقديم حلول تلبي المتطلبات الفنية والزمنية لكل مشروع.', en: 'Close work with contractors, consultants and developers to meet each project’s technical and time requirements.' } },
    { n: '04', t: { ar: 'النمو المستدام', en: 'Sustainable growth' }, d: { ar: 'إدارة مسؤولة للموارد والامتثال للأنظمة البيئية وتحديث المعدات لضمان استدامة التشغيل.', en: 'Responsible resource management, environmental compliance and equipment renewal for sustainable operations.' } },
  ],
  values: [
    { t: { ar: 'المسؤولية الوطنية', en: 'National responsibility' }, d: { ar: 'نعتز بخدمة المملكة والمساهمة في تطويرها.', en: 'We are proud to serve and help develop the Kingdom.' } },
    { t: { ar: 'السلامة والامتثال', en: 'Safety & compliance' }, d: { ar: 'السلامة من ثقافتنا، ونلتزم بالمعايير التنظيمية والتشغيلية.', en: 'Safety is part of our culture; we comply with regulatory and operational standards.' } },
    { t: { ar: 'الجودة والموثوقية', en: 'Quality & reliability' }, d: { ar: 'الثبات في الجودة والأداء مبدأ لا يمكن التنازل عنه.', en: 'Consistency in quality and performance is non-negotiable.' } },
    { t: { ar: 'النزاهة والمساءلة', en: 'Integrity & accountability' }, d: { ar: 'الشفافية والسلوك المسؤول أساس تعاملاتنا وحوكمتنا.', en: 'Transparency and responsible conduct underpin our dealings and governance.' } },
    { t: { ar: 'التحسين المستمر', en: 'Continuous improvement' }, d: { ar: 'نستثمر في تطوير المعدات والأنظمة والقدرات البشرية.', en: 'We invest in equipment, systems and people.' } },
  ],
  chairman: {
    name: { ar: 'إبراهيم محمد المهيلب', en: 'Ibrahim Mohammed Al-Muhaylib' },
    role: { ar: 'رئيس مجلس الإدارة', en: 'Chairman of the Board' },
    quote: {
      ar: 'منذ تأسيس الشركة عام 1976م، عملت MGC على دعم البنية التحتية للمملكة والتوسع العمراني. ما بدأ كعملية صناعية محدودة أصبح اليوم منظومة متكاملة لخدمات مواد البناء تلبي احتياجات المشاريع في عدة مناطق.',
      en: 'Since the company was founded in 1976, MGC has supported the Kingdom’s infrastructure and urban expansion. What began as a limited industrial operation is today an integrated building-materials system serving projects across several regions.',
    },
    closing: {
      ar: 'نؤمن بأن دورنا يتجاوز التصنيع؛ فهو قيمةٌ تُضاف إلى رحلة الوطن نحو غدٍ واعد.',
      en: 'We believe our role goes beyond manufacturing — it is value added to the nation’s journey towards a promising tomorrow.',
    },
    src: 'S1',
  },
  qualityText: {
    ar: 'تمتلك المجموعة أنظمة مبتكرة ومعدات دقيقة لضمان الجودة، من خلال مختبر في كل مصنع يفحص المواد قبل استخدامها، مع الاستعانة بمختبرات خارجية معتمدة. نستخرج أجود أنواع الحجارة الصلبة، ونغسل المواد قبل مزجها لتكون خالية من الشوائب، وأضفنا إلى مصانعنا مبردات المياه ومصانع الثلج للمحافظة على برودة الخرسانة — وفقًا لكود البناء السعودي.',
    en: 'The group runs dedicated systems and precise equipment for quality assurance: a laboratory in every plant tests materials before use, alongside approved external laboratories. We extract the finest hard rock, wash materials before mixing so they are free of impurities, and have added water chillers and ice plants to keep concrete cool — in line with the Saudi Building Code.',
  },
  csr: [
    { ar: 'الدعم الصحي', en: 'Health support' },
    { ar: 'دعم الشباب والتوظيف بالشراكة مع المؤسسات التعليمية', en: 'Youth support and employment in partnership with educational institutions' },
    { ar: 'الدعم الخيري', en: 'Charitable support' },
    { ar: 'فعاليات المجتمع', en: 'Community events' },
  ],
  social: { linkedin: 'https://www.linkedin.com/company/almuhylib-group-co-for-cement-products/' },
};

/** Published figures only. `src` documents where each number appears. */
/**
 * Figures. kind 'published' = number printed on an official source.
 * kind 'listed' = counted from the plants/crushers named individually on the two websites (see /sources/).
 * The official infographic states 15 plants / 6 crushers; it is NOT used as a headline figure until the group confirms it.
 */
export const stats = [
  { kind: 'published', value: 1976, suffix: '', format: 'year', label: { ar: 'سنة التأسيس', en: 'Year founded' }, src: 'S1, S2, PDF' },
  { kind: 'published', value: 2500000, suffix: 'm³', label: { ar: 'متر مكعب من الخرسانة يُورَّد سنويًا', en: 'Cubic metres of concrete supplied annually' }, src: 'S1 (2,500,000m)' },
  { kind: 'published', value: 2000, suffix: '+', label: { ar: 'موظف ضمن فريق المجموعة', en: 'Employees across the group' }, src: 'S1, S2, PDF' },
  { kind: 'published', value: 50, suffix: '+', label: { ar: 'شهادة جودة (حسب الموقع الرسمي)', en: 'Quality certificates (per the official site)' }, src: 'S1' },
  { kind: 'listed', value: 12, suffix: '', label: { ar: 'مصنعًا وردت بالاسم في الموقعين الرسميين', en: 'Plants named on the two official websites' }, src: 'S1, S2' },
  { kind: 'listed', value: 7, suffix: '', label: { ar: 'كسارات وردت بالاسم في موقع المجموعة', en: 'Crushers named on the group website' }, src: 'S1' },
];

/** Geographic footprint derived from the named lists (factories.js). */
export const footprint = {
  plantRegions: 5, // Al-Qassim, Riyadh, Eastern, Al-Madinah, Tabuk (incl. NEOM)
  crusherOnlyRegions: 1, // Ha'il
};

export const categories = [
  { id: 'concrete', ar: 'الخرسانة الجاهزة', en: 'Ready-Mix Concrete' },
  { id: 'blocks', ar: 'البلوك الأسمنتي', en: 'Cement Blocks' },
  { id: 'paving', ar: 'الرصف والمساحات الخارجية', en: 'Paving & Landscape' },
  { id: 'precast', ar: 'الخرسانة سابقة الصب', en: 'Precast Concrete' },
  { id: 'aggregates', ar: 'الكسارات والركام', en: 'Crushers & Aggregates' },
  { id: 'services', ar: 'الخدمات الفنية', en: 'Technical Services' },
];

export const applications = [
  { id: 'residential', ar: 'سكني', en: 'Residential' },
  { id: 'commercial', ar: 'تجاري', en: 'Commercial' },
  { id: 'industrial', ar: 'صناعي', en: 'Industrial' },
  { id: 'infrastructure', ar: 'طرق وبنية تحتية', en: 'Roads & infrastructure' },
  { id: 'landscape', ar: 'لاندسكيب ومساحات خارجية', en: 'Landscape & outdoor' },
];

const NO_SIZES = { ar: 'لم تُنشر مقاسات أو أبعاد رسمية لهذا المنتج — تُحدَّد حسب مواصفات المشروع عند طلب التسعير.', en: 'No official sizes or dimensions are published for this product — they are confirmed against project specifications when quoting.' };

/**
 * Products. `specs` lists only items printed in an official source.
 * images: keys in public/media; `illustrative: true` means not an MGC photograph.
 */
export const products = [
  {
    slug: 'ready-mix-concrete', category: 'concrete', apps: ['residential', 'commercial', 'industrial', 'infrastructure'], unit: 'm3', featured: true,
    name: { ar: 'الخرسانة الجاهزة', en: 'Ready-Mix Concrete' },
    summary: { ar: 'خرسانة جاهزة تُنتج وفق أعلى المعايير الفنية مع دقة في الخلط وانضباط في التوريد.', en: 'Ready-mix concrete produced to high technical standards with accurate batching and disciplined delivery.' },
    body: [
      { ar: 'نورّد خرسانة جاهزة بمواصفات عالمية وجودة عالية تلبي المواصفات الفنية والهندسية لمختلف المشاريع. يمكن للشركة تصميم وإنتاج ومعالجة الطلب الكبير على الخرسانة الجاهزة، وتنفيذ الخلطات الأسمنتية وفقًا للمواصفات المطلوبة والمعايير المحلية والدولية، وإجراء فحوصات المقاومة والكسر للتأكد من المطابقة.', en: 'We supply ready-mix concrete of international specification and high quality that meets the technical and engineering requirements of different projects. The company can design, produce and handle large ready-mix demand, execute mixes to the required specifications and local and international standards, and perform strength and crushing tests to confirm compliance.' },
      { ar: 'تحمل خرسانة المجموعة الجاهزة الخلط رخصة استعمال علامة الجودة من الهيئة السعودية للمواصفات والمقاييس والجودة (SASO) لخطوط إنتاج بريدة والرياض.', en: 'The group’s ready-mixed concrete holds a SASO Quality Mark licence covering its Buraydah and Riyadh production lines.' },
    ],
    uses: [
      { ar: 'الأساسات والقواعد', en: 'Foundations and footings' },
      { ar: 'الأعمدة والأسقف والكمرات', en: 'Columns, slabs and beams' },
      { ar: 'الأرضيات الصناعية والتجارية', en: 'Industrial and commercial floors' },
      { ar: 'الطرق والأرصفة والقنوات والمرافق', en: 'Roads, pavements, channels and utilities' },
    ],
    features: [
      { ar: 'جودة أكثر ثباتًا بفضل محطات خلط بنسب محددة', en: 'More consistent quality from batching plants with set proportions' },
      { ar: 'سرعة في التنفيذ وتقليل الهدر', en: 'Faster pours and less waste' },
      { ar: 'تنظيم أفضل لموقع العمل', en: 'Better-organised job sites' },
      { ar: 'ملائمة للصبات الكبيرة والمتتابعة', en: 'Suited to large and continuous pours' },
    ],
    specs: [
      { k: { ar: 'المرجع القياسي (رخصة SASO)', en: 'Normative reference (SASO licence)' }, v: { ar: 'SASO ASTM C94M:2024', en: 'SASO ASTM C94M:2024' }, src: 'CERT' },
      { k: { ar: 'رقم الرخصة', en: 'Licence number' }, v: { ar: '20240621731', en: '20240621731' }, src: 'CERT' },
      { k: { ar: 'خطوط الإنتاج المرخّصة', en: 'Licensed production lines' }, v: { ar: 'محطة بريدة (A، B، C) — محطة الرياض (A، B، C)', en: 'Buraydah station (A, B, C) — Riyadh station (A, B, C)' }, src: 'CERT' },
      { k: { ar: 'الإضافات المتاحة', en: 'Available admixtures' }, v: { ar: 'ريتاردر، بيرلايت، ميكروسيليكا، نانو سيليكا، الرماد المتطاير، سوبر كيميكال، الثلج', en: 'Retarder, perlite, microsilica, nano-silica, fly ash, super chemical, ice' }, src: 'S2' },
      { k: { ar: 'تبريد الخرسانة', en: 'Concrete cooling' }, v: { ar: 'مبردات مياه ومصانع ثلج في المصانع', en: 'Water chillers and ice plants at the plants' }, src: 'S2, PDF' },
    ],
    sizes: { ar: 'تُحدَّد درجة المقاومة والخلطة حسب مواصفات المشروع — لم تُنشر جداول درجات رسمية.', en: 'Strength class and mix are set per project specification — no official grade tables are published.' },
    images: ['concrete-pour', 'pump-rebar', 'plant-mgc', 'mixer-truck'],
    source: 'https://mgcgroup-sa.com/الخرسانة-الجاهزة-في-السعودية/',
  },
  {
    slug: 'hollow-block', category: 'blocks', apps: ['residential', 'commercial', 'industrial'], unit: 'pcs', featured: true,
    name: { ar: 'البلوك المفرغ', en: 'Hollow Block' },
    summary: { ar: 'بلوك يحتوي على فراغات مشكّلة صناعيًا وله عدة مقاسات.', en: 'Block with factory-formed cavities, available in several sizes.' },
    body: [
      { ar: 'يُصنع البلوك الأسمنتي الخرساني أساسًا من الأسمنت والرمل والحصى، بخطوط إنتاج حديثة تضمن الدقة العالية والثبات في الجودة. البلوك المفرغ يحتوي على فراغات أو ثقوب مشكّلة صناعيًا وله عدة مقاسات.', en: 'Concrete cement block is made mainly from cement, sand and gravel on modern production lines that ensure high accuracy and consistent quality. Hollow block contains factory-formed cavities and comes in several sizes.' },
    ],
    uses: [
      { ar: 'جدران وقواطع المباني السكنية والفلل', en: 'Walls and partitions in homes and villas' },
      { ar: 'المشاريع التجارية بكميات منظمة', en: 'Commercial projects with phased quantities' },
      { ar: 'مباني الخدمات في المواقع الصناعية', en: 'Service buildings on industrial sites' },
    ],
    features: [
      { ar: 'إنتاج بخطوط حديثة', en: 'Produced on modern lines' },
      { ar: 'ثبات الأبعاد بين الدفعات', en: 'Dimensional consistency between batches' },
      { ar: 'مقاسات وأنواع متعددة', en: 'Multiple sizes and types' },
    ],
    specs: [{ k: { ar: 'المكونات الرئيسية', en: 'Main constituents' }, v: { ar: 'أسمنت، رمل، حصى', en: 'Cement, sand, gravel' }, src: 'S2' }],
    sizes: NO_SIZES,
    images: ['blocks-yard', 'still-blocks'],
    source: 'https://mgcgroup-sa.com/البلوك-الأسمنتي-في-السعودية/',
  },
  {
    slug: 'solid-block', category: 'blocks', apps: ['residential', 'commercial', 'industrial'], unit: 'pcs',
    name: { ar: 'البلوك المصمت', en: 'Solid Block' },
    summary: { ar: 'بلوك لا يحتوي على فراغات داخلية ويتحمّل ضغطًا كبيرًا.', en: 'Block without internal cavities that withstands high compression.' },
    body: [{ ar: 'البلوك المصمت لا يحتوي على فراغات داخلية، وهذا النوع يتحمل ضغطًا كبيرًا. ويُعد الطوب الأسمنتي الخرساني من أثقل أنواع الطوب للبناء، خصوصًا في المباني العالية.', en: 'Solid block has no internal cavities and this type withstands high compression. Concrete cement block is among the heaviest building blocks, particularly used in tall buildings.' }],
    uses: [{ ar: 'العناصر التي تتطلب تحمّل ضغط عالٍ', en: 'Elements requiring high compressive capacity' }, { ar: 'المباني العالية', en: 'Tall buildings' }],
    features: [{ ar: 'بدون فراغات داخلية', en: 'No internal voids' }, { ar: 'تحمّل ضغط كبير', en: 'High compressive capacity' }],
    specs: [{ k: { ar: 'المكونات الرئيسية', en: 'Main constituents' }, v: { ar: 'أسمنت، رمل، حصى', en: 'Cement, sand, gravel' }, src: 'S2' }],
    sizes: NO_SIZES,
    images: ['still-texture', 'blocks-yard'],
    source: 'https://almuhailibgroup.com.sa/ar/',
  },
  {
    slug: 'insulated-block', category: 'blocks', apps: ['residential', 'commercial'], unit: 'pcs', featured: true,
    name: { ar: 'البلوك الأسمنتي المعزول', en: 'Insulated Cement Block' },
    summary: { ar: 'بلوك عازل للحرارة بطبقة فلين بين طبقاته.', en: 'Thermally insulating block with a foam layer between its shells.' },
    body: [{ ar: 'بلوك عازل للحرارة بعزل صناعي، إذ يوضع الفلين بين طبقاته، ويُستخدم في بعض المباني. من مميزاته: خفة وزنه، وسهولة تركيبه، وقوة تحمله، وعزله للحرارة والصوت، وسهولة التمديدات بداخله، ومقاومته للحريق، وقلة امتصاصه للرطوبة.', en: 'A heat-insulating block with manufactured insulation — foam is placed between its layers — used in certain buildings. Its advantages include light weight, easy installation, strength, heat and sound insulation, easy services routing, fire resistance and low moisture absorption.' }],
    uses: [{ ar: 'الجدران الخارجية المعرضة للحرارة', en: 'Heat-exposed external walls' }, { ar: 'المباني التي تتطلب عزلًا حراريًا وصوتيًا', en: 'Buildings requiring thermal and acoustic insulation' }],
    features: [
      { ar: 'خفة الوزن وسهولة التركيب', en: 'Light weight, easy installation' },
      { ar: 'عزل الحرارة والصوت', en: 'Heat and sound insulation' },
      { ar: 'مقاومة الحريق', en: 'Fire resistance' },
      { ar: 'قلة امتصاص الرطوبة', en: 'Low moisture absorption' },
    ],
    specs: [{ k: { ar: 'طبقة العزل', en: 'Insulation layer' }, v: { ar: 'فلين بين طبقات البلوك', en: 'Foam between block layers' }, src: 'S2' }],
    sizes: NO_SIZES,
    images: [],
    source: 'https://almuhailibgroup.com.sa/ar/',
  },
  {
    slug: 'volcanic-block', category: 'blocks', apps: ['residential', 'commercial'], unit: 'pcs',
    name: { ar: 'البلوك البركاني', en: 'Volcanic Block' },
    summary: { ar: 'بلوك من مواد بركانية خفيفة تعزل الصوت والحرارة.', en: 'Block made from light volcanic materials that insulate sound and heat.' },
    body: [{ ar: 'مصنوع من مواد حرارية، وتُعد مادتا البوزلان والسيليكا من مكوناته الأساسية، وهي مواد بركانية سوداء اللون خفيفة الوزن لا تمتص الماء، ذات صفات طبيعية فلا تخزّن الرطوبة، وتحافظ على درجة الحرارة، وتعزل الصوت والحرارة.', en: 'Made from thermal materials, with pozzolan and silica as key constituents — black, lightweight volcanic materials that do not absorb water, do not retain moisture, help keep temperature stable and insulate sound and heat.' }],
    uses: [{ ar: 'جدران تتطلب عزلًا حراريًا', en: 'Walls requiring thermal insulation' }],
    features: [{ ar: 'خفيف الوزن', en: 'Lightweight' }, { ar: 'لا يمتص الماء', en: 'Does not absorb water' }, { ar: 'عازل للصوت والحرارة', en: 'Sound and heat insulating' }],
    specs: [{ k: { ar: 'المكونات الأساسية', en: 'Key constituents' }, v: { ar: 'بوزلان وسيليكا (مواد بركانية)', en: 'Pozzolan and silica (volcanic materials)' }, src: 'S2' }],
    sizes: NO_SIZES,
    images: [],
    source: 'https://almuhailibgroup.com.sa/ar/',
  },
  {
    slug: 'interlock', category: 'paving', apps: ['residential', 'commercial', 'landscape', 'infrastructure'], unit: 'm2', featured: true,
    name: { ar: 'الإنترلوك', en: 'Interlock Pavers' },
    summary: { ar: 'رصف منظم للممرات والساحات والمساحات الخارجية.', en: 'Organised paving for walkways, plazas and outdoor areas.' },
    body: [{ ar: 'توفر مجموعة المهيلب منتجات إنترلوك للمشاريع التي تحتاج رصفًا منظمًا للممرات والساحات والمساحات الخارجية، مع التركيز على جودة التصنيع وثبات المنتج ودعم المقاولين والمطورين بمراحل توريد تتناسب مع برنامج التنفيذ. اختيار الإنترلوك يعتمد على طبيعة الاستخدام والأحمال المتوقعة وتجهيز طبقات التأسيس ونظام التنفيذ.', en: 'Al-Muhaylib Group supplies interlock pavers for projects that need organised paving of walkways, plazas and outdoor areas, focusing on manufacturing quality and product consistency, with delivery phases matched to the construction programme. Selection depends on use, expected loads, sub-base preparation and installation method.' }],
    uses: [
      { ar: 'الممرات والأرصفة', en: 'Walkways and pavements' },
      { ar: 'الساحات الخارجية', en: 'Outdoor plazas' },
      { ar: 'مداخل المشاريع والطرق الداخلية', en: 'Project entrances and internal roads' },
      { ar: 'مواقف المركبات (بالسمك والتأسيس الملائمين)', en: 'Parking areas (with suitable thickness and base)' },
      { ar: 'اللاندسكيب الحضري', en: 'Urban landscaping' },
    ],
    features: [{ ar: 'ثبات الشكل والأبعاد', en: 'Consistent shape and dimensions' }, { ar: 'سهولة استبدال الوحدات', en: 'Easy unit replacement' }, { ar: 'توريد على مراحل', en: 'Phased supply' }],
    specs: [],
    sizes: NO_SIZES,
    images: ['still-interlock'],
    source: 'https://mgcgroup-sa.com/الانترلوك-في-السعودية/',
  },
  {
    slug: 'curbstones', category: 'paving', apps: ['infrastructure', 'landscape', 'commercial'], unit: 'pcs', featured: true,
    name: { ar: 'البردورات الخرسانية', en: 'Concrete Curbstones' },
    summary: { ar: 'بردورات لتنظيم الطرق والأرصفة والممرات والتطوير العمراني.', en: 'Curbstones for roads, pavements, walkways and urban development.' },
    body: [{ ar: 'تقدم مجموعة المهيلب بردورات خرسانية ضمن منظومة المنتجات الأسمنتية المستخدمة في مشاريع الطرق والأرصفة والممرات والتطوير العمراني. يجب أن يتوافق نوع البردورة ومقطعها وطريقة تركيبها مع المخططات التنفيذية وحركة المركبات والمشاة وتصريف المياه.', en: 'Al-Muhaylib Group supplies concrete curbstones as part of its cement-products range for roads, pavements, walkways and urban development. Curb type, section and installation must match the construction drawings, traffic, pedestrian movement and drainage.' }],
    uses: [
      { ar: 'حواف الطرق', en: 'Road edges' }, { ar: 'الأرصفة والممرات', en: 'Pavements and walkways' }, { ar: 'الجزر الوسطية', en: 'Medians' },
      { ar: 'مواقف السيارات', en: 'Car parks' }, { ar: 'الحدائق واللاندسكيب', en: 'Gardens and landscape' },
    ],
    features: [{ ar: 'انتظام الأبعاد لخطوط تركيب مستقيمة', en: 'Regular dimensions for straight installation lines' }, { ar: 'تكامل مع الإنترلوك والبلاط', en: 'Pairs with interlock and tiles' }],
    specs: [],
    sizes: NO_SIZES,
    images: ['still-curb'],
    source: 'https://mgcgroup-sa.com/بردورات-الأرصفة-في-السعودية/',
  },
  {
    slug: 'cement-tiles', category: 'paving', apps: ['landscape', 'residential', 'commercial'], unit: 'm2',
    name: { ar: 'البلاط الأسمنتي', en: 'Cement Tiles' },
    summary: { ar: 'بلاط للممرات والحدائق والمساحات الخارجية.', en: 'Tiles for walkways, gardens and outdoor areas.' },
    body: [{ ar: 'تقدم مجموعة المهيلب البلاط الأسمنتي ضمن حلول المنتجات الأسمنتية الموجهة لمشاريع المساحات الخارجية والحدائق والممرات، وهو منتج مكمل للإنترلوك والبردورات ضمن حزم الرصف والتنسيق الحضري.', en: 'Al-Muhaylib Group supplies cement tiles for outdoor areas, gardens and walkways — a complement to interlock and curbstones in paving and urban landscaping packages.' }],
    uses: [{ ar: 'الممرات الخارجية', en: 'External walkways' }, { ar: 'الحدائق واللاندسكيب', en: 'Gardens and landscape' }, { ar: 'الساحات الخدمية', en: 'Service yards' }],
    features: [{ ar: 'منتج مكمل لحزم الرصف', en: 'Completes paving packages' }],
    specs: [],
    sizes: NO_SIZES,
    images: ['still-tiles'],
    source: 'https://mgcgroup-sa.com/البلاط-الأسمنتي-في-السعودية/',
  },
  {
    slug: 'new-jersey-barriers', category: 'precast', apps: ['infrastructure'], unit: 'pcs',
    name: { ar: 'حواجز نيوجرسي', en: 'New Jersey Barriers' },
    summary: { ar: 'عناصر خرسانية سابقة الصب من قسم الخرسانة سابقة الصب في مصنع تبوك.', en: 'Precast elements from the precast department at the Tabuk plant.' },
    body: [{ ar: 'أُطلق قسم الخرسانة سابقة الصب في مصنع تبوك ضمن سعي الشركة إلى مواكبة الحداثة في تكنولوجيا تصنيع الخرسانة؛ إذ يمكن لفريق الهندسة تحويل الهياكل التقليدية المصبوبة في الموقع إلى تصميم مسبق الصنع، ما قد يحقق وفورات في هندسة القيمة من حيث التكلفة والوقت.', en: 'The precast department at the Tabuk plant was launched as part of the company’s drive to keep pace with concrete-manufacturing technology. The engineering team can convert conventional cast-in-place structures into precast designs, which can generate value-engineering savings in cost and time.' }],
    uses: [{ ar: 'الطرق ومواقع العمل', en: 'Roads and work zones' }],
    features: [{ ar: 'تصنيع مسبق في المصنع', en: 'Factory precast' }],
    specs: [{ k: { ar: 'جهة التصنيع', en: 'Produced at' }, v: { ar: 'قسم الخرسانة سابقة الصب — مصنع تبوك', en: 'Precast department — Tabuk plant' }, src: 'S2' }],
    sizes: NO_SIZES,
    images: ['still-barrier'],
    source: 'https://almuhailibgroup.com.sa/ar/',
  },
  {
    slug: 'safety-barriers', category: 'precast', apps: ['infrastructure', 'industrial'], unit: 'pcs',
    name: { ar: 'حواجز السلامة (سيفتي)', en: 'Safety Barriers' },
    summary: { ar: 'حواجز سلامة خرسانية سابقة الصب.', en: 'Precast concrete safety barriers.' },
    body: [{ ar: 'من عناصر قسم الخرسانة سابقة الصب في مصنع تبوك، المناسبة للتطبيقات الإنشائية.', en: 'One of the elements produced by the precast department at the Tabuk plant, suited to structural applications.' }],
    uses: [{ ar: 'حماية مواقع العمل والطرق', en: 'Protecting work zones and roads' }],
    features: [{ ar: 'تصنيع مسبق في المصنع', en: 'Factory precast' }],
    specs: [{ k: { ar: 'جهة التصنيع', en: 'Produced at' }, v: { ar: 'قسم الخرسانة سابقة الصب — مصنع تبوك', en: 'Precast department — Tabuk plant' }, src: 'S2' }],
    sizes: NO_SIZES,
    images: [],
    source: 'https://almuhailibgroup.com.sa/ar/',
  },
  {
    slug: 'battery-rooms', category: 'precast', apps: ['infrastructure'], unit: 'pcs',
    name: { ar: 'غرف البطاريات مع الغطاء', en: 'Battery Rooms with Cover' },
    summary: { ar: 'غرف خرسانية سابقة الصب مع أغطيتها.', en: 'Precast concrete chambers with covers.' },
    body: [{ ar: 'من منتجات قسم الخرسانة سابقة الصب في مصنع تبوك التي وردت في الموقع الرسمي.', en: 'Listed on the official website among the products of the Tabuk precast department.' }],
    uses: [{ ar: 'المرافق والبنية التحتية', en: 'Utilities and infrastructure' }],
    features: [{ ar: 'تُورَّد مع الغطاء', en: 'Supplied with cover' }],
    specs: [{ k: { ar: 'جهة التصنيع', en: 'Produced at' }, v: { ar: 'قسم الخرسانة سابقة الصب — مصنع تبوك', en: 'Precast department — Tabuk plant' }, src: 'S2' }],
    sizes: NO_SIZES,
    images: [],
    source: 'https://almuhailibgroup.com.sa/ar/',
  },
  {
    slug: 'light-pole-bases', category: 'precast', apps: ['infrastructure', 'landscape'], unit: 'pcs',
    name: { ar: 'قواعد أعمدة الإنارة', en: 'Light-Pole Bases' },
    summary: { ar: 'قواعد خرسانية سابقة الصب لأعمدة الإنارة.', en: 'Precast concrete bases for lighting poles.' },
    body: [{ ar: 'من منتجات قسم الخرسانة سابقة الصب في مصنع تبوك التي وردت في الموقع الرسمي.', en: 'Listed on the official website among the products of the Tabuk precast department.' }],
    uses: [{ ar: 'إنارة الطرق والساحات', en: 'Road and plaza lighting' }],
    features: [{ ar: 'تصنيع مسبق في المصنع', en: 'Factory precast' }],
    specs: [{ k: { ar: 'جهة التصنيع', en: 'Produced at' }, v: { ar: 'قسم الخرسانة سابقة الصب — مصنع تبوك', en: 'Precast department — Tabuk plant' }, src: 'S2' }],
    sizes: NO_SIZES,
    images: [],
    source: 'https://almuhailibgroup.com.sa/ar/',
  },
  {
    slug: 'crushed-aggregates', category: 'aggregates', apps: ['infrastructure', 'industrial', 'commercial', 'residential'], unit: 'ton', featured: true,
    name: { ar: 'الركام المكسّر', en: 'Crushed Aggregates' },
    summary: { ar: 'ركام بمقاسات متعددة من كسارات المجموعة لخدمة الخرسانة والطرق.', en: 'Multi-size aggregates from the group’s own crushers for concrete and roads.' },
    body: [{ ar: 'تشغّل المجموعة كسارات حديثة لإنتاج الركام بمقاساته المختلفة لتلبية احتياجات مشاريع الخرسانة وأعمال البنية التحتية. يتم التحكم في جودة الإنتاج عبر عمليات التكسير والفرز للحصول على مقاسات مناسبة، ويربط الإنتاج بين الركام والخرسانة الجاهزة لتحكم أكبر في سلسلة الإنتاج.', en: 'The group operates modern crushers producing aggregates in various sizes for concrete and infrastructure works. Quality is controlled through crushing and screening to obtain suitable gradings, and linking aggregate production with ready-mix gives tighter control over the supply chain.' }],
    uses: [{ ar: 'إنتاج الخرسانة', en: 'Concrete production' }, { ar: 'الطرق والبنية التحتية', en: 'Roads and infrastructure' }, { ar: 'الأساسات', en: 'Foundations' }],
    features: [{ ar: 'ركام بمقاسات متعددة', en: 'Multiple gradings' }, { ar: 'فحص دوري لجودة الركام', en: 'Periodic aggregate testing' }, { ar: 'إنتاج مستمر للمشاريع الكبرى', en: 'Continuous output for large projects' }],
    specs: [{ k: { ar: 'مواقع الكسارات المنشورة', en: 'Published crusher sites' }, v: { ar: 'عنيزة (موقعان)، الأسياح، الصمان، جبل برك بتبوك، المدينة المنورة، حائل', en: 'Unaizah (2 sites), Al-Asyah, Al-Summan, Jabal Burk (Tabuk), Al-Madinah, Ha’il' }, src: 'S1' }],
    sizes: { ar: 'مقاسات متعددة حسب الاستخدام — لم تُنشر جداول تدرّج رسمية.', en: 'Multiple sizes by application — no official grading tables are published.' },
    images: ['aggregate'],
    source: 'https://mgcgroup-sa.com/الكسارات/',
  },
  {
    slug: 'quality-control', category: 'services', apps: ['residential', 'commercial', 'industrial', 'infrastructure'], unit: 'service',
    name: { ar: 'مراقبة جودة الخرسانة', en: 'Concrete Quality Control' },
    summary: { ar: 'متابعة واختبارات بأحدث معدات المختبر لضبط جودة الخرسانة.', en: 'Testing and monitoring with modern lab equipment to control concrete quality.' },
    body: [{ ar: 'مراقبة جودة الخرسانة باستخدام أحدث معدات المختبر، ودعم تصميم الخلطات الخرسانية حسب متطلبات المشاريع والمواصفات الفنية المعتمدة. تشمل المنهجية: مراجعة المواد الخام، متابعة الخلط والإنتاج، الاختبارات ومتابعة النتائج، دعم الاعتماد الفني، وتقليل تفاوت الدفعات.', en: 'Concrete quality control using modern laboratory equipment, and mix-design support to project requirements and approved specifications. The approach covers raw-material review, batching and production monitoring, testing and results tracking, technical approval support and reducing batch variation.' }],
    uses: [{ ar: 'المشاريع الحكومية والبنية التحتية', en: 'Government and infrastructure projects' }, { ar: 'الصبات الكبيرة والمتتابعة', en: 'Large and continuous pours' }, { ar: 'المواقع ذات الظروف المناخية المؤثرة', en: 'Sites with demanding climate conditions' }],
    features: [{ ar: 'مختبر في كل مصنع', en: 'A laboratory in every plant' }, { ar: 'شهادات معايرة لمعدات الفحص', en: 'Calibration certificates for test equipment' }],
    specs: [],
    sizes: null,
    images: ['lab'],
    source: 'https://mgcgroup-sa.com/مراقبة-جودة-الخرسانة-في-السعودية/',
  },
  {
    slug: 'mix-design', category: 'services', apps: ['commercial', 'industrial', 'infrastructure'], unit: 'service',
    name: { ar: 'تصميم الخلطات الخرسانية', en: 'Concrete Mix Design' },
    summary: { ar: 'تصميم الخلطات حسب المقاومة وظروف التنفيذ والمواصفات المطلوبة.', en: 'Mix design by required strength, site conditions and specifications.' },
    body: [{ ar: 'دعم فني لتصميم الخلطات الخرسانية للمشاريع حسب المقاومة المطلوبة وظروف التنفيذ والمواصفات، مع إمكانية إضافة المواد المحسّنة لخواص الخلطة وفق متطلبات العمل.', en: 'Technical support for designing project concrete mixes by required strength, placing conditions and specifications, including admixtures that improve mix properties as the work requires.' }],
    uses: [{ ar: 'المشاريع ذات المتطلبات الخاصة', en: 'Projects with special requirements' }],
    features: [{ ar: 'دعم هندسي مستمر', en: 'Ongoing engineering support' }],
    specs: [],
    sizes: null,
    images: ['lab'],
    source: 'https://mgcgroup-sa.com/تصميم-الخلطات-الخرسانية-للمشاريع/',
  },
  {
    slug: 'pumping-delivery', category: 'services', apps: ['residential', 'commercial', 'industrial', 'infrastructure'], unit: 'service',
    name: { ar: 'أسطول الخلاطات والمضخات', en: 'Mixer & Pump Fleet' },
    summary: { ar: 'توصيل الخرسانة وضخّها في الموعد المحدد للموقع.', en: 'Delivering and pumping concrete on schedule to site.' },
    body: [{ ar: 'أسطول خلاطات ومضخات خرسانة يضمن توصيل الخرسانة إلى الموقع في الوقت المحدد مع المحافظة على خصائصها، وفريق متخصص لتشغيل وصيانة الخلاطات والمضخات.', en: 'A fleet of truck mixers and concrete pumps delivers concrete to site on time while preserving its properties, with a specialist team operating and maintaining the equipment.' }],
    uses: [{ ar: 'الصبات المرتفعة والمواقع صعبة الوصول', en: 'High-level pours and hard-to-reach sites' }],
    features: [{ ar: 'التزام بمواعيد التوريد', en: 'On-time delivery commitment' }],
    specs: [],
    sizes: null,
    images: ['fleet', 'mixer-truck', 'pump-residential'],
    source: 'https://mgcgroup-sa.com/أسطول-خلاطات-ومضخات-خرسانة/',
  },
];

/** Projects listed on S1 "خبراتنا" (titles verbatim) + NEOM from S2/PDF. */
export const projects = [
  {
    slug: 'neom-the-line', sector: 'infrastructure', region: 'SA-07',
    title: { ar: 'أعمال البنية التحتية في نيوم — ذا لاين', en: 'NEOM infrastructure works — THE LINE' },
    role: { ar: 'مشاركة عبر مصانع المجموعة في منطقة نيوم', en: 'Participation through the group’s plants in the NEOM area' },
    text: { ar: 'تمتلك المجموعة مصانع بمنطقة نيوم شاركت من خلالها في أعمال البنية التحتية لنيوم، توافقًا مع رؤية المملكة 2030 لمشروع ذا لاين.', en: 'The group owns plants in the NEOM area through which it took part in NEOM infrastructure works, in line with Vision 2030 for THE LINE project.' },
    images: ['neom-piling', 'neom-branch'], src: 'S2, PDF',
  },
  {
    slug: 'qassim-cement-line', sector: 'industrial', region: 'SA-05',
    title: { ar: 'خط إنتاج شركة أسمنت القصيم', en: 'Qassim Cement Company production line' },
    role: { ar: 'توريد خرسانة جاهزة (وفق التعليق المطبوع على صور المشروع)', en: 'Ready-mix supply (per the caption printed on the project photos)' },
    text: { ar: 'تُظهر صور المشروع المنشورة صومعتي الكلنكر والأسمنت (PL-3) لشركة أسمنت القصيم مع عبارة: الخرسانة مورّدة من مجموعة المهيلب.', en: 'The published photos show the clinker and cement silos (PL-3) of Qassim Cement Co. captioned “concrete supplied by Al-Mehaileb Group of RMC”.' },
    images: ['proj-14', 'proj-15'], src: 'S1',
  },
  {
    slug: 'saudi-german-riyadh', sector: 'healthcare', region: 'SA-01',
    title: { ar: 'المستشفى السعودي الألماني بالرياض', en: 'Saudi German Hospital, Riyadh' },
    role: { ar: 'توريد خرسانة جاهزة', en: 'Ready-mix concrete supply' },
    text: { ar: 'توريد خرسانة جاهزة لمشروع المستشفى السعودي الألماني بالرياض.', en: 'Supply of ready-mix concrete for the Saudi German Hospital project in Riyadh.' },
    images: ['saudi-german'], src: 'S1',
  },
  {
    slug: 'kfsh-buraydah', sector: 'healthcare', region: 'SA-05',
    title: { ar: 'برج مستشفى الملك فهد التخصصي ببريدة', en: 'King Fahd Specialist Hospital Tower, Buraydah' },
    role: { ar: 'مدرج ضمن خبرات المجموعة', en: 'Listed in the group’s track record' },
    text: { ar: 'ورد المشروع في صفحة خبرات المجموعة بصيغة: تنفيذ مشروع برج مستشفى الملك فهد التخصصي ببريدة.', en: 'Listed on the group’s experience page as: “Execution of the King Fahd Specialist Hospital tower project in Buraydah”.' },
    images: ['proj-10', 'proj-6-1'], src: 'S1',
  },
  {
    slug: 'buraydah-central-hospital', sector: 'healthcare', region: 'SA-05',
    title: { ar: 'مستشفى بريدة المركزي', en: 'Buraydah Central Hospital' },
    role: { ar: 'مدرج ضمن خبرات المجموعة', en: 'Listed in the group’s track record' },
    text: { ar: 'ورد المشروع في صفحة خبرات المجموعة بصيغة: تنفيذ مشروع مستشفى بريدة المركزي.', en: 'Listed on the experience page as: “Execution of the Buraydah Central Hospital project”.' },
    images: ['proj-7-1', 'proj-12-1'], src: 'S1',
  },
  {
    slug: 'maternity-children-buraydah', sector: 'healthcare', region: 'SA-05',
    title: { ar: 'توسعة مستشفى الولادة والأطفال في بريدة', en: 'Maternity & Children Hospital expansion, Buraydah' },
    role: { ar: 'مدرج ضمن خبرات المجموعة', en: 'Listed in the group’s track record' },
    text: { ar: 'ورد المشروع في صفحة خبرات المجموعة بصيغة: تنفيذ مشروع توسعة مستشفى الولادة والأطفال في بريدة.', en: 'Listed on the experience page as: “Execution of the Maternity and Children Hospital expansion project in Buraydah”.' },
    images: ['proj-5'], src: 'S1',
  },
  {
    slug: 'movenpick-qassim', sector: 'hospitality', region: 'SA-05',
    title: { ar: 'فندق موفنبيك القصيم', en: 'Mövenpick Hotel Qassim' },
    role: { ar: 'مدرج ضمن خبرات المجموعة', en: 'Listed in the group’s track record' },
    text: { ar: 'ورد المشروع في صفحة خبرات المجموعة بصيغة: تنفيذ فندق موفنبيك القصيم.', en: 'Listed on the experience page as: “Execution of Mövenpick Hotel Qassim”.' },
    images: ['proj-11', 'proj-9-1'], src: 'S1',
  },
  {
    slug: 'buraydah-courts', sector: 'government', region: 'SA-05',
    title: { ar: 'مجمع محاكم بريدة', en: 'Buraydah Courts Complex' },
    role: { ar: 'مدرج ضمن خبرات المجموعة', en: 'Listed in the group’s track record' },
    text: { ar: 'ورد المشروع في صفحة خبرات المجموعة بصيغة: تنفيذ مشروع مجمع محاكم بريدة.', en: 'Listed on the experience page as: “Execution of the Buraydah Courts Complex project”.' },
    images: ['proj-8'], src: 'S1',
  },
  {
    slug: 'buraydah-water', sector: 'government', region: 'SA-05',
    title: { ar: 'مبنى إدارة مياه بريدة', en: 'Buraydah Water Directorate' },
    role: { ar: 'مدرج ضمن خبرات المجموعة', en: 'Listed in the group’s track record' },
    text: { ar: 'ورد المشروع في صفحة خبرات المجموعة بصيغة: تنفيذ مشروع إدارة مياه بريدة.', en: 'Listed on the experience page as: “Execution of the Buraydah Water Directorate project”.' },
    images: ['proj-16', 'proj-17'], src: 'S1',
  },
];

export const sectors = {
  infrastructure: { ar: 'بنية تحتية', en: 'Infrastructure' },
  industrial: { ar: 'صناعي', en: 'Industrial' },
  healthcare: { ar: 'صحي', en: 'Healthcare' },
  hospitality: { ar: 'ضيافة', en: 'Hospitality' },
  government: { ar: 'حكومي', en: 'Government' },
};

/** Certificates published as images on S1 (details read from the images). */
export const certificates = [
  {
    id: 'iso14001', kind: 'iso', image: 'cert-204949',
    title: { ar: 'ISO 14001:2015 — نظام الإدارة البيئية', en: 'ISO 14001:2015 — Environmental Management System' },
    issuer: 'SISTEMA Certifications & Inspections (IAS accredited)',
    number: 'SISTEMA-KSA/AMG-E20434',
    dates: { ar: 'الإصدار الأول 27.01.2025 · الإصدار 29.01.2026 · الانتهاء 26.01.2027', en: 'Initial issue 27.01.2025 · Issued 29.01.2026 · Expires 26.01.2027' },
    scope: { ar: 'المقاولات العامة للبناء وتوريد مواد البناء مثل الخرسانة الجاهزة والإنترلوك والبلوك الأسمنتي والبردورات والبلاط الأسمنتي وأنواع الركام المكسّر.', en: 'General Contractors of Construction and Supplier of Building Material such as Concrete Ready Mix, Interlock, Cement Block, Curbstone, Cement Tiles and Different Types of Crushed Aggregate.' },
  },
  {
    id: 'iso45001', kind: 'iso', image: 'cert-205048',
    title: { ar: 'ISO 45001:2018 — نظام إدارة الصحة والسلامة المهنية', en: 'ISO 45001:2018 — Occupational Health & Safety Management System' },
    issuer: 'SISTEMA Certifications & Inspections (IAS accredited)',
    number: 'SISTEMA-KSA/AMG-O20435',
    dates: { ar: 'الإصدار الأول 27.01.2025 · الإصدار 29.01.2026 · الانتهاء 26.01.2027', en: 'Initial issue 27.01.2025 · Issued 29.01.2026 · Expires 26.01.2027' },
    scope: { ar: 'النطاق نفسه الوارد في شهادة ISO 14001.', en: 'Same scope as the ISO 14001 certificate.' },
  },
  {
    id: 'saso', kind: 'saso', image: 'cert-sqm',
    title: { ar: 'رخصة استعمال علامة الجودة — SASO', en: 'SASO Quality Mark Licence' },
    issuer: 'Saudi Standards, Metrology and Quality Org. (SASO)',
    number: '20240621731',
    dates: { ar: 'تاريخ المنح 2024/08/11 · الانتهاء 2027/08/11', en: 'Granted 2024/08/11 · Expires 2027/08/11' },
    scope: { ar: 'المنتج: خرسانة جاهزة الخلط — المرجع القياسي SASO ASTM C94M:2024 — خطوط الإنتاج: محطة بريدة، ومحطة حي المشاعل بالرياض.', en: 'Product: ready-mixed concrete — Normative reference SASO ASTM C94M:2024 — Production lines: Buraydah station and Al-Mashael district station, Riyadh.' },
  },
  {
    id: 'saso-appendix', kind: 'saso', image: 'cert-205523',
    title: { ar: 'ملحق رخصة علامة الجودة', en: 'Quality Mark Licence — Appendix' },
    issuer: 'SASO', number: '20240621731',
    dates: { ar: 'محطات بريدة A/B/C منذ 2024/08/11 · محطات الرياض A/B/C منذ 2025/02/10', en: 'Buraydah A/B/C since 2024/08/11 · Riyadh A/B/C since 2025/02/10' },
    scope: { ar: 'ست محطات مرخّصة: بريدة (A، B، C) والرياض (A، B، C).', en: 'Six licensed stations: Buraydah (A, B, C) and Riyadh (A, B, C).' },
  },
  {
    id: 'amanah', kind: 'letter', image: 'cert-205450',
    title: { ar: 'خطاب أمانة منطقة الرياض', en: 'Riyadh Region Municipality letter' },
    issuer: { ar: 'أمانة منطقة الرياض', en: 'Riyadh Region Municipality' }, number: null,
    dates: null,
    scope: { ar: 'خطاب موجّه إلى مصنع شركة مجموعة المهيلب للمنتجات الأسمنتية — السلي (منشور ضمن الشهادات في الموقع الرسمي).', en: 'Letter addressed to the Al-Muhaylib Group cement-products plant at Al-Sulay (published among the certificates on the official site).' },
  },
  ...['205220', '205233', '205248', '20524', '205315', '20531'].map((n, i) => ({
    id: 'cal-sieve-' + i, kind: 'calibration', image: 'cert-' + n,
    title: { ar: 'شهادة معايرة — مناخل الفحص', en: 'Calibration certificate — test sieves' },
    issuer: 'House of Measurement', number: null,
    dates: { ar: 'تاريخ المعايرة 28-01-2026 · الاستحقاق 28-07-2026', en: 'Calibrated 28-01-2026 · Due 28-07-2026' },
    scope: { ar: 'معايرة مناخل مختبر موقع السلي.', en: 'Calibration of lab sieves at the Al-Sulay site.' },
  })),
  ...['205344', '205358', '205410'].map((n, i) => ({
    id: 'cal-scale-' + i, kind: 'calibration', image: 'cert-' + n,
    title: { ar: 'شهادة/تقرير معايرة — موازين المحطة', en: 'Calibration certificate/report — plant scales' },
    issuer: 'House of Measurement', number: null,
    dates: { ar: 'تاريخ المعايرة 30/10/25 · الاستحقاق 30/04/26', en: 'Calibrated 30/10/25 · Due 30/04/26' },
    scope: { ar: 'معايرة موازين الأسمنت والركام (Plant 3) — الرياض، السلي.', en: 'Calibration of cement and aggregate scales (Plant 3) — Riyadh, Al-Sulay.' },
  })),
];

/** Latest articles from the official blog (S1 /المدونة/), titles verbatim, linking to the original. */
export const news = [
  { date: '2026-11-25', url: 'https://mgcgroup-sa.com/الخرسانة-الجاهزة-في-السعودية-2/', title: { ar: 'خرسانة جاهزة من المهيلب | اطلب عرض توريد حسب موقع مشروعك', en: 'Ready-mix from Al-Muhaylib — request a supply offer for your site' }, tag: 'concrete' },
  { date: '2026-11-16', url: 'https://mgcgroup-sa.com/خرسانة-جاهزة-شمال-الرياض/', title: { ar: 'خرسانة جاهزة شمال الرياض | اطلب عرض سعر وحدّد موعد الصب', en: 'Ready-mix in north Riyadh — request a quote and book your pour' }, tag: 'concrete' },
  { date: '2026-11-15', url: 'https://mgcgroup-sa.com/توريد-خرسانة-اللبشة-في-الرياض/', title: { ar: 'توريد خرسانة في الرياض: كيف تنسّق وصول الخلاطات لصبة كبيرة؟', en: 'Concrete supply in Riyadh: coordinating mixers for a large pour' }, tag: 'concrete' },
  { date: '2026-11-11', url: 'https://mgcgroup-sa.com/طلب-خرسانة-جاهزة-في-الدمام/', title: { ar: 'طلب خرسانة جاهزة في الدمام: كيف تحصل على عرض سعر يناسب كمية الصب وموعد مشروعك؟', en: 'Ordering ready-mix in Dammam: getting a quote that fits your volume and schedule' }, tag: 'concrete' },
  { date: '2026-09-10', url: 'https://mgcgroup-sa.com/volcanic-block-factory-saudi-arabia/', title: { ar: 'مصنع بلك بركاني في السعودية: متى تختاره لمشروعك؟', en: 'Volcanic block in Saudi Arabia: when to choose it' }, tag: 'blocks' },
  { date: '2026-08-25', url: 'https://mgcgroup-sa.com/ready-mix-concrete-factory-tabuk/', title: { ar: 'مصنع خرسانة جاهزة بتبوك: ما المعايير التي تضمن جودة التوريد؟', en: 'Ready-mix plant in Tabuk: criteria that safeguard supply quality' }, tag: 'concrete' },
  { date: '2026-08-25', url: 'https://mgcgroup-sa.com/concrete-mix-design-support/', title: { ar: 'متى تحتاج إلى دعم تصميم الخلطات الخرسانية لمشروعك؟', en: 'When does your project need concrete mix-design support?' }, tag: 'services' },
  { date: '2026-08-25', url: 'https://mgcgroup-sa.com/quality-certificates-cement-products-supplier/', title: { ar: 'كيف تساعد شهادات الجودة في اختيار مورد منتجات أسمنت موثوق؟', en: 'How quality certificates help you choose a reliable supplier' }, tag: 'quality' },
  { date: '2026-08-25', url: 'https://mgcgroup-sa.com/approved-crushers-infrastructure-projects/', title: { ar: 'كيف ترفع الكسارات المعتمدة جودة مشاريع البنية التحتية وتقلل الهدر؟', en: 'How approved crushers raise infrastructure quality and cut waste' }, tag: 'aggregates' },
  { date: '2026-08-25', url: 'https://mgcgroup-sa.com/concrete-quality-hot-weather-saudi-arabia/', title: { ar: 'جودة الخرسانة في الأجواء الحارة بالسعودية: ما الذي يجب الانتباه له؟', en: 'Concrete quality in Saudi hot weather: what to watch' }, tag: 'quality' },
  { date: '2026-07-26', url: 'https://mgcgroup-sa.com/insulated-block-saudi-arabia/', title: { ar: 'بلوك عازل في السعودية: متى تستخدمه وكيف تختار المورد المناسب؟', en: 'Insulated block in Saudi Arabia: when to use it and how to choose a supplier' }, tag: 'blocks' },
  { date: '2026-07-26', url: 'https://mgcgroup-sa.com/aggregate-crusher-supplier-saudi-arabia/', title: { ar: 'مورد ركام وكسارات في السعودية: أساس جودة الخرسانة والطرق', en: 'Aggregates and crushers: the foundation of concrete and road quality' }, tag: 'aggregates' },
];

/** Documented milestones only. */
export const timeline = [
  { year: '1976', t: { ar: 'تأسيس الشركة', en: 'Company founded' }, d: { ar: 'تأسست الشركة عام 1976م ويمتلكها الشيخ إبراهيم بن محمد المهيلب وأبناؤه.', en: 'Founded in 1976, owned by Sheikh Ibrahim bin Mohammed Al-Muhaylib and his sons.' }, src: 'S2, PDF' },
  { year: '+40', t: { ar: 'أكثر من أربعة عقود', en: 'More than four decades' }, d: { ar: 'خبرة تراكمية ومشاركة في معظم المشاريع على مستوى المملكة، من قطاع الصحة إلى الصناعة.', en: 'Accumulated experience and participation in projects across the Kingdom, from healthcare to industry.' }, src: 'S2, PDF' },
  { year: 'NEOM', t: { ar: 'مصانع في منطقة نيوم', en: 'Plants in the NEOM area' }, d: { ar: 'المشاركة في أعمال البنية التحتية لنيوم ومشروع ذا لاين.', en: 'Participation in NEOM infrastructure works and THE LINE.' }, src: 'S2, PDF' },
  { year: '2024', t: { ar: 'علامة الجودة السعودية', en: 'SASO Quality Mark' }, d: { ar: 'منح رخصة استعمال علامة الجودة للخرسانة جاهزة الخلط — محطات بريدة (11 أغسطس 2024).', en: 'Quality Mark licence granted for ready-mixed concrete — Buraydah stations (11 Aug 2024).' }, src: 'CERT' },
  { year: '2025', t: { ar: 'توسعة الرخصة وأنظمة الإدارة', en: 'Licence extended, management systems certified' }, d: { ar: 'إضافة محطات الرياض إلى رخصة علامة الجودة (10 فبراير 2025)، والإصدار الأول لشهادتي ISO 14001 و ISO 45001 (27 يناير 2025).', en: 'Riyadh stations added to the Quality Mark licence (10 Feb 2025); initial issue of ISO 14001 and ISO 45001 (27 Jan 2025).' }, src: 'CERT' },
  { year: '2026', t: { ar: 'تجديد الإصدار', en: 'Re-issue' }, d: { ar: 'إصدار محدّث لشهادتي ISO (29 يناير 2026)، ومعايرة معدات المختبر في السلي.', en: 'Updated issue of both ISO certificates (29 Jan 2026) and calibration of the Al-Sulay laboratory equipment.' }, src: 'CERT' },
];

/** Production capability chain (S2 + PDF quality text). */
export const capabilities = [
  { k: 'quarry', t: { ar: 'استخراج الحجارة الصلبة', en: 'Hard-rock extraction' }, d: { ar: 'نستخرج أجود أنواع الحجارة الصلبة لإنتاج منتجات أسمنتية عالية الجودة.', en: 'We extract the finest hard rock to produce high-quality cement products.' } },
  { k: 'crush', t: { ar: 'التكسير والفرز', en: 'Crushing & screening' }, d: { ar: 'كسارات خاصة بالمجموعة تُنتج الركام بمقاساته المختلفة.', en: 'The group’s own crushers produce aggregates in multiple sizes.' } },
  { k: 'wash', t: { ar: 'غسل المواد', en: 'Material washing' }, d: { ar: 'نغسل المواد قبل مزجها لتكون خالية من جميع الشوائب.', en: 'Materials are washed before mixing to remove impurities.' } },
  { k: 'lab', t: { ar: 'مختبر في كل مصنع', en: 'A lab in every plant' }, d: { ar: 'فحص المواد قبل الاستخدام والاستعانة بمختبرات خارجية معتمدة.', en: 'Materials tested before use, supported by approved external labs.' } },
  { k: 'cool', t: { ar: 'مبردات المياه ومصانع الثلج', en: 'Water chillers & ice plants' }, d: { ar: 'للمحافظة على برودة الخرسانة وجودتها وفق كود البناء السعودي.', en: 'To keep concrete cool and its quality high, per the Saudi Building Code.' } },
  { k: 'mobile', t: { ar: 'مصانع متنقلة', en: 'Mobile plants' }, d: { ar: 'مصانع متنقلة تمكّن المجموعة من التواجد في أي منطقة حسب حاجة المشروع.', en: 'Mobile plants let the group set up in any region as the project requires.' } },
  { k: 'fleet', t: { ar: 'أسطول التوريد', en: 'Delivery fleet' }, d: { ar: 'خلاطات ومضخات توصل الخرسانة في موعدها مع الحفاظ على خصائصها.', en: 'Mixers and pumps deliver concrete on time with its properties intact.' } },
];

export const cities = [
  { id: 'riyadh', ar: 'الرياض', en: 'Riyadh', region: 'SA-01' },
  { id: 'buraydah', ar: 'بريدة', en: 'Buraydah', region: 'SA-05' },
  { id: 'unaizah', ar: 'عنيزة', en: 'Unaizah', region: 'SA-05' },
  { id: 'bukayriyah', ar: 'البكيرية', en: 'Al-Bukayriyah', region: 'SA-05' },
  { id: 'dammam', ar: 'الدمام', en: 'Dammam', region: 'SA-04' },
  { id: 'madinah', ar: 'المدينة المنورة', en: 'Al-Madinah', region: 'SA-03' },
  { id: 'tabuk', ar: 'تبوك', en: 'Tabuk', region: 'SA-07' },
  { id: 'neom', ar: 'نيوم', en: 'NEOM', region: 'SA-07' },
  { id: 'hail', ar: 'حائل', en: "Ha'il", region: 'SA-06' },
  { id: 'other', ar: 'مدينة أخرى', en: 'Other city', region: null },
];
