import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Content zoom on scroll, adapted from panel transitions (enter = scale up
 * into place, leave = zoom past the camera) to a continuously scrolling page.
 *
 * Each [data-zoom] element is scrubbed through the viewport:
 *   entering  scale 0.42 -> 1, fading in, rising into place
 *   centered  scale 1, held fully readable while centered
 *   leaving   scale 1 -> 3, fading out as if passing the camera
 *
 * The background does not zoom. Skipped entirely for reduced-motion
 * visitors; nothing hides the elements in CSS, so they stay visible if
 * this hook never runs.
 */
export function useZoomScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>('[data-zoom]')

      elements.forEach((el) => {
        gsap
          .timeline({
            defaults: { ease: 'power2.out' },
            scrollTrigger: {
              trigger: el,
              start: 'top 108%',
              end: 'bottom -15%',
              scrub: 0.4,
            },
          })
          .fromTo(
            el,
            { scale: 0.42, opacity: 0, y: 60 },
            { scale: 1, opacity: 1, y: 0, duration: 0.35 },
          )
          .to(el, { scale: 1, opacity: 1, y: 0, duration: 0.25 })
          .to(el, { scale: 3, opacity: 0, y: -30, duration: 0.4, ease: 'power2.in' })
      })
    })

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 600)

    return () => {
      window.clearTimeout(refreshTimer)
      ctx.revert()
    }
  }, [])
}
