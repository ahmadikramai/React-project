import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import { useCatalog } from '../context/CatalogContext'
import { useShop } from '../context/ShopContext'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { discountPercent, formatPrice } from '../utils/format'

export default function Wishlist() {
  const { wishlistProducts, removeFromWishlist, addToCart, openQuickView } = useShop()
  const { getCategoryName } = useCatalog()
  useDocumentTitle('Your Wishlist')

  return (
    <div className="shell py-9 sm:py-12 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />

      <div className="mt-6 flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
            Saved pieces
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-tight text-ink">
            Your wishlist.
          </h1>
        </div>
        <p className="text-[12px] text-muted md:pb-2">
          {wishlistProducts.length} {wishlistProducts.length === 1 ? 'piece' : 'pieces'} saved
          {' '}· Kept on this device
        </p>
      </div>

      {wishlistProducts.length === 0 ? (
        <EmptyState
          className="mt-10"
          icon={<Heart className="h-7 w-7" strokeWidth={1.3} aria-hidden="true" />}
          eyebrow="Nothing saved yet"
          title="A place for the pieces you love."
          description="Tap the heart on any piece to keep it here while you decide. Your list stays on this device."
          action={<Button to="/shop">Explore the collection</Button>}
          secondaryAction={<Button to="/cart" variant="ghost">View your bag</Button>}
        />
      ) : (
        <div className="mt-8">
          <ul className="divide-y divide-line border-y border-line">
            {wishlistProducts.map((product) => {
              const discount = discountPercent(product.price, product.originalPrice)
              return (
                <li key={product.id} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-6">
                  <Link
                    to={`/product/${product.slug}`}
                    className="shrink-0 overflow-hidden rounded-xl bg-[#efebe4]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-[136px] w-[112px] object-cover sm:h-[124px] sm:w-[104px]"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                      {getCategoryName(product.category)}
                    </p>
                    <h2 className="mt-1 font-display text-[19px] leading-snug text-ink">
                      <Link to={`/product/${product.slug}`} className="transition-colors hover:text-wood">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-1 text-[11px] text-muted">{product.material}</p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-2">
                      <span className="text-[13.5px] font-semibold text-ink">{formatPrice(product.price)}</span>
                      {discount > 0 && (
                        <span className="text-[11px] text-muted/60 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="mt-2 text-[10px] font-medium uppercase tracking-[0.12em] text-walnut underline decoration-line underline-offset-4 transition-colors hover:text-wood sm:hidden"
                    >
                      Quick view
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 sm:flex-col sm:items-stretch sm:gap-2">
                    <Button
                      size="sm"
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 'out-of-stock'}
                      className="flex-1 sm:w-[168px]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                      {product.stock === 'out-of-stock' ? 'Sold out' : 'Add to bag'}
                    </Button>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openQuickView(product)}
                        className="hidden h-10 flex-1 items-center justify-center rounded-full border border-line px-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-walnut transition-colors hover:border-walnut sm:flex"
                      >
                        Quick view
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-[#a3432f]/30 hover:bg-[#a3432f]/5 hover:text-[#a3432f]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <Link
              to="/shop"
              className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-walnut underline decoration-line underline-offset-4 transition-colors hover:text-wood"
            >
              Continue exploring
            </Link>
            <Button to="/cart" variant="secondary" size="sm">
              View shopping bag
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
