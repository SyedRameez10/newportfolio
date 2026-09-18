'use client'

import { mobileCopy, mobileFlow } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { useSectionReveal } from '@/lib/useSectionReveal'

export function MobileLifecycle() {
  const { locale } = useLanguage()
  const copy = mobileCopy[locale]
  const ref = useSectionReveal<HTMLElement>()

  return (
    <section
      id="mobile"
      ref={ref}
      className="border-t border-[var(--color-line)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-7xl px-[var(--spacing-gutter)]">
        <div data-reveal className="mb-12 max-w-2xl md:mb-16">
          <p className="section-label mb-4">{copy.label}</p>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">{copy.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
            {copy.body}
          </p>
        </div>

        <ol
          data-reveal
          className="grid gap-0 md:grid-cols-5"
          aria-label="Mobile release lifecycle"
        >
          {mobileFlow.map((step, i) => (
            <li
              key={step.id}
              className="relative border border-[var(--color-line)] bg-[var(--color-bg-elevated)] p-5 md:-ml-px md:first:ml-0"
            >
              <span className="font-[family-name:var(--font-mono)] text-[0.62rem] text-[var(--color-accent)]">
                0{i + 1}
              </span>
              <p className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight md:text-xl">
                {step[locale]}
              </p>
              {i < mobileFlow.length - 1 && (
                <span
                  className="mt-4 block font-[family-name:var(--font-mono)] text-xs text-[var(--color-faint)] md:absolute md:right-3 md:top-5 md:mt-0"
                  aria-hidden="true"
                >
                  ↓
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
