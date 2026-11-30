import type { Metadata } from 'next'
import { AppProviders } from '@/components/providers/AppProviders'
import { HomeView } from '@/components/home/HomeView'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildMetadata } from '@/lib/buildMetadata'

export const metadata: Metadata = buildMetadata('tr')

export default function TurkishHomePage() {
  return (
    <AppProviders locale="tr">
      <JsonLd locale="tr" />
      <HomeView />
    </AppProviders>
  )
}
