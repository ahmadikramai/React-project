import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Check,
  Heart,
  Package,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Accordion from '../components/common/Accordion'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import QuantityStepper from '../components/common/QuantityStepper'
import SectionHeading from '../components/common/SectionHeading'
import StarRating from '../components/common/StarRating'
import ProductGrid from '../components/products/ProductGrid'
import { useCatalog } from '../context/CatalogContext'
import { useShop } from '../context/ShopContext'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { filterAndSortProducts } from '../utils/catalog'
import {
  cn,
  discountPercent,
  formatDate,
  formatPrice,
  stockLabel,
  stockTone,
} from '../utils/format'

const deliveryPoints = [
  { icon: Truck, title: 'Nationwide delivery', text: '7–12 working days on in-stock pieces' },
  { icon: Package, title: 'White-glove assembly', text: 'Included in Lahore, Karachi and Islamabad' },
  { icon: RotateCcw, title: '7-day home trial', text: 'Easy returns on stock pieces' },
]

export default function ProductDetails() {
  const { slug } = useParams()
  const { products, loading, getCategoryName } = useCatalog()
  const { addToCart, toggleWishlist, isWishlisted, openCart } = useShop()

  const product = useMemo(
    () => products.find((item) => item.slug === slug) || null,
    [products, slug],
  )

  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)

  /* Reset the gallery and quantity when moving between products. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setQuantity(1)
    setActiveImage(0)
    setSelectedColor(0)
  }, [slug])
  /* eslint-enable react-hooks/set-state-in-effect */

  const related = useMemo(() => {
    if (!product) return []
    return filterAndSortProducts(products, { category: product.category })
      .filter((item) => item.id !== product.id)
      .slice(0, 4)
  }, [products, product])

  useDocumentTitle(product ? product.name : 'Piece Not Found')

  if (loading) {
    return (
      <div className="shell grid gap-10 py-14 lg:grid-cols-2 lg:py-20">
        <div className="aspect-square animate-pulse rounded-[28px] bg-line/50" />
        <div className="space-y-4 py-4">
          <div className="h-2 w-24 animate-pulse rounded-full bg-line/60" />
          <div className="h-8 w-3/4 animate-pulse rounded-full bg-line/60" />
          <div className="h-3 w-1/2 animate-pulse rounded-full bg-line/50" />
          <div className="h-16 w-full animate-pulse rounded-2xl bg-line/40" />
          <div className="h-12 w-2/3 animate-pulse rounded-full bg-line/50" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="shell flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
          Piece not found
        </p>
        <h1 className="mt-4 max-w-lg text-[clamp(2rem,4vw,3rem)] leading-tight text-ink">
          This piece is no longer in the collection.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted">
          It may have sold out or moved. Explore the current collection to find
          something just as considered.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/shop">Browse the collection</Button>
          <Button to="/" variant="secondary">
            Back to home
          </Button>
        </div>
      </div>
    )
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const discount = discountPercent(product.price, product.originalPrice)
  const wished = isWishlisted(product.id)
  const soldOut = product.stock === 'out-of-stock'

  const accordionItems = [
    { title: 'Highlights', content: (
      <ul className="space-y-2">
        {product.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2.5">
            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-wood" aria-hidden="true" />
            {highlight}
          </li>
        ))}
      </ul>
    ) },
    { title: 'Specifications', content: (
      <dl className="divide-y divide-line/70">
        {Object.entries(product.specs).map(([label, value]) => (
          <div key={label} className="grid grid-cols-[110px_1fr] gap-3 py-2.5">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.1em] text-walnut">{label}</dt>
            <dd className="text-[12px] text-muted">{value}</dd>
          </div>
        ))}
      </dl>
    ) },
    { title: 'Delivery & assembly', content: (
      <div className="space-y-3">
        <p>In-stock pieces are delivered within 7–12 working days. Our team will call to confirm a two-hour delivery window before dispatch.</p>
        <p>White-glove delivery and assembly is included on larger pieces in Lahore, Karachi and Islamabad. All packaging is removed and recycled.</p>
      </div>
    ) },
    { title: 'Care & materials', content: (
      <div className="space-y-3">
        <p>{product.specs.Material}. Dust regularly with a soft, dry cloth and keep out of direct sunlight. Avoid harsh chemical cleaners.</p>
        <p>For solid wood surfaces, re-oil once a year with a natural furniture oil. A care card and sample swatch arrive with every piece.</p>
      </div>
    ) },
    { title: 'Returns & warranty', content: (
      <div className="space-y-3">
        <p>{product.specs.Warranty} against manufacturing defects. A seven-day home trial applies to stock pieces — contact us within seven days of delivery to arrange a return.</p>
        <p>Made-to-order finishes are excluded from the home trial unless faulty.</p>
      </div>
    ) },
  ]

  return (
    <div>
      <div className="shell pt-7 sm:pt-9">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            { label: getCategoryName(product.category), to: `/category/${product.category}` },
            { label: product.name },
          ]}
        />
      </div>

      <div className="shell grid gap-9 py-7 sm:py-9 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:py-12">
        <div>
          <div className="relative overflow-hidden rounded-[24px] bg-[#efebe4] ring-1 ring-inset ring-ink/[0.04] sm:rounded-[28px]">
            <img
              src={gallery[activeImage]}
              alt={`${product.name} — view ${activeImage + 1}`}
              className="aspect-square w-full object-cover"
            />
            {discount > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-walnut px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-cream">
                {discount}% off
              </span>
            )}
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={wished}
              className={cn(
                'absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-walnut shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-walnut hover:text-cream',
                wished && 'bg-walnut text-cream',
              )}
            >
              <Heart className={cn('h-4 w-4', wished && 'fill-current')} aria-hidden="true" />
            </button>
          </div>

          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View image ${index + 1}`}
                  aria-current={activeImage === index}
                  className={cn(
                    'overflow-hidden rounded-xl bg-[#efebe4] ring-1 transition-all duration-200',
                    activeImage === index
                      ? 'ring-2 ring-walnut'
                      : 'opacity-70 ring-transparent hover:opacity-100',
                  )}
                >
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
            {deliveryPoints.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-line bg-surface p-3.5">
                <Icon className="h-4 w-4 text-wood" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-2 text-[11px] font-medium text-ink">{title}</p>
                <p className="mt-0.5 text-[10px] leading-4 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:pt-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <Link
              to={`/category/${product.category}`}
              className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-wood transition-colors hover:text-walnut"
            >
              {getCategoryName(product.category)}
            </Link>
            <span className="h-3 w-px bg-line" aria-hidden="true" />
            <span className="text-[9.5px] uppercase tracking-[0.14em] text-muted">
              SKU {product.sku}
            </span>
          </div>

          <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] text-ink">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} showValue size={13} />
            <span className={cn('text-[10px] font-semibold uppercase tracking-[0.12em]', stockTone(product.stock))}>
              {stockLabel(product.stock)}
            </span>
            <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
              Added {formatDate(product.createdAt)}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
            <span className="font-display text-[30px] leading-none text-ink">
              {formatPrice(product.price)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-sm text-muted/60 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="rounded-full bg-sand/50 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-walnut">
                  Save {formatPrice(product.originalPrice - product.price)}
                </span>
              </>
            )}
          </div>
          <p className="mt-1.5 text-[10.5px] text-muted">
            Inclusive of all taxes. Complimentary delivery over {formatPrice(150000)}.
          </p>

          <p className="mt-5 text-[13.5px] leading-7 text-muted">{product.description}</p>

          {product.colors?.length > 0 && (
            <div className="mt-6">
              <div className="flex items-baseline justify-between">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-walnut">
                  Finish
                </p>
                <p className="text-[11px] text-muted">{product.colors[selectedColor].name}</p>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.colors.map((color, index) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(index)}
                    aria-label={color.name}
                    aria-pressed={selectedColor === index}
                    className={cn(
                      'grid h-9 w-9 place-items-center rounded-full ring-1 ring-inset ring-ink/10 transition-all duration-200',
                      selectedColor === index
                        ? 'ring-2 ring-walnut ring-offset-2 ring-offset-cream'
                        : 'hover:ring-wood',
                    )}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <QuantityStepper value={quantity} onChange={setQuantity} />
              <span className="text-[10.5px] leading-4 text-muted">
                {soldOut ? 'Currently unavailable' : 'In stock · ready to deliver'}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <Button
              fullWidth
              size="lg"
              disabled={soldOut}
              onClick={() => {
                addToCart(product, quantity)
                openCart()
              }}
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {soldOut ? 'Out of stock' : 'Add to bag'}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => toggleWishlist(product)}
              className="sm:px-6"
              aria-pressed={wished}
            >
              <Heart className={cn('h-4 w-4', wished && 'fill-current')} aria-hidden="true" />
              {wished ? 'Saved' : 'Save'}
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.12em] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-wood" aria-hidden="true" /> {product.specs.Warranty}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Ruler className="h-3.5 w-3.5 text-wood" aria-hidden="true" /> {product.specs.Dimensions}
            </span>
          </div>

          <div className="mt-7">
            <Accordion items={accordionItems} defaultOpen={0} />
          </div>

          <div className="mt-6 rounded-2xl bg-surface p-5 ring-1 ring-inset ring-line">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-wood">
                  Need to see it in person?
                </p>
                <p className="mt-1.5 text-[12.5px] text-ink">
                  Visit our Lahore flagship or book a private showroom appointment.
                </p>
              </div>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-walnut transition-colors hover:text-wood"
              >
                Book a visit
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="shell pb-16 sm:pb-20 lg:pb-24">
        <SectionHeading
          eyebrow="Complete the room"
          title="You may also like."
          action={<Button to={`/category/${product.category}`} variant="secondary" size="sm">View category</Button>}
        />
        <div className="mt-8">
          <ProductGrid products={related} columns={4} />
        </div>
      </div>
    </div>
  )
}
