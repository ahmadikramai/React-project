import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { useCatalog } from '../../context/CatalogContext'
import useScrollLock from '../../hooks/useScrollLock'
import { filterAndSortProducts, SORT_OPTIONS } from '../../utils/catalog'
import { cn } from '../../utils/format'
import Button from '../common/Button'
import EmptyState from '../common/EmptyState'
import FilterSidebar from './FilterSidebar'
import ProductGrid from './ProductGrid'

const PAGE_SIZE = 8

export default function ProductListing({
  category = null,
  lockCategory = false,
  initialSort = 'featured',
  pageSize = PAGE_SIZE,
  showSearch = true,
}) {
  const { products, categories, loading } = useCatalog()
  const [searchParams, setSearchParams] = useSearchParams()

  const [activeCategory, setActiveCategory] = useState(
    lockCategory ? category : searchParams.get('category') || category || null,
  )
  const [sort, setSort] = useState(searchParams.get('sort') || initialSort)
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [minPrice, setMinPrice] = useState(
    searchParams.get('min') ? Number(searchParams.get('min')) : null,
  )
  const [maxPrice, setMaxPrice] = useState(
    searchParams.get('max') ? Number(searchParams.get('max')) : null,
  )
  const [visibleCount, setVisibleCount] = useState(pageSize)
  const [filtersOpen, setFiltersOpen] = useState(false)

  useScrollLock(filtersOpen)

  /* The URL is the source of truth so shared links, search and browser
     back/forward stay in sync with the visible filters. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!lockCategory) {
      setActiveCategory(searchParams.get('category') || category || null)
    }
    setSort(searchParams.get('sort') || initialSort)
    setQuery(searchParams.get('q') || '')
    setMinPrice(searchParams.get('min') ? Number(searchParams.get('min')) : null)
    setMaxPrice(searchParams.get('max') ? Number(searchParams.get('max')) : null)
    setVisibleCount(pageSize)
  }, [searchParams, category, initialSort, lockCategory, pageSize])
  /* eslint-enable react-hooks/set-state-in-effect */

  const filtered = useMemo(
    () =>
      filterAndSortProducts(products, {
        category: lockCategory ? category : activeCategory,
        search: query,
        minPrice,
        maxPrice,
        sort,
      }),
    [products, activeCategory, category, lockCategory, query, minPrice, maxPrice, sort],
  )

  const visibleProducts = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined || value === '') next.delete(key)
      else next.set(key, String(value))
    })
    setSearchParams(next, { replace: true })
  }

  const handleCategoryChange = (slug) => {
    if (lockCategory) return
    setActiveCategory(slug)
    setVisibleCount(pageSize)
    updateParams({ category: slug, min: minPrice, max: maxPrice })
  }

  const handlePriceChange = (min, max) => {
    setMinPrice(min)
    setMaxPrice(max)
    setVisibleCount(pageSize)
    updateParams({ min, max })
  }

  const handleSortChange = (value) => {
    setSort(value)
    setVisibleCount(pageSize)
    updateParams({ sort: value })
  }

  const clearFilters = () => {
    setMinPrice(null)
    setMaxPrice(null)
    setVisibleCount(pageSize)
    if (!lockCategory) {
      setActiveCategory(category || null)
      updateParams({ min: null, max: null, category: category || null })
    } else {
      updateParams({ min: null, max: null })
    }
  }

  const activeFilterCount =
    (activeCategory && !lockCategory ? 1 : 0) + (minPrice != null || maxPrice != null ? 1 : 0)

  const filterPanel = (
    <FilterSidebar
      categories={categories}
      activeCategory={activeCategory}
      onCategoryChange={handleCategoryChange}
      minPrice={minPrice}
      maxPrice={maxPrice}
      onPriceChange={handlePriceChange}
      onClear={clearFilters}
      activeCount={activeFilterCount}
    />
  )

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-walnut transition-colors hover:border-walnut lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Filters
            {activeFilterCount > 0 && (
              <span className="grid h-4 min-w-4 place-items-center rounded-full bg-walnut px-1 text-[9px] text-cream">
                {activeFilterCount}
              </span>
            )}
          </button>
          <p className="text-[11px] text-muted">
            <span className="font-semibold text-ink">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'piece' : 'pieces'}
            {filtered.length !== products.length && (
              <span className="hidden sm:inline"> of {products.length}</span>
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {showSearch && (
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted/60"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  const value = event.target.value
                  setQuery(value)
                  setVisibleCount(pageSize)
                  updateParams({ q: value })
                }}
                placeholder="Search this collection"
                aria-label="Search this collection"
                className="h-10 w-full rounded-full border border-line bg-surface pl-9 pr-8 text-[11.5px] text-ink outline-none transition-colors placeholder:text-muted/55 focus:border-wood sm:w-[220px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    updateParams({ q: null })
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-line/60 hover:text-walnut"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          <div className="relative">
            <label htmlFor="sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(event) => handleSortChange(event.target.value)}
              className="h-10 w-full cursor-pointer appearance-none rounded-full border border-line bg-surface pl-4 pr-9 text-[11.5px] text-ink outline-none transition-colors focus:border-wood sm:w-[190px]"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[248px_1fr] lg:gap-10">
        <div className="hidden lg:block">
          <div className="sticky top-[104px]">{filterPanel}</div>
        </div>

        <div>
          {loading ? (
            <ProductGrid loading skeletonCount={pageSize} />
          ) : filtered.length > 0 ? (
            <>
              <ProductGrid products={visibleProducts} />
              <div className="mt-11 flex flex-col items-center gap-4">
                {hasMore && (
                  <p className="text-[11px] text-muted">
                    Showing {visibleProducts.length} of {filtered.length} pieces
                  </p>
                )}
                {hasMore ? (
                  <Button
                    variant="secondary"
                    onClick={() => setVisibleCount((count) => count + pageSize)}
                  >
                    Load more pieces
                  </Button>
                ) : (
                  filtered.length > pageSize && (
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted/70">
                      You have reached the end of this edit
                    </p>
                  )
                )}
              </div>
            </>
          ) : (
            <EmptyState
              icon={<Search className="h-7 w-7" strokeWidth={1.3} aria-hidden="true" />}
              eyebrow="No matches"
              title="Nothing in this edit just yet."
              description={
                query
                  ? `We couldn't find anything for “${query}”. Try a different search or clear your filters.`
                  : 'Try widening your price range or exploring another category.'
              }
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuery('')
                    clearFilters()
                  }}
                >
                  Clear filters
                </Button>
              }
              secondaryAction={<Button to="/shop">Browse everything</Button>}
            />
          )}
        </div>
      </div>

      <div
        className={cn(
          'fixed inset-0 z-[108] lg:hidden',
          filtersOpen ? 'pointer-events-auto' : 'pointer-events-none',
        )}
        aria-hidden={!filtersOpen}
      >
        <div
          onClick={() => setFiltersOpen(false)}
          className={cn(
            'absolute inset-0 bg-walnut-deep/55 backdrop-blur-[2px] transition-opacity duration-300',
            filtersOpen ? 'opacity-100' : 'opacity-0',
          )}
          aria-hidden="true"
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
          inert={!filtersOpen}
          className={cn(
            'absolute inset-x-0 bottom-0 flex max-h-[86vh] flex-col overflow-hidden rounded-t-3xl bg-cream shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)]',
            filtersOpen ? 'translate-y-0' : 'translate-y-full',
          )}
        >
          <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
            <p className="font-display text-xl text-ink">Refine your edit</p>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              aria-label="Close filters"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-walnut transition-colors hover:bg-walnut hover:text-cream"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <FilterSidebar
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
              minPrice={minPrice}
              maxPrice={maxPrice}
              onPriceChange={handlePriceChange}
              onClear={clearFilters}
              activeCount={activeFilterCount}
              className="[&>div]:border-0 [&>div]:p-0"
            />
          </div>
          <div className="shrink-0 border-t border-line px-5 py-4">
            <Button fullWidth onClick={() => setFiltersOpen(false)}>
              Show {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            </Button>
          </div>
        </aside>
      </div>
    </div>
  )
}
