import { navItems, profile } from '../data/portfolio'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-[14.5px] text-muted">
          {profile.name}
          <span className="text-dim">, {profile.role}</span>
        </p>

        <nav className="flex flex-wrap gap-x-5" aria-label="Navigasi footer">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="py-1.5 text-[14px] text-muted hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="text-[14px] text-dim">© {year}</p>
      </div>
    </footer>
  )
}
