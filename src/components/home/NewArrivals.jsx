import { useCatalog } from '../../context/CatalogContext'
import ArrowLink from '../common/ArrowLink'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import ProductCard from '../products/ProductCard'

export default function NewArrivals() {
  const { products, loading } = useCatalog()
  const arrivals = products
    .filter((product) => product.newArrival)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4)

  return (
    <section className="shell py-16 sm:py-20 lg:py-24">
      <SectionHeading
        eyebrow="Just arrived"
        title="New in the atelier."
        description="Fresh silhouettes and new finishes, added slowly as each piece is ready."
        action={<ArrowLink to="/shop?sort=newest">Shop new arrivals</ArrowLink>}
      />

      <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-[28px] bg-[#efebe4]">
            <img
              src={arrivals[0]?.image || '/images/hero-secondary.jpg'}
              alt={arrivals[0]?.name || 'A newly arrived WOODORA piece'}
              loading="lazy"
              className="aspect-[5/6] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-walnut-deep/85 to-transparent p-6 pt-16 text-cream">
              <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-sand/85">
                New this season
              </p>
              <p className="mt-2 font-display text-2xl leading-tight sm:text-[30px]">
                {arrivals[0]?.name || 'The new collection'}
              </p>
              <p className="mt-1 text-[11px] text-cream/60">{arrivals[0]?.material}</p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-[4/5] rounded-2xl bg-line/55" />
                  <div className="mt-4 h-2 w-1/3 rounded-full bg-line/60" />
                  <div className="mt-3 h-3 w-3/4 rounded-full bg-line/60" />
                </div>
              ))
            : arrivals.slice(1, 5).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      </div>
    </section>
  )
}
