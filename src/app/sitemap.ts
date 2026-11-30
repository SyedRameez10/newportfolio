import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          en: absoluteUrl('/'),
          tr: absoluteUrl('/tr'),
        },
      },
    },
    {
      url: absoluteUrl('/tr'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          en: absoluteUrl('/'),
          tr: absoluteUrl('/tr'),
        },
      },
    },
  ]
}
