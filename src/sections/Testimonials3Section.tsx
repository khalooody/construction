import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Testimonials3Section — شبكة صور إنستقرام (#Hashtag + 3 بطاقات)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح قابل لإعادة الاستخدام:
 *  • عنوان هاشتاق + 3 أعمدة صور بارتفاعات مختلفة (masonry style).
 *  • كل بطاقة: صورة + أيقونة انستقرام في الزاوية + نص أسفل الصورة.
 *  • الحركة: العنوان كلمة كلمة + البطاقات تظهر تباعًا من اليسار، مربوط بالتمرير ويعكس.
 *
 * الصور: public/social1.png, social2.png, social3.png
 * لإعادة الاستخدام لاحقًا: عدّل HASHTAG + مصفوفة POSTS فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK  = '#1A1A1A'
const FONT = "'Instrument Sans', system-ui, sans-serif"

const HASHTAG = '#RIDELIGHTWEIGHT'

type Post = {
  id:          string
  img:         string
  alt:         string
  caption:     string
  aspectRatio: string   // نسبة أبعاد الصورة
  href:        string   // رابط البوست على انستقرام
}

const POSTS: Post[] = [
  {
    id:          'p1',
    img:         '/social1.png',
    alt:         'Cyclist wearing helmet and colorful jersey',
    caption:     'We are a group of property services professionals who work together with our clients to achive.',
    aspectRatio: '4 / 5',
    href:        'https://instagram.com',
  },
  {
    id:          'p2',
    img:         '/social2.png',
    alt:         'Woman cyclist resting with her bike',
    caption:     'We are a group of property services professionals.',
    aspectRatio: '4 / 3',
    href:        'https://instagram.com',
  },
  {
    id:          'p3',
    img:         '/social3.png',
    alt:         'Cyclist racing on mountain road',
    caption:     'We are a group of property services.',
    aspectRatio: '4 / 5',
    href:        'https://instagram.com',
  },
]

/** أيقونة انستقرام SVG */
function InstagramIcon() {
  return (
    <svg
      width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.01" strokeWidth="3" />
    </svg>
  )
}

export function Testimonials3Section() {
  const root = useRef<HTMLElement>(null)
  useBlogReveal(root)

  return (
    <section
      id="testimonials-3"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding:         'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      {/* ── Hashtag heading — word by word from the left ── */}
      <div data-reveal>
        <RevealText
          as="h2"
          split="words"
          text={HASHTAG}
          color={INK}
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.8rem, 3.6vw, 3.2rem)',
            fontWeight:    300,
            letterSpacing: '0.01em',
            margin:        '0 0 clamp(1.8rem, 3.5vw, 3rem)',
          }}
        />
      </div>

      {/* ── 3-column masonry-style grid — cards cascade in from the left ── */}
      <div
        data-cascade
        className="grid grid-cols-1 sm:grid-cols-3"
        style={{ gap: 'clamp(1rem, 2vw, 2rem)', alignItems: 'start' }}
      >
        {POSTS.map((post) => (
          <article
            key={post.id}
            className="flex flex-col"
            style={{ gap: 'clamp(0.8rem, 1.2vw, 1.1rem)' }}
          >
            {/* Image card with IG icon overlay — drift + smooth hover zoom */}
            <a
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block w-full group"
            >
              <RevealImage
                src={post.img}
                alt={post.alt}
                reveal={false}
                zoom={1.12}
                className="w-full"
                style={{ aspectRatio: post.aspectRatio }}
              />

              {/* Instagram icon — bottom right */}
              <span
                className="absolute bottom-3 right-3 z-10 text-white transition-opacity duration-300"
                style={{ opacity: 0.85, filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.5))' }}
                aria-hidden
              >
                <InstagramIcon />
              </span>
            </a>

            {/* Caption */}
            <p style={{
              fontFamily: FONT,
              fontSize:   'clamp(0.88rem, 1vw, 1rem)',
              fontWeight: 400,
              lineHeight: 1.55,
              color:      INK,
              margin:     0,
            }}>
              {post.caption}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
