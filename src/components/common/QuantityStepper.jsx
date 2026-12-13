import { Minus, Plus } from 'lucide-react'
import { cn } from '../../utils/format'

export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  size = 'md',
  className,
  label = 'Quantity',
}) {
  const small = size === 'sm'
  const decrement = () => onChange(Math.max(min, Number(value) - 1))
  const increment = () => onChange(Math.min(max, Number(value) + 1))

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-line bg-surface',
        small ? 'h-9' : 'h-12',
        className,
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={decrement}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={cn(
          'grid place-items-center rounded-full transition-colors hover:text-wood disabled:opacity-25',
          small ? 'h-9 w-9' : 'h-12 w-12',
        )}
      >
        <Minus className={small ? 'h-3 w-3' : 'h-4 w-4'} aria-hidden="true" />
      </button>
      <span
        className={cn(
          'text-center text-sm font-medium tabular-nums',
          small ? 'w-6' : 'w-7',
        )}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={increment}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={cn(
          'grid place-items-center rounded-full transition-colors hover:text-wood disabled:opacity-25',
          small ? 'h-9 w-9' : 'h-12 w-12',
        )}
      >
        <Plus className={small ? 'h-3 w-3' : 'h-4 w-4'} aria-hidden="true" />
      </button>
    </div>
  )
}
