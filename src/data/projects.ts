import type { Localized } from '@/lib/i18n'

/**
 * بيانات المشاريع — مصدر مشترك بين صفحة المشاريع (شبكة) وصفحة تفاصيل المشروع.
 * كل حقل نصّي ثنائي اللغة { ar, en }. ثمانية مشاريع مستمدّة من project-details.html
 * بتخطيط مقالي (شارة الحالة + جهة العميل + قائمة النطاق + اقتباس + إحصائيات).
 */

export type CategoryKey     = 'all' | 'highways' | 'bridges' | 'interchanges'
export type ProjectCategory = Exclude<CategoryKey, 'all'>
export type StatIconKey     = 'check' | 'clock' | 'money' | 'road'

export type ProjectStat   = { icon: StatIconKey; value: string; label: Localized }
export type ProjectTag    = { label: Localized; kind: 'type' | 'gov' | 'vision' }
export type ProjectStatus = { label: Localized; kind: 'done' | 'progress' }

export type Project = {
  id:          string
  category:    ProjectCategory
  client:      Localized
  title:       Localized
  description: Localized
  image:       string
  heroImage:   string
  status:      ProjectStatus
  tags:        ProjectTag[]
  subheading:  Localized
  paragraphs:  Localized[]
  scope:       Localized[]
  pullquote?:  { text: Localized; source: Localized }
  stats:       ProjectStat[]
}

export const FILTERS: Array<{ key: CategoryKey; label: Localized }> = [
  { key: 'all',          label: { ar: 'الكل', en: 'All' } },
  { key: 'highways',     label: { ar: 'طرق سريعة', en: 'Highways' } },
  { key: 'bridges',      label: { ar: 'جسور خراسانية', en: 'Concrete Bridges' } },
  { key: 'interchanges', label: { ar: 'تقاطعات', en: 'Interchanges' } },
]

const TAG_HIGHWAY: ProjectTag = { label: { ar: 'طريق سريع', en: 'Highway' }, kind: 'type' }
const TAG_BRIDGE:  ProjectTag = { label: { ar: 'جسر خرساني', en: 'Concrete Bridge' }, kind: 'type' }
const TAG_INTER:   ProjectTag = { label: { ar: 'تقاطع مروري', en: 'Interchange' }, kind: 'type' }
const TAG_GOV:     ProjectTag = { label: { ar: 'حكومي', en: 'Government' }, kind: 'gov' }
const TAG_VISION:  ProjectTag = { label: { ar: 'رؤية 2030', en: 'Vision 2030' }, kind: 'vision' }

const MGR_QUOTE_SOURCE: Localized = { ar: '— مدير المشروع، شركة درع الوطن للمقاولات', en: '— Project Manager, National Shield Contracting' }

