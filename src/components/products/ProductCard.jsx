import { Eye, Heart, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCatalog } from '../../context/CatalogContext'
import { useShop } from '../../context/ShopContext'
import { cn, discountPercent, formatPrice } from '../../utils/format'
import StarRating from '../common/StarRating'

export default function ProductCard({ product, className }) {
  const { getCategoryName } = useCatalog()
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useShop()
  const discount = discountPercent(product.price, product.originalPrice)
  const wished = isWishlisted(product.id)
  const soldOut = product.stock === 'out-of-stock'

  return (
    <article className={cn('group/card flex h-full flex-col', className)}>
      <div className="relative overflow-hidden rounded-2xl bg-[#efebe4] ring-1 ring-inset ring-ink/[0.04]">
        <Link
          to={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="block aspect-[4/5] overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className={cn(
              'h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover/card:scale-[1.045]',
              soldOut && 'opacity-80',
            )}
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {discount > 0 && (
            <span className="rounded-full bg-walnut px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.1em] text-cream">
              {discount}% off
            </span>
          )}
          {product.newArrival && (
            <span className="rounded-full bg-sand px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.1em] text-walnut">
              New
            </span>
          )}
          {soldOut && (
            <span className="rounded-full bg-cream/95 px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.1em] text-walnut">
              Sold out
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={
            wished
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wished}
          className={cn(
            'absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-cream/90 text-walnut shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-walnut hover:text-cream',
            wished && 'bg-walnut text-cream',
          )}
        >
          <Heart
            className={cn('h-[15px] w-[15px]', wished && 'fill-current')}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 transition-all duration-300 md:translate-y-2 md:group-hover/card:translate-y-0 md:group-hover/card:opacity-100 max-md:translate-y-0 max-md:opacity-100">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-cream/95 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-walnut shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            Quick view
          </button>
          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={soldOut}
            aria-label={`Add ${product.name} to bag`}
            title={soldOut ? 'Currently unavailable' : 'Add to bag'}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-walnut text-cream shadow-sm transition-all duration-300 hover:bg-walnut-deep disabled:opacity-40"
          >
            <Plus className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
          {getCategoryName(product.category)}
        </p>
        <h3 className="mt-1.5 font-display text-[17px] leading-snug text-ink sm:text-[19px]">
          <Link
            to={`/product/${product.slug}`}
            className="transition-colors duration-300 hover:text-wood"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-1.5 flex items-center gap-2">
          <StarRating rating={product.rating} size={10} />
          <span className="text-[10px] text-muted">
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-2.5">
          <span className="text-[13.5px] font-semibold tracking-tight text-ink">
            {formatPrice(product.price)}
          </span>
          {discount > 0 && (
            <span className="text-[11px] text-muted/65 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
