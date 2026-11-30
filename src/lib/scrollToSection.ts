type SmoothScroller = {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; immediate?: boolean },
  ) => void
}

let scroller: SmoothScroller | null = null

export function setSmoothScroller(instance: SmoothScroller | null) {
  scroller = instance
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const offset = -88

  if (scroller && !reduced) {
    scroller.scrollTo(el, { offset })
    return
  }

  const top = el.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
}
