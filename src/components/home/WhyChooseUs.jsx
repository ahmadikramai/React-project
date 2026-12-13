import { Gem, Heart, PenLine, Truck } from 'lucide-react'
import { benefits } from '../../data/site'
import ArrowLink from '../common/ArrowLink'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const icons = { gem: Gem, pen: PenLine, truck: Truck, heart: Heart }

export default function WhyChooseUs() {
  return (
    <section className="shell py-16 sm:py-20 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-[28px] bg-[#efebe4]">
              <img
                src="/images/about-craft.jpg"
                alt="A craftsman's hands finishing a solid oak surface in the WOODORA workshop"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden max-w-[230px] rounded-2xl bg-walnut p-5 text-cream shadow-float sm:block lg:-right-8">
              <p className="font-display text-[34px] leading-none text-sand">14</p>
              <p className="mt-2 text-[10px] font-medium uppercase leading-5 tracking-[0.16em] text-cream/70">
                Years of making furniture worth keeping
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Why WOODORA"
            title="Built with patience. Bought with confidence."
            description="We work with a small number of workshops, choose materials that age beautifully, and stand behind every piece we make."
          />

          <div className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = icons[benefit.icon] || Gem
              return (
                <Reveal key={benefit.number} delay={index * 70}>
                  <div className="group">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-sand/35 text-walnut transition-colors duration-300 group-hover:bg-walnut group-hover:text-sand">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-muted/60">
                        {benefit.number}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-display text-[19px] leading-snug text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-6 text-muted">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-9 border-t border-line pt-7">
            <ArrowLink to="/about">Meet the people behind the pieces</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
