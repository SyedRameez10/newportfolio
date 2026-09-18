'use client'

import { employment, experienceCopy } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { useSectionReveal } from '@/lib/useSectionReveal'

export function Experience() {
  const { locale } = useLanguage()
  const copy = experienceCopy[locale]
  const ref = useSectionReveal<HTMLElement>()

  return (
    <section
      id="experience"
      ref={ref}
      className="border-t border-[var(--color-line)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-7xl px-[var(--spacing-gutter)]">
        <p data-reveal className="section-label mb-4">
          {copy.label}
        </p>
        <h2 data-reveal className="display mb-12 max-w-xl text-[clamp(2rem,5vw,3.5rem)]">
          {copy.title}
        </h2>

        <div className="space-y-16">
          {employment.map((job) => (
            <article
              key={job.id}
              data-reveal
              className="relative grid gap-8 border-l border-[var(--color-accent)] pl-6 md:grid-cols-[14rem_1fr] md:gap-12 md:pl-10"
            >
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  {job.period[locale]}
                </p>
                <p className="mt-3 text-sm text-[var(--color-muted)]">{job.company}</p>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight md:text-3xl">
                  {job.role[locale]}
                </h3>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[var(--color-faint)]">
                  {job.company}
                </p>

                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                  {job.summary[locale]}
                </p>

                <p className="mt-8 font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  {copy.areasLabel}
                </p>

                <ul className="mt-4 max-w-2xl space-y-3">
                  {job.highlights[locale].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-[var(--color-muted)] md:text-[0.95rem]"
                    >
                      <span
                        className="mt-2 size-1 shrink-0 rounded-full bg-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[var(--color-fg)] md:text-base">
                  {job.closing[locale]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
