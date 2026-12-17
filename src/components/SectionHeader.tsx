type SectionHeaderProps = {
  title: string
  description?: string
  className?: string
}

export function SectionHeader({ title, description, className }: SectionHeaderProps) {
  return (
    <header data-zoom className={`max-w-3xl ${className ?? ''}`}>
      <h2 className="text-[clamp(1.625rem,3.4vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">{description}</p>
      ) : null}
    </header>
  )
}
