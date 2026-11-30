'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { heroCopy, profile } from '@/data/content'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { scrollToSection } from '@/lib/scrollToSection'

export function Hero() {
  const { locale } = useLanguage()
  const copy = heroCopy[locale]
  const rootRef = useRef<HTMLElement>(null)
  const ghostRef = useRef<HTMLParagraphElement>(null)
  const ghostParallaxRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    const root = rootRef.current
    if (!root) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nameLines = root.querySelectorAll<HTMLElement>('[data-hero-name]')
    const rest = root.querySelectorAll<HTMLElement>('[data-hero-rest]')

    const showAll = () => {
      nameLines.forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      rest.forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      if (lineRef.current) lineRef.current.style.transform = 'none'
      if (ghostRef.current) ghostRef.current.style.opacity = '1'
    }

    if (reduced) {
      showAll()
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: showAll,
      })

      tl.fromTo(
        nameLines,
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.11,
          clearProps: 'transform',
        },
      )

      if (lineRef.current) {
        tl.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.inOut',
            clearProps: 'transform',
          },
          '-=0.5',
        )
      }

      tl.fromTo(
        rest,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.05,
          clearProps: 'transform',
        },
        '-=0.4',
      )

      if (ghostRef.current) {
        gsap.fromTo(
          ghostRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1.4, ease: 'power2.out', delay: 0.15 },
        )
      }
    }, root)

    return () => {
      ctx.revert()
      showAll()
    }
  }, [locale, ready])

  useEffect(() => {
    if (!ready) return
    const root = rootRef.current
    const layer = ghostParallaxRef.current
    if (!root || !layer) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let raf = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const onMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      targetX = nx * 28
      targetY = ny * 16
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.06
      currentY += (targetY - currentY) * 0.06
      layer.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      raf = requestAnimationFrame(tick)
    }

    root.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(tick)

    return () => {
      root.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [ready, locale])

  const nameParts = profile.fullName.split(' ')
  const firstLine = nameParts[0] ?? profile.fullName
  const secondLine = nameParts.slice(1).join(' ')

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex flex-col justify-start overflow-hidden pb-14 pt-[5.5rem] md:min-h-[100dvh] md:justify-center md:pb-12 md:pt-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_70%_20%,rgba(240,240,236,0.06),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_10%_90%,rgba(240,240,236,0.03),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,var(--color-bg)_100%)]" />
        <div
          ref={ghostParallaxRef}
          className="absolute -right-[12%] top-[42%] will-change-transform md:-right-[2%] md:top-[12%]"
        >
          <p
            ref={ghostRef}
            className="select-none font-[family-name:var(--font-display)] text-[clamp(4.25rem,18vw,15rem)] font-bold leading-none tracking-[-0.06em] text-[rgba(240,240,236,0.03)] md:text-[rgba(240,240,236,0.045)]"
          >
            ISTANBUL
          </p>
        </div>
      </div>

      <div className="relative z-[1] mx-auto w-full max-w-7xl px-[var(--spacing-gutter)]">
        <p
          data-hero-rest
          className="font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.18em] text-[var(--color-muted)]"
        >
          {copy.role}
          <span className="mx-2 text-[var(--color-faint)]">·</span>
          {copy.available}
        </p>

        <h1 className="display mt-4 max-w-[14ch] text-[clamp(2.85rem,11vw,7.25rem)] text-[var(--color-fg)] md:mt-8">
          <span data-hero-name className="block">
            {firstLine}
          </span>
          {secondLine ? (
            <span data-hero-name className="block">
              {secondLine}
            </span>
          ) : null}
        </h1>

        <div
          ref={lineRef}
          className="my-5 h-px w-20 origin-left bg-[var(--color-fg)]/30 md:my-8 md:w-28"
          aria-hidden="true"
        />

        <p
          data-hero-rest
          className="max-w-xl font-[family-name:var(--font-display)] text-[clamp(1.15rem,2.4vw,1.65rem)] font-semibold leading-snug tracking-tight text-[var(--color-fg)]"
        >
          {copy.headline}
        </p>

        <p
          data-hero-rest
          className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-muted)] md:text-[0.95rem]"
        >
          {copy.supporting}
        </p>

        <div
          data-hero-rest
          className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 md:mt-10"
        >
          <button
            type="button"
            onClick={() => scrollToSection('work')}
            className="inline-flex min-h-12 items-center justify-center bg-[var(--color-accent)] px-7 text-sm font-medium text-[var(--color-bg)] transition hover:bg-[var(--color-fg)]"
          >
            {copy.ctaPrimary}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[var(--color-muted)] transition hover:text-[var(--color-fg)]"
          >
            {copy.ctaSecondary} →
          </button>
        </div>
      </div>

      <div
        data-hero-rest
        className="relative z-[1] mx-auto mt-10 hidden w-full max-w-7xl items-center gap-4 px-[var(--spacing-gutter)] md:mt-12 md:flex lg:mt-14"
      >
        <div className="h-px flex-1 bg-[var(--color-line)]" aria-hidden="true" />
        <p className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.2em] text-[var(--color-faint)]">
          {copy.scroll}
        </p>
      </div>
    </section>
  )
}
