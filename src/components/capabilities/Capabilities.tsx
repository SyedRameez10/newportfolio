'use client'

import { useState } from 'react'
import { capabilities, capabilitiesCopy } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { useSectionReveal } from '@/lib/useSectionReveal'

export function Capabilities() {
  const { locale } = useLanguage()
  const copy = capabilitiesCopy[locale]
  const ref = useSectionReveal<HTMLElement>()
  const [active, setActive] = useState<(typeof capabilities)[number]['id']>(
    capabilities[0].id,
  )
  const current = capabilities.find((c) => c.id === active) ?? capabilities[0]

  return (
    <section
      id="capabilities"
      ref={ref}
      className="border-t border-[var(--color-line)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-7xl px-[var(--spacing-gutter)]">
        <div data-reveal className="mb-12 max-w-xl md:mb-16">
          <p className="section-label mb-4">{copy.label}</p>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">{copy.title}</h2>
          <p className="mt-4 text-sm text-[var(--color-muted)] md:text-base">
            {copy.supporting}
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16">
          <div data-reveal className="flex flex-col">
            {capabilities.map((group) => {
              const isActive = group.id === active
              return (
                <button
                  key={group.id}
                  type="button"
                  onMouseEnter={() => setActive(group.id)}
                  onFocus={() => setActive(group.id)}
                  onClick={() => setActive(group.id)}
                  className={`border-t border-[var(--color-line)] py-4 text-left transition-colors last:border-b ${
                    isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
                  }`}
                >
                  <span
                    className={`font-[family-name:var(--font-display)] text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold tracking-tight transition-transform ${
                      isActive ? 'translate-x-2' : ''
                    } inline-block`}
                  >
                    {group.label[locale]}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            data-reveal
            className="relative min-h-[240px] border border-[var(--color-line)] bg-[var(--color-bg-elevated)] p-6 md:min-h-[320px] md:p-10"
            data-cursor="hover"
          >
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[var(--color-faint)]">
              {current.label[locale]}
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {current.items.map((item) => (
                <li
                  key={item}
                  className="border border-[var(--color-line)] bg-[var(--color-bg)] px-4 py-2 font-[family-name:var(--font-mono)] text-sm text-[var(--color-fg)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                background:
                  'radial-gradient(circle at 80% 20%, rgba(200,245,71,0.25), transparent 45%)',
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
