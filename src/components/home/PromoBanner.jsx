import { Check } from 'lucide-react'
import Button from '../common/Button'
import Reveal from '../common/Reveal'

const points = [
  'White-glove delivery and assembly',
  'Seven-day home trial on stock pieces',
  'Solid woods, honest materials',
]

export default function PromoBanner() {
  return (
    <section className="shell py-16 sm:py-20 lg:py-24">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[28px] bg-walnut-deep">
          <div className="grid lg:grid-cols-2">
            <div className="relative z-10 flex flex-col justify-center px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
              <p className="flex items-center gap-3 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-sand/85">
                <span className="h-px w-7 bg-sand/50" aria-hidden="true" />
                The living room edit
              </p>
              <h2 className="mt-5 max-w-md font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] text-cream">
                Make Room for
                <br />
                <span className="italic text-sand">Better Living.</span>
              </h2>
              <p className="mt-4 max-w-sm text-[13px] leading-7 text-cream/60">
                Pieces designed to be lived with, not just looked at. Deep seats,
                warm timber and textures that soften the room around them.
              </p>

              <ul className="mt-7 space-y-2.5">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-[12px] text-cream/70">
                    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-sand/20 text-sand">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button to="/category/sofas" variant="sand">
                  Shop living room
                </Button>
                <Button to="/shop" variant="outline-light">
                  View all pieces
                </Button>
              </div>

              <p className="mt-9 text-[9px] font-medium uppercase tracking-[0.18em] text-cream/30">
                Complimentary delivery over Rs. 150,000
              </p>
            </div>

            <div className="relative min-h-[320px] lg:min-h-[560px]">
              <img
                src="/images/promo-living.jpg"
                alt="A layered living room with a woven sofa, oak coffee table and warm lighting"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-walnut-deep/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-walnut-deep/40 lg:via-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-wood/20 blur-3xl"
            aria-hidden="true"
          />
        </div>
      </Reveal>
    </section>
  )
}
