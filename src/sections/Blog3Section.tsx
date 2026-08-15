import { useRef, useState, useEffect } from 'react'
import { gsap } from '@/lib/register-gsap'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { GoldOutlineBtn } from '@/components/GoldOutlineBtn'
import { useBlogReveal } from '@/lib/useBlogReveal'
import { useGoldHover, GOLD } from '@/lib/useGoldHover'
import { useT, useLang, loc } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'
import { NEWS } from '@/data/news'
import { useNavigation } from '@/lib/navigation'

const INK = '#1A1A1A'
const GAP   = 24

/** صورة احتياطية حسب الفئة — تُستخدم فقط للأخبار التي لا صورة خاصة لها في data/news.ts */
const CATEGORY_IMAGES: Record<string, string> = {
  project: '/hero-desktop-4-bg.webp',
  cert:    '/hero-desktop-5-bg.jpg',
  team:    '/blog2-img-1.png',
  award:   '/credit-section-3-img.png',
}

/** عدد البطاقات الظاهرة حسب عرض الشاشة (1 موبايل · 2 لوحي · 3 سطح المكتب). */
function computeVisible() {
  if (typeof window === 'undefined') return 3
  const w = window.innerWidth
  return w < 640 ? 1 : w < 1024 ? 2 : 3
}

