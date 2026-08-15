import { lazy, type ComponentType } from 'react'
import type { Route } from '@/lib/navigation'
import { activeSections } from '@/data/pageConfig'
import { preloadSection } from '@/data/sectionRegistry'

/* ── صفحات مُقسَّمة (code-split) ───────────────────────────────────────────
 * كل صفحة chunk مستقل، فلا ينزّل الزائر إلا الصفحة التي يفتحها. الصفحة الرئيسية
 * ('home') ليست هنا لأن App يركّبها من السكاشن مباشرة.
 *
 * `preloadPage` يبدأ تنزيل الصفحة الجديدة قبل انطلاق انتقال الصفحات، فيتداخل
 * التنزيل مع أنيميشن الستارة ولا يظهر فراغ عند كشفها.
 */

type PageRoute = Exclude<Route, 'home'>

const LOADERS = {
  'projects':       () => import('@/pages/OurProjectsPage'),
  'project-detail': () => import('@/pages/ProjectDetailPage'),
  'about':          () => import('@/pages/AboutPage'),
  'services':       () => import('@/pages/ServicesPage'),
  'quality':        () => import('@/pages/QualityPage'),
  'csr':            () => import('@/pages/CsrPage'),
  'news':           () => import('@/pages/NewsPage'),
  'news-article':   () => import('@/pages/NewsArticlePage'),
  'contact':        () => import('@/pages/ContactPage'),
  'resources':      () => import('@/pages/ResourcesPage'),
  'careers':        () => import('@/pages/CareersPage'),
} satisfies Record<PageRoute, () => Promise<unknown>>

/** يحوّل `import()` بتصدير مُسمّى إلى مكوّن كسول. */
function page<M extends Record<string, unknown>, K extends keyof M>(
  load: () => Promise<M>,
  name: K,
) {
  return lazy(async () => ({ default: (await load())[name] as ComponentType }))
}

export const PAGE_REGISTRY = {
  'projects':       page(LOADERS['projects'],       'OurProjectsPage'),
  'project-detail': page(LOADERS['project-detail'], 'ProjectDetailPage'),
  'about':          page(LOADERS['about'],          'AboutPage'),
  'services':       page(LOADERS['services'],       'ServicesPage'),
  'quality':        page(LOADERS['quality'],        'QualityPage'),
  'csr':            page(LOADERS['csr'],            'CsrPage'),
  'news':           page(LOADERS['news'],           'NewsPage'),
  'news-article':   page(LOADERS['news-article'],   'NewsArticlePage'),
  'contact':        page(LOADERS['contact'],        'ContactPage'),
  'resources':      page(LOADERS['resources'],      'ResourcesPage'),
  'careers':        page(LOADERS['careers'],        'CareersPage'),
} satisfies Record<PageRoute, ComponentType>

/** سقف انتظار الـchunks: شبكة متوقّفة لا تُجمّد الستارة إلى الأبد. */
const CHUNK_TIMEOUT = 8_000

/** يضمن أن الوعد يستقرّ دائماً — بالنجاح أو بالفشل أو ببلوغ السقف. */
function settled(load: Promise<unknown>): Promise<unknown> {
  return Promise.race([
    load.catch(() => undefined),
    new Promise<void>(resolve => { setTimeout(resolve, CHUNK_TIMEOUT) }),
  ])
}

/**
 * يبدأ تنزيل كل ما يلزم لعرض المسار ويعيد وعده — آمن للاستدعاء المتكرّر لأن
 * الـchunk يُخزَّن. المسار 'home' لا chunk صفحة له، لكن سكاشنه كسولة فتُنتظر
 * chunks‑ها؛ بدون ذلك تُفحص شجرة ناقصة وتُرفع الستارة عن صفحة نصف مبنيّة.
 */
export function preloadRoute(route: Route): Promise<unknown> {
  if (route === 'home') return settled(Promise.all(activeSections.map(preloadSection)))
  return settled(LOADERS[route]())
}

export function isPageRoute(route: Route): route is PageRoute {
  return route !== 'home'
}
