'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { nav, profile } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { scrollToSection } from '@/lib/scrollToSection'

export function Navigation() {
  const { locale, setLocale } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const links = nav[locale]

  const goTo = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 ${
          scrolled || open
            ? 'border-b border-[var(--color-line)] bg-[color-mix(in_oklab,var(--color-bg)_82%,transparent)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-[var(--spacing-gutter)] py-4 md:py-5">
          <button
            type="button"
            className="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight md:text-base"
            onClick={() => goTo('top')}
          >
            {profile.shortName}
            <span className="text-[var(--color-muted)]">.</span>
          </button>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {links.map((link) => (
              <button
                type="button"
                key={link.id}
                className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-muted)] transition-colors hover:text-[var(--color-fg)]"
                onClick={() => goTo(link.id)}
              >
                {link.label}
              </button>
            ))}
            <LocaleToggle locale={locale} setLocale={setLocale} />
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <LocaleToggle locale={locale} setLocale={setLocale} />
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 top-0 block h-px w-5 bg-[var(--color-fg)] transition ${
                    open ? 'translate-y-[7px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] block h-px w-5 bg-[var(--color-fg)] transition ${
                    open ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] block h-px w-5 bg-[var(--color-fg)] transition ${
                    open ? '-translate-y-[7px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {mounted &&
        open &&
        createPortal(
          <div
            className="fixed inset-0 z-40 flex flex-col bg-[var(--color-bg)] px-[var(--spacing-gutter)] pb-10 pt-24 md:hidden"
            role="dialog"
            aria-modal="true"
          >
            <nav className="flex flex-1 flex-col justify-center gap-2">
              {links.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  className="display text-left text-[clamp(2.5rem,12vw,3.75rem)]"
                  onClick={() => goTo(link.id)}
                >
                  {link.label}
                </button>
              ))}
            </nav>
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-wider text-[var(--color-muted)]">
              {profile.role[locale]} · {profile.location[locale]}
            </p>
          </div>,
          document.body,
        )}
    </>
  )
}

function LocaleToggle({
  locale,
  setLocale,
}: {
  locale: 'en' | 'tr'
  setLocale: (l: 'en' | 'tr') => void
}) {
  return (
    <div
      className="flex items-center gap-1 font-[family-name:var(--font-mono)] text-[0.65rem] tracking-[0.12em]"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        className={locale === 'en' ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'}
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
      >
        EN
      </button>
      <span className="text-[var(--color-faint)]" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        className={locale === 'tr' ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'}
        onClick={() => setLocale('tr')}
        aria-pressed={locale === 'tr'}
      >
        TR
      </button>
    </div>
  )
}
