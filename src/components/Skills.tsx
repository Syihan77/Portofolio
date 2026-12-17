import { skillGroups } from '../data/portfolio'
import { Section } from './Section'
import { SectionHeader } from './SectionHeader'

export function Skills() {
  return (
    <Section id="keahlian" label="Keahlian">
      <SectionHeader
        title="Keahlian"
        description="Dikelompokkan berdasarkan jenis pekerjaan."
      />

      <dl className="mt-10 border-t border-line">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            data-zoom
            className="grid gap-1.5 border-b border-line py-4 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <dt className="text-[15px] font-medium text-ink">{group.title}</dt>
            <dd className="text-[14.5px] leading-[1.7] text-muted">
              {group.items.join(', ')}
              {group.note ? (
                <span className="mt-1 block text-[13.5px] text-dim">{group.note}</span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
