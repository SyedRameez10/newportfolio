'use client'

import { automationCopy, automationFlow } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { useSectionReveal } from '@/lib/useSectionReveal'

export function Automation() {
  const { locale } = useLanguage()
  const copy = automationCopy[locale]
  const ref = useSectionReveal<HTMLElement>()

  return (
    <section
      id="automation"
      ref={ref}
      className="border-t border-[var(--color-line)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-7xl px-[var(--spacing-gutter)]">
        <div data-reveal className="mb-12 max-w-2xl md:mb-14">
          <p className="section-label mb-4">{copy.label}</p>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">{copy.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
            {copy.body}
          </p>
        </div>

        <div
          data-reveal
          className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0"
          aria-label="Automation workflow"
        >
          {automationFlow.map((node, i) => (
            <div key={node.id} className="flex flex-1 items-stretch md:items-center">
              <div className="flex min-h-[5.5rem] flex-1 flex-col justify-center border border-[var(--color-line)] bg-[var(--color-bg-elevated)] px-4 py-4 transition hover:border-[var(--color-accent)]">
                <span className="font-[family-name:var(--font-mono)] text-[0.62rem] text-[var(--color-faint)]">
                  n8n · {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold tracking-tight md:text-lg">
                  {node[locale]}
                </span>
              </div>
              {i < automationFlow.length - 1 && (
                <div
                  className="flex w-8 shrink-0 items-center justify-center text-[var(--color-accent)] md:w-10"
                  aria-hidden="true"
                >
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
