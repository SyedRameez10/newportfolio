import { stack } from '../data/content'
import { Reveal } from '../hooks/useReveal'

const GROUPS = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'automation', label: 'Automation' },
  { key: 'tools', label: 'Tooling' },
]

const MARQUEE = [
  'React',
  'Node.js',
  'MongoDB',
  'Express',
  'React Native',
  'n8n',
  'TypeScript',
  'Expo',
  'PostgreSQL',
  'Docker',
]

export default function Stack() {
  const loop = [...MARQUEE, ...MARQUEE]

  return (
    <section id="stack" className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 bg-[color-mix(in_oklab,var(--color-mist)_50%,transparent)]" />

      <div className="relative">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-lg">
              <p className="section-label mb-3">Stack</p>
              <h2 className="font-display text-[clamp(1.85rem,6vw,3.1rem)] font-bold tracking-tight leading-[1.1]">
                Tools I reach for when it has to work.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--color-ink-soft)]">
              A working set across web, mobile, and automation — ready to evolve
              with the work.
            </p>
          </Reveal>
        </div>

        <div className="marquee mb-10 md:mb-14" aria-hidden="true">
          <div className="marquee-track">
            {loop.map((item, i) => (
              <span key={`${item}-${i}`} className="marquee-item">
                <span>◆</span>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="space-y-8 md:space-y-10">
            {GROUPS.map((group, i) => (
              <Reveal key={group.key} delay={i * 60}>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-ink-soft)]">
                  {group.label}
                </h3>
                <div className="-ml-1">
                  {stack[group.key].map((item) => (
                    <span key={item} className="stack-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
