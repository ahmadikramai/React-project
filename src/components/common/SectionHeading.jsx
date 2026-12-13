import { cn } from '../../utils/format'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  tone = 'dark',
  className,
  titleClassName,
  descriptionClassName,
}) {
  const centered = align === 'center'
  const light = tone === 'light'

  return (
    <div
      className={cn(
        'flex flex-col gap-7',
        centered
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-2xl', centered && 'mx-auto')}>
        {eyebrow && (
          <p
            className={cn(
              'flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em]',
              light ? 'text-sand/85' : 'text-wood',
              centered && 'justify-center',
            )}
          >
            <span
              className={cn('h-px w-7', light ? 'bg-sand/50' : 'bg-wood/60')}
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            'mt-4 text-[clamp(2rem,4vw,2.9rem)] leading-[1.1]',
            light ? 'text-cream' : 'text-ink',
            titleClassName,
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-4 max-w-xl text-sm leading-7',
              centered && 'mx-auto',
              light ? 'text-cream/65' : 'text-muted',
              descriptionClassName,
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 md:pb-1">{action}</div>}
    </div>
  )
}
