import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { useFeatureReveal } from '@/lib/useFeatureReveal'
import { FONT } from '@/lib/fonts'
import { useGoldHover } from '@/lib/useGoldHover'
import { useNavigation } from '@/lib/navigation'
import { useT } from '@/lib/i18n'

/**
 * Features2Section — "عن درع الوطن للمقاولات" (نبذة تعريفية)
 * تخطيط ثلاثي: صورة كبيرة (يمين) + نص (وسط) + صورة صغيرة (يسار).
 * قابل لإعادة الاستخدام: عدّل النصوص ومسارات الصور فقط.
 */

const INK   = '#1A1A1A'
const AMBER = '#8a8a8a'
const IMG_BIG   = '/Shild-building.webp'
const IMG_SMALL = '/team2.webp'   // المدير التنفيذي والمؤسس — نفس صورة بطاقة المؤسس في «عن الشركة»

export function Features2Section() {
  const { navigate } = useNavigation()
  const t = useT()
  const EYEBROW  = t('عن درع الوطن للمقاولات', 'About National Shield Contracting')
  const HEADLINE = t('خمسة عشر عاماً من بناء الطرق التي تربط المملكة – بمعايير لا تقبل المساومة', 'Fifteen years building the roads that connect the Kingdom — to standards that accept no compromise')
  const BODY = [
    t('منذ تأسيسنا في الرياض عام 2010، رسّخنا مكانتنا كأحد المقاولين المتخصصين الموثوقين في قطاع الطرق والجسور. لا ننفذ كل أنواع المقاولات – بل نتعمّق في مجال واحد ونتقنه.', 'Since our founding in Riyadh in 2010, we have established ourselves as one of the trusted specialist contractors in the roads and bridges sector. We don’t do every kind of contracting — we go deep in one field and master it.'),
    t('سجلّنا يتحدث عنا: مشاريع مُسلّمة في الوقت المحدد، معايير سلامة تفوق المتوسط العالمي، وطاقة تنفيذية مملوكة جاهزة للنشر الفوري. هذا ما يجعل الجهات الحكومية ومطوري مشاريع رؤية 2030 يختاروننا – وما يجعل سجلّنا المالي مقنعاً للمستثمرين.', 'Our record speaks for us: projects delivered on time, safety standards above the global average, and owned execution capacity ready for immediate deployment. That is what makes government entities and Vision 2030 developers choose us — and what makes our financial record convincing to investors.'),
  ]
  const root = useRef<HTMLElement>(null)
  useFeatureReveal(root)

  const {
    btnRef:       btn2Ref,
    fillRef:      btn2FillRef,
    onMouseEnter: onBtn2Enter,
    onMouseLeave: onBtn2Leave,
  } = useGoldHover({ mode: 'fill-bottom', borderColor: INK })

  return (
    <section
      id="features-2"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding:         'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div
        className="mx-auto grid items-center grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)_minmax(0,0.5fr)]"
        style={{
          maxWidth:            '1400px',
          gap:                 'clamp(1.5rem, 4vw, 4rem)',
        }}
      >
        {/* ── الصورة الكبيرة (يمين في RTL) ── */}
        <RevealImage
          src={IMG_BIG}
          alt={t('المقر الرئيسي لشركة درع الوطن للمقاولات في الرياض', 'National Shield Contracting headquarters in Riyadh')}
          from="right"
          className="w-full"
          style={{ aspectRatio: '3 / 4' }}
        />

        {/* ── النص (الوسط) ── */}
        <div className="flex flex-col" style={{ textAlign: 'start' }}>
          <RevealText
            text={EYEBROW}
            as="p"
            split="words"
            style={{
              fontFamily: FONT, fontSize: 'clamp(0.85rem, 1vw, 0.98rem)', letterSpacing: '0.02em',
              fontWeight: 500, color: AMBER, marginBottom: '1.4rem',
            }}
          />

          <h2 style={{
            fontFamily: FONT, fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 500,
            lineHeight: 1.3, color: INK, margin: '0 0 2rem',
          }}>
            <RevealText as="span" split="words" text={HEADLINE} />
          </h2>

          {BODY.map((text, i) => (
            <RevealText
              key={i}
              text={text}
              as="p"
              split="words"
              style={{
                fontFamily: FONT, fontSize: 'clamp(0.9rem, 1.05vw, 1.05rem)', lineHeight: 1.95,
                color: '#444444', marginBottom: i < BODY.length - 1 ? '1.4rem' : '2.2rem', marginTop: 0,
              }}
            />
          ))}

          <a
            ref={btn2Ref}
            href="#about"
            onClick={(e) => { e.preventDefault(); navigate('about') }}
            data-rt-item
            className="relative inline-flex items-center self-end overflow-hidden"
            style={{
              border: `1px solid ${INK}`, color: INK, background: 'transparent',
              padding: '0.85rem 1.9rem', fontSize: 'clamp(0.82rem, 0.95vw, 0.92rem)',
              fontWeight: 500, fontFamily: FONT,
            }}
            onMouseEnter={onBtn2Enter}
            onMouseLeave={onBtn2Leave}
          >
            <span ref={btn2FillRef} aria-hidden className="pointer-events-none absolute inset-0" />
            <span data-gold-label className="relative z-10">{t('أعرف المزيد عنا', 'Learn more about us')}</span>
          </a>
        </div>

        {/* ── الصورة الصغيرة (يسار في RTL) — تخفى على الموبايل ── */}
        <div className="hidden lg:block self-start">
          {/* صورة شخصية: التكبير ينمو للأسفل وحده (origin علوي) وبلا انزياح مع الماوس،
              وإلا اقتُطع أعلى الرأس أو انكشفت حافة الإطار عند الانزياح. */}
          <RevealImage
            src={IMG_SMALL}
            alt={t('م. عبدالرحيم الغامدي — المدير التنفيذي والمؤسس', 'Eng. Abdulrahim Al-Ghamdi — CEO & Founder')}
            from="left"
            className="w-full"
            style={{ aspectRatio: '3 / 4' }}
            origin="center top"
            drift={0}
            imgClassName="h-full w-full object-cover object-top"
          />
          <p style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, margin: '0.9rem 0 0.2rem', textAlign: 'start' }}>
            {t('م. عبدالرحيم الغامدي', 'Eng. Abdulrahim Al-Ghamdi')}
          </p>
          <p style={{ fontFamily: FONT, fontSize: '0.78rem', color: AMBER, margin: 0, textAlign: 'start' }}>
            {t('المدير التنفيذي والمؤسس', 'CEO & Founder')}
          </p>
        </div>
      </div>
    </section>
  )
}
