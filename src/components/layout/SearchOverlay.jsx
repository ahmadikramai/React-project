import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useCatalog } from '../../context/CatalogContext'
import { useShop } from '../../context/ShopContext'
import useScrollLock from '../../hooks/useScrollLock'
import { formatPrice } from '../../utils/format'

const popularSearches = [
  'Sofa',
  'Bed',
  'Dining table',
  'Coffee table',
  'Lounge chair',
  'Desk',
]

function SearchPanel() {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const { products, categories } = useCatalog()
  const { closeSearch } = useShop()
  useScrollLock(true)

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeSearch()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [closeSearch])

  const term = query.trim().toLowerCase()
  const results = term
    ? products
        .filter((product) =>
          `${product.name} ${product.category} ${product.material} ${product.description}`
            .toLowerCase()
            .includes(term),
        )
        .slice(0, 5)
    : []

  const totalMatches = term
    ? products.filter((product) =>
        `${product.name} ${product.category} ${product.material} ${product.description}`
          .toLowerCase()
          .includes(term),
      ).length
    : 0

  const goToResults = (searchTerm = query) => {
    const value = searchTerm.trim()
    if (!value) return
    closeSearch()
    navigate(`/shop?q=${encodeURIComponent(value)}`)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    goToResults()
  }

  return (
    <div className="fixed inset-0 z-[110] overflow-y-auto bg-walnut-deep/60 backdrop-blur-sm sm:p-6 lg:p-10">
      <div
        className="absolute inset-0"
        onClick={closeSearch}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search WOODORA"
        className="relative mx-auto w-full max-w-3xl animate-fade-up overflow-hidden bg-cream shadow-soft sm:mt-12 sm:rounded-3xl lg:mt-16"
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-line px-5 py-3 sm:px-7"
        >
          <Search className="h-5 w-5 shrink-0 text-wood" strokeWidth={1.6} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search sofas, beds, dining, lighting..."
            aria-label="Search products"
            className="h-14 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted/55 [&::-webkit-search-cancel-button]:hidden sm:text-base"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-walnut transition-colors hover:bg-walnut hover:text-cream"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
          {!term && (
            <div className="grid gap-7 sm:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-wood">
                  Popular searches
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {popularSearches.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setQuery(item)
                        inputRef.current?.focus()
                      }}
                      className="rounded-full border border-line bg-surface px-4 py-2 text-[11px] text-ink/75 transition-all duration-200 hover:border-walnut hover:text-walnut"
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <p className="mt-7 text-[9px] font-semibold uppercase tracking-[0.26em] text-wood">
                  Browse the collection
                </p>
                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {categories.slice(0, 6).map((category) => (
                    <Link
                      key={category.slug}
                      to={`/category/${category.slug}`}
                      onClick={closeSearch}
                      className="flex items-center justify-between gap-2 py-1.5 text-[12px] text-ink/70 transition-colors hover:text-wood"
                    >
                      {category.shortName}
                      <ArrowRight className="h-3 w-3 text-muted/40" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-wood">
                  Looking for something?
                </p>
                <p className="mt-3 font-display text-xl leading-snug text-ink">
                  Search by room, material or piece.
                </p>
                <p className="mt-2 text-xs leading-6 text-muted">
                  Try “solid oak”, “bouclé” or “dining table” — or speak to our
                  team for something bespoke.
                </p>
                <Link
                  to="/contact"
                  onClick={closeSearch}
                  className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-walnut transition-colors hover:text-wood"
                >
                  Ask a design advisor
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}

          {term && (
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-wood">
                  {totalMatches > 0 ? `${totalMatches} results` : 'No results'}
                </p>
                {totalMatches > 0 && (
                  <p className="text-[11px] text-muted">
                    Showing {Math.min(totalMatches, 5)} of {totalMatches}
                  </p>
                )}
              </div>

              {results.length > 0 ? (
                <ul className="mt-4 divide-y divide-line/80">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={closeSearch}
                        className="group flex items-center gap-4 py-3"
                      >
                        <div className="h-[74px] w-[60px] shrink-0 overflow-hidden rounded-lg bg-[#efebe4]">
                          <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-muted">
                            {categories.find((c) => c.slug === product.category)?.name}
                          </p>
                          <p className="mt-1 truncate font-display text-[16px] text-ink transition-colors group-hover:text-wood">
                            {product.name}
                          </p>
                          <p className="mt-0.5 text-[12px] font-medium text-walnut">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-muted/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-wood"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface/60 px-5 py-10 text-center">
                  <p className="font-display text-xl text-ink">
                    Nothing matched “{query.trim()}”
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-muted">
                    Try a broader term, browse the full collection, or let our
                    team help you find the right piece.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-walnut underline decoration-line underline-offset-4 transition-colors hover:text-wood"
                  >
                    Clear search
                  </button>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => goToResults()}
                  className="inline-flex items-center gap-2 rounded-full bg-walnut px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-walnut-deep"
                >
                  View all results
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="text-[10px] text-muted">
                  Press <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 text-[9px]">Esc</kbd> to close
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function SearchOverlay() {
  const { searchOpen } = useShop()
  if (!searchOpen) return null
  return <SearchPanel />
}
