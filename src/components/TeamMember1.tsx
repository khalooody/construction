import { FONT } from '@/lib/fonts'

/**
 * TeamMember1 — بطاقة عضو فريق (درع الوطن للمقاولات)
 * ────────────────────────────────────────────────────────────────────────
 * بطاقة بسيطة على نمط شبكة "فريقنا": صورة بزوايا ناعمة (تكبير بطيء عند المرور)،
 * ثم الاسم والمسمّى الوظيفي، مع شارة شهادة اختيارية. تحمل `data-reveal` كي
 * يتولّى <ScrollReveal> الأب ظهورها بانزلاق متتابع.
 */

const INK   = '#1A1A1A'
const MUTED = '#8a8a8a'

export type TeamMember1Props = {
  photo: string
  name:  string
  role:  string
  /** شارة شهادة اختيارية (مثل "PMP Certified"). */
  cert?: string
}

export function TeamMember1({ photo, name, role, cert }: TeamMember1Props) {
  return (
    <article data-reveal className="flex flex-col" style={{ textAlign: 'start' }}>
      {/* الصورة — تكبير بطيء عند المرور */}
      <div
        className="ri-frame relative block w-full overflow-hidden"
        style={{ aspectRatio: '3 / 4', borderRadius: '14px', ['--ri-zoom' as string]: '1.06' }}
      >
        <div className="ri-zoom-layer">
          <img
            src={photo}
            alt={name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      <h4 style={{ fontFamily: FONT, fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)', fontWeight: 500, color: INK, margin: 'clamp(0.9rem, 1.4vw, 1.2rem) 0 0' }}>
        {name}
      </h4>
      <span style={{ fontFamily: FONT, fontSize: 'clamp(0.82rem, 0.95vw, 0.92rem)', fontWeight: 400, color: MUTED, marginTop: '0.3rem' }}>
        {role}
      </span>

      {cert && (
        <span
          className="self-start"
          style={{
            fontFamily: FONT, fontSize: '0.72rem', fontWeight: 500, color: '#1A1A1A',
            background: '#f4c20d', border: 'none',
            padding: '0.3rem 0.7rem', marginTop: '0.85rem', borderRadius: 0,
            letterSpacing: '0.01em',
          }}
        >
          {cert}
        </span>
      )}
    </article>
  )
}
