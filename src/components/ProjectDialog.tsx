import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { FeaturedProject } from '../data/portfolio'
import { lockScroll } from '../lib/smoothScroll'
import { GithubMark } from './GithubMark'

type ProjectDialogProps = {
  project: FeaturedProject | null
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
      lockScroll(true)
    }

    if (!project && dialog.open) {
      dialog.close()
      lockScroll(false)
    }
  }, [project])

  useEffect(() => () => lockScroll(false), [])

  const close = () => dialogRef.current?.close()

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={() => {
        lockScroll(false)
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) close()
      }}
      className="m-auto w-[min(94vw,720px)] max-h-[88svh] overflow-y-auto border border-line bg-surface p-0 text-ink backdrop:bg-bg/80 backdrop:backdrop-blur-sm"
    >
      {project ? (
        <div>
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-surface px-5 py-4 sm:px-7">
            <div>
              <p className="text-[14px] text-dim">{project.context}</p>
              <h2
                id="project-dialog-title"
                className="mt-1 text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl"
              >
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Tutup detail proyek"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-muted hover:text-ink"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="px-5 pb-8 sm:px-7">
            <p className="mt-5 text-[15px] leading-[1.7] text-muted">{project.summary}</p>

            <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-4">
              <div>
                <dt className="text-[13.5px] text-dim">Peran</dt>
                <dd className="mt-1 text-[14.5px] text-ink">{project.role}</dd>
              </div>
              <div>
                <dt className="text-[13.5px] text-dim">Periode</dt>
                <dd className="mt-1 text-[14.5px] text-ink">{project.period}</dd>
              </div>
            </dl>

            <h3 className="mt-6 text-[15px] font-medium text-ink">Yang saya kerjakan</h3>
            <ul className="mt-3 space-y-4">
              {project.highlights.map((highlight) => (
                <li key={highlight.title}>
                  <p className="text-[15px] font-medium text-ink">{highlight.title}</p>
                  <p className="mt-1 text-[14.5px] leading-[1.65] text-muted">
                    {highlight.detail}
                  </p>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 text-[15px] font-medium text-ink">Stack</h3>
            <p className="mt-2 font-mono text-[13.5px] leading-relaxed text-muted">
              {project.stack.join(', ')}
            </p>

            {project.links.length > 0 ? (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-ghost group"
                  >
                    <GithubMark size={15} />
                    {link.label}
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
              </div>
            ) : null}

            {project.note ? (
              <p className="mt-6 text-[14px] leading-relaxed text-dim">{project.note}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
