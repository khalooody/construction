/* ── جاهزية أصول الصفحة ────────────────────────────────────────────────────
 * ستارة الدخول (Preloader) وستارة الانتقال بين الصفحات لا تُرفع إلا بعد أن
 * تكتمل صور الصفحة *ويُفكّ ترميزها*، فلا يرى الزائر صوراً تُبنى أمامه بعد
 * الكشف. `decode()` مقصود: `load` يعني وصلت البايتات، بينما `decode` يعني أن
 * البكسل جاهز للرسم في أوّل إطار.
 *
 * ثلاث حالات لا بدّ من التعامل معها:
 *   · الشجرة تنمو أثناء الانتظار — سكاشن الصفحة تصل chunk بعد chunk، فكل جولة
 *     تُعيد الفحص، ومهلة "الهدوء" تُنهي الانتظار حين تتوقّف الأصول الجديدة.
 *   · صور `loading="lazy"` خارج الشاشة لا يطلبها المتصفّح أصلاً — انتظارها
 *     انتظار للاشيء، فتُستثنى.
 *   · صورة معطوبة أو شبكة بطيئة — سقف زمني مطلق يرفع الستارة على أي حال.
 */

export type AssetsReadyOptions = {
  /** سقف زمني مطلق للانتظار كلّه (ms). */
  timeout?: number
  /** مهلة الهدوء: لا أصول جديدة خلالها ⇒ استقرّت الصفحة (ms). */
  settle?: number
  /** يُستدعى مع كل تقدّم — للبريلودر كي يعكس تحميلاً حقيقياً لا وهمياً. */
  onProgress?: (loaded: number, total: number) => void
}

const DEFAULT_TIMEOUT = 10_000
const DEFAULT_SETTLE  = 320

type Asset = {
  /** هويّة ثابتة كي لا يُنتظر الأصل مرّتين: العنصر نفسه، أو رابط الملصق. */
  key:  unknown
  wait: () => Promise<void>
}

/** إطار رسم — يمنح React فرصة تركيب ما وصل قبل الفحص التالي. */
function nextPaint(): Promise<void> {
  return new Promise(resolve => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  })
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => { setTimeout(resolve, ms) })
}

/** rAF يتوقّف في التبويبات الخلفية — المؤقّت يبقي الحلقة حيّة. */
function tick(): Promise<void> {
  return Promise.race([nextPaint(), delay(120)])
}

function decoded(img: HTMLImageElement): Promise<void> {
  if (typeof img.decode !== 'function') return Promise.resolve()
  return img.decode().then(() => undefined, () => undefined)
}

function imageSettled(img: HTMLImageElement): Promise<void> {
  if (img.complete) return decoded(img)

  return new Promise<void>(resolve => {
    const finish = () => {
      img.removeEventListener('load',  finish)
      img.removeEventListener('error', finish)
      void decoded(img).then(resolve)
    }
    img.addEventListener('load',  finish)
    img.addEventListener('error', finish)
  })
}

/** ملصق الفيديو ليس عنصر <img> — يُحمَّل بصورة خارج الشجرة تضرب نفس الكاش. */
function posterSettled(src: string): Promise<void> {
  return new Promise<void>(resolve => {
    const img = new Image()
    img.onload  = () => { void decoded(img).then(resolve) }
    img.onerror = () => resolve()
    img.src = src
  })
}

/** صورة `lazy` خارج إطار العرض لن يطلبها المتصفّح ⇒ لا معنى لانتظارها. */
function fetchesNow(img: HTMLImageElement): boolean {
  if (img.loading !== 'lazy') return true
  const rect = img.getBoundingClientRect()
  if (rect.width === 0 && rect.height === 0) return false
  const margin = window.innerHeight * 0.1
  return rect.top < window.innerHeight + margin && rect.bottom > -margin
}

function collect(root: ParentNode): Asset[] {
  const assets: Asset[] = []

  root.querySelectorAll('img').forEach(img => {
    if (!img.getAttribute('src') && !img.srcset) return
    if (!fetchesNow(img)) return
    assets.push({ key: img, wait: () => imageSettled(img) })
  })

  root.querySelectorAll<HTMLVideoElement>('video[poster]').forEach(video => {
    const { poster } = video
    if (poster) assets.push({ key: poster, wait: () => posterSettled(poster) })
  })

  return assets
}

/** يستطلع الشجرة حتى تظهر أصول جديدة أو تنقضي مهلة الهدوء. */
async function assetsAppeared(
  root: ParentNode, seen: Set<unknown>, settle: number, deadline: number,
): Promise<boolean> {
  const until = Date.now() + settle
  while (Date.now() < until && Date.now() < deadline) {
    if (collect(root).some(asset => !seen.has(asset.key))) return true
    await tick()
  }
  return false
}

/**
 * ينتهي حين تكتمل كل صور `root` المطلوبة فعلاً — أو عند بلوغ السقف الزمني.
 * يبدأ بإطار رسم كي يلتقط ما ركّبه React للتوّ بعد تبديل المسار.
 */
export async function assetsReady(
  root: ParentNode = document,
  { timeout = DEFAULT_TIMEOUT, settle = DEFAULT_SETTLE, onProgress }: AssetsReadyOptions = {},
): Promise<void> {
  const deadline = Date.now() + timeout
  const seen     = new Set<unknown>()
  let   loaded   = 0

  const report = () => onProgress?.(loaded, seen.size)

  await nextPaint()

  while (Date.now() < deadline) {
    const fresh = collect(root).filter(asset => !seen.has(asset.key))
    fresh.forEach(asset => seen.add(asset.key))

    if (fresh.length > 0) {
      report()
      await Promise.race([
        Promise.all(fresh.map(asset => asset.wait().then(() => { loaded++; report() }))),
        delay(Math.max(0, deadline - Date.now())),
      ])
    }

    if (!await assetsAppeared(root, seen, settle, deadline)) break
  }

  loaded = seen.size
  report()
}
