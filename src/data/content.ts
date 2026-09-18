export type Locale = 'en' | 'tr'

export type Localized = { en: string; tr: string }

export const profile = {
  fullName: 'Syed Rameez Haider',
  shortName: 'Rameez',
  role: {
    en: 'Software Engineer',
    tr: 'Yazılım Mühendisi',
  },
  location: {
    en: 'Istanbul, Türkiye',
    tr: 'İstanbul, Türkiye',
  },
  experienceYears: '3+',
  email: 'srameezhaider@gmail.com',
  socials: {
    github: 'https://github.com/SyedRameez10',
    linkedin: 'https://www.linkedin.com/in/syedrameezhaider/',
  },
} as const

export const nav = {
  en: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
  tr: [
    { label: 'İşler', href: '#work' },
    { label: 'Hakkında', href: '#about' },
    { label: 'Deneyim', href: '#experience' },
    { label: 'İletişim', href: '#contact' },
  ],
} as const

export const heroCopy = {
  en: {
    role: 'Software Engineer',
    location: 'Istanbul, Türkiye',
    headline: 'I design and ship software for web, mobile, and backend systems.',
    supporting:
      'Production-minded engineering across applications, APIs, release pipelines, and automation.',
    ctaPrimary: 'View work',
    ctaSecondary: 'Contact',
    available: 'Available for projects',
  },
  tr: {
    role: 'Yazılım Mühendisi',
    location: 'İstanbul, Türkiye',
    headline:
      'Web, mobil ve backend sistemleri için yazılım tasarlıyor ve yayınlıyorum.',
    supporting:
      'Uygulamalar, API’ler, yayın süreçleri ve otomasyon boyunca üretim odaklı mühendislik.',
    ctaPrimary: 'İşlere bak',
    ctaSecondary: 'İletişim',
    available: 'Projeler için müsait',
  },
} as const

export const introCopy = {
  en: {
    label: 'Introduction',
    lines: [
      'Software engineer based in Istanbul.',
      'I build web apps, mobile apps, and backend systems —',
      'including Play Store and App Store releases,',
      'plus n8n workflow automation.',
    ],
    meta: '3+ years professional experience',
  },
  tr: {
    label: 'Giriş',
    lines: [
      'İstanbul merkezli yazılım mühendisi.',
      'Web uygulamaları, mobil uygulamalar ve backend sistemleri geliştiriyorum —',
      'Play Store ve App Store yayınları dahil,',
      'ayrıca n8n ile iş akışı otomasyonu.',
    ],
    meta: '3+ yıl profesyonel deneyim',
  },
} as const

/** Add more projects later — keep image keys in sync with SelectedWork imports */
export const projects = [
  {
    id: 'mkv-luxury',
    index: '01',
    image: 'mkv',
    category: {
      en: 'MERN · Website & CRM',
      tr: 'MERN · Website & CRM',
    },
    title: {
      en: 'MKV Luxury — Car Rental Website & CRM',
      tr: 'MKV Luxury — Araç Kiralama Website & CRM',
    },
    summary: {
      en: 'Live MERN platform for luxury car rental in Dubai — fleet browsing, booking and payments, plus a CRM for operations. WhatsApp automation via Gallabox reduced manual follow-up at scale.',
      tr: 'Dubai’de lüks araç kiralama için canlı MERN platformu — filo, rezervasyon ve ödeme; operasyonlar için CRM. Gallabox ile WhatsApp otomasyonu manuel takibi azalttı.',
    },
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Gallabox', 'Payments'],
    links: {
      live: 'https://www.mkvluxury.com/',
      repo: null as string | null,
    },
  },
  {
    id: 'coreflow-fit',
    index: '02',
    image: 'fitness',
    category: {
      en: 'React Native · Mobile',
      tr: 'React Native · Mobil',
    },
    title: {
      en: 'CoreFlow Fit — Fitness Mentorship App',
      tr: 'CoreFlow Fit — Fitness Mentorluk Uygulaması',
    },
    summary: {
      en: 'React Native mentorship app — real-time chat, mentor profiles, and subscriptions for personalized coaching on iOS and Android.',
      tr: 'React Native mentorluk uygulaması — iOS ve Android’de kişiselleştirilmiş koçluk için gerçek zamanlı sohbet, mentor profilleri ve abonelikler.',
    },
    stack: ['React Native', 'iOS', 'Android', 'Chat', 'Subscriptions'],
    links: {
      live: null as string | null,
      repo: null as string | null,
    },
  },
  {
    id: 'ai-coach-matching',
    index: '03',
    image: 'n8n',
    category: {
      en: 'n8n · Automation',
      tr: 'n8n · Otomasyon',
    },
    title: {
      en: 'AI Student–Coach Matching System',
      tr: 'AI Öğrenci–Koç Eşleştirme Sistemi',
    },
    summary: {
      en: 'AI matchmaking plus n8n automation — from best coach match to Zoom/Meet links, email alerts, and time-zone handling with zero manual admin work.',
      tr: 'AI eşleştirme ve n8n otomasyonu — en uygun koçtan Zoom/Meet linkine, e-posta bildirimlerine ve saat dilimi yönetimine kadar sıfır manuel admin işi.',
    },
    stack: ['n8n', 'AI/ML', 'Zoom / Meet', 'Email', 'Time zones'],
    links: {
      live: null as string | null,
      repo: null as string | null,
    },
  },
] as const

