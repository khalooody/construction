/** يعيد `false` إن كانت الستارة مشغولة فأُهمل الطلب ولم يُستدعَ `routeCallback`. */
type Handler = (routeCallback: () => void) => boolean
let _handler: Handler | null = null

export function registerTransitionHandler(fn: Handler) { _handler = fn }

/**
 * يعيد ما إذا قُبل الانتقال. المُنادي لا يُثبّت المسار الجديد إلا عند القبول —
 * وإلا بقي مؤشّر المسار يشير إلى صفحة لم تُعرض، فيصير الرابط ميّتاً لا يستجيب.
 */
export function runTransition(routeCallback: () => void): boolean {
  if (_handler) return _handler(routeCallback)
  routeCallback()
  return true
}

/* ── قناة التقدّم ──────────────────────────────────────────────────────────
 * `navigation` يعرف كم صورة اكتملت، والستارة هي من يرسم ذلك. تمرير الرقم عبر
 * سياق React كان سيُعيد رسم كل مستهلكي `useNavigation` — وهم عشرات السكاشن —
 * عند كل إطار تقدّم. قناة مباشرة تُبقي إعادة الرسم داخل الستارة وحدها.
 */

type ProgressHandler = (ratio: number) => void
let _progress: ProgressHandler | null = null

export function registerProgressHandler(fn: ProgressHandler) { _progress = fn }

/** `ratio` بين 0 و1 — نسبة الأصول المكتملة من الصفحة الجديدة. */
export function reportProgress(ratio: number) { _progress?.(ratio) }
