import { projects } from '../data/content'
import { Reveal } from '../hooks/useReveal'
import { useIsDesktop } from '../hooks/useIsDesktop'

function ProjectMeta({ project, i }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-xs text-[var(--color-signal)]">
        {String(i + 1).padStart(2, '0')}
      </span>
      <span className="font-mono text-xs text-[var(--color-ink-soft)]">
        {project.year}
      </span>
      {project.status === 'coming' && (
        <span className="font-mono text-[0.65rem] uppercase tracking-wider text-[var(--color-ember)]">
          Soon
        </span>
      )}
    </div>
  )
}

export default function Work() {
  const isDesktop = useIsDesktop()

  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
      <Reveal className="mb-10 max-w-xl md:mb-16">
        <p className="section-label mb-3">Selected work</p>
        <h2 className="font-display text-[clamp(1.85rem,6vw,3.1rem)] font-bold tracking-tight leading-[1.1]">
          Case studies loading…
        </h2>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--color-ink-soft)] md:text-base">
          Project slots are ready. Send titles, stacks, links, and outcomes —
          we’ll turn them into pieces people stop scrolling for.
        </p>
      </Reveal>

      {!isDesktop ? (
        <div className="h-rail">
          {projects.map((project, i) => (
            <article key={project.id} className="work-mobile-card">
              <ProjectMeta project={project} i={i} />
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                {project.blurb}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[0.7rem] text-[var(--color-ink-soft)]"
                  >
                    ⌁ {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div>
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 70}>
              <article
                className="work-item group pl-4"
                data-ready={project.status === 'live' ? 'true' : 'false'}
              >
                <div className="flex gap-10">
                  <div className="w-40 shrink-0 pt-1">
                    <div className="flex gap-5">
                      <span className="font-mono text-xs text-[var(--color-signal)]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-xs text-[var(--color-ink-soft)]">
                        {project.year}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-3xl font-semibold tracking-tight transition-colors group-hover:text-[var(--color-signal)]">
                        {project.title}
                      </h3>
                      {project.status === 'coming' && (
                        <span className="font-mono text-[0.65rem] uppercase tracking-wider text-[var(--color-ember)]">
                          Soon
                        </span>
                      )}
                    </div>
                    <p className="mt-3 max-w-xl leading-relaxed text-[var(--color-ink-soft)]">
                      {project.blurb}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[0.7rem] text-[var(--color-ink-soft)]"
                        >
                          ⌁ {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
