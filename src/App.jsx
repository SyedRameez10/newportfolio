import Nav from './components/Nav'
import Hero from './components/Hero'
import Craft from './components/Craft'
import Stack from './components/Stack'
import Work from './components/Work'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/CursorGlow'
import MobileDock from './components/MobileDock'

export default function App() {
  return (
    <>
      <div className="site-bg" aria-hidden="true" />
      <div className="grid-veil" aria-hidden="true" />
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <Craft />
        <Stack />
        <Work />
        <Contact />
      </main>
      <Footer />
      <MobileDock />
    </>
  )
}
