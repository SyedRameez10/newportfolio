'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Locale } from '@/data/content'
import { LanguageProvider } from '@/components/providers/LanguageProvider'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { setSmoothScroller } from '@/lib/scrollToSection'

export function AppProviders({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  useEffect(() => {
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })

    setSmoothScroller(lenis)
    lenis.on('scroll', ScrollTrigger.update)

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      setSmoothScroller(null)
      lenis.destroy()
    }
  }, [])

  return (
    <LanguageProvider locale={locale}>
      <CustomCursor />
      {children}
    </LanguageProvider>
  )
}
