import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import { useCatalog } from '../context/CatalogContext'
import ProductListing from '../components/products/ProductListing'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function Category() {
  const { slug } = useParams()
  const { categories, loading } = useCatalog()
  const category = categories.find((item) => item.slug === slug)
  useDocumentTitle(category ? category.name : loading ? 'Collection' : 'Collection Not Found')

  if (!loading && !category) {
    return (
      <div className="shell flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
          Category not found
        </p>
        <h1 className="mt-4 max-w-lg text-[clamp(2rem,4vw,3rem)] leading-tight text-ink">
          This collection has moved.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted">
          We could not find that category. Browse the full collection or head
          back home to start again.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/shop">Browse all furniture</Button>
          <Button to="/" variant="secondary">
            Back to home
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="relative isolate overflow-hidden bg-walnut-deep">
        <img
          src={category?.image || '/images/hero-secondary.jpg'}
          alt={category ? `${category.name} by WOODORA` : 'WOODORA collection'}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-walnut-deep/92 via-walnut-deep/70 to-walnut-deep/30"
          aria-hidden="true"
        />
        <div className="shell py-12 sm:py-16 lg:py-20">
          <Breadcrumb
            tone="light"
            items={[
              { label: 'Home', to: '/' },
              { label: 'Shop', to: '/shop' },
              { label: category?.name || 'Collection' },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.3em] text-sand/85">
              {category?.tagline || 'The collection'}
            </p>
            <h1 className="mt-3 text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.04] text-cream">
              {category?.name || 'Collection'}
            </h1>
            <p className="mt-4 max-w-xl text-[13px] leading-7 text-cream/65 sm:text-sm">
              {category?.description ||
                'Considered pieces, made with solid materials and built to be lived with.'}
            </p>
            <p className="mt-5 text-[9.5px] font-medium uppercase tracking-[0.18em] text-cream/45">
              {category?.productCount ?? 0} pieces in this edit
            </p>
          </div>
        </div>
      </div>

      <div className="shell py-9 sm:py-11 lg:py-14">
        <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-5 text-[11px] text-muted">
          <Link to="/shop" className="font-medium text-walnut underline decoration-line underline-offset-4 hover:text-wood">
            All furniture
          </Link>
          <span className="text-line" aria-hidden="true">/</span>
          <span>{category?.name}</span>
          <span className="text-line" aria-hidden="true">/</span>
          <span>Delivered nationwide</span>
        </div>

        <ProductListing category={slug} lockCategory pageSize={8} showSearch={false} />
      </div>
    </div>
  )
}
