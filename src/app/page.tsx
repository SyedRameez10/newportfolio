import { Navigation } from '@/components/navigation/Navigation'
import { Hero } from '@/components/hero/Hero'
import { Introduction } from '@/components/intro/Introduction'
import { SelectedWork } from '@/components/projects/SelectedWork'
import { Capabilities } from '@/components/capabilities/Capabilities'
import { Experience } from '@/components/experience/Experience'
import { MobileLifecycle } from '@/components/mobile/MobileLifecycle'
import { Automation } from '@/components/automation/Automation'
import { About } from '@/components/about/About'
import { Contact } from '@/components/contact/Contact'

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Introduction />
        <SelectedWork />
        <Capabilities />
        <Experience />
        <MobileLifecycle />
        <Automation />
        <About />
        <Contact />
      </main>
    </>
  )
}
