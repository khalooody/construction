import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Testimonials1Section — اقتباس + إسناد (شخص)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح قابل لإعادة الاستخدام:
 *  • اقتباس كبير في المنتصف + صورة دائرية + اسم ومسمّى.
 *  • الحركة: النص يظهر كلمة كلمة من اليسار مع بلور، مربوط بالتمرير ويعكس.
 *
 * يعيد استخدام صورة الشخص من سكشن الفريق: public/team-khalid.webp
 * لإعادة الاستخدام لاحقًا: عدّل الثوابت بالأعلى فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK   = '#1A1A1A'
const MUTED = '#9a9a9a'
const FONT  = "'Instrument Sans', system-ui, sans-serif"

const QUOTE = '“We are a group of property services professionals who work together with our clients to achive the lifestyle they desire, in a place we’re proud to call houme.”'
const NAME  = 'Oliver Treacy'
const ROLE  = 'Head of Residential'
const AVATAR = '/team-khalid.webp'   // نفس صورة سكشن الفريق

export function Testimonials1Section() {
  const root = useRef<HTMLElement>(null)
  useBlogReveal(root)

  return (
    <section
      id="testimonials-1"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding:         'clamp(5rem, 12vw, 12rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div data-reveal className="mx-auto" style={{ maxWidth: '40%' }}>
        {/* ── Quote — word by word from the left ── */}
        <RevealText
          as="blockquote"
          split="words"
          text={QUOTE}
          color={INK}
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.25rem, 2vw, 1.85rem)',
            fontWeight:    400,
            lineHeight:    1.4,
            letterSpacing: '-0.01em',
            margin:        0,
          }}
        />

        {/* ── Attribution ── */}
        <div
          className="flex items-center"
          style={{ gap: '0.85rem', marginTop: 'clamp(2rem, 3.5vw, 3rem)' }}
        >
          <RevealImage
            src={AVATAR}
            alt={NAME}
            reveal={false}
            zoom={1.12}
            drift={6}
            className="rounded-full"
            style={{ width: 'clamp(38px, 4vw, 46px)', height: 'clamp(38px, 4vw, 46px)', flex: '0 0 auto' }}
          />
          <div className="flex flex-col" style={{ gap: '0.15rem' }}>
            <RevealText
              as="p"
              split="words"
              text={NAME}
              color={INK}
              style={{
                fontFamily:    FONT,
                fontSize:      'clamp(0.72rem, 0.85vw, 0.82rem)',
                fontWeight:    500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                margin:        0,
              }}
            />
            <RevealText
              as="p"
              split="words"
              text={ROLE}
              color={MUTED}
              style={{
                fontFamily:    FONT,
                fontSize:      'clamp(0.68rem, 0.8vw, 0.78rem)',
                fontWeight:    500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                margin:        0,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
