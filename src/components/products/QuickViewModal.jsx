import { useEffect, useState } from 'react'
import { Heart, ShoppingBag, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCatalog } from '../../context/CatalogContext'
import { useShop } from '../../context/ShopContext'
import useScrollLock from '../../hooks/useScrollLock'
import { cn, discountPercent, formatPrice, stockLabel, stockTone } from '../../utils/format'
import Button from '../common/Button'
import QuantityStepper from '../common/QuantityStepper'
import StarRating from '../common/StarRating'

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useShop()
  if (!quickViewProduct) return null
  return <QuickViewPanel key={quickViewProduct.id} product={quickViewProduct} onClose={closeQuickView} />
}

function QuickViewPanel({ product, onClose }) {
  const { getCategoryName } = useCatalog()
  const { addToCart, toggleWishlist, isWishlisted, openCart } = useShop()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const wished = isWishlisted(product.id)
  const soldOut = product.stock === 'out-of-stock'
  const discount = discountPercent(product.price, product.originalPrice)
  const gallery = product.gallery?.length ? product.gallery : [product.image]
  useScrollLock(true)

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[112] flex items-end justify-center overflow-y-auto bg-walnut-deep/60 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view — ${product.name}`}
        className="relative w-full max-w-4xl animate-fade-up overflow-hidden rounded-t-3xl bg-cream shadow-soft sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-cream/90 text-walnut shadow-sm backdrop-blur-sm transition-colors hover:bg-walnut hover:text-cream"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="grid max-h-[92vh] overflow-y-auto md:max-h-none md:grid-cols-2">
          <div className="bg-[#efebe4] p-4 sm:p-6">
            <div className="overflow-hidden rounded-xl">
              <img
                src={gallery[activeImage]}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="mt-3 flex gap-2">
                {gallery.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View image ${index + 1}`}
                    className={cn(
                      'h-14 w-12 overflow-hidden rounded-lg ring-1 transition-all',
                      activeImage === index
                        ? 'ring-2 ring-walnut'
                        : 'opacity-60 ring-transparent hover:opacity-100',
                    )}
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col p-5 sm:p-7">
            <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-wood">
              {getCategoryName(product.category)}
            </p>
            <h2 className="mt-2 font-display text-2xl leading-tight text-ink sm:text-[28px]">
              {product.name}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} showValue size={11} />
              <span className={cn('text-[10px] font-medium uppercase tracking-[0.1em]', stockTone(product.stock))}>
                {stockLabel(product.stock)}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-2">
              <span className="font-display text-2xl text-ink">{formatPrice(product.price)}</span>
              {discount > 0 && (
                <>
                  <span className="text-sm text-muted/65 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="rounded-full bg-walnut px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-cream">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 line-clamp-4 text-[13px] leading-6 text-muted">
              {product.description}
            </p>

            {product.colors?.length > 0 && (
              <div className="mt-5">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-walnut">
                  Finish
                </p>
                <div className="mt-2 flex items-center gap-2">
                  {product.colors.map((color) => (
                    <span
                      key={color.name}
                      title={color.name}
                      className="h-6 w-6 rounded-full ring-1 ring-inset ring-ink/10"
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                  <span className="ml-1 text-[11px] text-muted">{product.colors[0].name}</span>
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center gap-3">
              <QuantityStepper value={quantity} onChange={setQuantity} size="sm" label="Quick view quantity" />
              <span className="text-[11px] text-muted">
                {product.stock === 'low-stock' ? 'Only a few left' : soldOut ? 'Unavailable' : 'Ready to deliver'}
              </span>
            </div>

            <div className="mt-auto flex flex-col gap-2 pt-6 sm:flex-row">
              <Button
                onClick={() => {
                  addToCart(product, quantity)
                  onClose()
                  openCart()
                }}
                disabled={soldOut}
                fullWidth
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {soldOut ? 'Out of stock' : 'Add to bag'}
              </Button>
              <Button
                variant="secondary"
                onClick={() => toggleWishlist(product)}
                className="sm:w-14 sm:px-0"
                aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={wished}
              >
                <Heart className={cn('h-4 w-4', wished && 'fill-current')} aria-hidden="true" />
                <span className="sm:hidden">{wished ? 'Saved' : 'Save'}</span>
              </Button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-walnut underline decoration-line underline-offset-4 transition-colors hover:text-wood"
            >
              View full details
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
