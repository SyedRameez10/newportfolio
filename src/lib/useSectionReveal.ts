'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSectionReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      el.querySelectorAll('[data-reveal]').forEach((node) => {
        ;(node as HTMLElement).style.opacity = '1'
        ;(node as HTMLElement).style.transform = 'none'
      })
      return
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]', el).forEach((node, i) => {
        gsap.fromTo(
          node,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            delay: i * 0.06,
            scrollTrigger: {
              trigger: node,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return ref
}
