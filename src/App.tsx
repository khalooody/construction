import { Suspense, useEffect, useRef, useState } from 'react'
import { Preloader } from '@/components/Preloader'
import { SmoothScroll } from '@/components/SmoothScroll'
import { PageTransitionOverlay } from '@/components/PageTransitionOverlay'
import { DemoBanner } from '@/components/DemoBanner'
import { HeroSection } from '@/sections/HeroSection'
import { HeroDesktop2Section } from '@/sections/HeroDesktop2Section'
import { HeroDesktop3Section } from '@/sections/HeroDesktop3Section'
import { HeroDesktop4Section } from '@/sections/HeroDesktop4Section'
import { HeroDesktop5Section } from '@/sections/HeroDesktop5Section'
import { PAGE_REGISTRY, isPageRoute } from '@/pages/registry'
import { activeSections } from '@/data/pageConfig'
import { SECTION_REGISTRY } from '@/data/sectionRegistry'
import { NavigationProvider, useNavigation } from '@/lib/navigation'
import { LanguageProvider } from '@/lib/i18n'
import { gsap, ScrollTrigger } from '@/lib/register-gsap'

function AppShell() {
  const { route, contentReady } = useNavigation()
  const pageRef   = useRef<HTMLDivElement>(null)
  const prevReady = useRef(true)

  /** Hero intro (backdrop + copy) — must turn on *before* the white panel slides, or uncovered pixels show black. */
  const [intro, setIntro] = useState(false)
  /** Keep the splash mounted until the slide tween finishes; decoupled from `intro`. */
  const [showPreloader, setShowPreloader] = useState(true)

  useEffect(() => {
    const prev = document.body.style.overflow
    if (showPreloader) document.body.style.overflow = 'hidden'
    else                 document.body.style.overflow = prev || ''
    return () => { document.body.style.overflow = prev || '' }
  }, [showPreloader])

  // Section measurements change when the whole page swaps — re-measure triggers.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [route, showPreloader])

  /* السكاشن كسولة: تصل chunk بعد chunk، وكلٌّ تُزيح ما تحتها. ScrollTrigger يحسب
   * نقاط البدء مرّة واحدة عند إنشاء التريجر — فإن حُسبت والصفحة نصف مبنيّة بقيت
   * قديمة، وتريجر لا يُطلق يترك محتواه عند `opacity: 0` إلى الأبد. نعيد القياس
   * كلّما تغيّر ارتفاع الصفحة حتى تستقرّ (يشمل أيضاً وصول الصور والخطوط). */
  useEffect(() => {
    const el = pageRef.current
    if (!el) return

    let timer = 0
    let lastHeight = 0

    const remeasure = () => {
      const height = el.scrollHeight
      if (height === lastHeight) return
      lastHeight = height
      // وصول الـchunks متقارب — نجمع الدفعة في قياس واحد بدل قياس لكلّ سكشن.
      window.clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150)
    }

    const observer = new ResizeObserver(remeasure)
    observer.observe(el)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [route])

  // Blur/fade reveal for new page when transition overlay finishes covering
  useEffect(() => {
    if (contentReady && !prevReady.current && pageRef.current) {
      gsap.fromTo(
        pageRef.current,
        { opacity: 0, filter: 'blur(18px)', y: 6 },
        { opacity: 1, filter: 'blur(0px)',  y: 0,
          duration: 0.75, ease: 'power2.out', delay: 0.15 },
      )
    }
    prevReady.current = contentReady
  }, [contentReady])

  // Footer lives outside <main> for semantic HTML — filter it out of the main loop.
  const mainSections = activeSections.filter(name => name !== 'footer')
  const showFooter   = activeSections.includes('footer')
  const Footer       = SECTION_REGISTRY['footer']

  return (
    <div className="min-h-screen bg-[var(--color-bg-body)]">
      <DemoBanner />
      <SmoothScroll />
      <PageTransitionOverlay />

      {showPreloader && (
        <Preloader
          onReveal={() => setIntro(true)}
          onDone={() => setShowPreloader(false)}
        />
      )}

      <div ref={pageRef}>
      {isPageRoute(route) ? (
        (() => {
          const Page = PAGE_REGISTRY[route]
          return (
            <Suspense fallback={null}>
              <Page />
            </Suspense>
          )
        })()
      ) : (
        <>
          <main className="flex flex-col md:block">
            {mainSections.map((name) => {
              // Hero sections take a `play` prop coordinated with the preloader reveal.
              // They stay statically imported so the intro timeline never races a chunk fetch.
              if (name === 'hero-desktop')   return <HeroSection key={name} play={intro} />
              if (name === 'hero-desktop-2') return <HeroDesktop2Section key={name} play={intro} />
              if (name === 'hero-desktop-3') return <HeroDesktop3Section key={name} play={intro} />
              if (name === 'hero-desktop-4') return <HeroDesktop4Section key={name} play={intro} />
              if (name === 'hero-desktop-5') return <HeroDesktop5Section key={name} play={intro} />
              // Below-the-fold sections load on demand — own boundary each, so a slow
              // chunk never holds back the sections above it.
              const Section = SECTION_REGISTRY[name]
              return (
                <Suspense key={name} fallback={null}>
                  <Section />
                </Suspense>
              )
            })}
          </main>

          {showFooter && (
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
          )}
        </>
      )}
      </div>
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <NavigationProvider>
        <AppShell />
      </NavigationProvider>
    </LanguageProvider>
  )
}

export default App
