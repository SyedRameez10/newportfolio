import { craft } from '../data/content'
import { Reveal } from '../hooks/useReveal'
import { useIsDesktop } from '../hooks/useIsDesktop'

export default function Craft() {
  const isDesktop = useIsDesktop()

  return (
    <section id="craft" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
      <Reveal className="mb-10 max-w-xl md:mb-16">
        <p className="section-label mb-3">Craft</p>
        <h2 className="font-display text-[clamp(1.85rem,6vw,3.1rem)] font-bold tracking-tight leading-[1.1]">
          Three lanes. One shipping mindset.
        </h2>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--color-ink-soft)] md:text-base">
          I move between web, mobile, and automation without dropping the thread —
          products that connect, apps that feel native, workflows that remove friction.
        </p>
      </Reveal>

      {!isDesktop ? (
        <div className="h-rail">
          {craft.map((item, i) => (
            <article key={item.id} className="craft-mobile-panel !block">
              <span className="font-mono text-xs text-[var(--color-signal)]">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                {item.body}
              </p>
              <p className="mt-5 font-mono text-[0.65rem] uppercase tracking-wider text-[var(--color-ink-soft)]/70">
                Swipe →
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div>
          {craft.map((item, i) => (
            <Reveal key={item.id} delay={i * 80}>
              <article className="craft-row">
                <span className="font-mono text-xs text-[var(--color-signal)]">
                  0{i + 1}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[var(--color-ink-soft)] leading-relaxed">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
