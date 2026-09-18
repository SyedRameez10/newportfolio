import { useEffect, useState } from 'react'
import { profile } from '../data/content'

/** Compact action dock — appears after leaving the hero on mobile */
export default function MobileDock() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top')
      const contact = document.getElementById('contact')
      if (!hero) return

      const pastHero = window.scrollY > hero.offsetHeight * 0.55
      const nearContact =
        contact &&
        contact.getBoundingClientRect().top < window.innerHeight * 0.75

      setVisible(pastHero && !nearContact)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`mobile-dock ${visible ? 'is-visible' : ''}`}
      aria-hidden={!visible}
    >
      <a href={`mailto:${profile.email}`} className="dock-primary">
        Email
      </a>
      <a href="#work" className="dock-ghost">
        Work
      </a>
    </div>
  )
}
