import { lazy, type ComponentType } from 'react'
import { HeroSection } from '@/sections/HeroSection'
import { HeroDesktop2Section } from '@/sections/HeroDesktop2Section'
import { HeroDesktop3Section } from '@/sections/HeroDesktop3Section'
import { HeroDesktop4Section } from '@/sections/HeroDesktop4Section'
import { HeroDesktop5Section } from '@/sections/HeroDesktop5Section'

/* ── كتالوج السكاشن ────────────────────────────────────────────────────────
 * كل سكشن يُحمَّل عند الطلب (dynamic import) لا مع الحزمة الأولى. الكتالوج فيه
 * عشرات السكاشن بينما `activeSections` يستعمل حفنة منها، والاستيراد الساكن كان
 * يجرّها كلها إلى ملف واحد ضخم. هكذا يصير كل سكشن chunk مستقلاً، والمتصفّح لا
 * ينزّل إلا ما هو مُفعَّل فعلاً.
 *
 * كل مدخل يمرّ عبر `part()` لأن السكاشن تُصدَّر بأسماء (named export) بينما
 * `lazy` يتوقّع `default`.
 *
 * استثناء: سكاشن الهيرو تُستورد استيراداً ساكناً — هي أوّل ما يُرسم، وتأخيرها
 * خلف طلب شبكة يجعل تايم‌لاين المقدّمة (`play`) يسبق تركيبها.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = ComponentType<any>

/** loader كل سكشن كسول، كي يُنتظر chunk‑ه قبل رفع ستارة التحميل. */
const LOADERS = new WeakMap<AnyComponent, () => Promise<unknown>>()

/** يحوّل `import()` بتصدير مُسمّى إلى مكوّن كسول. */
function part<M extends Record<string, unknown>, K extends keyof M>(
  load: () => Promise<M>,
  name: K,
) {
  const component = lazy(async () => ({ default: (await load())[name] as AnyComponent }))
  LOADERS.set(component, load)
  return component
}

/**
 * يبدأ تنزيل chunk السكشن ويعيد وعده. سكاشن الهيرو مستوردة استيراداً ساكناً
 * فليست في الخريطة — ووعدها محلول أصلاً.
 */
export function preloadSection(name: SectionName): Promise<unknown> {
  const load = LOADERS.get(SECTION_REGISTRY[name])
  return load ? load().catch(() => undefined) : Promise.resolve()
}

