import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

export default function CategoryCard({ category, large = false, className }) {
  return (
    <Link
      to={`/category/${category.slug}`}
      aria-label={`Shop ${category.name}`}
      className={cn(
        'group relative flex h-full min-h-[190px] flex-col justify-end overflow-hidden rounded-2xl bg-walnut ring-1 ring-inset ring-ink/5',
        className,
      )}
    >
      <img
        src={category.image}
        alt={category.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/90 via-walnut-deep/25 to-transparent transition-opacity duration-500 group-hover:opacity-95" />
      <div className="relative z-10 flex items-end justify-between gap-4 p-5 lg:p-6">
        <div className="min-w-0">
          <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-sand/85 sm:text-[9px]">
            {category.tagline}
          </p>
          <h3
            className={cn(
              'mt-1.5 font-display leading-tight text-cream',
              large ? 'text-2xl lg:text-[32px]' : 'text-lg sm:text-[21px]',
            )}
          >
            {category.name}
          </h3>
          <p className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-cream/55">
            {category.productCount} pieces
          </p>
          {large && (
            <p className="mt-3 hidden max-w-[280px] text-[12px] leading-5 text-cream/65 lg:block">
              {category.description}
            </p>
          )}
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cream/30 text-cream transition-all duration-300 group-hover:border-cream group-hover:bg-cream group-hover:text-walnut">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
