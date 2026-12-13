import NewsletterForm from '../common/NewsletterForm'
import Reveal from '../common/Reveal'

export default function NewsletterSection() {
  return (
    <section className="shell py-16 sm:py-20 lg:py-24">
      <Reveal>
        <div className="grid overflow-hidden rounded-[28px] border border-line bg-surface lg:grid-cols-2">
          <div className="relative min-h-[260px] lg:min-h-[420px]">
            <img
              src="/images/about-studio.jpg"
              alt="The WOODORA studio, with fabric swatches, wood samples and sketches"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14">
            <p className="flex items-center gap-3 text-[9.5px] font-semibold uppercase tracking-[0.28em] text-wood">
              <span className="h-px w-7 bg-wood/50" aria-hidden="true" />
              Join the circle
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.12] text-ink">
              A quieter kind of inbox.
            </h2>
            <p className="mt-3 max-w-md text-[13px] leading-7 text-muted">
              New collections, care notes and the occasional invitation to a
              showroom evening. Sent rarely, written thoughtfully.
            </p>
            <NewsletterForm className="mt-7" buttonLabel="Subscribe" />
            <p className="mt-5 text-[9px] font-medium uppercase tracking-[0.16em] text-muted/60">
              No noise · Unsubscribe anytime
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
