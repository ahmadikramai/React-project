import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

export default function Breadcrumb({ items = [], tone = 'dark', className }) {
  const light = tone === 'light'

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={cn(
          'flex flex-wrap items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em]',
          light ? 'text-cream/60' : 'text-muted',
        )}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={cn('h-3 w-3', light ? 'text-cream/35' : 'text-muted/50')}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.to ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={light ? 'text-cream/90' : 'text-walnut'}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={cn(
                    'transition-colors duration-200',
                    light ? 'hover:text-cream' : 'hover:text-walnut',
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
