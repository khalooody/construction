import type { Localized } from '@/lib/i18n'

/**
 * بيانات الأخبار — مصدر مشترك بين صفحة الأخبار (قائمة) وصفحة المقال المنفصلة.
 * كل حقل نصّي ثنائي اللغة { ar, en }. المحتوى مستمدّ من news.html / news-article.html.
 */

export type NewsCategory = 'project' | 'cert' | 'team' | 'award'

export type NewsArticle = {
  id:         string
  category:   NewsCategory
  date:       Localized
  readTime:   Localized
  title:      Localized
  subtitle:   Localized
  paragraphs: Localized[]
  stats?:     Array<{ n: string; l: Localized }>
  /** صورة الخبر — تحلّ محلّ الرسم التوضيحي الافتراضي في البطاقة وخلفية صفحة المقال. */
  image?:     string
}

export const NEWS_CATEGORIES: Record<NewsCategory, { label: Localized; color: string; bg: string; border: string }> = {
  project: { label: { ar: 'مشاريع', en: 'Projects' },       color: '#C6951F', bg: 'rgba(240,197,60,0.15)', border: 'rgba(240,197,60,0.35)' },
  cert:    { label: { ar: 'شهادات', en: 'Certifications' }, color: '#3E9468', bg: 'rgba(93,174,126,0.15)', border: 'rgba(93,174,126,0.3)' },
  team:    { label: { ar: 'الفريق', en: 'Team' },           color: '#5B7A99', bg: 'rgba(120,140,165,0.15)', border: 'rgba(120,140,165,0.3)' },
  award:   { label: { ar: 'جوائز', en: 'Awards' },          color: '#B07A33', bg: 'rgba(162,99,34,0.16)', border: 'rgba(162,99,34,0.3)' },
}

export const NEWS_FILTERS: Array<{ key: 'all' | NewsCategory; label: Localized }> = [
  { key: 'all',     label: { ar: 'الكل', en: 'All' } },
  { key: 'project', label: { ar: 'إنجازات المشاريع', en: 'Project Milestones' } },
  { key: 'cert',    label: { ar: 'الشهادات والاعتمادات', en: 'Certifications' } },
  { key: 'team',    label: { ar: 'أخبار الفريق', en: 'Team News' } },
  { key: 'award',   label: { ar: 'جوائز وتقدير', en: 'Awards & Recognition' } },
]