export const workCopy = {
  en: {
    label: 'Selected work',
    title: 'Projects that show how I ship.',
    hint: 'Live product, mobile, and automation',
    visit: 'Visit live site',
  },
  tr: {
    label: 'Seçili işler',
    title: 'Nasıl yayınladığımı gösteren projeler.',
    hint: 'Canlı ürün, mobil ve otomasyon',
    visit: 'Canlı siteyi ziyaret et',
  },
} as const

export const capabilities = [
  {
    id: 'frontend',
    label: { en: 'Frontend', tr: 'Frontend' },
    items: ['React', 'Angular', 'Next.js'],
  },
  {
    id: 'mobile',
    label: { en: 'Mobile', tr: 'Mobil' },
    items: [
      'React Native',
      'Android',
      'iOS',
      'Play Store',
      'App Store',
      'Release Management',
    ],
  },
  {
    id: 'backend',
    label: { en: 'Backend', tr: 'Backend' },
    items: ['Node.js', 'Express.js', 'PHP', 'REST APIs'],
  },
  {
    id: 'database',
    label: { en: 'Database', tr: 'Veritabanı' },
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    id: 'devops',
    label: { en: 'DevOps', tr: 'DevOps' },
    items: ['Git', 'Docker', 'AWS', 'CI/CD', 'GitHub Actions'],
  },
  {
    id: 'automation',
    label: { en: 'Automation', tr: 'Otomasyon' },
    items: ['n8n', 'API integrations', 'Workflow automation'],
  },
] as const

export const capabilitiesCopy = {
  en: {
    label: 'Capabilities',
    title: 'How I build.',
    supporting: 'Select a lane — the stack stays practical, not decorative.',
  },
  tr: {
    label: 'Yetkinlikler',
    title: 'Nasıl inşa ediyorum.',
    supporting: 'Bir alan seçin — yığın gösteriş değil, iş için.',
  },
} as const

export const experienceCopy = {
  en: {
    label: 'Experience',
    title: 'Professional practice.',
    areasLabel: 'Key areas of work',
  },
  tr: {
    label: 'Deneyim',
    title: 'Profesyonel pratik.',
    areasLabel: 'Çalışma alanları',
  },
} as const

