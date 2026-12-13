import { cn } from '../../utils/format'
import ProductCard from './ProductCard'

function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] rounded-2xl bg-line/55" />
      <div className="mt-4 h-2 w-1/3 rounded-full bg-line/60" />
      <div className="mt-3 h-3 w-3/4 rounded-full bg-line/60" />
      <div className="mt-2 h-2 w-1/2 rounded-full bg-line/45" />
      <div className="mt-3 h-3 w-1/4 rounded-full bg-line/60" />
    </div>
  )
}

export default function ProductGrid({
  products = [],
  loading = false,
  skeletonCount = 8,
  columns = 4,
  className,
}) {
  const gridColumns =
    columns === 3
      ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'

  return (
    <div
      className={cn(
        'grid gap-x-4 gap-y-9 sm:gap-x-5 sm:gap-y-10 lg:gap-x-6 lg:gap-y-12',
        gridColumns,
        className,
      )}
    >
      {loading
        ? Array.from({ length: skeletonCount }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))
        : products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
    </div>
  )
}
