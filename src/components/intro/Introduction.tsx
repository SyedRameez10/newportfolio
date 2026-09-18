'use client'

import { introCopy } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { useSectionReveal } from '@/lib/useSectionReveal'

export function Introduction() {
  const { locale } = useLanguage()
  const copy = introCopy[locale]
  const ref = useSectionReveal<HTMLElement>()

  return (
    <section
      id="intro"
      ref={ref}
      className="border-t border-[var(--color-line)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-7xl px-[var(--spacing-gutter)]">
        <p data-reveal className="section-label mb-8">
          {copy.label}
        </p>
        <div className="max-w-4xl space-y-2 md:space-y-3">
          {copy.lines.map((line) => (
            <p
              key={line}
              data-reveal
              className="display text-[clamp(1.6rem,4.5vw,3.25rem)] text-[var(--color-fg)]"
            >
              {line}
            </p>
          ))}
        </div>
        <p
          data-reveal
          className="mt-10 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]"
        >
          {copy.meta}
        </p>
      </div>
    </section>
  )
}
