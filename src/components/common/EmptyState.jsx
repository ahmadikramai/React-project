import { cn } from '../../utils/format'

export default function EmptyState({
  icon,
  eyebrow,
  title,
  description,
  action,
  secondaryAction,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-[28px] border border-line bg-surface/70 px-6 py-16 text-center sm:py-20',
        className,
      )}
    >
      {icon && (
        <div className="mb-6 grid h-16 w-16 place-items-center rounded-full bg-sand/35 text-walnut">
          {icon}
        </div>
      )}
      {eyebrow && (
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-wood">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-2xl sm:text-3xl">{title}</h2>
      {description && (
        <p className="mt-3 max-w-md text-sm leading-7 text-muted">{description}</p>
      )}
      {(action || secondaryAction) && (
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  )
}