export const PROJECTS: Project[] = [
  {
    id: 'king-fahd-ring',
    category: 'highways',
    image: '/King-fahad-bridge.webp',
    heroImage: '/King-fahad-bridge.webp',
    status: { label: { ar: 'مكتمل 2024', en: 'Completed 2024' }, kind: 'done' },
    tags: [TAG_HIGHWAY, TAG_GOV],
    client: { ar: 'وزارة النقل والخدمات اللوجستية', en: 'Ministry of Transport & Logistics' },
    title: { ar: 'طريق الملك فهد الدائري — المرحلة الثالثة', en: 'King Fahd Ring Road — Phase Three' },
    subheading: { ar: '38 كيلومتراً من الطريق السريع ذي المسارين، سُلّم قبل الموعد المحدد بثلاثة أسابيع.', en: '38 km of dual-carriageway highway, delivered three weeks ahead of schedule.' },
    description: { ar: 'تنفيذ 38 كيلومتراً من الطريق السريع ذي المسارين شاملاً أعمال الحفر والردم وطبقات الأساس والرصف الأسفلتي وجسرين علويين.', en: '38 km of dual-carriageway highway including earthworks, base courses, asphalt paving and two overpasses.' },
    paragraphs: [
      { ar: 'نفّذت شركة درع الوطن للمقاولات المرحلة الثالثة من طريق الملك فهد الدائري لصالح وزارة النقل والخدمات اللوجستية، والذي يُعد أحد أهم محاور الحركة المرورية في الرياض. شمل المشروع تنفيذ 38 كيلومتراً من الطريق السريع بمسارين، بدءاً من أعمال الحفر والردم وانتهاءً بالرصف الأسفلتي النهائي.', en: 'National Shield Contracting delivered phase three of King Fahd Ring Road for the Ministry of Transport & Logistics — one of the most important traffic corridors in Riyadh. The project covered 38 km of dual-carriageway highway, from earthworks and backfilling through to the final asphalt surface.' },
      { ar: 'تضمّن نطاق العمل أيضاً إنشاء جسرين علويين عند تقاطعات رئيسية لضمان انسياب الحركة المرورية دون الحاجة لتقاطعات أرضية تُبطئ السير. ونُفّذ المشروع بالتنسيق المباشر مع الجهات المرورية لتقليل الأثر على حركة السير القائمة خلال فترة التنفيذ.', en: 'The scope also included two overpasses at major junctions to keep traffic flowing without at-grade intersections. The project was executed in direct coordination with traffic authorities to minimise the impact on existing traffic during construction.' },
    ],
    scope: [
      { ar: 'أعمال الحفر والردم وتسوية الطبقات الترابية على طول 38 كم', en: 'Earthworks, backfilling and subgrade leveling over 38 km' },
      { ar: 'طبقات الأساس والرصف الأسفلتي بطبقتيه الرابطة والسطحية', en: 'Base courses and asphalt paving (binder + wearing courses)' },
      { ar: 'إنشاء جسرين علويين عند التقاطعات الرئيسية', en: 'Two overpasses at the main junctions' },
      { ar: 'أنظمة الصرف والإضاءة والعلامات المرورية الكاملة', en: 'Full drainage, lighting and road-marking systems' },
    ],
    pullquote: { text: { ar: '«التنسيق مع فرق المرور خلال التنفيذ كان دقيقاً جداً — لم نحتج لأي إغلاق كامل للطريق طوال فترة المشروع.»', en: '"Coordination with the traffic teams during construction was meticulous — we never needed a full road closure throughout the project."' }, source: MGR_QUOTE_SOURCE },
    stats: [
      { icon: 'money', value: '95M', label: { ar: 'القيمة (ريال)', en: 'Value (SAR)' } },
      { icon: 'road',  value: '38 كم', label: { ar: 'طول الطريق', en: 'Road length' } },
      { icon: 'clock', value: '22', label: { ar: 'شهراً مدة التنفيذ', en: 'Months on site' } },
      { icon: 'check', value: '3', label: { ar: 'أسابيع قبل الموعد', en: 'Weeks early' } },
    ],
  },
  {
    id: 'dammam-khobar-bridge',
    category: 'bridges',
    image: '/Cross-damam.webp',
    heroImage: '/Cross-damam.webp',
    status: { label: { ar: 'مكتمل 2022', en: 'Completed 2022' }, kind: 'done' },
    tags: [TAG_BRIDGE, TAG_GOV],
    client: { ar: 'هيئة الطرق والنقل', en: 'Roads General Authority' },
    title: { ar: 'جسر تقاطع طريق الدمام', en: 'Dammam Road Interchange Bridge' },
    subheading: { ar: 'جسر خرساني مسبق الإجهاد بخمسة مسارات يعبر فوق خط السكة الحديدية وطريق رئيسي.', en: 'A five-lane pre-stressed concrete bridge crossing the railway line and a main road.' },
    description: { ar: 'جسر خرساني مسبق الإجهاد بخمسة مسارات يعبر فوق خط السكة الحديدية وطريق رئيسي. تحدٍ هندسي في التنسيق مع الجهات المتعددة.', en: 'A five-lane pre-stressed concrete bridge crossing the railway and a main road — an engineering challenge in multi-stakeholder coordination.' },
    paragraphs: [
      { ar: 'يُعدّ هذا المشروع أحد أكثر الجسور تعقيداً هندسياً التي نفّذتها الشركة، نظراً لتقاطعه المباشر مع خط السكة الحديدية الرابط بين الدمام والخبر، إلى جانب طريق رئيسي مزدحم بالحركة المرورية اليومية. تطلّب هذا التقاطع تنسيقاً دقيقاً مع عدة جهات معنية لضمان استمرار الحركة المرورية والقطارات دون انقطاع خلال التنفيذ.', en: 'This is one of the most engineering-complex bridges the company has delivered, given its direct crossing of the Dammam–Khobar railway line alongside a main road carrying heavy daily traffic. The junction required careful coordination with several stakeholders to keep both traffic and trains running without interruption during construction.' },
      { ar: 'استُخدمت تقنية الخرسانة مسبقة الإجهاد في تنفيذ الكمرات الرئيسية للجسر، وهي التقنية التي تضمن قدرة استيعابية أعلى للأحمال مع تقليل وقت التنفيذ الميداني مقارنة بطرق الصب التقليدية.', en: 'Pre-stressed concrete was used for the main girders — a technique that delivers higher load capacity while reducing on-site construction time compared with traditional casting methods.' },
    ],
    scope: [
      { ar: 'أعمال الأساسات العميقة قرب خط السكة الحديدية', en: 'Deep foundations near the railway line' },
      { ar: 'تركيب كمرات خرسانية مسبقة الإجهاد لخمسة مسارات', en: 'Pre-stressed concrete girders for five lanes' },
      { ar: 'تنسيق مباشر مع الهيئة العامة للسكك الحديدية', en: 'Direct coordination with the Railway Authority' },
    ],
    stats: [
      { icon: 'money', value: '62M', label: { ar: 'القيمة (ريال)', en: 'Value (SAR)' } },
      { icon: 'check', value: '5', label: { ar: 'مسارات', en: 'Lanes' } },
      { icon: 'clock', value: '18', label: { ar: 'شهراً مدة التنفيذ', en: 'Months on site' } },
    ],
  },
  {
    id: 'king-abdulaziz-interchange',
    category: 'interchanges',
    image: '/cross-road-salman.webp',
    heroImage: '/cross-road-salman.webp',
    status: { label: { ar: 'مكتمل 2021', en: 'Completed 2021' }, kind: 'done' },
    tags: [TAG_INTER, TAG_GOV],
    client: { ar: 'أمانة منطقة الرياض', en: 'Riyadh Municipality' },
    title: { ar: 'تبادل طريق الملك عبدالعزيز — تقاطع 4 اتجاهات', en: 'King Abdulaziz Road Interchange — 4-Way Junction' },
    subheading: { ar: 'تبادل مروري معلق على أربعة اتجاهات بثلاثة مستويات من الجسور الخرسانية.', en: 'An elevated four-way interchange across three levels of concrete bridges.' },
    description: { ar: 'تبادل مروري معلق على أربعة اتجاهات مع ثلاثة مستويات من الجسور الخرسانية. المشروع الأضخم من نوعه في حي العليا.', en: 'An elevated four-way interchange with three levels of concrete bridges — the largest of its kind in Al-Olaya district.' },
    paragraphs: [
      { ar: 'يُعدّ هذا التبادل المروري المشروع الأضخم من نوعه الذي نفّذته الشركة في حي العليا بالرياض، ويهدف إلى استيعاب الكثافة المرورية العالية عند تقاطع طريق الملك عبدالعزيز مع محاور رئيسية أخرى. صُمّم التبادل على ثلاثة مستويات من الجسور الخرسانية لضمان انسياب الحركة في الاتجاهات الأربعة دون تعارض.', en: 'This interchange is the largest of its kind the company has built in Riyadh’s Al-Olaya district, designed to absorb high traffic density where King Abdulaziz Road meets other major corridors. It spans three levels of concrete bridges to keep all four directions flowing without conflict.' },
      { ar: 'تطلّب تنفيذ هذا المشروع دراسات حركة مرورية دقيقة قبل البدء بالتنفيذ، لضمان أن التصميم النهائي يستوعب الطاقة المرورية المتوقعة للسنوات القادمة، لا الوضع الحالي فقط.', en: 'The project required detailed traffic studies before construction began, to ensure the final design accommodates projected traffic for years to come — not just current volumes.' },
    ],
    scope: [
      { ar: 'دراسات حركة المرور ونمذجة الطاقة الاستيعابية', en: 'Traffic studies and capacity modeling' },
      { ar: 'تنفيذ ثلاثة مستويات من الجسور الخرسانية المتشابكة', en: 'Three interlinked levels of concrete bridges' },
      { ar: 'إدارة المرور المؤقت أثناء التنفيذ بدون إغلاق كامل', en: 'Temporary traffic management with no full closure' },
    ],
    stats: [
      { icon: 'money', value: '78M', label: { ar: 'القيمة (ريال)', en: 'Value (SAR)' } },
      { icon: 'check', value: '4', label: { ar: 'اتجاهات', en: 'Directions' } },
      { icon: 'clock', value: '24', label: { ar: 'شهراً مدة التنفيذ', en: 'Months on site' } },
    ],
  },
  {
    id: 'neom-internal-roads',
    category: 'highways',
    image: '/desrt-cons.webp',
    heroImage: '/desrt-cons.webp',
    status: { label: { ar: 'مكتمل 2023', en: 'Completed 2023' }, kind: 'done' },
    tags: [TAG_HIGHWAY, TAG_VISION],
    client: { ar: 'مشروع NEOM', en: 'NEOM' },
    title: { ar: 'طرق البنية التحتية الداخلية — NEOM المرحلة الأولى', en: 'Internal Infrastructure Roads — NEOM Phase One' },
    subheading: { ar: 'شبكة طرق داخلية بطول 22 كيلومتراً في تضاريس جبلية وصحراوية معقدة.', en: 'A 22 km internal road network across complex mountainous and desert terrain.' },
    description: { ar: 'شبكة طرق داخلية تربط المنشآت والمخيمات الإنشائية لمشروع NEOM. تضمّنت 22 كيلومتراً في تضاريس جبلية وصحراوية.', en: 'An internal road network linking NEOM’s facilities and construction camps — 22 km across mountainous and desert terrain.' },
    paragraphs: [
      { ar: 'يُمثّل هذا المشروع أول دخول للشركة في مشاريع رؤية 2030 الكبرى، وشمل تنفيذ شبكة طرق داخلية تربط بين المنشآت والمخيمات الإنشائية ضمن نطاق مشروع NEOM. تميّز الموقع بطبيعة جغرافية معقدة جمعت بين التضاريس الجبلية والمناطق الصحراوية، وهو ما تطلّب حلولاً هندسية مرنة تتلاءم مع اختلاف طبيعة الأرض على طول المسار.', en: 'This project marked the company’s first entry into major Vision 2030 work, building an internal road network linking facilities and construction camps within the NEOM project. The site combined mountainous and desert terrain, demanding flexible engineering solutions that adapt to the changing ground along the route.' },
      { ar: 'واجه الفريق الهندسي تحديات لوجستية مرتبطة بموقع العمل البعيد عن المراكز الحضرية، وتم التغلب عليها من خلال تأمين إمدادات المواد والمعدات بشكل مسبق وتخطيط دقيق لحركة الشحن والنقل.', en: 'The team overcame logistical challenges tied to the remote site by securing material and equipment supplies in advance and carefully planning freight and transport.' },
    ],
    scope: [
      { ar: 'تنفيذ 22 كيلومتراً من الطرق الداخلية في تضاريس متنوعة', en: '22 km of internal roads across varied terrain' },
      { ar: 'تكييف التصميم الهندسي مع الأرض الجبلية والصحراوية', en: 'Engineering design adapted to mountainous and desert ground' },
      { ar: 'إدارة لوجستية للمواد والمعدات في موقع بعيد', en: 'Logistics management for materials and equipment at a remote site' },
    ],
    stats: [
      { icon: 'money', value: '110M', label: { ar: 'القيمة (ريال)', en: 'Value (SAR)' } },
      { icon: 'road',  value: '22 كم', label: { ar: 'طول الشبكة', en: 'Network length' } },
      { icon: 'clock', value: '20', label: { ar: 'شهراً مدة التنفيذ', en: 'Months on site' } },
    ],
  },
  {
    id: 'red-sea-bridge',
    category: 'bridges',
    image: '/red-sea-bridge.webp',
    heroImage: '/red-sea-bridge.webp',
    status: { label: { ar: 'جارٍ 2025', en: 'In progress 2025' }, kind: 'progress' },
    tags: [TAG_BRIDGE, TAG_VISION],
    client: { ar: 'شركة البحر الأحمر للتطوير', en: 'Red Sea Development Company' },
    title: { ar: 'جسر عبور البحر الأحمر — الوصول الرئيسي', en: 'Red Sea Crossing Bridge — Main Access' },
    subheading: { ar: 'جسر وصول رئيسي بطول 480 متراً يربط الجزيرة الرئيسية بالبر بتصميم يراعي البيئة البحرية.', en: 'A 480 m main access bridge linking the main island to the mainland, designed for the marine environment.' },
    description: { ar: 'جسر وصول رئيسي بطول 480 متراً يربط الجزيرة الرئيسية بالبر لمشروع البحر الأحمر. تصميم هندسي يراعي البيئة البحرية الخاصة.', en: 'A 480 m main access bridge linking the main island to the mainland for the Red Sea project, with a design tuned to the sensitive marine environment.' },
    paragraphs: [
      { ar: 'يُعدّ هذا الجسر أطول مشروع تنفّذه الشركة حتى الآن، وهو الجسر الرئيسي الذي يربط الجزيرة الرئيسية لمشروع البحر الأحمر بالبر الرئيسي. يتطلّب هذا النوع من المشاريع اعتبارات تصميمية خاصة تتجاوز المعايير الإنشائية التقليدية، إذ يجب أن يتلاءم التصميم مع البيئة البحرية الحساسة المحيطة بالموقع.', en: 'This is the longest project the company has undertaken to date — the main bridge linking the Red Sea project’s main island to the mainland. Such projects demand special design considerations beyond conventional structural standards, since the design must respect the sensitive marine environment around the site.' },
      { ar: 'تم تنفيذ الأساسات البحرية للجسر بتقنيات متخصصة تقلّل الأثر البيئي على الشعاب المرجانية القريبة، بالتنسيق مع فرق الاستشاريين البيئيين المعتمدين بالمشروع.', en: 'The bridge’s marine foundations were built with specialised techniques that minimise environmental impact on nearby coral reefs, in coordination with the project’s certified environmental consultants.' },
    ],
    scope: [
      { ar: 'أساسات بحرية بتقنيات منخفضة الأثر البيئي', en: 'Marine foundations using low-impact techniques' },
      { ar: 'تركيب كمرات خرسانية بطول إجمالي 480 متراً', en: 'Concrete girders totaling 480 m in length' },
      { ar: 'تنسيق مستمر مع فرق الاستشاريين البيئيين للمشروع', en: 'Ongoing coordination with the project’s environmental consultants' },
    ],
    pullquote: { text: { ar: '«كل قرار هندسي في هذا المشروع يُراجَع من زاويتين معاً — السلامة الإنشائية، والأثر على البيئة البحرية المحيطة.»', en: '"Every engineering decision on this project is reviewed from two angles at once — structural safety and the impact on the surrounding marine environment."' }, source: { ar: '— مدير المشاريع الكبرى، شركة درع الوطن للمقاولات', en: '— Major Projects Director, National Shield Contracting' } },
    stats: [
      { icon: 'money', value: '145M', label: { ar: 'القيمة (ريال)', en: 'Value (SAR)' } },
      { icon: 'road',  value: '480 م', label: { ar: 'طول الجسر', en: 'Bridge length' } },
      { icon: 'clock', value: '28', label: { ar: 'شهراً مدة التنفيذ', en: 'Months on site' } },
    ],
  },
  {
    id: 'riyadh-regional-expressway',
    category: 'highways',
    image: '/riyadh-fast-road.webp',
    heroImage: '/riyadh-fast-road.webp',
    status: { label: { ar: 'مكتمل 2019', en: 'Completed 2019' }, kind: 'done' },
    tags: [TAG_HIGHWAY, TAG_GOV],
    client: { ar: 'وزارة النقل', en: 'Ministry of Transport' },
    title: { ar: 'طريق الرياض الإقليمي السريع — المقطع الجنوبي', en: 'Riyadh Regional Expressway — Southern Section' },
    subheading: { ar: 'تنفيذ 55 كيلومتراً من الطريق الإقليمي السريع بأربعة مسارات.', en: 'Construction of 55 km of regional expressway with four lanes.' },
    description: { ar: 'تنفيذ 55 كيلومتراً من الطريق الإقليمي السريع بأربعة مسارات وأعمال تصريف مياه وإضاءة طريق.', en: '55 km of four-lane regional expressway with drainage works and road lighting.' },
    paragraphs: [
      { ar: 'يربط هذا الطريق الإقليمي بين منطقتي الرياض والمصمك، وشمل المقطع الجنوبي الذي نفّذته الشركة 55 كيلومتراً من الطريق السريع بأربعة مسارات، إلى جانب أعمال تصريف مياه الأمطار وإضاءة كاملة للطريق على طول المسار.', en: 'This regional road links the Riyadh and Al-Masmak areas; the southern section the company delivered covered 55 km of four-lane expressway, along with stormwater drainage works and full road lighting along the route.' },
      { ar: 'تميّز هذا المشروع بطول مساره الجغرافي الذي تطلّب إدارة لوجستية دقيقة لتوزيع المعدات والعمالة على عدة مواقع عمل متزامنة على طول الطريق، بدلاً من نقطة تنفيذ واحدة كما هو الحال في المشاريع الحضرية.', en: 'The project was distinguished by its geographic length, which required careful logistics to distribute equipment and labour across several simultaneous work fronts along the road, rather than a single work point as in urban projects.' },
    ],
    scope: [
      { ar: 'تنفيذ 55 كيلومتراً بأربعة مسارات', en: '55 km of four-lane carriageway' },
      { ar: 'أعمال تصريف مياه الأمطار على طول المسار', en: 'Stormwater drainage along the route' },
      { ar: 'إضاءة كاملة للطريق وعلامات مرورية', en: 'Full road lighting and traffic markings' },
    ],
    stats: [
      { icon: 'money', value: '88M', label: { ar: 'القيمة (ريال)', en: 'Value (SAR)' } },
      { icon: 'road',  value: '55 كم', label: { ar: 'طول الطريق', en: 'Road length' } },
      { icon: 'clock', value: '26', label: { ar: 'شهراً مدة التنفيذ', en: 'Months on site' } },
    ],
  },
  {
    id: 'hadiya-main-gate',
    category: 'interchanges',
    image: '/Doube-cross-sadia.webp',
    heroImage: '/Doube-cross-sadia.webp',
    status: { label: { ar: 'جارٍ 2025', en: 'In progress 2025' }, kind: 'progress' },
    tags: [TAG_INTER, TAG_VISION],
    client: { ar: 'شركة الهدية للاستثمار', en: 'Al-Hadiya Investment Company' },
    title: { ar: 'تبادل البوابة الرئيسية — مدينة الهدية', en: 'Main Gate Interchange — Al-Hadiya City' },
    subheading: { ar: 'تبادل مروري مزدوج عند مدخل المشروع يدمج الهوية البصرية لمدينة الهدية.', en: 'A double interchange at the project entrance integrating Al-Hadiya City’s visual identity.' },
    description: { ar: 'تبادل مروري مزدوج عند مدخل المشروع يدمج الهوية البصرية لمدينة الهدية ضمن التصميم الإنشائي.', en: 'A double interchange at the project entrance, integrating Al-Hadiya City’s visual identity into the structural design.' },
    paragraphs: [
      { ar: 'يقع هذا التبادل المروري عند البوابة الرئيسية لمدينة الهدية، وصُمّم لاستيعاب الطاقة المرورية المتوقعة عند الافتتاح الكامل للمشروع. ويتميّز هذا التبادل بدمج الهوية البصرية الخاصة بمدينة الهدية ضمن التصميم الإنشائي، بما يتجاوز الوظيفة المرورية البحتة إلى تكامل بصري مع هوية الموقع المحيط.', en: 'This interchange sits at the main gate of Al-Hadiya City and is designed to absorb the traffic load expected at the project’s full opening. It integrates Al-Hadiya City’s visual identity into the structural design, going beyond pure traffic function to a visual integration with the surrounding site identity.' },
      { ar: 'يتطلّب هذا الدمج بين الوظيفة الهندسية والهوية البصرية تنسيقاً مكثفاً مع فريق التصميم المعماري لمشروع الهدية، لضمان أن التصميم الإنشائي للتبادل يتماشى مع رؤية المشروع الجمالية العامة دون التأثير على كفاءته المرورية.', en: 'Blending engineering function with visual identity requires intensive coordination with the Al-Hadiya architectural design team, ensuring the interchange’s structural design aligns with the project’s overall aesthetic vision without compromising traffic efficiency.' },
    ],
    scope: [
      { ar: 'تصميم تبادل مروري مزدوج عند نقطة دخول رئيسية', en: 'Design of a double interchange at a main entry point' },
      { ar: 'دمج الهوية البصرية للمشروع ضمن التصميم الإنشائي', en: 'Integrating the project’s visual identity into the structure' },
      { ar: 'تنسيق مباشر مع فريق التصميم المعماري للمشروع', en: 'Direct coordination with the project’s architectural team' },
    ],
    stats: [
      { icon: 'money', value: '92M', label: { ar: 'القيمة (ريال)', en: 'Value (SAR)' } },
      { icon: 'check', value: '2', label: { ar: 'تبادلات مزدوجة', en: 'Double interchanges' } },
      { icon: 'clock', value: '22', label: { ar: 'شهراً مدة التنفيذ المتوقعة', en: 'Expected months on site' } },
    ],
  },
  {
    id: 'prince-mohammed-palm-bridge',
    category: 'bridges',
    image: '/Bridge-mohammed.webp',
    heroImage: '/Bridge-mohammed.webp',
    status: { label: { ar: 'مكتمل 2017', en: 'Completed 2017' }, kind: 'done' },
    tags: [TAG_BRIDGE, TAG_GOV],
    client: { ar: 'أمانة منطقة الرياض', en: 'Riyadh Municipality' },
    title: { ar: 'جسر طريق الأمير محمد بن سلمان — تقاطع النخيل', en: 'Prince Mohammed bin Salman Road Bridge — Al-Nakheel Junction' },
    subheading: { ar: 'أول جسر ضخم نفّذته الشركة، بخرسانة مسبقة الإجهاد وثلاثة مسارات لكل اتجاه.', en: 'The company’s first major bridge — pre-stressed concrete with three lanes each way.' },
    description: { ar: 'أول جسر ضخم نفّذته الشركة. خرسانة مسبقة الإجهاد بثلاثة مسارات لكل اتجاه. أثبت قدرة الشركة على الجسور الحضرية.', en: 'The company’s first major bridge — pre-stressed concrete, three lanes each way — which proved its capability in urban bridges.' },
    paragraphs: [
      { ar: 'يحمل هذا المشروع مكانة خاصة في سجل الشركة، فهو أول جسر ضخم تنفّذه منذ تأسيسها، وقد مثّل نقطة تحوّل حقيقية في قدرتها التنفيذية. شمل المشروع إنشاء جسر خرساني مسبق الإجهاد بثلاثة مسارات لكل اتجاه عند تقاطع النخيل على طريق الأمير محمد بن سلمان.', en: 'This project holds a special place in the company’s record — its first major bridge since founding, and a genuine turning point in its execution capability. It comprised a pre-stressed concrete bridge with three lanes each way at the Al-Nakheel junction on Prince Mohammed bin Salman Road.' },
      { ar: 'أثبتت الشركة من خلال هذا المشروع قدرتها على التعامل مع الجسور الحضرية ضمن بيئة عمل مزدحمة، وهو ما فتح الباب لاحقاً لمشاريع جسور أكبر وأكثر تعقيداً في السنوات التالية.', en: 'Through this project the company proved it could handle urban bridges within a congested work environment — which later opened the door to larger and more complex bridge projects in the years that followed.' },
    ],
    scope: [
      { ar: 'تنفيذ جسر خرساني مسبق الإجهاد بستة مسارات إجمالاً', en: 'A pre-stressed concrete bridge with six lanes in total' },
      { ar: 'العمل ضمن بيئة حضرية مزدحمة دون إغلاق كامل للتقاطع', en: 'Working in a congested urban setting without a full junction closure' },
      { ar: 'تأسيس أول سجل خبرة للشركة في الجسور الضخمة', en: 'Establishing the company’s first major-bridge track record' },
    ],
    stats: [
      { icon: 'money', value: '35M', label: { ar: 'القيمة (ريال)', en: 'Value (SAR)' } },
      { icon: 'check', value: '3', label: { ar: 'مسارات لكل اتجاه', en: 'Lanes each way' } },
      { icon: 'clock', value: '14', label: { ar: 'شهراً مدة التنفيذ', en: 'Months on site' } },
    ],
  },
]

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find(p => p.id === id)
}
