import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import rooms from '../../data/rooms'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

export default function ShopByRoom() {
  return (
    <section className="border-y border-line bg-surface py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <SectionHeading
          eyebrow="Shop by room"
          title="Start with the room you live in most."
          description="Considered furniture for the four spaces that shape your everyday."
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-12 lg:grid-cols-4">
          {rooms.map((room, index) => (
            <Reveal key={room.id} delay={index * 80}>
              <Link
                to={room.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-walnut ring-1 ring-inset ring-ink/5"
              >
                <img
                  src={room.image}
                  alt={room.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.055]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/90 via-walnut-deep/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                  <p className="text-[8.5px] font-semibold uppercase tracking-[0.24em] text-sand/80">
                    {room.tagline}
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <h3 className="font-display text-[22px] leading-tight text-cream">
                      {room.shortTitle}
                    </h3>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-cream/30 text-cream transition-all duration-300 group-hover:border-cream group-hover:bg-cream group-hover:text-walnut">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-2 max-h-0 overflow-hidden text-[11.5px] leading-5 text-cream/0 transition-all duration-500 group-hover:max-h-20 group-hover:text-cream/60">
                    {room.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
