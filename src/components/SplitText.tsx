type SplitTextProps = {
  text: string
  className?: string
  wordClassName?: string
}

/**
 * Splits a heading into words for a masked stagger reveal while keeping the
 * unsplit text available to assistive technology.
 */
export function SplitText({ text, className, wordClassName }: SplitTextProps) {
  const words = text.split(' ')

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom"
          >
            <span data-word className={`inline-block ${wordClassName ?? ''}`}>
              {word}
              {index < words.length - 1 ? '\u00A0' : ''}
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}
