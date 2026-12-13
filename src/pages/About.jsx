import { ArrowRight, Leaf, Ruler, TreePine, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Breadcrumb from '../components/common/Breadcrumb'
import Reveal from '../components/common/Reveal'
import SectionHeading from '../components/common/SectionHeading'
import useDocumentTitle from '../hooks/useDocumentTitle'

const values = [
  {
    icon: TreePine,
    title: 'Materials that age well',
    text: 'Solid oak, elm and beech from responsibly managed forests. Full-grain leather and natural fabrics chosen for how they soften, not just how they look on day one.',
  },
  {
    icon: Ruler,
    title: 'Proportion over trend',
    text: 'We draw slowly. Every silhouette is tested for comfort, scale and the way real rooms work — so a piece still feels right a decade later.',
  },
  {
    icon: Users,
    title: 'A small circle of makers',
    text: 'We work with a handful of family-run workshops in Lahore and Gujrat. Long relationships mean consistent quality and fair, skilled work.',
  },
  {
    icon: Leaf,
    title: 'Made to be kept',
    text: 'Repairable finishes, replaceable covers and honest joinery. The most sustainable furniture is the furniture you never need to replace.',
  },
]

const milestones = [
  { year: '2012', title: 'A workshop in Lahore', text: 'Two makers, a small studio and a belief that furniture should be made to last.' },
  { year: '2016', title: 'The first collection', text: 'Twelve pieces, all solid wood, launched from a single showroom on MM Alam Road.' },
  { year: '2020', title: 'A considered supply chain', text: 'Direct partnerships with family-run workshops across Punjab.' },
  { year: '2026', title: '12,000 homes later', text: 'Still small by choice. Still drawing every piece by hand.' },
]

export default function About() {
  useDocumentTitle('Our Story')

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-walnut-deep">
        <img
          src="/images/about-hero.jpg"
          alt="The WOODORA workshop, with timber, tools and natural light"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-walnut-deep/92 via-walnut-deep/70 to-walnut-deep/30"
          aria-hidden="true"
        />
        <div className="shell py-14 sm:py-20 lg:py-28">
          <Breadcrumb tone="light" items={[{ label: 'Home', to: '/' }, { label: 'Our story' }]} />
          <div className="mt-7 max-w-2xl">
            <p className="flex items-center gap-3 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-sand/85">
              <span className="h-px w-8 bg-sand/50" aria-hidden="true" />
              Since 2012
            </p>
            <h1 className="mt-5 text-[clamp(2.3rem,5.5vw,4rem)] leading-[1.04] text-cream">
              Slow furniture,
              <br />
              <span className="italic text-sand">for real life.</span>
            </h1>
            <p className="mt-5 max-w-lg text-[13.5px] leading-7 text-cream/65 sm:text-[14.5px]">
              WOODORA began with a simple frustration: beautiful furniture was
              either unaffordable or built to be replaced. We set out to make the
              opposite — considered pieces, honestly made, at a price that makes
              sense for a real home.
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="flex items-center gap-3 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
                <span className="h-px w-7 bg-wood/50" aria-hidden="true" />
                Our beginning
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.5vw,2.8rem)] leading-[1.1] text-ink">
                We started with a table.
              </h2>
              <div className="mt-5 space-y-4 text-[13.5px] leading-7 text-muted">
                <p>
                  The first piece we ever made was a dining table for a friend
                  who had spent a year looking for one that felt worth the money.
                  It was solid elm, finished by hand, and it is still in daily use
                  more than a decade later.
                </p>
                <p>
                  That table set the rules we still work by: start with honest
                  materials, draw a silhouette that will still feel right in ten
                  years, and finish every surface as though it is going into our
                  own home.
                </p>
                <p>
                  Today we work with a small circle of workshops across Punjab.
                  We do not chase seasons or trends. We add pieces slowly, when we
                  are certain they are worth keeping.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-7">
                {[
                  { value: '14', label: 'Years making' },
                  { value: '12k+', label: 'Homes furnished' },
                  { value: '9', label: 'Workshop partners' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-[28px] leading-none text-walnut">{stat.value}</p>
                    <p className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <img
                src="/images/about-craft.jpg"
                alt="Hand-finishing a solid oak edge"
                loading="lazy"
                className="col-span-2 aspect-[16/11] w-full rounded-2xl object-cover"
              />
              <img
                src="/images/about-studio.jpg"
                alt="Fabric swatches and wood samples in the WOODORA studio"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <img
                src="/images/rooms/dining.jpg"
                alt="A finished WOODORA dining room"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="What we believe"
            title="Four things we refuse to compromise."
            description="Not a manifesto — just the standards that decide what we make and how we make it."
            align="center"
          />

          <div className="mt-11 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 70}>
                <div className="border-t border-line pt-6">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-wood" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-[9px] font-semibold tracking-[0.2em] text-muted/50">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[20px] leading-snug text-ink">{title}</h3>
                  <p className="mt-2 text-[12px] leading-6 text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="The journey"
            title="A quiet kind of growth."
            description="We have grown slowly, on purpose — one piece, one relationship, one room at a time."
            action={<Button to="/contact" variant="secondary" size="sm">Visit a showroom</Button>}
          />

          <div>
            {milestones.map((milestone, index) => (
              <Reveal key={milestone.year} delay={index * 60}>
                <div className="grid grid-cols-[64px_1fr] gap-5 border-t border-line py-6 sm:grid-cols-[92px_1fr]">
                  <p className="font-display text-xl text-wood">{milestone.year}</p>
                  <div>
                    <h3 className="font-display text-[19px] leading-snug text-ink">{milestone.title}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-6 text-muted">{milestone.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell pb-16 sm:pb-20 lg:pb-24">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[28px] bg-walnut-deep">
            <img
              src="/images/hero-secondary.jpg"
              alt="A warm WOODORA living room"
              loading="lazy"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-walnut-deep/80" aria-hidden="true" />
            <div className="flex flex-col items-start justify-between gap-6 px-6 py-14 sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-16">
              <div className="max-w-xl">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.3em] text-sand/85">
                  Come and sit with us
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.7rem)] leading-[1.12] text-cream">
                  Some things are better felt in person.
                </h2>
                <p className="mt-3 text-[13px] leading-7 text-cream/60">
                  Visit our Lahore flagship to see the full material library, or
                  book a private appointment with one of our design advisors.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button to="/contact" variant="sand">
                  Book an appointment
                </Button>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-2 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-cream/70 transition-colors hover:text-cream"
                >
                  Browse the collection
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
