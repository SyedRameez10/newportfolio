import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { navLinks, profile } from '../data/content'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header
        className={`nav-shell fixed inset-x-0 top-0 z-50 ${
          scrolled && !open ? 'is-solid' : ''
        } ${open ? '!border-transparent bg-transparent' : ''}`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8 md:py-4">
          <a
            href="#top"
            className={`font-display text-lg font-bold tracking-tight transition-colors ${
              open ? 'text-[#f3f6fa]' : ''
            }`}
            onClick={() => setOpen(false)}
          >
            {profile.name}
            <span className="text-[var(--color-signal-bright)]">.</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary !min-h-0 !px-4 !py-2 text-sm">
              Let’s talk
            </a>
          </nav>

          <button
            type="button"
            className="relative z-[60] flex h-11 w-11 items-center justify-center md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close' : 'Menu'}</span>
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-5 transition-all duration-300 ${
                  open
                    ? 'translate-y-[7px] rotate-45 bg-[#f3f6fa]'
                    : 'bg-[var(--color-ink)]'
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] block h-0.5 w-5 transition-all duration-300 ${
                  open ? 'opacity-0 bg-[#f3f6fa]' : 'bg-[var(--color-ink)]'
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] block h-0.5 w-5 transition-all duration-300 ${
                  open
                    ? '-translate-y-[7px] -rotate-45 bg-[#f3f6fa]'
                    : 'bg-[var(--color-ink)]'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {open &&
        createPortal(
          <div className="menu-overlay md:hidden" role="dialog" aria-modal="true">
            <nav className="flex flex-1 flex-col justify-center gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-display text-[clamp(2.4rem,11vw,3.5rem)] font-bold tracking-tight leading-none"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-[3px] bg-[#f3f6fa] px-5 py-3.5 text-sm font-medium text-[#07111f]"
                onClick={() => setOpen(false)}
              >
                Let’s talk
                <span aria-hidden="true">→</span>
              </a>
            </nav>
            <p className="font-mono text-xs tracking-wider text-[#b7c9dc]">
              {profile.location} · {profile.role}
            </p>
          </div>,
          document.body,
        )}
    </>
  )
}
