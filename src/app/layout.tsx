import type { Metadata } from 'next'
import { Syne, Sora, JetBrains_Mono } from 'next/font/google'
import { getSiteUrl } from '@/lib/site'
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
  metadataBase: new URL(getSiteUrl()),
  verification: {
    google: 'ZEa6-6ncjvvF8aHzPanY5orlAxrP37j-Gq0xyrzrl5U',
  },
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
      suppressHydrationWarning
      className={`${syne.variable} ${sora.variable} ${jetbrains.variable}`}
    >
      <body>
        <div className="noise-veil" aria-hidden="true" />
        <div className="site-shell">{children}</div>
      </body>
    </html>
  )
}
