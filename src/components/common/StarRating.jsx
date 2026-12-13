import { Star } from 'lucide-react'
import { cn } from '../../utils/format'

export default function StarRating({
  rating = 0,
  reviewCount,
  size = 12,
  showValue = false,
  tone = 'dark',
  className,
}) {
  const rounded = Math.round(Number(rating) || 0)
  const light = tone === 'light'

  return (
    <div
      className={cn('flex items-center gap-2', className)}
      aria-label={`${rating} out of 5 stars${reviewCount ? ` from ${reviewCount} reviews` : ''}`}
    >
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            style={{ width: size, height: size }}
            className={cn(
              index < rounded
                ? light
                  ? 'fill-sand text-sand'
                  : 'fill-wood text-wood'
                : light
                  ? 'fill-transparent text-cream/30'
                  : 'fill-transparent text-line',
            )}
            strokeWidth={1.4}
          />
        ))}
      </div>
      {showValue && (
        <span
          className={cn(
            'text-[11px] font-medium tracking-wide',
            light ? 'text-cream/70' : 'text-muted',
          )}
        >
          {Number(rating).toFixed(1)}
          {reviewCount != null && (
            <span className={light ? 'text-cream/45' : 'text-muted/80'}>
              {' '}
              ({reviewCount})
            </span>
          )}
        </span>
      )}
    </div>
  )
}