export const NEWS: NewsArticle[] = [
  {
    id: 'dammam-khobar-bridge-handover',
    category: 'project',
    image: '/damam-opening.webp',
    date: { ar: '15 يونيو 2026', en: 'June 15, 2026' },
    readTime: { ar: '4 دقائق قراءة', en: '4 min read' },
    title: {
      ar: 'درع الوطن للمقاولات تُسلّم جسر تقاطع الدمام–الخبر قبل الموعد المحدد',
      en: 'National Shield Contracting delivers the Dammam–Khobar interchange bridge ahead of schedule',
    },
    subtitle: {
      ar: 'تسليم المشروع قبل أسبوعين من الموعد التعاقدي يُضاف لسجل التزام تجاوزت نسبته 95% خلال آخر خمس سنوات.',
      en: 'Handing the project over two weeks before the contractual deadline adds to an on-time record exceeding 95% over the past five years.',
    },
    paragraphs: [
      {
        ar: 'أعلنت شركة درع الوطن للمقاولات عن إنهاء تنفيذ جسر تقاطع طريق الدمام–الخبر بخمسة مسارات، وتسليمه رسمياً لهيئة الطرق والنقل قبل الموعد التعاقدي المحدد بأسبوعين كاملين. ويأتي هذا الإنجاز ضمن سلسلة من المشاريع التي نفّذتها الشركة بنفس مستوى الالتزام الزمني خلال السنوات الأخيرة.',
        en: 'National Shield Contracting has announced the completion of the five-lane Dammam–Khobar interchange bridge, handing it over to the Roads General Authority two full weeks ahead of the contractual deadline. The achievement is part of a series of projects the company has delivered with the same level of schedule commitment in recent years.',
      },
      {
        ar: 'ويُعدّ المشروع أحد أكثر التقاطعات تعقيداً هندسياً في المنطقة الشرقية، نظراً لتقاطعه المباشر مع خط السكة الحديدية وطريق رئيسي مزدحم، الأمر الذي تطلّب تنسيقاً دقيقاً مع عدة جهات معنية لضمان استمرار الحركة المرورية دون انقطاع طوال فترة التنفيذ.',
        en: "The project is one of the most engineering-complex interchanges in the Eastern Province, given its direct crossing of the railway line and a busy main road — which required careful coordination with several stakeholders to keep traffic flowing without interruption throughout construction.",
      },
      {
        ar: 'وأشار فريق المشروع إلى أن التسليم المبكر جاء نتيجة تخطيط دقيق لمراحل العمل واستخدام معدات حرجة مملوكة بالكامل دون الاعتماد على معدات مستأجرة قد تتأخر في التوفر.',
        en: 'The project team noted that the early handover resulted from precise phase planning and the use of fully owned critical equipment, avoiding reliance on rented machinery that can be delayed.',
      },
    ],
    stats: [
      { n: '5', l: { ar: 'مسارات', en: 'Lanes' } },
      { n: '18', l: { ar: 'شهراً مدة التنفيذ', en: 'Months on site' } },
      { n: '2', l: { ar: 'أسبوع قبل الموعد', en: 'Weeks early' } },
      { n: '95%', l: { ar: 'معدل التسليم بالوقت', en: 'On-time delivery rate' } },
    ],
  },
  {
    id: 'neom-phase-two',
    category: 'project',
    image: '/workers-road.webp',
    date: { ar: '28 مايو 2026', en: 'May 28, 2026' },
    readTime: { ar: '3 دقائق قراءة', en: '3 min read' },
    title: {
      ar: 'بدء أعمال المرحلة الثانية في طرق NEOM الداخلية',
      en: "Phase two of NEOM's internal roads begins",
    },
    subtitle: {
      ar: 'انطلاق التنفيذ الفعلي لـ18 كيلومتراً إضافياً من شبكة الطرق الداخلية لمشروع NEOM.',
      en: 'Construction has started on an additional 18 km of the internal road network for the NEOM project.',
    },
    paragraphs: [
      {
        ar: 'بدأت شركة درع الوطن للمقاولات تنفيذ المرحلة الثانية من شبكة الطرق الداخلية لمشروع NEOM، والتي تشمل إنشاء 18 كيلومتراً إضافياً من الطرق التي تربط بين المنشآت الإنشائية والمخيمات التشغيلية ضمن نطاق المشروع.',
        en: 'National Shield Contracting has begun phase two of the internal road network for the NEOM project, building an additional 18 km of roads connecting the construction facilities and operational camps within the project scope.',
      },
      {
        ar: 'وتأتي هذه المرحلة استكمالاً للمرحلة الأولى التي أُنجزت بنجاح في تضاريس صحراوية وجبلية معقدة، أثبت خلالها الفريق الهندسي قدرته على التعامل مع طبيعة الموقع الجغرافية الخاصة بمنطقة المشروع.',
        en: 'This phase follows the successful completion of phase one across complex desert and mountainous terrain, where the engineering team proved its ability to handle the unique geography of the project area.',
      },
      {
        ar: 'وتشمل أعمال المرحلة الثانية الحفر والردم وتسوية الطبقات الترابية، تليها طبقات الأساس والرصف الأسفلتي وفق المواصفات الفنية المعتمدة لمشاريع رؤية 2030.',
        en: 'Phase two covers excavation, backfilling and subgrade leveling, followed by base courses and asphalt paving to the technical specifications approved for Vision 2030 projects.',
      },
    ],
    stats: [
      { n: '18 كم', l: { ar: 'طول المرحلة الثانية', en: 'Phase two length' } },
      { n: '2', l: { ar: 'المرحلة الجارية', en: 'Current phase' } },
    ],
  },
  {
    id: 'yasser-alshahri-joins',
    category: 'team',
    image: '/engneer.webp',
    date: { ar: '20 مايو 2026', en: 'May 20, 2026' },
    readTime: { ar: '2 دقيقة قراءة', en: '2 min read' },
    title: {
      ar: 'انضمام م. ياسر الشهري كمدير هندسي للتنفيذ',
      en: 'Eng. Yasser Al-Shahri joins as Execution Engineering Director',
    },
    subtitle: {
      ar: 'تعزيز الفريق الهندسي بخبرة 16 عاماً في تصميم الجسور.',
      en: 'Strengthening the engineering team with 16 years of bridge design experience.',
    },
    paragraphs: [
      {
        ar: 'انضمّ المهندس ياسر الشهري إلى فريق درع الوطن للمقاولات في منصب مدير هندسي للتنفيذ، حاملاً خبرة تمتد لستة عشر عاماً في تصميم وتنفيذ الجسور الخرسانية.',
        en: 'Engineer Yasser Al-Shahri has joined the National Shield Contracting team as Execution Engineering Director, bringing sixteen years of experience in designing and building concrete bridges.',
      },
      {
        ar: 'وأشرف الشهري خلال مسيرته على تصميم 9 من أصل 12 جسراً نفّذتها الشركة، ويُتوقّع أن يلعب دوراً محورياً في توسّع الشركة ضمن مشاريع الجسور الكبرى لرؤية 2030.',
        en: 'Throughout his career, Al-Shahri has overseen the design of 9 of the 12 bridges the company has delivered, and is expected to play a pivotal role in its expansion into major Vision 2030 bridge projects.',
      },
    ],
  },
  {
    id: 'main-gate-contract',
    category: 'project',
    image: '/sign-contract.webp',
    date: { ar: '2 مايو 2026', en: 'May 2, 2026' },
    readTime: { ar: '3 دقائق قراءة', en: '3 min read' },
    title: {
      ar: 'توقيع عقد تبادل البوابة الرئيسية لمدينة الهدية',
      en: 'Main-gate interchange contract signed for Al-Hadiya City',
    },
    subtitle: {
      ar: 'عقد جديد بقيمة 92 مليون ريال لتنفيذ تبادل مروري مزدوج عند مدخل المشروع.',
      en: "A new SAR 92 million contract to build a double interchange at the project's entrance.",
    },
    paragraphs: [
      {
        ar: 'وقّعت شركة درع الوطن للمقاولات عقداً جديداً مع شركة الهدية للاستثمار، لتنفيذ تبادل مروري مزدوج عند البوابة الرئيسية لمدينة الهدية، بقيمة إجمالية بلغت 92 مليون ريال سعودي.',
        en: 'National Shield Contracting has signed a new contract with Al-Hadiya Investment Company to build a double interchange at the main gate of Al-Hadiya City, for a total value of SAR 92 million.',
      },
      {
        ar: 'وصُمّم التبادل المروري الجديد لاستيعاب الطاقة المرورية المتوقعة عند الافتتاح الكامل للمشروع، مع مراعاة دمج الهوية البصرية الخاصة بمدينة الهدية ضمن التصميم الإنشائي للتقاطع.',
        en: "The new interchange is designed to absorb the traffic load expected at the project's full opening, while integrating Al-Hadiya City's visual identity into the structural design of the junction.",
      },
      {
        ar: 'ويُعدّ هذا العقد امتداداً لحضور الشركة المتنامي في مشاريع رؤية 2030 بعد سجلّها السابق في مشاريع البنية التحتية.',
        en: "This contract extends the company's growing presence in Vision 2030 projects, building on its prior record in infrastructure works.",
      },
    ],
    stats: [
      { n: '92M', l: { ar: 'قيمة العقد (ريال)', en: 'Contract value (SAR)' } },
      { n: '2', l: { ar: 'تبادلات مزدوجة', en: 'Double interchanges' } },
    ],
  },
  {
    id: 'class-one-upgrade',
    category: 'cert',
    image: '/desirt-road-cons.webp',
    date: { ar: '15 أبريل 2026', en: 'April 15, 2026' },
    readTime: { ar: '3 دقائق قراءة', en: '3 min read' },
    title: {
      ar: 'تحديث تصنيف المقاولين إلى الدرجة الأولى',
      en: 'Contractor classification upgraded to Grade One',
    },
    subtitle: {
      ar: 'ترقية رسمية من وزارة الشؤون البلدية والقروية بعد مراجعة الأداء المالي والفني للشركة.',
      en: "Official upgrade from the Ministry of Municipal and Rural Affairs after reviewing the company's financial and technical performance.",
    },
    paragraphs: [
      {
        ar: 'حصلت شركة درع الوطن للمقاولات على تحديث تصنيفها لدى وزارة الشؤون البلدية والقروية والإسكان، لترتقي إلى الدرجة الأولى في مجال مقاولات الطرق والجسور، بعد مراجعة شاملة شملت الأداء المالي والفني للشركة خلال السنوات الأخيرة.',
        en: 'National Shield Contracting has been upgraded by the Ministry of Municipal, Rural Affairs and Housing to Grade One in road and bridge contracting, following a comprehensive review of the company’s financial and technical performance over recent years.',
      },
      {
        ar: 'ويُتيح هذا التصنيف للشركة التقدّم لمناقصات بحجم أكبر مما كانت مؤهلة له سابقاً، بما يتماشى مع استراتيجيتها للنمو التدريجي في حجم المشاريع المستهدفة خلال السنوات القادمة.',
        en: 'The classification allows the company to bid for larger tenders than it previously qualified for, in line with its strategy of gradual growth in target project size over the coming years.',
      },
    ],
    stats: [
      { n: '1', l: { ar: 'الدرجة الأولى', en: 'Grade One' } },
      { n: '2027', l: { ar: 'سارية حتى', en: 'Valid until' } },
    ],
  },
  {
    id: 'iso-9001-renewal',
    category: 'cert',
    image: '/ISO.webp',
    date: { ar: '2 يونيو 2026', en: 'June 2, 2026' },
    readTime: { ar: '3 دقائق قراءة', en: '3 min read' },
    title: {
      ar: 'تجديد شهادة ISO 9001:2015 لنظام إدارة الجودة',
      en: 'ISO 9001:2015 quality management certificate renewed',
    },
    subtitle: {
      ar: 'تم تجديد الشهادة بنجاح دون أي ملاحظات جوهرية في التدقيق الخارجي، وهي سارية حتى ديسمبر 2027.',
      en: 'The certificate was renewed successfully with no major findings in the external audit, valid through December 2027.',
    },
    paragraphs: [
      {
        ar: 'أنهت شركة درع الوطن للمقاولات إجراءات تجديد شهادة ISO 9001:2015 الخاصة بنظام إدارة الجودة، بعد خضوعها لعملية تدقيق خارجي شاملة شملت مراجعة الإجراءات التشغيلية في المواقع وآليات متابعة الجودة وسجلات معالجة حالات عدم المطابقة.',
        en: 'National Shield Contracting has completed the renewal of its ISO 9001:2015 quality management certificate after a comprehensive external audit covering on-site operational procedures, quality monitoring mechanisms, and non-conformance handling records.',
      },
      {
        ar: 'وأكد المدقق الخارجي عدم وجود أي ملاحظات جوهرية على النظام المطبّق، وهو ما يعكس استمرار التزام الشركة بتطبيق معايير الجودة بشكل يومي على مواقع التنفيذ، لا كإجراء تدقيق سنوي شكلي فقط.',
        en: 'The external auditor confirmed there were no major findings on the applied system, reflecting the company’s continued commitment to enforcing quality standards daily on site — not as a once-a-year formality.',
      },
      {
        ar: 'وتُعدّ هذه الشهادة من الوثائق الأساسية ضمن ملف التأهيل المسبق (PQ) الذي تقدّمه الشركة في مناقصاتها الحكومية.',
        en: 'This certificate is a core document within the pre-qualification (PQ) file the company submits in its government tenders.',
      },
    ],
    stats: [
      { n: '2027', l: { ar: 'سارية حتى', en: 'Valid until' } },
    ],
  },
]
