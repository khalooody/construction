import { useRef, useEffect } from 'react'
import { gsap } from '@/lib/register-gsap'
import { registerTransitionHandler, registerProgressHandler } from '@/lib/pageTransition'
import { useNavigation } from '@/lib/navigation'
import { BrandLogo } from '@/components/BrandLogo'

/*
 * ستارة الانتقال بين الصفحات
 * ─────────────────────────────────────────────
 * لوح ذهبي ينزلق ليغطّي، تُبدَّل الصفحة خلفه، ثم ينزلق خارجاً عند جاهزيتها.
 *
 * مؤشّر التحميل هو الشعار نفسه: يظهر **فارغاً** ثم يمتلئ من الأسفل للأعلى بحسب
 * التحميل الحقيقي لصور الصفحة الجديدة — نفس لغة شاشة الدخول. الاتجاه واحد لا
 * يتراجع أبداً: كل تراجع في الامتلاء يُقرأ كخلل لا كتحميل.
 *
 * الامتلاء يُكتب على الـDOM مباشرة لا عبر حالة React: التقدّم يتحرّك بمعدّل
 * الإطار، وإعادة رسم المكوّن ستّين مرّة في الثانية بلا داعٍ.
 */

const GOLD   = '#F4C20D'
const LOGO_H = 'clamp(48px, 7vw, 80px)'

/** تعتيم الطبقة الأساسية — الشعار الفارغ شبح خافت يمتلئ فوقه. */
const BASE_DIM = 0.15
/** يُحبس الامتلاء دون هذا الحدّ حتى تجهز الصفحة فعلاً، فلا يقف ممتلئاً ينتظر. */
const HOLD_AT = 92
/** دفعة أولى كي يبدأ الامتلاء متحرّكاً لا واقفاً عند الصفر ريثما ترد الشبكة. */
const HEAD_START = 20

export function PageTransitionOverlay() {
  const panelRef  = useRef<HTMLDivElement>(null)
  const logoRef   = useRef<HTMLDivElement>(null)
  const fillRef   = useRef<HTMLDivElement>(null)
  const busyRef   = useRef(false)
  const prevReady = useRef(true)
  const { contentReady } = useNavigation()

  /** نسبة الامتلاء المرسومة — كائن وسيط يحرّكه gsap ويُكتب على الـDOM. */
  const fill = useRef({ v: 0 })
  /** أعلى نسبة بلغها الامتلاء؛ الحارس الذي يمنع أي تراجع. */
  const peak = useRef(0)

  const paintFill = () => {
    const el = fillRef.current
    if (el) el.style.clipPath = `inset(${100 - fill.current.v}% 0 0 0)`
  }

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    /** يرفع الامتلاء إلى `to` — ويتجاهل أي طلب أدنى مما بلغ. */
    const fillTo = (to: number, duration: number) => {
      if (to <= peak.current) return
      peak.current = to
      gsap.to(fill.current, {
        v: to, duration, ease: 'power1.out', onUpdate: paintFill, overwrite: true,
      })
    }

    registerProgressHandler((ratio) => {
      fillTo(Math.min(HOLD_AT, ratio * HOLD_AT), 0.35)
    })

    registerTransitionHandler((cb) => {
      if (busyRef.current) return false
      busyRef.current = true
      const panel = panelRef.current
      const logo  = logoRef.current
      if (!panel || reduced) { cb(); busyRef.current = false; return true }

      // الشعار يبدأ فارغاً في كل انتقال — التصفير قبل أيّ حركة.
      peak.current   = 0
      fill.current.v = 0
      paintFill()

      // Reset logo before sliding in
      gsap.set(logo, { opacity: 0, scale: 0.82 })
      gsap.set(panel, { x: '-100%', pointerEvents: 'all' })

      gsap.to(panel, {
        x: '0%',
        duration: 0.6,
        ease: 'power3.inOut',
        onComplete: cb,
      })

      // Logo fades in while panel is still sliding (starts at 340ms, finishes before panel stops)
      gsap.to(logo, { opacity: 1, scale: 1, duration: 0.22, ease: 'power2.out', delay: 0.34 })

      // يمتلئ مع ظهوره، ثم يتابع التقدّم الحقيقي من حيث انتهت الدفعة.
      fillTo(HEAD_START, 0.7)

      return true
    })
  }, [])

  // Phase 2: panel exits + logo fades — triggered when new page is ready
  useEffect(() => {
    if (contentReady && !prevReady.current) {
      const panel = panelRef.current
      const logo  = logoRef.current
      if (!panel) return

      // الامتلاء يُكمل آخر الطريق — الشعار مصمت تماماً قبل أن ينزلق اللوح.
      peak.current = 100
      gsap.to(fill.current, {
        v: 100, duration: 0.3, ease: 'power2.out', onUpdate: paintFill, overwrite: true,
      })

      // وقفة قصيرة يكتمل فيها الامتلاء، ثم ينزلق اللوح خارجاً
      gsap.to(panel, {
        x: '100%',
        duration: 0.6,
        ease: 'power3.inOut',
        delay: 0.35,
        onComplete: () => {
          gsap.set(panel, { x: '-100%', pointerEvents: 'none' })
          gsap.set(logo,  { opacity: 0, scale: 0.82 })
          busyRef.current = false
        },
      })

      // Logo fades out with panel
      gsap.to(logo, { opacity: 0, scale: 0.88, duration: 0.2, ease: 'power2.in', delay: 0.35 })
    }
    prevReady.current = contentReady
  }, [contentReady])

  return (
    <div
      ref={panelRef}
      aria-hidden
      style={{
        position:        'fixed',
        inset:           0,
        zIndex:          9999,
        background:      GOLD,
        transform:       'translateX(-100%)',
        pointerEvents:   'none',
        willChange:      'transform',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
      }}
    >
      <div ref={logoRef} style={{ opacity: 0, transform: 'scale(0.82)' }}>
        <div style={{ position: 'relative' }}>
          {/* الطبقة الباهتة — الشعار فارغاً */}
          <div style={{ opacity: BASE_DIM }}>
            <BrandLogo variant="black" style={{ height: LOGO_H, width: 'auto', display: 'block' }} />
          </div>
          {/* طبقة الامتلاء — تُقصّ من الأسفل للأعلى بحسب التقدّم، وتغطّي الباهتة عند 100% */}
          <div ref={fillRef} style={{ position: 'absolute', inset: 0, clipPath: 'inset(100% 0 0 0)' }}>
            <BrandLogo variant="black" style={{ height: LOGO_H, width: 'auto', display: 'block' }} />
          </div>
        </div>
      </div>
    </div>
  )
}
