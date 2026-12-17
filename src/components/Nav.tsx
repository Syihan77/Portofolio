import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, profile } from '../data/portfolio'
import { useActiveSection } from '../lib/useActiveSection'
import { GithubMark } from './GithubMark'

const sectionIds = navItems.map((item) => item.id)

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const raised = scrolled || open

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto flex h-14 w-full max-w-[1120px] items-center justify-between rounded-full border px-4 transition-[background-color,border-color,box-shadow] duration-300 sm:px-6 ${
          raised
            ? 'border-line bg-bg/85 shadow-[0_18px_45px_-18px_rgba(8,0,24,0.9)] backdrop-blur-xl'
            : 'border-line/60 bg-bg/40 backdrop-blur-md'
        }`}
      >
        <a
          href="#atas"
          className="text-[15px] font-medium tracking-tight text-ink"
          aria-label="Kembali ke bagian atas halaman"
        >
          {profile.name}
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi utama">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 text-[14px] ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-accent transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-11 items-center gap-2 px-2 text-[14px] text-muted hover:text-ink"
          >
            <GithubMark size={16} />
            GitHub
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-muted hover:text-ink md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          className="pointer-events-auto mx-auto mt-2 w-full max-w-[1120px] rounded-3xl border border-line bg-bg/90 px-5 pt-1 shadow-[0_18px_45px_-18px_rgba(8,0,24,0.9)] backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col" aria-label="Navigasi seluler">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-4 text-[15px] text-muted last:border-b-0 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
