import {
  createContext, useCallback, useContext, useEffect, useState, type ReactNode,
} from 'react'
import { ScrollTrigger } from '@/lib/register-gsap'

/**
 * Lightweight bilingual (Arabic / English) layer for the whole site.
 * ────────────────────────────────────────────────────────────────────────
 *  • `LanguageProvider` holds the active language, persists it to localStorage,
 *    and flips <html lang/dir> (RTL for Arabic, LTR for English) — then asks
 *    GSAP ScrollTrigger to re-measure after the direction change.
 *  • `useLang()`  → { lang, toggle, setLang }
 *  • `useT()`     → t(ar, en) picks the right literal, re-rendering on toggle.
 *  • `loc(field)` → resolves a { ar, en } data object for the active language.
 */

export type Lang = 'ar' | 'en'

/** A translatable string carried in data files. */
export type Localized = { ar: string; en: string }

type I18nCtx = {
  lang:    Lang
  toggle:  () => void
  setLang: (l: Lang) => void
}

const I18nContext = createContext<I18nCtx | null>(null)
const STORAGE_KEY = 'ns-lang'

function applyLang(lang: Lang) {
  const el = document.documentElement
  el.lang = lang
  el.dir  = lang === 'ar' ? 'rtl' : 'ltr'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'ar'
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ar'
  })

  useEffect(() => {
    applyLang(lang)
    try { window.localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignore */ }
    // Direction + content just changed — let ScrollTrigger re-measure.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [lang])

  const setLang = useCallback((l: Lang) => setLangState(l), [])
  const toggle  = useCallback(() => setLangState(p => (p === 'ar' ? 'en' : 'ar')), [])

  return (
    <I18nContext.Provider value={{ lang, toggle, setLang }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useLang(): I18nCtx {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}

/** Returns t(ar, en) — picks the literal for the active language. */
export function useT(): (ar: string, en: string) => string {
  const { lang } = useLang()
  return useCallback((ar: string, en: string) => (lang === 'ar' ? ar : en), [lang])
}

/** Resolve a { ar, en } data field for a known language. */
export function loc(value: Localized, lang: Lang): string {
  return lang === 'ar' ? value.ar : value.en
}
