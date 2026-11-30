import type { Locale } from '@/data/content'
import { profile } from '@/data/content'

export const seoCopy = {
  en: {
    title: `${profile.fullName} | React Native & Full-Stack Developer in Istanbul`,
    description:
      'Software engineer in Istanbul, Türkiye specializing in React, React Native, Node.js, MERN, App Store / Play Store releases, and n8n automation. Open for freelance and production work.',
    keywords: [
      'React Native developer Istanbul',
      'React developer Istanbul',
      'full-stack developer Istanbul',
      'MERN developer Istanbul',
      'mobile app developer Istanbul',
      'n8n developer Istanbul',
      'software engineer Istanbul',
      'Syed Rameez Haider',
    ],
    ogTitle: `${profile.fullName} — Software Engineer in Istanbul`,
    ogDescription:
      'Web, mobile, and backend systems shipped from Istanbul. React, React Native, Node.js, and n8n.',
    jobTitle: 'Software Engineer',
    knowsAbout: [
      'React',
      'React Native',
      'Next.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'n8n',
      'Mobile app release',
      'MERN stack',
    ],
  },
  tr: {
    title: `${profile.fullName} | İstanbul React Native ve Full-Stack Geliştirici`,
    description:
      'İstanbul merkezli yazılım mühendisi. React, React Native, Node.js, MERN, App Store / Play Store yayınları ve n8n otomasyonu. Freelance ve üretim projeleri için uygun.',
    keywords: [
      'İstanbul React Native geliştirici',
      'İstanbul React geliştirici',
      'İstanbul full-stack geliştirici',
      'İstanbul MERN geliştirici',
      'İstanbul mobil uygulama geliştirici',
      'İstanbul n8n geliştirici',
      'İstanbul yazılım mühendisi',
      'Syed Rameez Haider',
    ],
    ogTitle: `${profile.fullName} — İstanbul Yazılım Mühendisi`,
    ogDescription:
      'İstanbul’dan web, mobil ve backend sistemleri. React, React Native, Node.js ve n8n.',
    jobTitle: 'Yazılım Mühendisi',
    knowsAbout: [
      'React',
      'React Native',
      'Next.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'n8n',
      'Mobil uygulama yayını',
      'MERN yığını',
    ],
  },
} as const satisfies Record<
  Locale,
  {
    title: string
    description: string
    keywords: string[]
    ogTitle: string
    ogDescription: string
    jobTitle: string
    knowsAbout: string[]
  }
>
