import { useState } from 'react'
import { ChevronDown, SlidersHorizontal } from 'lucide-react'
import { PRICE_PRESETS } from '../../utils/catalog'
import { cn, formatPrice } from '../../utils/format'

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-line py-5 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-walnut">
          {title}
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-muted transition-transform duration-300',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  )
}

export default function FilterSidebar({
  categories = [],
  activeCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onPriceChange,
  onClear,
  activeCount = 0,
  className,
}) {
  const [customMin, setCustomMin] = useState(minPrice ?? '')
  const [customMax, setCustomMax] = useState(maxPrice ?? '')

  const isPresetActive = (preset) =>
    String(minPrice ?? '') === String(preset.min ?? '') &&
    String(maxPrice ?? '') === String(preset.max ?? '')

  const applyCustom = (event) => {
    event.preventDefault()
    onPriceChange(customMin === '' ? null : Number(customMin), customMax === '' ? null : Number(customMax))
  }

  return (
    <aside className={cn('w-full', className)} aria-label="Product filters">
      <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
          <p className="flex items-center gap-2 font-display text-lg text-ink">
            <SlidersHorizontal className="h-4 w-4 text-wood" aria-hidden="true" />
            Filters
          </p>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onClear()
                setCustomMin('')
                setCustomMax('')
              }}
              className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-wood underline decoration-line underline-offset-4 transition-colors hover:text-walnut"
            >
              Clear all
            </button>
          )}
        </div>

        <FilterSection title="Category">
          <ul className="space-y-1">
            <li>
              <button
                type="button"
                onClick={() => onCategoryChange(null)}
                className={cn(
                  'flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] transition-colors',
                  !activeCategory
                    ? 'bg-walnut/[0.06] font-medium text-walnut'
                    : 'text-ink/70 hover:bg-cream hover:text-walnut',
                )}
              >
                All furniture
                <span className="text-[10px] text-muted">
                  {categories.reduce((total, category) => total + (category.productCount || 0), 0)}
                </span>
              </button>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <button
                  type="button"
                  onClick={() => onCategoryChange(category.slug)}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] transition-colors',
                    activeCategory === category.slug
                      ? 'bg-walnut/[0.06] font-medium text-walnut'
                      : 'text-ink/70 hover:bg-cream hover:text-walnut',
                  )}
                >
                  <span className="truncate">{category.name}</span>
                  <span className="shrink-0 text-[10px] text-muted">{category.productCount}</span>
                </button>
              </li>
            ))}
          </ul>
        </FilterSection>

        <FilterSection title="Price">
          <ul className="space-y-1">
            {PRICE_PRESETS.map((preset) => (
              <li key={preset.label}>
                <button
                  type="button"
                  onClick={() =>
                    onPriceChange(preset.min ?? null, preset.max ?? null)
                  }
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] transition-colors',
                    isPresetActive(preset)
                      ? 'bg-walnut/[0.06] font-medium text-walnut'
                      : 'text-ink/70 hover:bg-cream hover:text-walnut',
                  )}
                >
                  <span
                    className={cn(
                      'grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border transition-colors',
                      isPresetActive(preset) ? 'border-walnut' : 'border-muted/40',
                    )}
                    aria-hidden="true"
                  >
                    {isPresetActive(preset) && <span className="h-1.5 w-1.5 rounded-full bg-walnut" />}
                  </span>
                  {preset.label}
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={applyCustom} className="mt-4 border-t border-line/80 pt-4">
            <p className="text-[9.5px] font-medium uppercase tracking-[0.14em] text-muted">
              Custom range
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <input
                type="number"
                min="0"
                inputMode="numeric"
                value={customMin}
                onChange={(event) => setCustomMin(event.target.value)}
                placeholder="Min"
                aria-label="Minimum price"
                className="h-9 w-full rounded-lg border border-line bg-cream/60 px-2.5 text-[11px] text-ink outline-none focus:border-wood"
              />
              <span className="text-muted/50" aria-hidden="true">–</span>
              <input
                type="number"
                min="0"
                inputMode="numeric"
                value={customMax}
                onChange={(event) => setCustomMax(event.target.value)}
                placeholder="Max"
                aria-label="Maximum price"
                className="h-9 w-full rounded-lg border border-line bg-cream/60 px-2.5 text-[11px] text-ink outline-none focus:border-wood"
              />
              <button
                type="submit"
                className="h-9 shrink-0 rounded-lg bg-walnut px-3 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-cream transition-colors hover:bg-walnut-deep"
              >
                Go
              </button>
            </div>
            {(minPrice != null || maxPrice != null) && (
              <p className="mt-2 text-[10px] text-muted">
                Showing {formatPrice(minPrice ?? 0)} –{' '}
                {maxPrice != null ? formatPrice(maxPrice) : 'any'}
              </p>
            )}
          </form>
        </FilterSection>

        <FilterSection title="Availability" defaultOpen={false}>
          <ul className="space-y-1.5 text-[12.5px] text-ink/70">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#56745a]" aria-hidden="true" />
              Ready to deliver
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-wood" aria-hidden="true" />
              Limited stock
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-line" aria-hidden="true" />
              Made to order
            </li>
          </ul>
        </FilterSection>

        <div className="mt-2 rounded-xl bg-cream p-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-wood">
            Need a hand?
          </p>
          <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
            Our advisors can help you choose the right size, finish and fabric.
          </p>
          <a
            href="mailto:hello@woodora.pk"
            className="mt-3 inline-block text-[9.5px] font-semibold uppercase tracking-[0.14em] text-walnut underline decoration-line underline-offset-4 transition-colors hover:text-wood"
          >
            Talk to an advisor
          </a>
        </div>
      </div>
    </aside>
  )
}
