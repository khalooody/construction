import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { RevealImage } from '@/components/RevealImage'

/**
 * Testimonials5Section — "Trusted by thousands of customers" (كولاج صور + تقييم)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح قابل لإعادة الاستخدام:
 *  • كولاج صور بورتريه متناثرة بأحجام مختلفة (سطح المكتب: مواضع مطلقة).
 *  • عنوان كبير مع صور مصغّرة داخل النص + شارة تقييم Trustpilot.
 *
 * الحركة (سطح المكتب — مثبّتة/Pinned ومربوطة بالتمرير فتنعكس عند الرجوع):
 *  1) عند الوصول للسكشن يثبت مكانه، فتطير الصور المتناثرة ببطء وسلاسة حتى تأخذ
 *     مواضعها.
 *  2) بعد استقرار الصور، يظهر العنوان كلمةً كلمة من اليسار مع ضبابية تتلاشى،
 *     ثم تظهر شارة التقييم.
 *  أي رجوع بالتمرير يعكس كل شيء (scrub).
 *
 * موبايل/تابلت: ظهور ناعم بسيط مربوط بالتمرير بدون تثبيت.
 *
 * يعيد استخدام صور سكشن السوشيال: social1/2/3.png
 * لإعادة الاستخدام لاحقًا: عدّل HEADING + مصفوفة PHOTOS + بيانات التقييم فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK   = '#1A1A1A'
const MUTED  = '#9a9a9a'
const GREEN  = '#00b67a'   // لون Trustpilot
const FONT   = "'Instrument Sans', system-ui, sans-serif"

const RATING_LABEL = 'Excellent'
const RATING_COUNT = '1,824 reviews on'

/** الصور المعاد استخدامها من سكشن السوشيال */
const AVATARS = ['/social1.png', '/social2.png', '/social3.png']

type Photo = {
  id:     string
  img:    string
  alt:    string
  // الموضع والحجم على الشاشات الكبيرة (نِسَب مئوية داخل اللوحة)
  left:   string
  top:    string
  width:  string
  ratio:  string   // نسبة الأبعاد
}

// Canvas = 1800px wide. Images 50% bigger. 110px gap between photos. 70px gap to text.
// p1: 0→360px | +110px | p2: 470→920px | +70px | text: 990→1710px
// p3: 990→1386px | +110px | p4: 1496→1818px (edge clips ~18px, looks artistic)
const PHOTOS: Photo[] = [
  { id: 'p1', img: '/social1.png', alt: 'Customer portrait',  left: '0%',   top: '27%', width: '20%', ratio: '3 / 4' },
  { id: 'p2', img: '/social2.png', alt: 'Customer portrait',  left: '26%',  top: '3%',  width: '25%', ratio: '4 / 5' },
  { id: 'p3', img: '/social3.png', alt: 'Customer portrait',  left: '55%',  top: '50%', width: '22%', ratio: '4 / 5' },
  { id: 'p4', img: '/social1.png', alt: 'Customer portrait',  left: '83%',  top: '44%', width: '18%', ratio: '4 / 5' },
]

/** يقسّم نصًّا إلى كلمات قابلة للكشف الفردي (data-t5-word). */
function Words({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span
            data-t5-word
            className="inline-block"
            style={{ willChange: 'transform, opacity, filter' }}
          >
            {w}
          </span>
          {i < words.length - 1 ? ' ' : ' '}
        </Fragment>
      ))}
    </>
  )
}

/** شارة النجوم بأسلوب Trustpilot (4.5 نجوم) */
function TrustStars() {
  const cells = [1, 1, 1, 1, 0.5]   // 4 ممتلئة + نصف
  return (
    <span className="flex" style={{ gap: '3px' }} aria-hidden>
      {cells.map((fill, i) => (
        <span
          key={i}
          className="relative inline-flex items-center justify-center"
          style={{ width: '26px', height: '26px', background: GREEN }}
        >
          {fill < 1 && (
            <span className="absolute inset-y-0 right-0" style={{ width: '50%', background: '#dcdce6' }} />
          )}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff" className="relative">
            <path d="M12 2l2.95 6.55 7.05.64-5.3 4.74 1.56 6.97L12 17.77 5.74 21.9l1.56-6.97L2 10.19l7.05-.64L12 2z" />
          </svg>
        </span>
      ))}
    </span>
  )
}

