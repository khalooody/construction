import { SiteNavbar } from '@/components/SiteNavbar'
import { ProjectContent1 } from '@/components/ProjectContent1'
import { Cta1Section } from '@/sections/Cta1Section'
import { Footer3Section } from '@/sections/Footer3Section'
import { useNavigation } from '@/lib/navigation'
import { useT } from '@/lib/i18n'
import { getProjectById, PROJECTS } from '@/data/projects'

/**
 * ProjectDetailPage — صفحة تفاصيل مشروع (درع الوطن للمقاولات)
 * ────────────────────────────────────────────────────────────────────────
 * يلتقط المشروع المحدد من سياق التنقّل (projectId)، ويعرض محتواه عبر
 * <ProjectContent1>، مع نفس شريط التنقّل وقسم نداء الفعل والفوتر.
 */
export function ProjectDetailPage() {
  const { projectId, navigate } = useNavigation()
  const t = useT()
  const project = (projectId && getProjectById(projectId)) || PROJECTS[0]

  return (
    <div className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar
        activeHref="#projects"
        onLogoClick={() => navigate('home')}
        footerSectionId="footer-3"
        alwaysDark
      />

      <ProjectContent1 project={project} />

      <Cta1Section
        heading={t('مشروعكم القادم يستحق أفضل سجل في السوق', 'Your next project deserves the best record in the market')}
        body={t('فريقنا الهندسي جاهز لتقديم العرض الفني الكامل – طرقاً كانت أم جسوراً أم تقاطعات.', 'Our engineering team is ready to deliver the full technical proposal — roads, bridges or interchanges.')}
        buttonLabel={t('طلب العرض الفني', 'Request a technical proposal')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
