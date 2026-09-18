'use client'

import { useEffect, useRef, useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects, workCopy } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import mkvImg from '@/assets/mkv.png'
import fitnessImg from '@/assets/fitness.png'
import n8nImg from '@/assets/n8n.png'

gsap.registerPlugin(ScrollTrigger)

const IMAGES: Record<(typeof projects)[number]['image'], StaticImageData> = {
  mkv: mkvImg,
  fitness: fitnessImg,
  n8n: n8nImg,
}

export function SelectedWork() {
  const { locale } = useLanguage()
  const copy = workCopy[locale]
  const rootRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const panels = gsap.utils.toArray<HTMLElement>('[data-work-panel]', root)
    if (reduced || panels.length === 0) return

    const ctx = gsap.context(() => {
      panels.forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top 70%',
          end: 'bottom 40%',
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
        })
      })
    }, root)

    return () => ctx.revert()
  }, [locale])

  return (
    <section
      id="work"
      ref={rootRef}
      className="border-t border-[var(--color-line)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto mb-12 max-w-7xl px-[var(--spacing-gutter)]">
        <p className="section-label mb-4">{copy.label}</p>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="display max-w-xl text-[clamp(2rem,5vw,3.5rem)]">
            {copy.title}
          </h2>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {copy.hint}
            </p>
            <ol className="flex gap-3 font-[family-name:var(--font-mono)] text-xs tracking-[0.12em] text-[var(--color-faint)]">
              {projects.map((p, i) => (
                <li
                  key={p.id}
                  className={i === active ? 'text-[var(--color-accent)]' : ''}
                >
                  {p.index}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-[var(--spacing-gutter)] md:gap-10">
        {projects.map((project, i) => {
          const flip = i % 2 === 1

          return (
            <article
              key={project.id}
              data-work-panel
              className="group overflow-hidden border border-[var(--color-line)] bg-[var(--color-bg-elevated)] transition-[border-color,box-shadow] duration-300 hover:border-[rgba(200,245,71,0.35)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
            >
              <div className="grid min-w-0 md:grid-cols-2">
                {/* Media */}
                <div
                  className={`relative min-h-[240px] min-w-0 overflow-hidden bg-[#090909] md:min-h-[340px] ${
                    flip ? 'md:order-2' : ''
                  }`}
                >
                  <Image
                    src={IMAGES[project.image]}
                    alt={project.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    placeholder="blur"
                    priority={i === 0}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/65 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute left-4 top-4 z-[1] border border-[var(--color-line)] bg-[rgba(5,5,5,0.75)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.14em] text-[var(--color-accent)] backdrop-blur-sm">
                    {project.index} · {project.category[locale]}
                  </div>
                </div>

                {/* Copy */}
                <div
                  className={`flex min-w-0 flex-col justify-center px-5 py-7 sm:px-7 md:px-9 md:py-10 ${
                    flip ? 'md:order-1' : ''
                  }`}
                >
                  <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.16em] text-[var(--color-faint)]">
                    Project {project.index}
                  </p>

                  <h3 className="mt-3 max-w-md font-[family-name:var(--font-display)] text-[clamp(1.5rem,3vw,2.1rem)] font-bold leading-[1.2] tracking-tight text-[var(--color-fg)]">
                    {project.title[locale]}
                  </h3>

                  <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-[var(--color-muted)]">
                    {project.summary[locale]}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="border border-[var(--color-line)] bg-[var(--color-bg)] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.65rem] text-[var(--color-muted)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 bg-[var(--color-accent)] px-5 font-[family-name:var(--font-mono)] text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[var(--color-bg)] transition hover:bg-[var(--color-fg)]"
                      >
                        {copy.visit}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.14em] text-[var(--color-faint)]">
                        {locale === 'tr'
                          ? 'Özel / istemci projesi'
                          : 'Private / client build'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