export function Testimonials5Section() {
  const root = useRef<HTMLElement>(null)
  const desk = useRef<HTMLDivElement>(null)
  const mob  = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isMobile:  '(max-width: 1023px)',
          reduced:   '(prefers-reduced-motion: reduce)',
        },
        (ctx) => {
          const { isDesktop, reduced } = ctx.conditions as {
            isDesktop: boolean; isMobile: boolean; reduced: boolean
          }

          // اختر العناصر المرئية فقط حسب المقاس (سطح المكتب أو الموبايل).
          const container = isDesktop ? desk.current : mob.current
          if (!container) return
          const q = gsap.utils.selector(container)
          const photos = q('[data-t5-photo]')
          const words  = q('[data-t5-word]')

          // احترام تقليل الحركة: أظهر كل شيء فورًا بلا حركة.
          if (reduced) {
            gsap.set([...photos, ...words], {
              autoAlpha: 1, x: 0, y: 0, yPercent: 0, scale: 1, rotation: 0, filter: 'blur(0px)',
            })
            return
          }

          // ── الموبايل: ظهور ناعم بسيط مربوط بالتمرير (انعكاسي) بدون تثبيت ──
          if (!isDesktop) {
            gsap.from(photos, {
              yPercent: 22, autoAlpha: 0, scale: 0.94, filter: 'blur(6px)',
              ease: 'power2.out', duration: 0.8, stagger: 0.1,
              scrollTrigger: { trigger: container, start: 'top 80%', end: 'top 35%', scrub: 1 },
            })
            gsap.from(words, {
              x: -24, autoAlpha: 0, filter: 'blur(8px)',
              ease: 'power2.out', duration: 0.5, stagger: 0.04,
              scrollTrigger: { trigger: container, start: 'top 78%', end: 'top 30%', scrub: 1 },
            })
            return
          }

          // ── سطح المكتب: السكشن يُثبَّت، ثم تطير الصور لمواضعها، ثم يُكشف النص ──
          // كل شيء على خط زمني واحد مربوط بالتمرير (scrub) فينعكس عند الرجوع.
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger:        el,
              start:          'top top',
              end:            '+=2600',     // مسافة التمرير لكامل التسلسل
              scrub:          1,
              pin:            true,
              anticipatePin:  1,
              invalidateOnRefresh: true,
            },
          })

          // المرحلة 1 — الصور تطير من الأسفل/الجوانب ببطء حتى تستقر في مواضعها.
          tl.from(photos, {
            yPercent:  150,
            xPercent:  (i: number) => (i % 2 === 0 ? -14 : 14),
            autoAlpha: 0,
            scale:     0.85,
            rotation:  () => gsap.utils.random(-8, 8),
            ease:      'power2.out',
            duration:  1.1,
            stagger:   0.16,
          }, 0)

          // المرحلة 2 — العنوان يظهر كلمةً كلمة من اليسار مع ضبابية تتلاشى،
          // ثم تأتي شارة التقييم أخيرًا (آخر عنصر في ترتيب الـ DOM).
          tl.from(words, {
            x:         -44,
            autoAlpha: 0,
            filter:    'blur(12px)',
            ease:      'power2.out',
            duration:  0.6,
            stagger:   0.1,
          }, '>0.25')
        },
      )
    },
    { scope: root },
  )

  return (
    <section
      id="testimonials-5"
      ref={root}
      className="light-section w-full lg:flex lg:min-h-screen lg:items-center"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding:         'clamp(6rem, 12vw, 12rem) clamp(1.5rem, 5vw, 5rem)',
        overflow:        'hidden',
      }}
    >
      {/* ─────────────── Desktop: كولاج بمواضع مطلقة ─────────────── */}
      <div
        ref={desk}
        className="relative hidden lg:block mx-auto w-full"
        style={{ maxWidth: '1800px', height: 'min(900px, 80vh)' }}
      >
        {/* الصور المتناثرة */}
        {PHOTOS.map((p) => (
          <div
            key={p.id}
            data-t5-photo
            className="absolute"
            style={{
              left:        p.left,
              top:         p.top,
              width:       p.width,
              aspectRatio: p.ratio,
              willChange:  'transform, opacity',
            }}
          >
            <RevealImage
              src={p.img}
              alt={p.alt}
              reveal={false}
              zoom={1.12}
              className="h-full w-full"
            />
          </div>
        ))}

        {/* كتلة العنوان + التقييم (يمين-أعلى) */}
        <div className="absolute" style={{ left: '55%', top: '4%', width: '40%' }}>
          <h2
            style={{
              fontFamily:    FONT,
              fontSize:      'clamp(2.2rem, 3.4vw, 3.4rem)',
              fontWeight:    500,
              lineHeight:    1.12,
              letterSpacing: '-0.02em',
              color:         INK,
              margin:        0,
            }}
          >
            <Words text="Trusted by" />
            <span
              data-t5-word
              className="inline-flex align-middle"
              style={{ gap: '4px', margin: '0 0.15em', transform: 'translateY(-0.06em)', willChange: 'transform, opacity, filter' }}
            >
              {AVATARS.map((src, i) => (
                <span
                  key={i}
                  className="inline-block overflow-hidden"
                  style={{
                    width:        '0.92em',
                    height:       '0.92em',
                    borderRadius: '0.22em',
                    boxShadow:    '0 2px 6px rgba(0,0,0,0.18)',
                    transform:    i === 1 ? 'translateY(-0.08em)' : 'none',
                  }}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </span>
              ))}
            </span>{' '}
            <Words text="thousands of customers nationwide" />
          </h2>

          {/* شارة Trustpilot — تُكشف كوحدة بعد كلمات العنوان */}
          <div
            data-t5-word
            className="flex items-center flex-wrap"
            style={{ gap: '0.85rem', marginTop: 'clamp(3.2rem, 5vw, 4.4rem)', willChange: 'transform, opacity, filter' }}
          >
            <span style={{ fontFamily: FONT, fontSize: '1.05rem', fontWeight: 500, color: INK }}>
              {RATING_LABEL}
            </span>
            <TrustStars />
            <span style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: MUTED, textDecoration: 'underline' }}>
              {RATING_COUNT}
            </span>
            <span className="inline-flex items-center" style={{ gap: '5px', fontFamily: FONT, fontSize: '0.98rem', fontWeight: 500, color: INK }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill={GREEN} aria-hidden>
                <path d="M12 2l2.95 6.55 7.05.64-5.3 4.74 1.56 6.97L12 17.77 5.74 21.9l1.56-6.97L2 10.19l7.05-.64L12 2z" />
              </svg>
              Trustpilot
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────── Mobile/Tablet: تخطيط مكدّس ─────────────── */}
      <div ref={mob} className="lg:hidden mx-auto" style={{ maxWidth: '640px' }}>
        <h2
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.9rem, 7vw, 2.6rem)',
            fontWeight:    500,
            lineHeight:    1.14,
            letterSpacing: '-0.02em',
            color:         INK,
            margin:        '0 0 2.8rem',
          }}
        >
          <Words text="Trusted by" />
          <span
            data-t5-word
            className="inline-flex align-middle"
            style={{ gap: '4px', margin: '0 0.15em', willChange: 'transform, opacity, filter' }}
          >
            {AVATARS.map((src, i) => (
              <span
                key={i}
                className="inline-block overflow-hidden"
                style={{ width: '0.9em', height: '0.9em', borderRadius: '0.22em', boxShadow: '0 2px 6px rgba(0,0,0,0.18)' }}
              >
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
              </span>
            ))}
          </span>{' '}
          <Words text="thousands of customers nationwide" />
        </h2>

        <div data-t5-word className="flex items-center flex-wrap" style={{ gap: '0.7rem', marginBottom: '4rem', willChange: 'transform, opacity, filter' }}>
          <span style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: INK }}>{RATING_LABEL}</span>
          <TrustStars />
          <span style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: MUTED, textDecoration: 'underline' }}>{RATING_COUNT}</span>
          <span className="inline-flex items-center" style={{ gap: '5px', fontFamily: FONT, fontSize: '0.9rem', fontWeight: 500, color: INK }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill={GREEN} aria-hidden>
              <path d="M12 2l2.95 6.55 7.05.64-5.3 4.74 1.56 6.97L12 17.77 5.74 21.9l1.56-6.97L2 10.19l7.05-.64L12 2z" />
            </svg>
            Trustpilot
          </span>
        </div>

        <div className="grid grid-cols-2" style={{ gap: '1.6rem' }}>
          {PHOTOS.map((p) => (
            <div
              key={p.id}
              data-t5-photo
              style={{ aspectRatio: p.ratio, willChange: 'transform, opacity' }}
            >
              <RevealImage src={p.img} alt={p.alt} reveal={false} zoom={1.12} className="h-full w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
