import type { Metadata } from 'next'
import { AppProviders } from '@/components/providers/AppProviders'
import { HomeView } from '@/components/home/HomeView'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildMetadata } from '@/lib/buildMetadata'

export const metadata: Metadata = buildMetadata('en')

export default function HomePage() {
  return (
    <AppProviders locale="en">
      <JsonLd locale="en" />
      <HomeView />
    </AppProviders>
  )
}
