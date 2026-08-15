import { PageHero } from '@/components/PageHero'
import { RevealImage } from '@/components/RevealImage'
import { ScrollReveal } from '@/components/ScrollReveal'
import { useNavigation } from '@/lib/navigation'
import { useLang, useT, loc } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'
import { STAT_VALUE, STAT_LABEL } from '@/lib/ui'
import { PROJECTS, type Project, type ProjectTag } from '@/data/projects'

/**
 * ProjectContent1 — محتوى صفحة تفاصيل مشروع واحد (درع الوطن للمقاولات)
 * ────────────────────────────────────────────────────────────────────────
 * تخطيط مقالي مستمدّ من project-details.html: رأس بارالاكس + صفّ وسوم وشارة
 * حالة + جهة العميل + مقدمة + فقرات + قائمة النطاق + اقتباس + إحصائيات،
 * مع تنقّل للمشروع السابق/التالي. ثنائي اللغة.
 *
 * التخطيط عمودان على الشاشات الكبيرة: عمود الصورة أولاً في الـ DOM فيظهر على
 * اليمين في الاتجاه العربي (RTL) ويبقى ملتصقاً أثناء تمرير المحتوى على اليسار.
 */

const INK    = '#1A1A1A'
const BODY   = '#3a3a3a'
const MUTED  = '#8a8a8a'
const AIRWAY = '#5B7A99'
const GOLD   = '#F4C20D'
const COAL   = '#52555D'
const GREEN  = '#3E9468'
const COPPER = '#A26322'

function tagColors(kind: ProjectTag['kind']) {
  if (kind === 'type')   return { color: COPPER, bg: 'rgba(162,99,34,0.12)', border: 'rgba(162,99,34,0.3)' }
  if (kind === 'vision') return { color: GREEN,  bg: 'rgba(93,174,126,0.12)', border: 'rgba(93,174,126,0.3)' }
  return { color: COAL, bg: 'rgba(82,85,93,0.12)', border: 'rgba(82,85,93,0.3)' }
}

