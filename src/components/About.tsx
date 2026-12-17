import { profile } from '../data/portfolio'
import { Section } from './Section'
import { SectionHeader } from './SectionHeader'

export function About() {
  return (
    <Section id="tentang" label="Tentang">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeader title="Saya mengerjakan API, basis data, dan pipeline data." />

          <dl
            data-zoom
            className="mt-8 border border-line bg-bg/45 px-4 backdrop-blur-sm sm:px-5"
          >
            {profile.facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[88px_1fr] gap-4 border-b border-line py-3.5 last:border-b-0"
              >
                <dt className="pt-px text-[13.5px] text-dim">{fact.label}</dt>
                <dd className="text-[14.5px] leading-relaxed text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-zoom className="space-y-5">
          {profile.about.map((paragraph, index) => (
            <p key={index} className="text-[16px] leading-[1.8] text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}
