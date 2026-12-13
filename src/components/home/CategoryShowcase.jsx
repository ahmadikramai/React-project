import { useCatalog } from '../../context/CatalogContext'
import ArrowLink from '../common/ArrowLink'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import CategoryCard from '../products/CategoryCard'

export default function CategoryShowcase() {
  const { categories } = useCatalog()
  const [first, second, third, fourth, fifth, sixth, seventh, eighth] = categories

  if (!categories.length) return null

  return (
    <section className="shell py-16 sm:py-20 lg:py-24">
      <SectionHeading
        eyebrow="Shop by category"
        title="Every room, considered."
        description="From deep sofas to quiet bedroom storage — furniture grouped the way you actually live."
        action={<ArrowLink to="/shop">Browse all furniture</ArrowLink>}
      />

      <Reveal className="mt-10 lg:mt-12">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <CategoryCard
            category={first}
            large
            className="col-span-2 min-h-[280px] sm:min-h-[340px] lg:min-h-[440px]"
          />
          <CategoryCard category={second} className="min-h-[280px] sm:min-h-[340px] lg:min-h-[440px]" />
          <div className="col-span-2 grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-1 lg:grid-cols-1 lg:gap-4">
            <CategoryCard category={third} className="min-h-[134px] lg:min-h-[212px]" />
            <CategoryCard category={fourth} className="min-h-[134px] lg:min-h-[212px]" />
          </div>

          <CategoryCard category={fifth} className="min-h-[200px] lg:min-h-[220px]" />
          <CategoryCard category={sixth} className="min-h-[200px] lg:min-h-[220px]" />
          <CategoryCard
            category={seventh}
            className="col-span-2 min-h-[200px] lg:col-span-1 lg:min-h-[220px]"
          />
          <CategoryCard category={eighth} className="col-span-2 min-h-[200px] lg:col-span-1 lg:min-h-[220px]" />
        </div>
      </Reveal>
    </section>
  )
}
