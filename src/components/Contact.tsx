import { Mail } from 'lucide-react'
import { profile } from '../data/portfolio'
import { Section } from './Section'
import { GithubMark } from './GithubMark'

export function Contact() {
  const { github, email, linkedin } = profile.links

  return (
    <Section id="kontak" label="Kontak">
      <div data-zoom className="max-w-2xl">
        <h2 className="text-[clamp(1.75rem,4vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
          {profile.status}.
        </h2>
        <p className="mt-4 text-[16px] leading-[1.75] text-muted">
          Repository dan progres proyek ada di GitHub. 
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-primary"
          >
            <GithubMark size={16} />
            Buka GitHub
          </a>

          {email ? (
           <a
            href={`mailto:${email}`}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-primary"
          >
            <Mail size={16} />
            Kirim Email
          </a>
          ) : null}

          {linkedin ? (
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost"
            >
              LinkedIn
            </a>
          ) : null}
        </div>

        <p className="mt-6 text-[14px] text-dim">{profile.location}</p>
      </div>
    </Section>
  )
}
