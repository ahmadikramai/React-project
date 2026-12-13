import { useEffect } from 'react'
import { ShoppingBag, Truck, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../../context/ShopContext'
import useScrollLock from '../../hooks/useScrollLock'
import { cn, formatPrice } from '../../utils/format'
import Button from '../common/Button'
import EmptyState from '../common/EmptyState'
import QuantityStepper from '../common/QuantityStepper'

export default function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    cartItems,
    cartCount,
    subtotal,
    shipping,
    total,
    updateQuantity,
    removeFromCart,
    freeShippingThreshold,
  } = useShop()

  useScrollLock(cartOpen)

  useEffect(() => {
    if (!cartOpen) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [cartOpen, closeCart])

  const remaining = Math.max(freeShippingThreshold - subtotal, 0)
  const progress = Math.min((subtotal / freeShippingThreshold) * 100, 100)

  return (
    <div
      className={cn(
        'fixed inset-0 z-[105]',
        cartOpen ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!cartOpen}
    >
      <div
        onClick={closeCart}
        className={cn(
          'absolute inset-0 bg-walnut-deep/55 backdrop-blur-[2px] transition-opacity duration-400',
          cartOpen ? 'opacity-100' : 'opacity-0',
        )}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        inert={!cartOpen}
        className={cn(
          'absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-cream shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)]',
          cartOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-walnut" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-display text-xl text-ink">Your Bag</h2>
            <span className="rounded-full bg-walnut/8 px-2.5 py-1 text-[10px] font-medium tracking-wide text-walnut">
              {cartCount} {cartCount === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-walnut transition-colors hover:bg-walnut hover:text-cream"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6">
          {cartItems.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <EmptyState
                icon={<ShoppingBag className="h-7 w-7" strokeWidth={1.3} aria-hidden="true" />}
                eyebrow="Your bag is empty"
                title="A room waiting to happen."
                description="Explore our collection of considered pieces and start bringing your space together."
                action={
                  <Button to="/shop" onClick={closeCart}>
                    Explore the collection
                  </Button>
                }
                secondaryAction={
                  <Button variant="ghost" to="/wishlist" onClick={closeCart}>
                    View wishlist
                  </Button>
                }
                className="border-0 bg-transparent px-2 py-0"
              />
            </div>
          ) : (
            <ul className="divide-y divide-line/80">
              {cartItems.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={closeCart}
                    className="shrink-0 overflow-hidden rounded-lg bg-[#efebe4]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-[106px] w-[84px] object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[9px] uppercase tracking-[0.16em] text-muted">
                          {product.material}
                        </p>
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeCart}
                          className="mt-1 block font-display text-[15px] leading-snug text-ink transition-colors hover:text-wood"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-[11px] text-muted">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name} from bag`}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted/60 transition-colors hover:bg-[#a3432f]/8 hover:text-[#a3432f]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                      <QuantityStepper
                        value={quantity}
                        onChange={(next) => updateQuantity(product.id, next)}
                        size="sm"
                      />
                      <p className="text-[13px] font-medium text-ink">
                        {formatPrice(lineTotal)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="shrink-0 border-t border-line bg-cream px-5 pb-6 pt-5 sm:px-6">
            <div className="mb-4">
              <div className="flex items-center justify-between gap-3 text-[11px]">
                <p className="flex items-center gap-1.5 text-muted">
                  <Truck className="h-3.5 w-3.5 text-wood" aria-hidden="true" />
                  {remaining > 0
                    ? `${formatPrice(remaining)} away from complimentary delivery`
                    : 'Complimentary delivery unlocked'}
                </p>
                <span className="shrink-0 text-[9px] font-medium uppercase tracking-[0.1em] text-wood">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-wood transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="space-y-1.5 border-b border-line pb-4 text-[12.5px]">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span className="font-medium text-ink">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Delivery estimate</span>
                <span className="font-medium text-ink">
                  {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between py-4">
              <span className="font-display text-lg text-ink">Total</span>
              <span className="font-display text-xl text-ink">{formatPrice(total)}</span>
            </div>

            <Button to="/checkout" fullWidth onClick={closeCart}>
              Proceed to checkout
            </Button>
            <Button
              to="/cart"
              fullWidth
              variant="ghost"
              onClick={closeCart}
              className="mt-1 h-10 text-[10px]"
            >
              View shopping bag
            </Button>
            <p className="mt-3 text-center text-[10px] leading-5 text-muted/75">
              Taxes included. Delivery calculated at checkout.
            </p>
          </div>
        )}
      </aside>
    </div>
  )
}
