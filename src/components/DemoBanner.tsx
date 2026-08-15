import { useLayoutEffect, useRef } from 'react'

/**
 * DemoBanner — شريط تنبيه ثابت أعلى الموقع يوضّح أن الموقع نموذج تصميم وهمي.
 *
 * يُثبّت في أعلى نافذة العرض فوق الـ navbar (z أعلى من الشريط والقائمة الجانبية)،
 * ويكتب ارتفاعه في المتغيّر ‎--demo-banner-h‎ على <html> ليستخدمه الـ navbar في
 * إزاحة نفسه للأسفل بدل أن يختفي تحته.
 */
export function DemoBanner() {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const apply = () => {
      document.documentElement.style.setProperty('--demo-banner-h', `${el.offsetHeight}px`)
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    return () => {
      ro.disconnect()
      document.documentElement.style.removeProperty('--demo-banner-h')
    }
  }, [])

  return (
    <div
      ref={ref}
      role="note"
      className="fixed left-0 right-0 top-0 z-[70] flex items-center justify-center gap-[10px] text-center"
      style={{
        background: '#F6C616',
        padding: '10px 16px',
        direction: 'rtl',
        fontFamily: 'sans-serif',
        fontSize: '20px',
      }}
    >
      {/* أيقونة التحذير كـ SVG بدل الإيموجي حتى تلتزم باللون الأسود */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        style={{ width: '1.05em', height: '1.05em', flexShrink: 0, color: '#000', fill: 'currentColor' }}
      >
        <path d="M12 2.6c.62 0 1.19.33 1.5.87l9.2 15.93c.31.54.31 1.2 0 1.73-.31.54-.88.87-1.5.87H2.8c-.62 0-1.19-.33-1.5-.87a1.73 1.73 0 0 1 0-1.73L10.5 3.47c.31-.54.88-.87 1.5-.87Zm0 5.4a1.1 1.1 0 0 0-1.1 1.1v5a1.1 1.1 0 0 0 2.2 0v-5A1.1 1.1 0 0 0 12 8Zm0 8.4a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z" />
      </svg>
      <span style={{ fontSize: '20px', color: '#412402', lineHeight: 1.5 }}>
        هذا الموقع نموذج تصميم وهمي لأغراض العرض فقط، ولا يمثل شركة أو مشاريع حقيقية.
      </span>
    </div>
  )
}