function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
      <circle cx="10" cy="10" r="9" stroke={GOLD} strokeWidth="1.5" />
      <path d="M6 10l3 3 5-6" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ProjectContent1({ project }: { project: Project }) {
  const { navigate } = useNavigation()
  const { lang } = useLang()
  const t = useT()

  const idx = PROJECTS.findIndex(p => p.id === project.id)
  const prev = PROJECTS[idx - 1]
  const next = PROJECTS[idx + 1]

  return (
    <div className="bg-[var(--color-surface)]">
      <PageHero
        bg={project.heroImage}
        brightness={0.5}
        crumbs={[
          { label: t('الرئيسية', 'Home'), onClick: () => navigate('home') },
          { label: t('المشاريع', 'Projects'), onClick: () => navigate('projects') },
          { label: loc(project.title, lang) },
        ]}
        title={loc(project.title, lang)}
      />

      <article style={{ maxWidth: 1440, margin: '0 auto', padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 6vw, 120px) clamp(3rem, 6vw, 5rem)' }}>
        <div className="grid grid-cols-1 items-start lg:grid-cols-[1.25fr_1fr]" style={{ gap: 'clamp(2rem, 4.5vw, 4.5rem)' }}>
          {/* عمود الصورة — أول في الـ DOM ⇒ اليمين في العربية، ملتصق أثناء التمرير */}
          <div className="lg:sticky lg:self-start" style={{ top: '6rem' }}>
            <RevealImage
              src={project.image}
              alt={loc(project.title, lang)}
              from="right"
              style={{ width: '100%', aspectRatio: '1 / 1', maxHeight: 'calc(100vh - 9rem)' }}
            />
            <div style={{ fontFamily: FONT, fontSize: '0.78rem', color: MUTED, lineHeight: 1.6, marginTop: '0.9rem', textAlign: 'start' }}>
              {loc(project.title, lang)} — {loc(project.status.label, lang)}
            </div>
          </div>

          {/* عمود المحتوى — اليسار في العربية */}
          <div>
            <ScrollReveal>
              <div data-reveal style={{ textAlign: 'start' }}>
                {/* الوسوم + الحالة */}
                <div className="flex flex-wrap items-center" style={{ gap: '0.7rem', marginBottom: '1rem' }}>
                  {project.tags.map((tag, i) => {
                    const c = tagColors(tag.kind)
                    return <span key={i} style={{ fontFamily: FONT, fontSize: '0.7rem', fontWeight: 500, color: c.color, background: c.bg, border: `1px solid ${c.border}`, padding: '5px 13px', letterSpacing: '0.04em' }}>{loc(tag.label, lang)}</span>
                  })}
                  <span style={{ fontFamily: FONT, fontSize: '0.7rem', fontWeight: 500, padding: '5px 13px', background: project.status.kind === 'done' ? GOLD : 'rgba(91,122,153,0.15)', color: project.status.kind === 'done' ? INK : AIRWAY, border: project.status.kind === 'done' ? 'none' : `1px solid ${AIRWAY}` }}>{loc(project.status.label, lang)}</span>
                </div>

                {/* جهة العميل */}
                <div style={{ fontFamily: FONT, fontSize: '0.78rem', fontWeight: 500, color: COPPER, letterSpacing: '0.04em', marginBottom: '0.8rem' }}>
                  {t('العميل', 'CLIENT')} — {loc(project.client, lang)}
                </div>

                {/* المقدمة */}
                <p style={{ fontFamily: FONT, fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)', fontWeight: 500, color: AIRWAY, lineHeight: 1.6, margin: '0 0 1.8rem' }}>{loc(project.subheading, lang)}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal scrub>
              <div data-reveal style={{ textAlign: 'start' }}>
                {project.paragraphs.map((p, i) => (
                  <p key={i} data-reveal style={{ fontFamily: FONT, fontSize: '1.05rem', color: BODY, lineHeight: 2, margin: '0 0 1.3rem' }}>{loc(p, lang)}</p>
                ))}

                {/* قائمة النطاق */}
                <div data-reveal style={{ margin: '1.8rem 0' }}>
                  {project.scope.map((line, i) => (
                    <div key={i} className="flex items-start" style={{ gap: '0.85rem', padding: '0.85rem 0', borderBottom: i < project.scope.length - 1 ? '1px solid rgba(17,17,17,0.1)' : 'none' }}>
                      <Check />
                      <span style={{ fontFamily: FONT, fontSize: 'clamp(0.92rem, 1.05vw, 1rem)', color: INK, lineHeight: 1.6 }}>{loc(line, lang)}</span>
                    </div>
                  ))}
                </div>

                {/* اقتباس */}
                {project.pullquote && (
                  <blockquote data-reveal style={{ borderInlineStart: `3px solid ${GOLD}`, padding: '0.4rem 1.4rem', margin: '2rem 0' }}>
                    <p style={{ fontFamily: FONT, fontSize: '1.15rem', fontStyle: 'italic', color: INK, lineHeight: 1.75, margin: 0 }}>{loc(project.pullquote.text, lang)}</p>
                    <div style={{ fontFamily: FONT, fontSize: '0.85rem', color: MUTED, marginTop: '0.7rem' }}>{loc(project.pullquote.source, lang)}</div>
                  </blockquote>
                )}

                {/* إحصائيات */}
                <div data-reveal className="flex flex-wrap" style={{ gap: '2.5rem', margin: '2rem 0 0', padding: '1.6rem 0', borderTop: '1px solid rgba(17,17,17,0.12)', borderBottom: '1px solid rgba(17,17,17,0.12)' }}>
                  {project.stats.map((s, i) => (
                    <div key={i}>
                      <div style={STAT_VALUE}>{s.value}</div>
                      <div style={STAT_LABEL}>{loc(s.label, lang)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* تنقّل + العودة */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between" style={{ gap: '1rem', marginTop: 'clamp(2.5rem, 5vw, 3.5rem)', paddingTop: '1.6rem', borderTop: '1px solid rgba(17,17,17,0.1)' }}>
          <button type="button" onClick={() => navigate('projects')} style={{ fontFamily: FONT, fontSize: '0.9rem', fontWeight: 500, color: INK, background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'start' }}>
            {t('→ العودة إلى جميع المشاريع', '← Back to all projects')}
          </button>
          <div className="flex" style={{ gap: '1.4rem' }}>
            {prev && (
              <button type="button" onClick={() => navigate('project-detail', prev.id)} style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: MUTED, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                onMouseEnter={(e) => { e.currentTarget.style.color = GOLD }} onMouseLeave={(e) => { e.currentTarget.style.color = MUTED }}>
                {t('السابق', 'Previous')}
              </button>
            )}
            {next && (
              <button type="button" onClick={() => navigate('project-detail', next.id)} style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: MUTED, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                onMouseEnter={(e) => { e.currentTarget.style.color = GOLD }} onMouseLeave={(e) => { e.currentTarget.style.color = MUTED }}>
                {t('التالي', 'Next')}
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
