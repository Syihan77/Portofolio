import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  children: ReactNode
  className?: string
  label?: string
}

export function Section({ id, children, className, label }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative py-20 md:py-28 ${className ?? ''}`}
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">{children}</div>
    </section>
  )
}
