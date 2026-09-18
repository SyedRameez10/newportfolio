import type { Metadata } from 'next'
import { Syne, Sora, JetBrains_Mono } from 'next/font/google'
import { AppProviders } from '@/components/providers/AppProviders'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Syed Rameez Haider — Software Engineer',
  description:
    'Software engineer based in Istanbul, Türkiye. Building web, mobile, and backend systems with 3+ years of experience.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.svg', type: 'image/svg+xml' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${sora.variable} ${jetbrains.variable}`}
    >
      <body>
        <AppProviders>
          <div className="noise-veil" aria-hidden="true" />
          <div className="site-shell">{children}</div>
        </AppProviders>
      </body>
    </html>
  )
}
