import { useCatalog } from '../../context/CatalogContext'
import { filterAndSortProducts } from '../../utils/catalog'
import ArrowLink from '../common/ArrowLink'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import ProductGrid from '../products/ProductGrid'

export default function BestSellers() {
  const { products, loading } = useCatalog()
  const bestSellers = filterAndSortProducts(products, { sort: 'featured' }).slice(0, 8)

  return (
    <section className="border-y border-line bg-surface py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <SectionHeading
          eyebrow="Most loved"
          title="The pieces our homes return to."
          description="Quietly popular, endlessly lived-in. These are the designs our customers keep coming back for."
          action={<ArrowLink to="/shop?sort=rating">Shop best sellers</ArrowLink>}
        />

        <Reveal className="mt-10 lg:mt-12">
          <ProductGrid products={bestSellers} loading={loading} skeletonCount={8} />
        </Reveal>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 sm:flex-row">
          <p className="max-w-md text-[12px] leading-6 text-muted">
            Every piece is covered by our 10-year frame warranty and a seven-day
            home trial. Delivered and assembled with care.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[9.5px] font-medium uppercase tracking-[0.16em] text-walnut">
            <span>Solid hardwood</span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span>Made to last</span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span>Free returns</span>
          </div>
        </div>
      </div>
    </section>
  )
}
