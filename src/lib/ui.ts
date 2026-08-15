import type { CSSProperties } from 'react'
import { FONT } from '@/lib/fonts'

/**
 * ثوابت مشتركة للأنماط المتكررة عبر الصفحات.
 * CARD_SHADOW — ظل واسع وناعم للبطاقات ذات الخلفية الفاتحة، طبقتان:
 * انتشار كبير خفيف يعطي الارتفاع، وظل قريب يثبّت الحافة على الخلفية.
 */
export const CARD_SHADOW = '0 18px 48px -12px rgba(17,17,17,0.12), 0 4px 12px -4px rgba(17,17,17,0.05)'

/** رقم الإحصاء في محتوى الأخبار والمشاريع — نمط موحّد بين الصفحتين. */
export const STAT_VALUE: CSSProperties = {
  fontFamily: FONT,
  fontSize:   '2rem',
  fontWeight: 500,
  color:      '#636363',
}

/** تسمية الإحصاء أسفل الرقم — مرافقة لـ STAT_VALUE. */
export const STAT_LABEL: CSSProperties = {
  fontFamily: FONT,
  fontSize:   '1rem',
  color:      '#2a2a2a',
  marginTop:  '0.35rem',
  lineHeight: 1.5,
}