export const SECTION_REGISTRY = {
  'brands':            part(() => import('@/sections/BrandsSection'),            'BrandsSection'),
  'brands-2':          part(() => import('@/sections/Brands2Section'),           'Brands2Section'),
  'brands-dealer':     part(() => import('@/sections/AuthorizedDealerSection'),  'AuthorizedDealerSection'),
  'brands-3':          part(() => import('@/sections/Brands3Section'),           'Brands3Section'),
  'craftsmanship':     part(() => import('@/sections/CraftsmanshipSection'),     'CraftsmanshipSection'),
  'credit-section-1':  part(() => import('@/sections/CreditSection'),            'CreditSection'),
  'credit-section-2':  part(() => import('@/sections/CreditSection2'),           'CreditSection2'),
  'credit-section-3':  part(() => import('@/sections/CreditSection3'),           'CreditSection3'),
  'credit-section-4':  part(() => import('@/sections/CreditSection4'),           'CreditSection4'),
  'credit-section-6':  part(() => import('@/sections/CreditSection6'),           'CreditSection6'),
  'credit-section-7':  part(() => import('@/sections/CreditSection7'),           'CreditSection7'),
  'credit-section-8':  part(() => import('@/sections/CreditSection8'),           'CreditSection8'),
  'featured':          part(() => import('@/sections/FeaturedSection'),          'FeaturedSection'),
  'footer':            part(() => import('@/sections/SiteFooter'),               'SiteFooter'),
  'header':            part(() => import('@/sections/SiteHeader'),               'SiteHeader'),
  'heritage':          part(() => import('@/sections/HeritageSection'),          'HeritageSection'),
  'hero-desktop':      HeroSection,
  'hero-desktop-2':    HeroDesktop2Section,
  'hero-desktop-3':    HeroDesktop3Section,
  'hero-desktop-4':    HeroDesktop4Section,
  'hero-desktop-5':    HeroDesktop5Section,
  'blog':              part(() => import('@/sections/LatestNewsSection'),        'LatestNewsSection'),
  'blog-2':            part(() => import('@/sections/Blog2Section'),             'Blog2Section'),
  'blog-3':            part(() => import('@/sections/Blog3Section'),             'Blog3Section'),
  'blog-4':            part(() => import('@/sections/Blog4Section'),             'Blog4Section'),
  'features-1':        part(() => import('@/sections/Features1Section'),         'Features1Section'),
  'features-2':        part(() => import('@/sections/Features2Section'),         'Features2Section'),
  'features-3':        part(() => import('@/sections/Features3Section'),         'Features3Section'),
  'features-4':        part(() => import('@/sections/Features4Section'),         'Features4Section'),
  'features-5':        part(() => import('@/sections/Features5Section'),         'Features5Section'),
  'features-6':        part(() => import('@/sections/Features6Section'),         'Features6Section'),
  'features-7':        part(() => import('@/sections/Features7Section'),         'Features7Section'),
  'features-8':        part(() => import('@/sections/Features8Section'),         'Features8Section'),
  'features-9':        part(() => import('@/sections/Features9Section'),         'Features9Section'),
  'content-header-1':  part(() => import('@/sections/ContentHeader1Section'),    'ContentHeader1Section'),
  'content-header-2':  part(() => import('@/sections/ContentHeader2Section'),    'ContentHeader2Section'),
  'content-1':         part(() => import('@/sections/Content1Section'),          'Content1Section'),
  'content-2':         part(() => import('@/sections/Content2Section'),          'Content2Section'),
  'content-3':         part(() => import('@/sections/Content3Section'),          'Content3Section'),
  'content-4':         part(() => import('@/sections/Content4Section'),          'Content4Section'),
  'content-5':         part(() => import('@/sections/Content5Section'),          'Content5Section'),
  'content-6':         part(() => import('@/sections/Content6Section'),          'Content6Section'),
  'service-1':         part(() => import('@/sections/Service1Section'),          'Service1Section'),
  'service-2':         part(() => import('@/sections/Service2Section'),          'Service2Section'),
  'footer-1':          part(() => import('@/sections/Footer1Section'),           'Footer1Section'),
  'footer-2':          part(() => import('@/sections/Footer2Section'),           'Footer2Section'),
  'footer-3':          part(() => import('@/sections/Footer3Section'),           'Footer3Section'),
  'footer-4':          part(() => import('@/sections/Footer4Section'),           'Footer4Section'),
  'navbar':            part(() => import('@/sections/NavbarSection'),            'NavbarSection'),
  'navbar-2':          part(() => import('@/sections/Navbar2Section'),           'Navbar2Section'),
  'cta':               part(() => import('@/sections/LegacyCTASection'),         'LegacyCTASection'),
  'cta-1':             part(() => import('@/sections/Cta1Section'),              'Cta1Section'),
  'cta-2':             part(() => import('@/sections/Cta2Section'),              'Cta2Section'),
  'cta-legacy':        part(() => import('@/sections/LegacyCTASection'),         'LegacyCTASection'),
  'masterpieces':      part(() => import('@/sections/MasterpiecesSection'),      'MasterpiecesSection'),
  'our-team-1':        part(() => import('@/sections/OurTeam1Section'),          'OurTeam1Section'),
  'our-team-2':        part(() => import('@/sections/OurTeam2Section'),          'OurTeam2Section'),
  'our-team-3':        part(() => import('@/sections/OurTeam3Section'),          'OurTeam3Section'),
  'testimonials-1':    part(() => import('@/sections/Testimonials1Section'),     'Testimonials1Section'),
  'testimonials-2':    part(() => import('@/sections/Testimonials2Section'),     'Testimonials2Section'),
  'testimonials-3':    part(() => import('@/sections/Testimonials3Section'),     'Testimonials3Section'),
  'testimonials-4':    part(() => import('@/sections/Testimonials4Section'),     'Testimonials4Section'),
  'testimonials-5':    part(() => import('@/sections/Testimonials5Section'),     'Testimonials5Section'),
  'faq':               part(() => import('@/sections/FaqSection'),               'FaqSection'),
  'faq-2':             part(() => import('@/sections/Faq2Section'),              'Faq2Section'),
  'faq-3':             part(() => import('@/sections/Faq3Section'),              'Faq3Section'),
  'upcoming':          part(() => import('@/sections/UpcomingSection'),          'UpcomingSection'),
} satisfies Record<string, AnyComponent>

export type SectionName = keyof typeof SECTION_REGISTRY
