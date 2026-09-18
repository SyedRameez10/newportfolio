'use client'

import { aboutCopy, profile } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { useSectionReveal } from '@/lib/useSectionReveal'

export function About() {
  const { locale } = useLanguage()
  const copy = aboutCopy[locale]
  const ref = useSectionReveal<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className="border-t border-[var(--color-line)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-[var(--spacing-gutter)] md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div data-reveal>
          <p className="section-label mb-4">{copy.label}</p>
          <h2 className="display text-[clamp(2rem,5vw,3.25rem)]">{copy.title}</h2>
        </div>
        <div data-reveal>
          <p className="text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
            {copy.body}
          </p>
          <dl className="mt-10 grid gap-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[var(--color-faint)] sm:grid-cols-2">
            <div>
              <dt className="text-[var(--color-accent)]">Name</dt>
              <dd className="mt-1 normal-case tracking-normal text-[var(--color-fg)]">
                {profile.fullName}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--color-accent)]">Role</dt>
              <dd className="mt-1 normal-case tracking-normal text-[var(--color-fg)]">
                {profile.role[locale]}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--color-accent)]">Based</dt>
              <dd className="mt-1 normal-case tracking-normal text-[var(--color-fg)]">
                {profile.location[locale]}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--color-accent)]">Experience</dt>
              <dd className="mt-1 normal-case tracking-normal text-[var(--color-fg)]">
                {profile.experienceYears} years
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
