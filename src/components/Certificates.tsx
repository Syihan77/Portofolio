import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { certificates } from '../data/portfolio'
import { Section } from './Section'
import { SectionHeader } from './SectionHeader'

const AUTOPLAY_MS = 6500

export function Certificates() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [autoplay] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const touchStartX = useRef<number | null>(null)
  const total = certificates.length

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % total) + total) % total)
    },
    [total],
  )

  useEffect(() => {
    if (!autoplay || paused || total < 2) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [autoplay, paused, total, index])

  const current = certificates[index]

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(index + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      goTo(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      goTo(total - 1)
    }
  }

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 40) return
    goTo(delta < 0 ? index + 1 : index - 1)
  }

  const navButtonClass =
    'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-2 text-muted hover:border-accent/60 hover:text-ink'

  return (
    <Section id="sertifikasi" label="Sertifikasi">
      <SectionHeader
        title="Sertifikasi"
        description="Sertifikat ujian dan penyelesaian pelatihan yang saya miliki. Gunakan tombol, titik navigasi, atau geser untuk melihat semuanya."
      />

      <div data-zoom className="mt-10">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Sertifikasi"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0].clientX
          }}
          onTouchEnd={onTouchEnd}
          className="overflow-hidden rounded-2xl border border-line bg-surface/40 backdrop-blur-sm"
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {certificates.map((cert, i) => (
              <div
                key={cert.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} dari ${total}: ${cert.title}`}
                aria-hidden={i !== index}
                className="flex min-w-full items-center justify-center px-4 py-6 sm:px-10 sm:py-8"
              >
                <img
                  src={cert.src}
                  alt={`${cert.title}, ${cert.detail}`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className="max-h-[clamp(240px,52vh,420px)] w-auto max-w-full rounded-md border border-line object-contain shadow-[0_24px_60px_-24px_rgba(8,0,24,0.9)]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Sertifikat sebelumnya"
            className={navButtonClass}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2.5">
            {certificates.map((cert, i) => (
              <button
                key={cert.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Tampilkan sertifikat ${cert.title}`}
                aria-current={i === index ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-accent' : 'w-2.5 bg-line-2 hover:bg-accent/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Sertifikat berikutnya"
            className={navButtonClass}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div aria-live="polite" className="mt-4 text-center">
          <p className="text-[15px] font-medium text-ink">{current.title}</p>
          <p className="mt-1 text-[13.5px] text-dim">{current.detail}</p>
          <p className="mt-2 font-mono text-[12.5px] text-dim">
            {index + 1} / {total}
          </p>
        </div>
      </div>
    </Section>
  )
}
