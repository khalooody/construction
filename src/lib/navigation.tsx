import {
  createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode,
} from 'react'
import { runTransition, reportProgress } from '@/lib/pageTransition'
import { preloadRoute } from '@/pages/registry'
import { assetsReady } from '@/lib/assetsReady'

/** سقف انتظار صور الصفحة الجديدة خلف الستارة قبل كشفها. */
const PAGE_ASSET_TIMEOUT = 5_000
/** chunks المسار مُنتظَرة سلفاً، فتركيب الصفحة يقع في commit واحد — مهلة هدوء
 *  قصيرة تكفي لالتقاطه دون أن تُبطئ الانتقال على كاش دافئ. */
const PAGE_ASSET_SETTLE = 200

export type Route =
  | 'home'
  | 'projects'
  | 'project-detail'
  | 'about'
  | 'services'
  | 'quality'
  | 'csr'
  | 'news'
  | 'news-article'
  | 'contact'
  | 'resources'
  | 'careers'

type NavigationCtx = {
  route:        Route
  /** id of the project shown on the 'project-detail' route (null otherwise). */
  projectId:    string | null
  navigate:     (to: Route, projectId?: string) => void
  contentReady: boolean
}

const NavigationContext = createContext<NavigationCtx | null>(null)

export function useNavigation(): NavigationCtx {
  const ctx = useContext(NavigationContext)
  if (!ctx) throw new Error('useNavigation must be used inside <NavigationProvider>')
  return ctx
}

/* ── ربط المسار بالـURL ────────────────────────────────────────────────────
 * التنقّل مبني على الـhash (`#/about`) لا على المسار، كي يعمل التحديث (Refresh)
 * على أي استضافة ثابتة بلا إعداد إعادة توجيه — وحتى لو فُتح `dist/index.html`
 * مباشرة من القرص. مسار حقيقي مثل `/about` كان سيعطي 404 عند التحديث ما لم
 * يُعِد الخادم كتابة كل المسارات إلى index.html.
 */

const ROUTE_SLUGS: Record<Route, string> = {
  home:             '',
  projects:         'projects',
  'project-detail': 'project',
  about:            'about',
  services:         'services',
  quality:          'quality',
  csr:              'csr',
  news:             'news',
  'news-article':   'article',
  contact:          'contact',
  resources:        'resources',
  careers:          'careers',
}

const SLUG_TO_ROUTE = Object.fromEntries(
  Object.entries(ROUTE_SLUGS).map(([route, slug]) => [slug, route as Route]),
) as Record<string, Route>

/** المسارات التي تحمل مُعرّفاً ثانياً في العنوان (`#/article/<id>`). */
const ROUTES_WITH_ID: ReadonlySet<Route> = new Set<Route>(['project-detail', 'news-article'])

function toHash(route: Route, id: string | null): string {
  const slug = ROUTE_SLUGS[route]
  if (!slug) return '#/'
  return ROUTES_WITH_ID.has(route) && id ? `#/${slug}/${encodeURIComponent(id)}` : `#/${slug}`
}

function parseHash(): { route: Route; projectId: string | null } {
  if (typeof window === 'undefined') return { route: 'home', projectId: null }
  const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const route = SLUG_TO_ROUTE[parts[0] ?? '']
  if (!route) return { route: 'home', projectId: null }
  const id = ROUTES_WITH_ID.has(route) && parts[1] ? decodeURIComponent(parts[1]) : null
  return { route, projectId: id }
}

function scrollToTop() {
  const lenis = (window as Window & { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis
  lenis?.scrollTo(0, { immediate: true })
  window.scrollTo(0, 0)
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  // الحالة الابتدائية تُقرأ من العنوان، فيبقى التحديث على نفس الصفحة.
  const initial = parseHash()
  const [route,        setRoute]        = useState<Route>(initial.route)
  const [projectId,    setProjectId]    = useState<string | null>(initial.projectId)
  const [contentReady, setContentReady] = useState(true)
  const routeRef = useRef<Route>(initial.route)
  const idRef    = useRef<string | null>(initial.projectId)

  useEffect(() => { routeRef.current = route },     [route])
  useEffect(() => { idRef.current    = projectId }, [projectId])

  /** ينقل المحتوى إلى مسار جديد. `fromUrl` يميّز التنقّل القادم من زر الرجوع
   *  (العنوان محدَّث سلفاً) عن النقر داخل الموقع (نحن من يكتب العنوان). */
  const go = useCallback((to: Route, nextId: string | null, fromUrl: boolean) => {
    if (routeRef.current === to && idRef.current === nextId) return
    // ابدأ تنزيل chunk الصفحة الآن كي يتم مع أنيميشن الستارة لا بعدها. حتى لو
    // أُهمل الطلب فالتنزيل يُخزَّن ويخدم النقرة التالية.
    const chunk = preloadRoute(to)

    const accepted = runTransition(() => {
      setContentReady(false)
      setRoute(to)
      setProjectId(nextId)
      scrollToTop()
      // الستارة لا تُرفع حتى يصل chunk الصفحة *وتكتمل صورها* — لا كشف على
      // صفحة نصف مبنيّة. `assetsReady` يحرس نفسه بسقف زمني.
      void chunk
        .then(() => assetsReady(document, {
          timeout: PAGE_ASSET_TIMEOUT,
          settle:  PAGE_ASSET_SETTLE,
          onProgress: (loaded, total) => reportProgress(total ? loaded / total : 0),
        }))
        .then(() => setContentReady(true))
    })

    // ستارة مشغولة ⇒ أُهمل الطلب ولم تُبدَّل الصفحة. تثبيت المسار أو العنوان هنا
    // كان سيترك المؤشّر يشير إلى صفحة لم تُعرض، فيصير رابطها ميّتاً بعدها.
    if (!accepted) return

    // تحديث الـrefs فوراً كي تُهمَل النقرات المزدوجة السريعة قبل بدء الانتقال
    routeRef.current = to
    idRef.current    = nextId
    if (!fromUrl) window.history.pushState(null, '', toHash(to, nextId))
  }, [])

  const navigate = useCallback((to: Route, id?: string) => {
    go(to, id ?? null, false)
  }, [go])

  // زر الرجوع/التقدّم في المتصفح، وتعديل الـhash يدوياً.
  useEffect(() => {
    const syncFromUrl = () => {
      const { route: r, projectId: pid } = parseHash()
      go(r, pid, true)
    }
    window.addEventListener('popstate', syncFromUrl)
    window.addEventListener('hashchange', syncFromUrl)
    return () => {
      window.removeEventListener('popstate', syncFromUrl)
      window.removeEventListener('hashchange', syncFromUrl)
    }
  }, [go])

  // عنوان بلا hash (أو hash غير معروف) ⇒ ثبّت `#/` مرة واحدة بـreplace، حتى لا
  // يحتاج زر الرجوع نقرتين للخروج من الموقع.
  useEffect(() => {
    const expected = toHash(routeRef.current, idRef.current)
    if (window.location.hash !== expected) {
      window.history.replaceState(null, '', expected)
    }
  }, [])

  return (
    <NavigationContext.Provider value={{ route, projectId, navigate, contentReady }}>
      {children}
    </NavigationContext.Provider>
  )
}
