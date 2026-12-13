import Breadcrumb from '../components/common/Breadcrumb'
import ProductListing from '../components/products/ProductListing'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function Shop() {
  useDocumentTitle('Shop All Furniture')

  return (
    <div>
      <div className="border-b border-line bg-surface">
        <div className="shell py-9 sm:py-12 lg:py-14">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shop' }]} />
          <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
                The full collection
              </p>
              <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-ink">
                Furniture for the way
                <br className="hidden sm:block" /> you actually live.
              </h1>
            </div>
            <p className="max-w-sm text-[13px] leading-7 text-muted md:pb-2 md:text-right">
              Twenty-five considered pieces across sofas, beds, dining, storage
              and more. Filter by room, price or simply browse.
            </p>
          </div>
        </div>
      </div>

      <div className="shell py-9 sm:py-11 lg:py-14">
        <ProductListing />
      </div>
    </div>
  )
}
