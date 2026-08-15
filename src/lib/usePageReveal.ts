import type { RefObject } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * usePageReveal — حركات الأنيميشن الاحترافية للصفحات الداخلية، بنفس روح الصفحة
 * الرئيسية وصفحة «عن الشركة». تُستدعى مرة واحدة على جذر الصفحة، وتبحث ضمن نطاقها
 * عن العناصر التالية:
 *
 *   • [data-counter]  — رقم يتصاعد من الصفر إلى قيمته عند ظهوره (مرة واحدة). يحافظ
 *                       على البادئة واللاحقة (+، %، km، K، M، «كم» …). ضع القيمة
 *                       النهائية في النص وفي السمة معاً: data-counter="95%".
 *   • [data-bar]      — شريط يمتلئ من العرض صفر إلى عرضه الهدف. ضع الهدف في السمة:
 *                       data-bar="62%" مع width: '62%' في النمط الأولي.
 *   • [data-cascade]  — حاوية (شبكة/صف) ينزلق أبناؤها من الجانب واحداً تلو الآخر
 *                       عند دخول الصف — مناسب للصفوف القصيرة (٣–٤ بطاقات).
 *   • [data-rise]     — عنصر مفرد يظهر صاعداً مع تلاشي البلور عند دخوله هو — مناسب
 *                       للأقسام الطويلة (صفوف خط زمني، بطاقات شهادات) حتى يظهر كل
 *                       عنصر في موعده لا دفعةً واحدة.
 *
 * لا تجمع بين [data-reveal] (الخاص بـ ScrollReveal) وأي من سمات هذا الخطاف على
 * العنصر نفسه — حتى لا يتنازع نظامان على نفس التحويل.
 */
export function usePageReveal(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      // ١) أرقام تتصاعد ──────────────────────────────────────────────
      q('[data-counter]').forEach((node) => {
        const raw = node.getAttribute('data-counter') || node.textContent || ''
        const match = raw.match(/^([^\d-]*)(-?[\d.]+)(.*)$/)
        if (!match) return
        const [, prefix, numStr, suffix] = match
        const target = parseFloat(numStr)
        if (isNaN(target)) return
        const isFloat = numStr.includes('.')
        if (reduced) { node.textContent = raw; return }

        const obj = { val: 0 }
        node.textContent = prefix + (isFloat ? '0.0' : '0') + suffix
        gsap.to(obj, {
          val: target, duration: 2, ease: 'power2.out',
          scrollTrigger: { trigger: node, start: 'top 92%', once: true },
          onUpdate() {
            node.textContent = prefix + (isFloat ? obj.val.toFixed(1) : Math.round(obj.val)) + suffix
          },
          onComplete() { node.textContent = raw },
        })
      })

      // ٢) أشرطة تمتلئ ───────────────────────────────────────────────
      q('[data-bar]').forEach((bar) => {
        const target = bar.getAttribute('data-bar') || '100%'
        if (reduced) { (bar as HTMLElement).style.width = target; return }
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: target, duration: 1.4, ease: 'power3.out',
            scrollTrigger: { trigger: bar, start: 'top 92%', once: true },
          },
        )
      })

      // ٣) صفوف متتالية — الأبناء ينزلقون من الجانب واحداً تلو الآخر ──
      // على الموبايل تكون حشوة القسم ‎24px‎ فقط، فانزياح ‎-56px‎ يخرج خارج عرض
      // الصفحة ويُحدث تمريراً أفقياً. لذلك نستبدله بانزياح رأسي على الشاشات الضيّقة.
      const narrow = window.matchMedia('(max-width: 767px)').matches
      q('[data-cascade]').forEach((row) => {
        const cards = Array.from(row.children)
        if (!cards.length) return
        if (reduced) { gsap.set(cards, { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }); return }
        gsap.from(cards, {
          opacity: 0, ...(narrow ? { y: 32 } : { x: -56 }), filter: 'blur(8px)',
          duration: 0.7, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 85%', once: true },
        })
      })

      // ٤) ظهور مفرد — كل عنصر يصعد عند دخوله هو ─────────────────────
      q('[data-rise]').forEach((node) => {
        if (reduced) { gsap.set(node, { opacity: 1, y: 0, filter: 'blur(0px)' }); return }
        gsap.from(node, {
          opacity: 0, y: 40, filter: 'blur(10px)',
          duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 88%', once: true },
        })
      })
    },
    { scope: root },
  )
}
