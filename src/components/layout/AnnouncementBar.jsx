import { Sparkles } from 'lucide-react'
import { siteInfo } from '../../data/site'

export default function AnnouncementBar() {
  return (
    <div className="bg-walnut-deep text-cream">
      <div className="shell relative flex h-9 items-center justify-center md:justify-between">
        <p className="hidden items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.16em] text-cream/50 md:flex">
          <span className="inline-block h-1 w-1 rounded-full bg-sand/70" aria-hidden="true" />
          Thoughtfully made for Pakistani homes since 2012
        </p>

        <p className="flex items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.15em] text-cream/85">
          <Sparkles className="h-3 w-3 text-sand" aria-hidden="true" />
          Complimentary delivery on orders over Rs. 150,000
        </p>

        <a
          href={siteInfo.phoneHref}
          className="hidden items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.16em] text-cream/50 transition-colors hover:text-cream md:flex"
        >
          Need help? {siteInfo.phone}
        </a>
      </div>
    </div>
  )
}
