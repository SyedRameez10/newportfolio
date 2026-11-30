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
        <p data-reveal className="section-label mb-10">
          {copy.label}
        </p>

        <div className="max-w-3xl">
          <p
            data-reveal
            className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.15] tracking-tight text-[var(--color-fg)]"
          >
            {copy.lines[0]}
          </p>
          <p
            data-reveal
            className="mt-6 text-[clamp(1.05rem,2vw,1.25rem)] leading-relaxed text-[var(--color-muted)]"
          >
            {copy.lines[1]}
          </p>
        </div>

        <p
          data-reveal
          className="mt-12 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--color-faint)]"
        >
          {copy.meta}
        </p>
      </div>
    </section>
  )
}