/** Structured for easy addition of more roles later */
export const employment = [
  {
    id: 'appic-solutions',
    role: {
      en: 'Software Engineer',
      tr: 'Yazılım Mühendisi',
    },
    company: 'Appic Solutions',
    period: {
      en: '2023 — 2026',
      tr: '2023 — 2026',
    },
    summary: {
      en: 'Worked as a Software Engineer at Appic Solutions for more than 3 years, contributing to the development, maintenance, deployment, and release of production web and mobile applications. Covered the full software development lifecycle — from implementing features and integrating APIs to testing, deployment, and production releases.',
      tr: 'Appic Solutions’ta 3 yıldan fazla Yazılım Mühendisi olarak çalıştım; üretim web ve mobil uygulamalarının geliştirilmesi, bakımı, dağıtımı ve yayın süreçlerine katkıda bulundum. Özellik geliştirme ve API entegrasyonundan test, dağıtım ve üretim yayınlarına kadar yazılım geliştirme yaşam döngüsünün tamamını kapsadım.',
    },
    closing: {
      en: 'This role gave hands-on experience across frontend, mobile, backend, DevOps, deployment, and production release management — working on software beyond just the development stage.',
      tr: 'Bu rol; frontend, mobil, backend, DevOps, dağıtım ve üretim yayın yönetimi boyunca uygulamalı deneyim kazandırdı — yazılımı yalnızca geliştirme aşamasının ötesinde ele almak.',
    },
    highlights: {
      en: [
        'Developed and maintained web applications using React, Next.js, Angular, and PHP.',
        'Built and maintained cross-platform mobile applications using React Native.',
        'Developed backend services and REST APIs using Node.js, Express.js, and PHP.',
        'Worked with MongoDB and PostgreSQL for application data and backend systems.',
        'Integrated third-party APIs and services into web and mobile applications.',
        'Managed application builds, deployments, and production releases.',
        'Handled Google Play Store and Apple App Store publication and release processes.',
        'Worked with Git, Docker, AWS, and GitHub Actions for development and CI/CD workflows.',
        'Built workflow automations and integrations using n8n.',
        'Collaborated with developers and team members to deliver and maintain production software.',
        'Investigated and resolved bugs and production issues while improving existing applications.',
      ],
      tr: [
        'React, Next.js, Angular ve PHP ile web uygulamaları geliştirdim ve sürdürdüm.',
        'React Native ile çok platformlu mobil uygulamalar geliştirdim ve sürdürdüm.',
        'Node.js, Express.js ve PHP ile backend servisleri ve REST API’ler geliştirdim.',
        'Uygulama verisi ve backend sistemleri için MongoDB ve PostgreSQL kullandım.',
        'Web ve mobil uygulamalara üçüncü taraf API ve servisler entegre ettim.',
        'Uygulama derlemelerini, dağıtımlarını ve üretim yayınlarını yönettim.',
        'Google Play Store ve Apple App Store yayın ve sürüm süreçlerini yürüttüm.',
        'Geliştirme ve CI/CD için Git, Docker, AWS ve GitHub Actions kullandım.',
        'n8n ile iş akışı otomasyonları ve entegrasyonlar kurdum.',
        'Üretim yazılımını teslim etmek ve sürdürmek için ekiple çalıştım.',
        'Hataları ve üretim sorunlarını inceleyip çözerek mevcut uygulamaları iyileştirdim.',
      ],
    },
  },
] as const

export const mobileFlow = [
  { id: 'code', en: 'Code', tr: 'Kod' },
  { id: 'build', en: 'Build', tr: 'Derleme' },
  { id: 'test', en: 'Test', tr: 'Test' },
  { id: 'release', en: 'Release', tr: 'Yayın' },
  { id: 'stores', en: 'Play Store + App Store', tr: 'Play Store + App Store' },
] as const

export const mobileCopy = {
  en: {
    label: 'Mobile',
    title: 'From codebase to store listing.',
    body: 'I don’t stop at React Native screens — I take apps through build, test, release management, and production updates on Android and iOS.',
  },
  tr: {
    label: 'Mobil',
    title: 'Koddan mağaza listesine.',
    body: 'React Native ekranlarında durmuyorum — uygulamaları derleme, test, yayın yönetimi ve Android / iOS üretim güncellemelerinden geçiriyorum.',
  },
} as const

export const automationFlow = [
  { id: 'trigger', en: 'Trigger', tr: 'Tetikleyici' },
  { id: 'api', en: 'API', tr: 'API' },
  { id: 'process', en: 'Process', tr: 'İşlem' },
  { id: 'data', en: 'Data', tr: 'Veri' },
  { id: 'action', en: 'Action', tr: 'Aksiyon' },
] as const

export const automationCopy = {
  en: {
    label: 'Automation',
    title: 'Workflows that remove friction.',
    body: 'n8n, API integrations, and workflow automation — connecting systems so routine work runs without babysitting.',
  },
  tr: {
    label: 'Otomasyon',
    title: 'Sürtünmeyi azaltan iş akışları.',
    body: 'n8n, API entegrasyonları ve iş akışı otomasyonu — rutin işlerin sürekli takip gerektirmeden akması için sistemleri bağlamak.',
  },
} as const

export const aboutCopy = {
  en: {
    label: 'About',
    title: 'Production software, quietly.',
    body: 'Syed Rameez Haider is a software engineer based in Istanbul, Türkiye, with 3+ years of experience building real production software across web, mobile, and backend systems.',
  },
  tr: {
    label: 'Hakkında',
    title: 'Üretim yazılımı, sakin ve net.',
    body: 'Syed Rameez Haider, İstanbul, Türkiye merkezli bir yazılım mühendisidir; web, mobil ve backend sistemlerinde 3+ yıllık üretim yazılımı deneyimine sahiptir.',
  },
} as const

export const contactCopy = {
  en: {
    label: 'Contact',
    title: "Let's build\nsomething useful.",
    body: 'Tell me what you’re shipping — web, mobile, backend, or automation.',
    email: 'Email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
  tr: {
    label: 'İletişim',
    title: 'Birlikte\nfaydalı bir şey kuralım.',
    body: 'Ne yayınladığınızı yazın — web, mobil, backend veya otomasyon.',
    email: 'E-posta',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
} as const
