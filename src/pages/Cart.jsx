import { ArrowLeft, ShoppingBag, Trash2, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import QuantityStepper from '../components/common/QuantityStepper'
import { useCatalog } from '../context/CatalogContext'
import { useShop } from '../context/ShopContext'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { cn, formatPrice } from '../utils/format'

export default function Cart() {
  const {
    cartItems,
    cartCount,
    subtotal,
    shipping,
    total,
    updateQuantity,
    removeFromCart,
    freeShippingThreshold,
  } = useShop()
  const { getCategoryName } = useCatalog()
  useDocumentTitle('Shopping Bag')

  const remaining = Math.max(freeShippingThreshold - subtotal, 0)
  const progress = Math.min((subtotal / freeShippingThreshold) * 100, 100)

  return (
    <div className="shell py-9 sm:py-12 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shopping bag' }]} />

      <div className="mt-6 flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
            Your selection
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-tight text-ink">
            Shopping bag.
          </h1>
        </div>
        <p className="text-[12px] text-muted sm:pb-2">
          {cartCount} {cartCount === 1 ? 'piece' : 'pieces'} in your bag
        </p>
      </div>

      {cartItems.length === 0 ? (
        <EmptyState
          className="mt-10"
          icon={<ShoppingBag className="h-7 w-7" strokeWidth={1.3} aria-hidden="true" />}
          eyebrow="Your bag is empty"
          title="Every room starts with one piece."
          description="Browse the collection and add the pieces that feel like home. We'll keep them here for you."
          action={<Button to="/shop">Explore the collection</Button>}
          secondaryAction={<Button to="/wishlist" variant="ghost">View wishlist</Button>}
        />
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-start lg:gap-14">
          <div>
            <div className="mb-4">
              <div className="flex items-center justify-between gap-3 text-[11px]">
                <p className="flex items-center gap-1.5 text-muted">
                  <Truck className="h-3.5 w-3.5 text-wood" aria-hidden="true" />
                  {remaining > 0
                    ? `Add ${formatPrice(remaining)} for complimentary delivery`
                    : 'Complimentary delivery unlocked'}
                </p>
                <span className="text-[9px] font-medium uppercase tracking-[0.1em] text-wood">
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

            <ul className="divide-y divide-line border-y border-line">
              {cartItems.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="flex gap-4 py-5 sm:gap-6">
                  <Link
                    to={`/product/${product.slug}`}
                    className="shrink-0 overflow-hidden rounded-xl bg-[#efebe4]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-[124px] w-[100px] object-cover sm:h-[140px] sm:w-[116px]"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                          {getCategoryName(product.category)}
                        </p>
                        <h2 className="mt-1 font-display text-[18px] leading-snug text-ink sm:text-[20px]">
                          <Link to={`/product/${product.slug}`} className="transition-colors hover:text-wood">
                            {product.name}
                          </Link>
                        </h2>
                        <p className="mt-1 text-[11px] text-muted">
                          {product.material} · {product.colors?.[0]?.name}
                        </p>
                        <p className="mt-1 text-[8.5px] uppercase tracking-[0.12em] text-muted/60">
                          SKU {product.sku}
                        </p>
                      </div>
                      <p className="shrink-0 text-[13px] font-semibold text-ink">
                        {formatPrice(lineTotal)}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                      <div className="flex items-center gap-3">
                        <QuantityStepper
                          value={quantity}
                          onChange={(next) => updateQuantity(product.id, next)}
                          size="sm"
                          label={`Quantity for ${product.name}`}
                        />
                        <span className="text-[10px] text-muted">
                          {formatPrice(product.price)} each
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-muted/70 transition-colors hover:text-[#a3432f]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-walnut transition-colors hover:text-wood"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Continue shopping
              </Link>
            </div>
          </div>

          <aside className="lg:sticky lg:top-[104px]">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <h2 className="font-display text-xl text-ink">Order summary</h2>

              <dl className="mt-5 space-y-3 border-b border-line pb-5 text-[12.5px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Subtotal ({cartCount} items)</dt>
                  <dd className="font-medium text-ink">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Delivery estimate</dt>
                  <dd className="font-medium text-ink">
                    {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Assembly</dt>
                  <dd className="font-medium text-[#56745a]">Included</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Taxes</dt>
                  <dd className="font-medium text-ink">Included</dd>
                </div>
              </dl>

              <div className="flex items-baseline justify-between py-5">
                <span className="font-display text-lg text-ink">Estimated total</span>
                <span className="font-display text-2xl text-ink">{formatPrice(total)}</span>
              </div>

              <Button to="/checkout" fullWidth size="lg">
                Proceed to checkout
              </Button>

              <p className="mt-3 text-center text-[10px] leading-5 text-muted/70">
                Secure checkout · 7-day home trial · 10-year frame warranty
              </p>

              <div className="mt-5 space-y-2.5 border-t border-line pt-5">
                {[
                  'Free delivery on orders over Rs. 150,000',
                  'White-glove assembly in major cities',
                  'Easy returns within seven days',
                ].map((item) => (
                  <p key={item} className="flex items-start gap-2 text-[10.5px] leading-4 text-muted">
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-wood" aria-hidden="true" />
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div
              className={cn(
                'mt-3 rounded-xl border border-dashed border-line bg-cream p-4 text-[10.5px] leading-5 text-muted',
              )}
            >
              <p className="font-semibold uppercase tracking-[0.12em] text-walnut">A note on delivery</p>
              <p className="mt-1.5">
                We call ahead to arrange a two-hour window. If you are outside a
                major city, a small logistics charge may apply — confirmed before dispatch.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
