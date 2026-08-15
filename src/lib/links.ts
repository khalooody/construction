import { useCallback } from 'react'
import { useNavigation, type Route } from '@/lib/navigation'

/**
 * Single source of truth mapping navbar/footer/CTA hash anchors to their
 * standalone page route. Shared by SiteNavbar, Footer3Section and Cta1Section
 * so every "#…" link across the site resolves to the same page.
 */
export const HASH_ROUTES: Record<string, Route> = {
  '#about':     'about',
  '#projects':  'projects',
  '#services':  'services',
  '#quality':   'quality',
  '#csr':       'csr',
  '#media':     'news',
  '#news':      'news',
  '#careers':   'careers',
  '#contact':   'contact',
  '#resources': 'resources',
}

/**
 * Returns a resolver that, given a hash href, produces the click handler for it:
 *  • maps to a standalone page route when known (and not already there),
 *  • otherwise jumps back to the home page first when on another route,
 *  • returns undefined to let the native in-page anchor scroll happen.
 */
export function useHashNavigate(): (href: string) => (() => void) | undefined {
  const { route, navigate } = useNavigation()
  return useCallback((href: string) => {
    const target = HASH_ROUTES[href]
    if (target) return target === route ? undefined : () => navigate(target)
    if (route !== 'home') return () => navigate('home')
    return undefined
  }, [route, navigate])
}
