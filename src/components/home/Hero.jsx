import { ArrowDown, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'

const stats = [
  { value: '14 yrs', label: 'Of quiet craft' },
  { value: '12k+', label: 'Homes furnished' },
  { value: '4.9/5', label: 'From 1,800 reviews' },
]

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-walnut-deep">
      <img
        src="/images/hero-main.jpg"
        alt="A warm, considered living room with a deep sofa, oak tables and soft natural light"
        className="hero-image absolute inset-0 -z-20 h-full w-full object-cover object-center"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-walnut-deep/92 via-walnut-deep/72 to-walnut-deep/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-walnut-deep/70 to-transparent"
        aria-hidden="true"
      />

      <div className="shell relative flex min-h-[calc(100svh-108px)] flex-col justify-center py-20 sm:py-24 lg:min-h-[680px] lg:py-28">
        <div className="max-w-2xl">
          <p className="animate-fade-up flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-sand/90">
            <span className="h-px w-8 bg-sand/60" aria-hidden="true" />
            The WOODORA Collection
          </p>

          <h1
            className="animate-fade-up mt-6 text-[clamp(2.7rem,7vw,4.9rem)] leading-[1.02] text-cream"
            style={{ animationDelay: '90ms' }}
          >
            Designed for Living.
            <br />
            <span className="italic text-sand">Crafted for Life.</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-lg text-[14px] leading-7 text-cream/70 sm:text-[15px]"
            style={{ animationDelay: '180ms' }}
          >
            Furniture made slowly, with solid woods and honest materials — pieces
            that settle into your home and only get better with time.
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '260ms' }}
          >
            <Button to="/shop" size="lg" variant="sand">
              Explore the collection
            </Button>
            <Button to="/about" size="lg" variant="outline-light">
              Our story
            </Button>
          </div>

          <div
            className="animate-fade-up mt-12 flex items-center gap-4 border-t border-cream/15 pt-7"
            style={{ animationDelay: '340ms' }}
          >
            <div className="flex -space-x-2.5" aria-hidden="true">
              {['/images/rooms/living.jpg', '/images/rooms/bedroom.jpg', '/images/rooms/dining.jpg'].map(
                (image) => (
                  <img
                    key={image}
                    src={image}
                    alt=""
                    loading="lazy"
                    className="h-9 w-9 rounded-full border-2 border-walnut-deep object-cover"
                  />
                ),
              )}
            </div>
            <div>
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-3 w-3 fill-sand text-sand" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-1 text-[10.5px] tracking-wide text-cream/60">
                Loved by 12,000+ homes across Pakistan
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 hidden items-end justify-between gap-8 lg:mt-16 lg:flex">
          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-cream/50 transition-colors hover:text-cream"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/25 transition-colors group-hover:border-cream/70">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            Scroll to discover
          </Link>

          <dl className="flex items-center gap-10 border-l border-cream/15 pl-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-xl text-cream">{stat.value}</dt>
                <dd className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-cream/45">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
