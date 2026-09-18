import { useCallback, useState } from 'react'
import { profile } from '../data/content'
import SystemMap from './SystemMap'

export default function Hero() {
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.45 })

  const onMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPointer({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    })
  }, [])

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      onMouseMove={onMove}
    >
      {/* Desktop full-bleed map */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute inset-y-0 right-[-2%] w-[62%]">
          <SystemMap pointer={pointer} />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, var(--color-paper) 0%, var(--color-paper) 34%, color-mix(in oklab, var(--color-paper) 65%, transparent) 48%, transparent 68%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-[100dvh] max-w-6xl flex-col px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-[calc(4.75rem+env(safe-area-inset-top))] md:justify-center md:px-8 md:pb-16 md:pt-28">
        <div className="anim-rise flex flex-wrap items-center gap-2.5 md:gap-3">
          <span className="status-pill">
            <span className="dot" aria-hidden="true" />
            Open to work
          </span>
          <span className="section-label !normal-case !tracking-[0.08em]">
            {profile.location} · {profile.experience}
          </span>
        </div>

        <h1 className="brand-mark anim-rise-blur anim-d1 mt-5 text-[clamp(4rem,19vw,5.5rem)] text-[var(--color-ink)] md:mt-7 md:max-w-[10ch] md:text-[clamp(4.75rem,9.5vw,7.75rem)]">
          {profile.name}
        </h1>

        <p className="anim-rise anim-d2 mt-4 max-w-[20rem] font-display text-[1.15rem] font-semibold leading-snug tracking-tight text-[var(--color-ink-soft)] md:mt-6 md:max-w-md md:text-2xl">
          {profile.headline}
        </p>

        <p className="anim-rise anim-d3 mt-3 max-w-[19.5rem] text-[0.92rem] leading-relaxed text-[var(--color-ink-soft)] md:mt-4 md:max-w-sm md:text-base">
          {profile.supporting}
        </p>

        {/* Mobile map — fills middle of first viewport */}
        <div className="hero-map-band anim-rise anim-d3 my-3 flex-1 md:hidden">
          <SystemMap pointer={pointer} compact />
        </div>

        <div className="anim-rise anim-d4 mt-2 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap md:mt-10">
          <a href="#work" className="btn-primary btn-block btn-block-sm">
            See the work
            <span aria-hidden="true">→</span>
          </a>
          <a href="#contact" className="btn-ghost btn-block btn-block-sm">
            Start a project
          </a>
        </div>

        <div className="anim-rise anim-d5 mt-6 flex gap-5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-[var(--color-ink-soft)] md:mt-12 md:gap-8 md:text-[0.7rem]">
          <span>MERN</span>
          <span>React Native</span>
          <span>n8n</span>
        </div>

        <a
          href="#craft"
          className="scroll-cue anim-rise anim-d5 mx-auto mt-10"
        >
          <span>Scroll</span>
          <span className="chev" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>
    </section>
  )
}
