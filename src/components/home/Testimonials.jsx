import { useState } from 'react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import testimonials from '../../data/testimonials'
import { cn } from '../../utils/format'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import StarRating from '../common/StarRating'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const total = testimonials.length
  const current = testimonials[active]

  const go = (direction) => {
    setActive((previous) => (previous + direction + total) % total)
  }

  return (
    <section className="texture-walnut relative overflow-hidden py-16 text-cream sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-wood/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sand/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative">
        <SectionHeading
          tone="light"
          eyebrow="From our homes"
          title="Words from the people who live with our work."
          description="Real notes from customers across Pakistan — shared with their permission."
        />

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="relative rounded-[28px] border border-cream/10 bg-cream/[0.04] p-6 backdrop-blur-sm sm:p-9">
              <Quote
                className="h-8 w-8 text-sand/50"
                strokeWidth={1.2}
                aria-hidden="true"
              />
              <div key={current.id} className="animate-fade-in">
                <StarRating rating={current.rating} tone="light" size={14} className="mt-4" />
                <p className="mt-4 font-display text-xl italic leading-relaxed text-cream/90 sm:text-[23px]">
                  “{current.quote}”
                </p>
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-cream/10 pt-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-sand text-[12px] font-semibold tracking-wide text-walnut">
                      {current.initials}
                    </span>
                    <div>
                      <p className="text-[13px] font-medium text-cream">{current.name}</p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-cream/40">
                        {current.location} · {current.purchased}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      aria-label="Previous testimonial"
                      className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 text-cream/70 transition-colors hover:border-sand hover:bg-sand hover:text-walnut"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      aria-label="Next testimonial"
                      className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 text-cream/70 transition-colors hover:border-sand hover:bg-sand hover:text-walnut"
                    >
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-sand/70">
              A few of their stories
            </p>
            <div className="mt-4 space-y-2">
              {testimonials.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                  className={cn(
                    'group flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-all duration-300',
                    active === index
                      ? 'border-sand/40 bg-cream/[0.07]'
                      : 'border-transparent hover:border-cream/10 hover:bg-cream/[0.03]',
                  )}
                >
                  <span
                    className={cn(
                      'grid h-8 w-8 shrink-0 place-items-center rounded-full text-[10px] font-semibold',
                      active === index
                        ? 'bg-sand text-walnut'
                        : 'bg-cream/10 text-cream/60',
                    )}
                  >
                    {item.initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-medium text-cream/85">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] text-cream/35">
                      {item.name} · {item.location}
                    </span>
                  </span>
                  <span className="shrink-0 text-[10px] tabular-nums text-cream/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-4 border-t border-cream/10 pt-6">
              <p className="font-display text-3xl text-cream">4.9</p>
              <div>
                <StarRating rating={5} tone="light" size={12} />
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-cream/40">
                  Average from 1,800+ verified reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
