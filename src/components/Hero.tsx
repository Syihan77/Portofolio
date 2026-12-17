import { useLayoutEffect, useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import gsap from 'gsap'
import { profile } from '../data/portfolio'
import { GithubMark } from './GithubMark'
import { SplitText } from './SplitText'

export function Hero() {
  const scope = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
      timeline
        .from('[data-hero-fade]', { y: 16, opacity: 0, duration: 0.7, stagger: 0.12 })
        .from('[data-word]', { yPercent: 115, duration: 1, stagger: 0.05 }, 0.25)
      return () => timeline.kill()
    })

    return () => media.revert()
  }, [])

  return (
    <section
      id="atas"
      ref={scope}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-32 pb-20"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-5 text-center sm:px-8">
        <figure data-hero-fade className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-6 top-12 bottom-6 rounded-full bg-accent/25 blur-3xl"
          />
          <img
            src="/foto.webp"
            alt={`${profile.name} mengenakan kemeja batik dan celana hitam`}
            className="relative h-[clamp(280px,48svh,5000px)] w-auto drop-shadow-[0_28px_45px_rgba(126,58,242,0.45)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_99%)]"
          />
        </figure>

        <h1 className="mt-4 whitespace-nowrap text-[clamp(1.35rem,7.8vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
          <SplitText text="Ahmad Syihan Arijuddin" className="block" />
        </h1>

        <p data-hero-fade className="mt-6 font-mono text-[14px] text-accent">
          {profile.role}
          <span className="text-dim">, </span>
          <span className="text-muted">{profile.roleLine}</span>
        </p>

        <p data-hero-fade className="mt-4 max-w-2xl text-[16px] leading-[1.75] text-muted">
          {profile.heroIntro}
        </p>

        <div data-hero-fade className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#proyek" className="btn btn-primary group">
            Lihat proyek
            <ArrowDown
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-ghost"
          >
            <GithubMark size={16} />
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
