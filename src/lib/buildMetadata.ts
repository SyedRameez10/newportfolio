import type { Metadata } from 'next'
import type { Locale } from '@/data/content'
import { seoCopy } from '@/data/seo'
import { absoluteUrl, getSiteUrl, localePath } from '@/lib/site'

export function buildMetadata(locale: Locale): Metadata {
  const copy = seoCopy[locale]
  const path = localePath(locale)
  const url = absoluteUrl(path)
  const site = getSiteUrl()

  return {
    metadataBase: new URL(site),
    title: copy.title,
    description: copy.description,
    keywords: [...copy.keywords],
    authors: [{ name: 'Syed Rameez Haider', url: site }],
    creator: 'Syed Rameez Haider',
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl('/'),
        tr: absoluteUrl('/tr'),
        'x-default': absoluteUrl('/'),
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      alternateLocale: locale === 'tr' ? ['en_US'] : ['tr_TR'],
      url,
      siteName: 'Syed Rameez Haider',
      title: copy.ogTitle,
      description: copy.ogDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.ogTitle,
      description: copy.ogDescription,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}
