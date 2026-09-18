'use client'

import { contactCopy, profile } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { useSectionReveal } from '@/lib/useSectionReveal'

export function Contact() {
  const { locale } = useLanguage()
  const copy = contactCopy[locale]
  const ref = useSectionReveal<HTMLElement>()

  return (
    <section
      id="contact"
      ref={ref}
      className="border-t border-[var(--color-line)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-7xl px-[var(--spacing-gutter)]">
        <p data-reveal className="section-label mb-6">
          {copy.label}
        </p>
        <h2
          data-reveal
          className="display whitespace-pre-line text-[clamp(2.5rem,8vw,5.5rem)]"
        >
          {copy.title}
        </h2>
        <p
          data-reveal
          className="mt-6 max-w-md text-sm text-[var(--color-muted)] md:text-base"
        >
          {copy.body}
        </p>

        <div data-reveal className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-12 items-center justify-center bg-[var(--color-fg)] px-6 text-sm font-medium text-[var(--color-bg)] transition hover:bg-[var(--color-accent)]"
          >
            {copy.email} → {profile.email}
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center border border-[var(--color-line)] px-6 text-sm font-medium transition hover:border-[var(--color-fg)]"
          >
            {copy.github}
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center border border-[var(--color-line)] px-6 text-sm font-medium transition hover:border-[var(--color-fg)]"
          >
            {copy.linkedin}
          </a>
        </div>
      </div>

      <footer className="mx-auto mt-20 max-w-7xl border-t border-[var(--color-line)] px-[var(--spacing-gutter)] pt-8">
        <p className="font-[family-name:var(--font-mono)] text-xs tracking-wide text-[var(--color-faint)]">
          © {new Date().getFullYear()} {profile.fullName} · {profile.location[locale]}
        </p>
      </footer>
    </section>
  )
}
