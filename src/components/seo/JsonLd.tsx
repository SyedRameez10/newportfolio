import type { Locale } from '@/data/content'
import { profile } from '@/data/content'
import { seoCopy } from '@/data/seo'
import { absoluteUrl, getSiteUrl, localePath } from '@/lib/site'

export function JsonLd({ locale }: { locale: Locale }) {
  const copy = seoCopy[locale]
  const site = getSiteUrl()
  const pageUrl = absoluteUrl(localePath(locale))

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site}/#person`,
    name: profile.fullName,
    url: pageUrl,
    email: profile.email,
    jobTitle: copy.jobTitle,
    description: copy.description,
    knowsAbout: copy.knowsAbout,
    address: {
      '@type': 'PostalAddress',
      addressLocality: locale === 'tr' ? 'İstanbul' : 'Istanbul',
      addressCountry: 'TR',
    },
    sameAs: [profile.socials.github, profile.socials.linkedin],
    worksFor: {
      '@type': 'Organization',
      name: 'Appic Solutions',
    },
  }

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site}/#website`,
    url: site,
    name: profile.fullName,
    inLanguage: locale === 'tr' ? ['tr', 'en'] : ['en', 'tr'],
    publisher: { '@id': `${site}/#person` },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  )
}
