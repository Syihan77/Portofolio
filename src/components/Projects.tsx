import { useState } from 'react'
import { featuredProjects, type FeaturedProject } from '../data/portfolio'
import { Section } from './Section'
import { SectionHeader } from './SectionHeader'
import { ProjectDialog } from './ProjectDialog'

export function Projects() {
  const [selected, setSelected] = useState<FeaturedProject | null>(null)

  return (
    <Section id="proyek" label="Proyek unggulan">
      <SectionHeader
        title="Proyek"
        description="Peran saya, keputusan teknis yang saya ambil, dan apa yang bisa diperiksa."
      />

      <ol className="mt-10 border-t border-line">
        {featuredProjects.map((project) => (
          <li key={project.id} data-zoom className="border-b border-line">
            <article className="grid gap-6 py-8 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:py-10">
              <div>
                <h3 className="text-[clamp(1.15rem,2.2vw,1.45rem)] font-semibold leading-snug tracking-[-0.02em] text-ink">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-[14px] text-dim">{project.context}</p>
                <p className="mt-4 text-[15px] leading-[1.7] text-muted">
                  {project.summary}
                </p>
                <p className="mt-4 text-[14px] text-dim">
                  {project.role}, {project.period}
                </p>
              </div>

              <div>
                <ul className="space-y-3.5">
                  {project.highlights.slice(0, 2).map((highlight) => (
                    <li key={highlight.title}>
                      <p className="text-[15px] font-medium text-ink">
                        {highlight.title}
                      </p>
                      <p className="mt-1 text-[14.5px] leading-[1.65] text-muted">
                        {highlight.detail}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 font-mono text-[13px] leading-relaxed text-dim">
                  {project.stack.join(', ')}
                </p>

                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="mt-5 inline-flex min-h-11 items-center border-b border-accent/40 text-[14.5px] text-accent hover:border-accent hover:text-ink"
                >
                  Detail proyek
                </button>
              </div>
            </article>
          </li>
        ))}
      </ol>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
