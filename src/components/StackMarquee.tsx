const items = [
  'Laravel',
  'Go',
  'PostgreSQL',
  'React',
  'TypeScript',
  'JavaScript',
  'Spark',
  'Hadoop',
  'Kafka',
  'Docker',
  'Linux',
  'Gin',
  'Tailwind CSS',
  'Sanctum',
  'HDFS',
  'Git',
]

/**
 * Slow ticker between the hero and the content. Decorative repetition of the
 * stack that is already listed in Keahlian, so it is hidden from assistive tech.
 * Pauses on hover and stops entirely under prefers-reduced-motion (index.css).
 */
export function StackMarquee() {
  return (
    <div
      className="marquee overflow-hidden border-y border-line bg-bg/55 backdrop-blur-sm"
      aria-hidden="true"
    >
      <div className="marquee-mask">
        <div className="marquee-track flex w-max">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center py-3.5">
              {items.map((item) => (
                <li key={item} className="flex items-center">
                  <span className="whitespace-nowrap px-5 font-mono text-[13px] text-muted">
                    {item}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-accent/60" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
