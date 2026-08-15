/**
 * قالب إنشاء سكشن جديد
 * ═══════════════════════════════════════════════════
 * الخطوات:
 * 1. انسخ هذا الملف وأعِد تسميته (مثال: TestimonialsSection.tsx)
 * 2. أعِد تسمية الدالة لتطابق اسم الملف
 * 3. أضف السكشن في sectionRegistry.ts:
 *      'testimonials': TestimonialsSection,
 * 4. أضف الاسم في pageConfig.ts في المكان المطلوب:
 *      'testimonials',
 */

import { Container } from '@/components/Container'

export function _SectionTemplate() {
  return (
    <section id="section-id">
      <Container>
        {/* محتوى السكشن هنا */}
        <h2>عنوان السكشن</h2>
      </Container>
    </section>
  )
}
