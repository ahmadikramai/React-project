import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { footerLinks, siteInfo } from '../../data/site'
import { formatPrice } from '../../utils/format'
import Logo from '../common/Logo'
import NewsletterForm from '../common/NewsletterForm'
import SocialLinks from '../common/SocialLinks'

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-sand/75">
        {title}
      </p>
      <ul className="mt-5 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="text-[12.5px] leading-6 text-cream/55 transition-colors duration-200 hover:text-cream"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="texture-walnut text-cream">
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-10 border-b border-cream/10 pb-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20 lg:pb-16">
          <div>
            <p className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-sand/75">
              <span className="h-px w-7 bg-sand/40" aria-hidden="true" />
              The WOODORA letter
            </p>
            <h2 className="mt-4 max-w-md font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.15] text-cream">
              A quieter kind of inbox.
            </h2>
            <p className="mt-3 max-w-md text-[13px] leading-6 text-cream/50">
              Occasional notes on craft, new collections and the homes we love.
              Join a community that takes its time.
            </p>
          </div>
          <NewsletterForm variant="dark" buttonLabel="Join the circle" />
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-12 md:grid-cols-3 lg:grid-cols-6 lg:pt-16">
          <div className="col-span-2 md:col-span-3 lg:col-span-2 lg:pr-10">
            <Logo inverted />
            <p className="mt-6 max-w-xs text-[13px] leading-7 text-cream/50">
              Timeless furniture, thoughtfully designed and crafted for modern
              living. Made for the way you actually live.
            </p>
            <SocialLinks inverted className="mt-6" />
            <p className="mt-7 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-cream/35">
              <span className="h-1.5 w-1.5 rounded-full bg-sand/70" aria-hidden="true" />
              Free delivery over {formatPrice(150000)}
            </p>
          </div>

          <FooterColumn title="Quick links" links={footerLinks.quickLinks} />
          <FooterColumn title="Shop" links={footerLinks.shopLinks} />
          <FooterColumn title="Customer care" links={footerLinks.supportLinks} />

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-sand/75">
              Visit us
            </p>
            <ul className="mt-5 space-y-4 text-[12.5px] leading-6 text-cream/55">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand/60" aria-hidden="true" />
                <span>
                  12-C, MM Alam Road,
                  <br />
                  Gulberg III, Lahore
                </span>
              </li>
              <li>
                <a
                  href={siteInfo.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-cream"
                >
                  <Phone className="h-4 w-4 shrink-0 text-sand/60" aria-hidden="true" />
                  {siteInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteInfo.emailHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-cream"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sand/60" aria-hidden="true" />
                  {siteInfo.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sand/60" aria-hidden="true" />
                <span>{siteInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 pt-6 text-[10px] leading-5 text-cream/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} WOODORA Furniture Atelier. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Lahore · Karachi</span>
            <span className="hidden h-3 w-px bg-cream/15 sm:block" aria-hidden="true" />
            <span>Crafted with care in Pakistan</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
