import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { BrandLogo } from '@/components/BrandLogo'
import { assetsReady } from '@/lib/assetsReady'
import { preloadRoute } from '@/pages/registry'

/*
 * Preloader — درع الوطن للمقاولات
 * ─────────────────────────────────────────────
 * تسلسل التحميل:
 *   1) خلفية بيضاء + شعار داكن في وسط الشاشة.
 *   2) الشعار يمتلئ من الأسفل للأعلى بحسب *التحميل الحقيقي* لصور الصفحة.
 *   3) عند اكتمال الصور يصعد لوح أصفر من الأسفل ليغطّي شاشة التحميل.
 *   4) ثم ينزلق كامل اللوح ليكشف محتوى الموقع.
 *
 * الستارة لا تُرفع بمؤقّت ثابت بل عند جاهزية الصور فعلاً (انظر `assetsReady`)،
 * كي لا يقع الزائر على صفحة تُبنى أمامه. سقفان يحرسان التجربة: `MIN_MS` يمنع
 * وميض البريلودر على كاش دافئ، و`ASSET_TIMEOUT` يمنع حبس الزائر خلف صورة
 * متعثّرة.
 *
 * `onReveal` يُطلق قبل انزلاق الكشف مباشرة كي تظهر صورة الهيرو أسفل اللوح
 * المتحرّك. `onDone` يُطلق بعد انتهاء الانزلاق ليُزيل البريلودر.
 */

type Props = {
  /** Fire when the backdrop is ready — before the panel slides away. */
  onReveal?: () => void
  /** Fire after the panel has finished sliding away. */
  onDone: () => void
}

const YELLOW = '#F4C20D'

/** أقل مدّة ظهور للبريلودر — بدونها يومض ثم يختفي على الكاش الدافئ. */
const MIN_MS = 1400
/** سقف انتظار الصور — بعده تُرفع الستارة مهما كان. */
const ASSET_TIMEOUT = 10_000
/** حركة مُخفَّضة: الشاشة مخفيّة والتمرير مقفل، فلا يُطال الانتظار. */
const REDUCED_TIMEOUT = 3_000
/** يُحبس الامتلاء دون هذا الحدّ حتى تكتمل الصور فعلاً، فلا يقف الشعار ممتلئاً ينتظر. */
const HOLD_AT = 92

export function Preloader({ onReveal, onDone }: Props) {
  const root   = useRef<HTMLDivElement>(null)
  const yellow = useRef<HTMLDivElement>(null)

  /** التقدّم 0→100 — يقود امتلاء الشعار فقط، لا يُعرض كرقم. */
  const [pct, setPct] = useState(0)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const mobile  = window.matchMedia('(max-width: 767px)').matches
      let cancelled = false

      // Warm the logo files so they paint instantly.
      ;['/Black logo V1.webp', '/white logo.webp', '/Black logo.webp'].forEach((src) => {
        const img = new Image()
        img.src = src
      })

      const proxy   = { v: 0 }
      const started = performance.now()
      const paint   = () => setPct(Math.round(proxy.v))

      /** الشجرة تنمو أثناء التحميل فتنخفض النسبة — الامتلاء لا يتراجع أبداً. */
      let shown = 0
      const fillTo = (target: number, duration: number) => {
        if (target <= shown) return
        shown = target
        gsap.to(proxy, { v: target, duration, ease: 'power1.out', onUpdate: paint, overwrite: true })
      }

      // سكاشن الصفحة كسولة — تُنتظر chunks‑ها أوّلاً، وإلا فُحصت شجرة ناقصة
      // فرُفعت الستارة عن سكاشن لم تُركّب صورها بعد.
      const ready = preloadRoute('home')
        .then(() => assetsReady(document, {
          timeout: reduced ? REDUCED_TIMEOUT : ASSET_TIMEOUT,
          onProgress: (loaded, total) => {
            if (cancelled || total === 0) return
            fillTo((loaded / total) * HOLD_AT, 0.4)
          },
        }))

      if (reduced) {
        setPct(100)
        shown = 100   // يُلجم التقدّم كي لا يعيد الامتلاء للخلف بعد تثبيته
        gsap.set(root.current, { autoAlpha: 0 })
        void ready.then(() => {
          if (cancelled) return
          onReveal?.()
          onDone()
        })
        return () => { cancelled = true }
      }

      gsap.set(yellow.current, { yPercent: 100 })

      // بداية متحرّكة: الشعار يمتلئ قليلاً فوراً كي لا تبدو الشاشة جامدة ريثما
      // ترد أوّل أصول الشبكة.
      fillTo(18, 0.9)

      void ready.then(() => {
        if (cancelled) return
        // احترام أقل مدّة ظهور قبل بدء الكشف.
        gsap.delayedCall(Math.max(0, MIN_MS - (performance.now() - started)) / 1000, () => {
          if (cancelled) return

          const tl = gsap.timeline()

          // 1) الامتلاء يُكمل آخر الطريق إلى 100
          tl.to(proxy, { v: 100, duration: 0.4, ease: 'power2.out', onUpdate: paint, overwrite: true })

          // 2) اللوح الأصفر يصعد من الأسفل ليغطّي شاشة التحميل
          tl.to(yellow.current, { yPercent: 0, duration: 0.8, ease: 'power3.inOut' }, '+=0.15')

          // 3) يكشف الموقع بعد وقفة قصيرة والشعار مكتمل فوق اللوح:
          //    سطح المكتب → ينزلق اللوح لليسار كسلايد · الموبايل → للأعلى
          tl.call(() => {
            onReveal?.()
            gsap.to(root.current, {
              ...(mobile ? { yPercent: -100 } : { xPercent: -100 }),
              duration: 0.95,
              ease: 'power3.inOut',
              onComplete: onDone,
            })
          }, undefined, '+=0.35')
        })
      })

      return () => { cancelled = true }
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[120] overflow-hidden bg-[var(--color-surface)]"
      role="status"
      aria-live="polite"
      aria-label="جارٍ التحميل"
    >
      {/* الشعار — وسط الشاشة، يُملأ تدريجياً من الأسفل ليقرأ التقدّم بلا رقم */}
      <div
        className="absolute z-30"
        style={{ left: '50%', top: '50%', transform: 'translateX(-50%) translateY(-50%)' }}
      >
        <div style={{ position: 'relative', width: 'clamp(11rem, 22vw, 20rem)' }}>
          {/* طبقة باهتة ثابتة — الشعار كاملاً بتعتيم خفيف */}
          <BrandLogo
            variant="stacked"
            style={{ width: '100%', height: 'auto', opacity: 0.12, display: 'block' }}
          />
          {/* طبقة كشف — تُملأ من الأسفل للأعلى بحسب النسبة المئوية */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: `inset(${100 - pct}% 0 0 0)`,
            }}
          >
            <BrandLogo variant="stacked" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>
      </div>

      {/* اللوح الأصفر — يصعد من الأسفل ليغطّي ثم يكشف */}
      <div ref={yellow} className="absolute inset-0 z-20" style={{ background: YELLOW, willChange: 'transform' }} />
    </div>
  )
}
