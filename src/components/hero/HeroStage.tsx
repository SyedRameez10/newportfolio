'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLanguage } from '@/components/providers/LanguageProvider'

const LANES = [
  { id: 'web', en: 'Web Systems', tr: 'Web Sistemleri', code: '01' },
  { id: 'mobile', en: 'Mobile Apps', tr: 'Mobil Uygulamalar', code: '02' },
  { id: 'api', en: 'APIs & Data', tr: 'API & Veri', code: '03' },
  { id: 'ops', en: 'Release & Ops', tr: 'Yayın & Ops', code: '04' },
] as const

export function HeroStage() {
  const { locale } = useLanguage()
  const stageRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    const frame = frameRef.current
    if (!stage || !frame) return

    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      gsap.to(frame, {
        rotateY: x * 8,
        rotateX: -y * 6,
        x: x * 18,
        y: y * 12,
        duration: 0.9,
        ease: 'power2.out',
      })
    }

    const onLeave = () => {
      gsap.to(frame, {
        rotateY: 0,
        rotateX: 0,
        x: 0,
        y: 0,
        duration: 1,
        ease: 'power3.out',
      })
    }

    stage.addEventListener('mousemove', onMove)
    stage.addEventListener('mouseleave', onLeave)
    return () => {
      stage.removeEventListener('mousemove', onMove)
      stage.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={stageRef}
      className="relative mx-auto mt-10 h-[300px] w-full max-w-lg perspective-[1200px] md:mt-0 md:h-[min(78vh,620px)] md:max-w-none"
      aria-hidden="true"
    >
      <div
        ref={frameRef}
        className="relative h-full w-full transform-gpu will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Back plane */}
        <div className="absolute inset-0 border border-[var(--color-line)] bg-[var(--color-bg-elevated)]">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage:
                'radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)',
            }}
          />
        </div>

        {/* Accent sweep */}
        <div className="absolute inset-y-[8%] left-[14%] w-px bg-gradient-to-b from-transparent via-[var(--color-accent)] to-transparent opacity-80" />
        <div className="absolute left-[14%] top-[18%] size-2 -translate-x-1/2 rounded-full bg-[var(--color-accent)] shadow-[0_0_24px_rgba(200,245,71,0.55)]" />

        {/* Large watermark typography */}
        <p className="pointer-events-none absolute left-5 top-[12%] font-[family-name:var(--font-display)] text-[clamp(3.5rem,8vw,5.5rem)] font-bold leading-none tracking-tight text-[var(--color-fg)] opacity-[0.04] md:left-8">
          BUILD
        </p>

        {/* Floating index panel */}
        <div className="absolute right-4 top-4 border border-[var(--color-line)] bg-[color-mix(in_oklab,var(--color-bg)_80%,transparent)] px-3 py-2 font-[family-name:var(--font-mono)] text-[0.62rem] tracking-[0.14em] text-[var(--color-muted)] backdrop-blur-sm md:right-6 md:top-6">
          IST · TR
          <span className="mt-1 block text-[var(--color-accent)]">3+ YRS</span>
        </div>

        {/* Lane list */}
        <div className="absolute inset-x-5 bottom-6 top-[34%] flex flex-col justify-between md:inset-x-8 md:bottom-10 md:top-[36%]">
          {LANES.map((lane, i) => (
            <div
              key={lane.id}
              className="group flex items-baseline justify-between border-t border-[var(--color-line)] pt-3 transition-colors first:border-t-0 first:pt-0 hover:border-[var(--color-accent)]"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-[family-name:var(--font-mono)] text-[0.65rem] text-[var(--color-faint)]">
                  {lane.code}
                </span>
                <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--color-fg)] transition-colors group-hover:text-[var(--color-accent)] md:text-2xl">
                  {lane[locale]}
                </span>
              </div>
              <span className="font-[family-name:var(--font-mono)] text-[0.65rem] text-[var(--color-faint)] opacity-0 transition group-hover:opacity-100">
                →
              </span>
            </div>
          ))}
        </div>

        {/* Corner marks */}
        <span className="absolute left-3 top-3 size-3 border-l border-t border-[var(--color-accent)]" />
        <span className="absolute right-3 top-3 size-3 border-r border-t border-[var(--color-accent)]" />
        <span className="absolute bottom-3 left-3 size-3 border-b border-l border-[var(--color-accent)]" />
        <span className="absolute bottom-3 right-3 size-3 border-b border-r border-[var(--color-accent)]" />
      </div>
    </div>
  )
}
