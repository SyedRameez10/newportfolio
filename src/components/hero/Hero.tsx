'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { heroCopy, profile } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { HeroStage } from '@/components/hero/HeroStage'

export function Hero() {
  const { locale } = useLanguage()
  const copy = heroCopy[locale]
  const rootRef = useRef<HTMLElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.fromTo(
          '[data-hero-animate]',
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.15,
          },
        )

        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: 'power3.inOut', delay: 0.45 },
        )
      }
    }, root)

    return () => ctx.revert()
  }, [locale])

  useEffect(() => {
    const root = rootRef.current
    const glow = glowRef.current
    if (!root || !glow) return

    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const onMove = (e: MouseEvent) => {
      const rect = root.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      gsap.to(glow, {
        x: x * 60,
        y: y * 40,
        duration: 0.8,
        ease: 'power2.out',
      })
    }

    root.addEventListener('mousemove', onMove)
    return () => root.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden pb-12 pt-28 md:pb-20 md:pt-32"
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute -right-10 top-20 h-[48vw] w-[48vw] max-h-[520px] max-w-[520px] rounded-full bg-[radial-gradient(circle,rgba(200,245,71,0.18),transparent_65%)] md:right-[4%] md:top-[12%]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-[var(--spacing-gutter)] md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-12 lg:gap-16">
        <div>
          <div
            data-hero-animate
            className="mb-6 flex flex-wrap items-center gap-3 md:mb-8"
          >
            <span className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[var(--color-bg-elevated)] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.14em] text-[var(--color-muted)]">
              <span
                className="size-1.5 rounded-full bg-[var(--color-accent)]"
                aria-hidden="true"
              />
              {copy.available}
            </span>
            <span className="section-label !normal-case !tracking-[0.1em]">
              {copy.location}
            </span>
          </div>

          <p
            data-hero-animate
            className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--color-muted)] md:text-sm"
          >
            {copy.role}
          </p>

          <h1
            data-hero-animate
            className="display max-w-[12ch] text-[clamp(2.6rem,8.5vw,5.75rem)] text-[var(--color-fg)]"
          >
            {profile.fullName}
          </h1>

          <div
            ref={lineRef}
            className="my-6 h-px w-full origin-left bg-[var(--color-line)] md:my-8 md:max-w-lg"
            aria-hidden="true"
          />

          <p
            data-hero-animate
            className="max-w-xl font-[family-name:var(--font-display)] text-[clamp(1.1rem,2.4vw,1.55rem)] font-semibold leading-snug tracking-tight text-[var(--color-fg)]"
          >
            {copy.headline}
          </p>

          <p
            data-hero-animate
            className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-muted)] md:text-base"
          >
            {copy.supporting}
          </p>

          <div
            data-hero-animate
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#work"
              className="inline-flex min-h-12 items-center justify-center bg-[var(--color-fg)] px-6 text-sm font-medium text-[var(--color-bg)] transition hover:bg-[var(--color-accent)]"
            >
              {copy.ctaPrimary}
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center border border-[var(--color-line)] px-6 text-sm font-medium text-[var(--color-fg)] transition hover:border-[var(--color-fg)]"
            >
              {copy.ctaSecondary}
            </a>
          </div>
        </div>

        <div data-hero-animate>
          <HeroStage />
        </div>
      </div>
    </section>
  )
}
