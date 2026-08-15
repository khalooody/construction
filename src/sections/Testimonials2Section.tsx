import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Testimonials2Section — "Recognized for Excellence" (شعارات الصحافة والجوائز)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح قابل لإعادة الاستخدام:
 *  • تسمية ذهبية + عنوان كبير في المنتصف.
 *  • صفّ شعارات منشورات/جوائز مع نص وصفي أسفل كلّ شعار.
 *  • الحركة: النص كلمة كلمة من اليسار + الشعارات تظهر تباعًا، مربوط بالتمرير ويعكس.
 *
 * الشعارات: احفظ الصور في public/ بالأسماء أدناه.
 * لإعادة الاستخدام لاحقًا: عدّل الثوابت + مصفوفة LOGOS فقط.
 * ═══════════════════════════════════════════════════════════════════
 *
 * ملف الشعارات المطلوبة في public/:
 *  press-wsj.png      — The Wall Street Journal
 *  press-people.png   — People magazine
 *  press-bloomberg.png— Bloomberg
 *  press-cnbc.png     — CNBC
 *  press-forbes.png   — Forbes
 */

const AMBER = '#C47B3A'
const INK   = '#1A1A1A'

const FONT  = "'Instrument Sans', system-ui, sans-serif"

const EYEBROW = 'Awards & Achievements'
const HEADING = 'Recognized for Excellence'

type LogoItem = {
  id:      string
  src:     string
  alt:     string
  caption: string
  height:  number   // عرض الشعار بالـ px للحفاظ على تناسب النسب
}

const LOGOS: LogoItem[] = [
  {
    id:      'wsj',
    src:     '/press-wsj.png',
    alt:     'The Wall Street Journal',
    caption: 'The Wall Street Journal',
    height:  36,
  },
  {
    id:      'people',
    src:     '/press-people.png',
    alt:     'People Magazine',
    caption: '31 Incredible Luxury Hotels Opening Around The World This Year',
    height:  40,
  },
  {
    id:      'bloomberg',
    src:     '/press-bloomberg.png',
    alt:     'Bloomberg',
    caption: 'Where To Go In 2018',
    height:  28,
  },
  {
    id:      'cnbc',
    src:     '/press-cnbc.png',
    alt:     'CNBC',
    caption: 'The Hottest New Hotel Openings In Fall 2019',
    height:  44,
  },
  {
    id:      'forbes',
    src:     '/press-forbes.png',
    alt:     'Forbes',
    caption: 'The 10 Most Anticipated New Caribbean Hotels For 2019 And Beyond',
    height:  38,
  },
]

export function Testimonials2Section() {
  const root = useRef<HTMLElement>(null)
  useBlogReveal(root)

  return (
    <section
      id="testimonials-2"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding:         'clamp(4rem, 9vw, 9rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      {/* ── Eyebrow + heading ── */}
      <div data-reveal className="flex flex-col items-center text-center" style={{ marginBottom: 'clamp(4rem, 8vw, 7rem)' }}>
        <RevealText
          as="p"
          split="words"
          text={EYEBROW}
          color={AMBER}
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(0.68rem, 0.82vw, 0.78rem)',
            fontWeight:    500,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            margin:        '0 0 1.2rem',
          }}
        />

        <RevealText
          as="h2"
          split="words"
          text={HEADING}
          color={INK}
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(2.2rem, 4.4vw, 4rem)',
            fontWeight:    400,
            lineHeight:    1.1,
            letterSpacing: '-0.02em',
            margin:        0,
          }}
        />
      </div>

      {/* ── Logos grid — cascade in from the left ── */}
      <div
        data-cascade
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center"
        style={{ gap: 'clamp(2rem, 5vw, 4rem)' }}
      >
        {LOGOS.map((logo) => (
          <div
            key={logo.id}
            className="flex items-center justify-center"
          >
            {/* Logo image — gray tint, no caption */}
            <img
              src={logo.src}
              alt={logo.alt}
              style={{
                height:         `${logo.height * 1.9}px`,
                width:          'auto',
                maxWidth:       '100%',
                objectFit:      'contain',
                objectPosition: 'center',
                filter:         'grayscale(1) brightness(0.55)',
              }}
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
