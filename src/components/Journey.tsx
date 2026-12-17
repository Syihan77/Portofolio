import { timeline } from '../data/portfolio'
import { Section } from './Section'
import { SectionHeader } from './SectionHeader'

export function Journey() {
  return (
    <Section id="perjalanan" label="Perjalanan">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeader title="Pendidikan dan program" />
          <p data-zoom className="mt-4 max-w-sm text-[15px] leading-[1.7] text-muted">
            Masih di tahun ketiga. Bagian ini bertambah saat proyek dan program selesai.
          </p>
        </div>

        <ol className="border-l border-line pl-6">
          {timeline.map((item) => (
            <li key={item.title} data-zoom className="relative pb-8 last:pb-0">
              <span
                className="absolute -left-6 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent/70"
                aria-hidden="true"
              />
              <p className="font-mono text-[13.5px] text-dim">{item.period}</p>
              <h3 className="mt-1.5 text-[16px] font-medium leading-snug text-ink">
                {item.title}
              </h3>
              <p className="mt-0.5 text-[14px] text-muted">{item.org}</p>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-dim">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
