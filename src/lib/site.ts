import type { Locale } from '@/data/content'

export const SITE_NAME = 'Syed Rameez Haider'

/** Production site origin. Override with NEXT_PUBLIC_SITE_URL when the domain is final. */
export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  if (fromEnv) return fromEnv

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }

  return 'http://localhost:3000'
}

export function localePath(locale: Locale) {
  return locale === 'tr' ? '/tr' : '/'
}

export function absoluteUrl(path = '/') {
  const base = getSiteUrl()
  if (path === '/') return base
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}
