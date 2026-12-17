import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  baseAlpha: number
  period: number
  phase: number
  sprite: number
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeGlowSprite(stops: [number, string][]) {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 64
  const ctx = c.getContext('2d')
  if (!ctx) return c
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  for (const [offset, color] of stops) grad.addColorStop(offset, color)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 64, 64)
  return c
}

const DRIFT_PERIOD = 44 // seconds, seamless sin/cos loop

/**
 * Fixed animated backdrop (technique: canvas particles + mouse parallax,
 * per the motion-background skill). The image drifts sideways on a 44s
 * seamless sin loop inside an oversized wrapper (no scaling, so image
 * pixels stay 1:1 and sharp; no zoom on the background); canvas
 * sparkles drift upward and twinkle; a faint mouse parallax separates the
 * image and sparkle layers. Dark scrims keep foreground text readable.
 * Pauses when the tab is hidden; reduced-motion renders one static frame.
 */
export function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const imageWrap = imageWrapRef.current
    if (!canvas || !imageWrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const rand = mulberry32(20261213)

    const sprites = [
      makeGlowSprite([
        [0, 'rgba(255,255,255,1)'],
        [0.25, 'rgba(226,184,255,0.55)'],
        [0.7, 'rgba(168,110,255,0.12)'],
        [1, 'rgba(150,90,255,0)'],
      ]),
      makeGlowSprite([
        [0, 'rgba(255,240,255,1)'],
        [0.3, 'rgba(255,210,240,0.5)'],
        [0.7, 'rgba(220,140,255,0.1)'],
        [1, 'rgba(200,120,255,0)'],
      ]),
    ]

    let width = 0
    let height = 0
    let particles: Particle[] = []

    const newParticle = (fromBottom: boolean): Particle => ({
      x: rand() * width,
      y: fromBottom ? height + 6 : rand() * height,
      vx: (rand() - 0.5) * 7,
      vy: -(4 + rand() * 9),
      size: 0.8 + rand() * 1.6,
      baseAlpha: 0.3 + rand() * 0.55,
      period: 3 + rand() * 4.5,
      phase: rand() * Math.PI * 2,
      sprite: rand() > 0.72 ? 1 : 0,
    })

    const initParticles = () => {
      const count = Math.max(18, Math.min(85, Math.round((width * height) / 24000)))
      particles = Array.from({ length: count }, () => newParticle(false))
    }

    const drawParticles = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        const twinkle = 0.55 + 0.45 * Math.sin((2 * Math.PI * t) / p.period + p.phase)
        const s = p.size * (5 + 2.5 * twinkle)
        ctx.globalAlpha = Math.max(0, p.baseAlpha * twinkle)
        ctx.drawImage(sprites[p.sprite], p.x - s / 2, p.y - s / 2, s, s)
      }
      ctx.globalAlpha = 1
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initParticles()
      if (reduceMotion) drawParticles(0)
    }

    resize()

    if (reduceMotion) {
      imageWrap.style.transform = 'translate3d(0px, 0px, 0px)'
      return
    }

    let raf = 0
    let running = true
    let last = performance.now()
    const t0 = last
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1
      targetY = (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1
    }
    const onVisibility = () => {
      running = !document.hidden
      last = performance.now()
    }
    let resizeTimer = 0
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, 150)
    }

    if (finePointer) window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)

    const frame = (now: number) => {
      raf = window.requestAnimationFrame(frame)
      if (!running) {
        last = now
        return
      }
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const t = (now - t0) / 1000

      mouseX += (targetX - mouseX) * 0.055
      mouseY += (targetY - mouseY) * 0.055

      const phase = ((t % DRIFT_PERIOD) / DRIFT_PERIOD) * Math.PI * 2
      const driftX = Math.sin(phase) * width * 0.012
      const driftY = Math.cos(phase) * height * 0.006
      imageWrap.style.transform =
        `translate3d(${Math.round(driftX - mouseX * 8)}px, ${Math.round(driftY - mouseY * 6)}px, 0)`
      canvas.style.transform = `translate3d(${mouseX * 14}px, ${mouseY * 10}px, 0)`

      for (const p of particles) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        if (p.x < -6 || p.x > width + 6) p.vx *= -1
        if (p.y < -6) Object.assign(p, newParticle(true))
      }
      drawParticles(t)
    }
    raf = window.requestAnimationFrame(frame)

    return () => {
      window.cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      if (finePointer) window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0">
        <div ref={imageWrapRef} className="absolute -inset-x-[2.5%] -inset-y-[2.5%] will-change-transform">
          <img
            src="/background.jpg"
            srcSet="/background-mobile.jpg 900w, /background.jpg 1729w, /background-large.jpg 2560w"
            sizes="100vw"
            alt=""
            fetchPriority="low"
            decoding="async"
            className="h-full w-full select-none object-cover"
          />
        </div>
      </div>

      {/* Readability scrims over the image */}
      <div className="absolute inset-0 bg-[#080018]/55" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(8,0,24,0.5), rgba(8,0,24,0.3) 30%, rgba(8,0,24,0.68) 75%, rgba(8,0,24,0.85))',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(8,0,24,0.5) 100%)',
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full will-change-transform" />
    </div>
  )
}
