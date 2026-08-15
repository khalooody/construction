import { FONT } from '@/lib/fonts'
import { useGoldHover, GOLD } from '@/lib/useGoldHover'

/**
 * Project1 — reusable project card (درع الوطن للمقاولات)
 * ────────────────────────────────────────────────────────────────────────
 * A single project tile used on the "مشاريعنا المنفذة" page (and reusable
 * anywhere a project preview is needed). Branding + interactions mirror the
 * home page: gold hover fill on the CTA, slow image zoom, and a scroll-reveal
 * hook (`data-reveal`) so a parent <ScrollReveal> can stagger a grid of them.
 *
 * Usage:
 *   <Project1
 *     image="/hero-desktop-3-bg.png"
 *     category="وزارة النقل والخدمات اللوجستية"
 *     title="طريق الملك فهد الدائري — المرحلة الثالثة"
 *     description="تنفيذ 38 كيلومتراً من الطريق السريع ذي المسارين…"
 *     onSelect={() => navigate('project-detail')}
 *   />
 * ────────────────────────────────────────────────────────────────────────
 */

const INK   = '#1A1A1A'
const MUTED = '#8a8a8a'

export type Project1Props = {
  image: string
  category: string
  title: string
  description: string
  /** CTA label — defaults to the standard "قراءة التفاصيل الكاملة". */
  ctaLabel?: string
  /** Anchor target for the CTA. Ignored when `onSelect` is provided. */
  href?: string
  /** Click handler for the whole card / CTA (e.g. navigate to a detail page). */
  onSelect?: () => void
}

export function Project1({
  image,
  category,
  title,
  description,
  ctaLabel = 'قراءة التفاصيل الكاملة',
  href = '#',
  onSelect,
}: Project1Props) {
  const {
    btnRef:       ctaBtnRef,
    fillRef:      ctaFillRef,
    onMouseEnter: onCtaEnter,
    onMouseLeave: onCtaLeave,
  } = useGoldHover({ mode: 'fill-bottom', borderColor: INK })

  /** نقر عنصر داخلي — يمنع وصول الحدث لحاوية البطاقة فلا يتكرر التنقّل. */
  const handleCta = (e: React.MouseEvent) => {
    if (onSelect) { e.preventDefault(); e.stopPropagation(); onSelect() }
  }

  /** فتح البطاقة بلوحة المفاتيح — Enter أو Space، مع منع تمرير الصفحة عند المسافة. */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!onSelect || (e.key !== 'Enter' && e.key !== ' ')) return
    e.preventDefault()
    onSelect()
  }

  return (
    <article
      data-reveal
      role={onSelect ? 'link' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      className="ri-frame flex flex-col"
      style={{ textAlign: 'start', cursor: onSelect ? 'pointer' : undefined }}
    >
      {/* الصورة — تكبير بطيء عند المرور (نفس أسلوب الصفحة الرئيسية) */}
      <a
        href={href}
        onClick={handleCta}
        className="ri-frame relative block w-full overflow-hidden"
        style={{ aspectRatio: '16 / 10', ['--ri-zoom' as string]: '1.08' }}
        aria-label={title}
      >
        <div className="ri-zoom-layer">
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </a>

      {/* التصنيف */}
      <span
        style={{
          fontFamily: FONT, fontSize: 'clamp(0.75rem, 0.9vw, 0.86rem)', fontWeight: 500,
          color: MUTED, marginTop: 'clamp(1rem, 1.6vw, 1.4rem)',
        }}
      >
        {category}
      </span>

      {/* العنوان */}
      <h3
        style={{
          fontFamily: FONT, fontSize: 'clamp(1.35rem, 2.1vw, 1.75rem)', fontWeight: 500,
          color: INK, lineHeight: 1.3, margin: '0.5rem 0 0',
        }}
      >
        {title}
      </h3>

      {/* الوصف */}
      <p
        style={{
          fontFamily: FONT, fontSize: 'clamp(0.88rem, 1.05vw, 1rem)', fontWeight: 400,
          color: '#737373', lineHeight: 1.95, margin: '0.9rem 0 0',
        }}
      >
        {description}
      </p>

      {/* زر التفاصيل — نفس تعبئة الذهب من الصفحة الرئيسية */}
      <a
        ref={ctaBtnRef}
        href={href}
        onClick={handleCta}
        className="relative inline-flex items-center justify-center self-start overflow-hidden"
        style={{
          border: `1px solid ${INK}`, color: INK, background: 'transparent',
          padding: '0.7rem 1.6rem', fontFamily: FONT,
          fontSize: 'clamp(0.78rem, 0.9vw, 0.88rem)', fontWeight: 500,
          marginTop: 'clamp(1.2rem, 2vw, 1.6rem)',
        }}
        onMouseEnter={onCtaEnter}
        onMouseLeave={onCtaLeave}
      >
        <span ref={ctaFillRef} aria-hidden className="pointer-events-none absolute inset-0" style={{ background: GOLD }} />
        <span data-gold-label className="relative z-10">{ctaLabel}</span>
      </a>
    </article>
  )
}