export function Blog3Section() {
  const t = useT()
  const { lang } = useLang()
  const { navigate } = useNavigation()

  /** اتجاه التمرير — يتبع لغة الواجهة (RTL: +x ، LTR: -x). */
  const DIR = lang === 'ar' ? 1 : -1

  const root      = useRef<HTMLElement>(null)
  const trackRef  = useRef<HTMLDivElement>(null)
  const wrapRef   = useRef<HTMLDivElement>(null)
  const fillRef   = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(computeVisible)

  /** ref لتتبع الـ index الحالي بدون تشغيل useEffect عند التحريك */
  const indexRef = useRef(0)

  const {
    btnRef:       nextBtnRef,
    fillRef:      nextFillRef,
    onMouseEnter: onNextEnter,
    onMouseLeave: onNextLeave,
  } = useGoldHover<HTMLButtonElement>({ mode: 'fill-bottom', fillColor: GOLD, labelColor: INK })
  const {
    btnRef:       prevBtnRef,
    fillRef:      prevFillRef,
    onMouseEnter: onPrevEnter,
    onMouseLeave: onPrevLeave,
  } = useGoldHover<HTMLButtonElement>({ mode: 'fill-bottom', fillColor: GOLD, labelColor: INK })

  const maxIndex   = NEWS.length - visible
  const dragStart  = useRef(0)
  const dragActive = useRef(false)
  const xAtDrag    = useRef(0)
  /** تجاوز السحب هذه المسافة ⇒ اعتبره سحباً لا نقرة، فلا نفتح المقال بالخطأ. */
  const dragMoved  = useRef(false)
  /** هل أُسِر المؤشّر لهذا السحب؟ (يُؤسَر عند بدء السحب فقط — انظر onPointerMove) */
  const dragCaptured = useRef(false)

  /** يُستدعى من البطاقة كاملة ومن عناصرها الداخلية — stopPropagation يمنع تكرار التنقّل. */
  function openArticle(e: React.MouseEvent, id: string) {
    e.preventDefault()
    e.stopPropagation()
    if (dragMoved.current) return
    navigate('news-article', id)
  }

  /** فتح البطاقة بلوحة المفاتيح — Enter أو Space، مع منع تمرير الصفحة عند المسافة. */
  function onCardKeyDown(e: React.KeyboardEvent, id: string) {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    navigate('news-article', id)
  }

  useBlogReveal(root)

  function cardWidth() {
    if (!wrapRef.current) return 0
    return (wrapRef.current.offsetWidth - GAP * (visible - 1)) / visible
  }

  function slideTo(next: number) {
    const clamped = Math.max(0, Math.min(next, maxIndex))
    indexRef.current = clamped
    setIndex(clamped)
    xAtDrag.current = DIR * (clamped * (cardWidth() + GAP))
    gsap.to(trackRef.current, { x: xAtDrag.current, duration: 0.6, ease: 'power3.inOut' })
    if (fillRef.current) {
      const pct = maxIndex === 0 ? 100 : (clamped / maxIndex) * 100
      gsap.to(fillRef.current, { width: `${Math.max(20, pct)}%`, duration: 0.6, ease: 'power3.inOut' })
    }
  }

  // عرض شريط التقدّم الابتدائي — عند التركيب فقط. إضافة maxIndex إلى الاعتماديات
  // كانت ستُعيد الشريط إلى بدايته كلّما تغيّر عدد البطاقات الظاهرة، فيُلغي موضع
  // السلايد الحالي. تغيّرات maxIndex اللاحقة يتكفّل بها التأثير التالي.
  useEffect(() => {
    if (fillRef.current) {
      fillRef.current.style.width = maxIndex === 0 ? '100%' : `${(1 / NEWS.length) * 100}%`
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // عند تغيّر عدد البطاقات الظاهرة أو اللغة: ثبّت موضع الشريط فوراً (gsap.set) دون
  // أي setState — لا نضيف index هنا حتى لا يُلغي gsap.set حركة السلايد عند النقر.
  useEffect(() => {
    const newMax  = NEWS.length - visible
    const clamped = Math.max(0, Math.min(indexRef.current, newMax))
    indexRef.current = clamped
    xAtDrag.current = DIR * (clamped * (cardWidth() + GAP))
    gsap.set(trackRef.current, { x: xAtDrag.current })
    if (fillRef.current) {
      const pct = newMax === 0 ? 100 : (clamped / newMax) * 100
      fillRef.current.style.width = `${Math.max((1 / NEWS.length) * 100, pct)}%`
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, lang])

  // عند تغيّر عرض الشاشة: حدّث عدد البطاقات والمؤشر فقط — يتولّى الـ effect أعلاه
  // إعادة تموضع الشريط بعد إعادة الرسم.
  useEffect(() => {
    const onResize = () => {
      const v = computeVisible()
      const clamped = Math.max(0, Math.min(indexRef.current, NEWS.length - v))
      indexRef.current = clamped
      setVisible(v)
      setIndex(clamped)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    dragActive.current = true
    dragMoved.current  = false
    dragCaptured.current = false
    dragStart.current  = e.clientX
    // لا نأسر المؤشّر هنا عمداً: أَسْره يعيد توجيه pointerup (وmouseup التوافقي)
    // إلى هذا الغلاف، فيصير هدف حدث click هو الغلافَ لا البطاقة — وتتوقّف نقرة
    // البطاقة عن الوصول إلى معالجها. نؤجّل الأَسْر إلى أن يبدأ سحب حقيقي.
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragActive.current) return
    const delta = e.clientX - dragStart.current
    if (!dragMoved.current) {
      if (Math.abs(delta) <= 5) return   // ضغطة ثابتة — ما زالت نقرة محتملة
      dragMoved.current = true
      // صار سحباً ⇒ الآن نأسر المؤشّر ليكمل السحب خارج حدود الغلاف.
      try { e.currentTarget.setPointerCapture(e.pointerId); dragCaptured.current = true } catch { /* noop */ }
    }
    gsap.set(trackRef.current, { x: xAtDrag.current + delta })
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragActive.current) return
    dragActive.current = false
    if (dragCaptured.current) {
      try { e.currentTarget.releasePointerCapture(e.pointerId) } catch { /* noop */ }
      dragCaptured.current = false
    }
    if (!dragMoved.current) return   // نقرة بحتة — لا نُحرّك الشريط ولا نلغي الـclick
    const delta     = e.clientX - dragStart.current
    const cw        = cardWidth() + GAP
    const newIndex  = Math.round((xAtDrag.current + delta) * DIR / cw)
    slideTo(Math.max(0, Math.min(newIndex, maxIndex)))
  }

  return (
    <section
      id="blog-3"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{ backgroundColor: 'var(--color-surface)', paddingTop: 'clamp(4rem, 7vw, 7rem)', paddingBottom: 'clamp(4rem, 7vw, 7rem)', color: INK }}
    >
      {/* ── Header — constrained ── */}
      <div
        className="mx-auto w-full max-w-[1900px]"
        style={{ paddingLeft: 'clamp(1.5rem, 5vw, 4rem)', paddingRight: 'clamp(1.5rem, 5vw, 4rem)' }}
      >
        <div
          data-reveal
          className="flex flex-col md:flex-row items-start md:items-end justify-between"
          style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}
        >
          {/* Heading */}
          <RevealText
            as="h2"
            split="words"
            text={t('الأخبار والتحديثات', 'News & Updates')}
            color={INK}
            className="text-start"
            style={{
              fontFamily: FONT,
              fontSize: 'clamp(2rem, 4.5vw, 3rem)',
              fontWeight: 500,
              lineHeight: 1.15,
              margin: 0,
            }}
          />

          {/* Arrows */}
          <div className="hidden md:flex items-center gap-4 justify-end">
            <button
              ref={nextBtnRef}
              type="button" aria-label={t('التالي', 'Next')}
              onClick={() => slideTo(index + 1)}
              disabled={index >= maxIndex}
              onMouseEnter={onNextEnter}
              onMouseLeave={onNextLeave}
              className="relative inline-flex items-center justify-center rounded-full overflow-hidden disabled:opacity-30 disabled:pointer-events-none"
              style={{ width: '54px', height: '54px', border: `1.5px solid ${INK}`, color: INK, background: 'transparent', cursor: 'pointer', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}
            >
              <span ref={nextFillRef} aria-hidden className="pointer-events-none absolute inset-0 rounded-full" />
              <span data-gold-label className="relative z-10">→</span>
            </button>
            <button
              ref={prevBtnRef}
              type="button" aria-label={t('السابق', 'Previous')}
              onClick={() => slideTo(index - 1)}
              disabled={index === 0}
              onMouseEnter={onPrevEnter}
              onMouseLeave={onPrevLeave}
              className="relative inline-flex items-center justify-center rounded-full overflow-hidden disabled:opacity-30 disabled:pointer-events-none"
              style={{ width: '54px', height: '54px', border: `1.5px solid ${INK}`, color: INK, background: 'transparent', cursor: 'pointer', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}
            >
              <span ref={prevFillRef} aria-hidden className="pointer-events-none absolute inset-0 rounded-full" />
              <span data-gold-label className="relative z-10">←</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Drag-enabled track ── */}
      <div
        ref={wrapRef}
        className="overflow-hidden w-full"
        style={{ paddingLeft: 'clamp(1.5rem, 5vw, 4rem)', cursor: 'grab' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <div
          ref={trackRef}
          data-cascade
          className="flex select-none"
          style={{ gap: `${GAP}px` }}
        >
          {NEWS.map((article) => (
            <article
              key={article.id}
              role="link"
              tabIndex={0}
              onClick={(e) => openArticle(e, article.id)}
              onKeyDown={(e) => onCardKeyDown(e, article.id)}
              className="flex flex-col shrink-0"
              style={{ width: `calc((100vw - clamp(1.5rem, 5vw, 4rem) - ${GAP * (visible - 1)}px) / ${visible})`, textAlign: 'start', cursor: 'pointer' }}
            >
              <a
                href="#"
                onClick={(e) => openArticle(e, article.id)}
                className="block w-full"
                aria-label={loc(article.title, lang)}
              >
                <RevealImage
                  src={article.image ?? CATEGORY_IMAGES[article.category] ?? '/hero-desktop-4-bg.webp'}
                  alt={loc(article.title, lang)}
                  reveal={false}
                  zoom={1.15}
                  drift={8}
                  draggable={false}
                  className="w-full"
                  style={{ aspectRatio: '16 / 10' }}
                />
              </a>

              <RevealText
                as="h3"
                split="words"
                text={loc(article.title, lang)}
                color={INK}
                style={{
                  fontFamily: FONT,
                  fontSize: 'clamp(1rem, 1.4vw, 1.25rem)', fontWeight: 500,
                  lineHeight: 1.5,
                  margin: 'clamp(0.9rem, 1.3vw, 1.2rem) 0 0.6rem',
                }}
              />

              <RevealText
                as="p"
                split="words"
                text={loc(article.subtitle, lang)}
                color="rgba(17,17,17,0.60)"
                style={{
                  fontFamily: FONT,
                  fontSize: 'clamp(0.78rem, 0.95vw, 0.88rem)',
                  lineHeight: 1.75,
                  marginBottom: '1rem', flexGrow: 1,
                }}
              />

              {/* Meta — date · read time */}
              <div
                data-reveal-item
                className="flex items-center gap-2"
                style={{
                  fontFamily: FONT, fontSize: 'clamp(0.68rem, 0.8vw, 0.78rem)',
                  color: 'rgba(17,17,17,0.45)', fontWeight: 500, marginBottom: '1rem',
                }}
              >
                <span>{loc(article.date, lang)}</span>
                <span aria-hidden>·</span>
                <span>{loc(article.readTime, lang)}</span>
              </div>

              <GoldOutlineBtn
                href="#"
                onClick={(e) => openArticle(e, article.id)}
                className="self-start border"
                style={{
                  borderColor: 'rgba(17,17,17,0.35)', color: INK,
                  padding: '0.5rem 1rem',
                  fontSize: 'clamp(0.68rem, 0.8vw, 0.78rem)',
                  fontWeight: 500,
                  fontFamily: FONT,
                }}
              >
                {t('قراءة التفاصيل الكاملة', 'Read the full story')}
              </GoldOutlineBtn>
            </article>
          ))}
        </div>
      </div>

      {/* ── Scroll progress bar ── */}
      <div
        className="mx-auto w-full max-w-[1900px]"
        style={{ paddingLeft: 'clamp(1.5rem, 5vw, 4rem)', paddingRight: 'clamp(1.5rem, 5vw, 4rem)', marginTop: 'clamp(2rem, 4vw, 3rem)' }}
      >
        <div className="flex items-center gap-4">
          <div
            className="relative flex-1 overflow-hidden"
            style={{ height: '2px', backgroundColor: 'rgba(17,17,17,0.10)', borderRadius: '999px' }}
          >
            <div
              ref={fillRef}
              style={{
                position: 'absolute', left: 0, top: 0, height: '100%',
                backgroundColor: INK, borderRadius: '999px',
                width: '25%',
              }}
            />
          </div>

          {/* عداد الشرائح */}
          <span style={{
            fontFamily: FONT,
            fontSize: '0.7rem', letterSpacing: '0.12em',
            color: 'rgba(17,17,17,0.40)', fontWeight: 500, whiteSpace: 'nowrap',
          }}>
            {String(index + 1).padStart(2, '0')} / {String(NEWS.length).padStart(2, '0')}
          </span>
        </div>
      </div>

    </section>
  )
}
