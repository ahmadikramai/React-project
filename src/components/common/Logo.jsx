import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

export default function Logo({ inverted = false, onClick, className }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="WOODORA — home"
      className={cn('group inline-flex items-center gap-2.5 sm:gap-3', className)}
    >
      <span
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:h-11 sm:w-11',
          inverted
            ? 'bg-sand text-walnut'
            : 'bg-walnut text-sand group-hover:bg-walnut-deep',
        )}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="h-6 w-6 sm:h-7 sm:w-7"
        >
          <path
            d="M6 10c0 8.2 4.3 12.4 10 12.4S26 18.2 26 10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M10 10c0 5.6 2.6 9 6 9s6-3.4 6-9"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M14 10c0 3.1 1.2 5.4 2 5.4s2-2.3 2-5.4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.48"
          />
        </svg>
      </span>
      <span className="hidden flex-col leading-none min-[360px]:flex">
        <span
          className={cn(
            'font-display text-[19px] tracking-[0.17em] sm:text-[21px] md:text-[23px]',
            inverted ? 'text-cream' : 'text-walnut',
          )}
        >
          WOODORA
        </span>
        <span
          className={cn(
            'mt-1.5 text-[6.5px] font-medium uppercase tracking-[0.34em] sm:text-[7.5px]',
            inverted ? 'text-cream/50' : 'text-muted',
          )}
        >
          Furniture Atelier
        </span>
      </span>
    </Link>
  )
}
