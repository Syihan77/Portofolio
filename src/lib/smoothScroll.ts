import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/**
 * Single smooth-scroll engine for the whole site.
 * Bypassed entirely when the visitor prefers reduced motion.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const instance = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 })
    lenis = instance

    // Keep ScrollTrigger positions in sync with Lenis-driven scrolling.
    instance.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const handleAnchor = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return
      const section = document.querySelector(hash)
      if (!(section instanceof HTMLElement)) return

      event.preventDefault()
      instance.scrollTo(section, { offset: -80, duration: 1.15 })
      window.history.replaceState(null, '', hash)

      // The skip link should move focus past the navigation, not just the viewport.
      if (hash === '#konten') section.focus({ preventScroll: true })
    }

    document.addEventListener('click', handleAnchor)

    return () => {
      document.removeEventListener('click', handleAnchor)
      gsap.ticker.remove(tick)
      instance.destroy()
      lenis = null
    }
  }, [])
}

/** Keeps the page behind a modal from scrolling. */
export function lockScroll(locked: boolean) {
  if (locked) {
    document.documentElement.style.overflow = 'hidden'
    lenis?.stop()
    return
  }
  document.documentElement.style.overflow = ''
  lenis?.start()
}
