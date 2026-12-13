import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import Accordion from '../components/common/Accordion'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import Reveal from '../components/common/Reveal'
import SectionHeading from '../components/common/SectionHeading'
import { faqs, showrooms, siteInfo } from '../data/site'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { cn } from '../utils/format'

const subjects = [
  'General enquiry',
  'Delivery',
  'Returns',
  'Warranty',
  'Order Tracking',
  'Trade Enquiry',
  'Showroom appointment',
]

const initialForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

function ContactDetail({ icon: Icon, label, value, href, external }) {
  const content = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand/35 text-walnut transition-colors duration-300 group-hover:bg-walnut group-hover:text-sand">
        <Icon className="h-[17px] w-[17px]" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
          {label}
        </span>
        <span className="mt-1 block text-[13px] leading-5 text-ink">{value}</span>
      </span>
    </>
  )

  if (!href) {
    return <div className="flex items-start gap-3.5">{content}</div>
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="group flex items-start gap-3.5"
    >
      {content}
    </a>
  )
}

export default function Contact() {
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState({
    ...initialForm,
    subject: searchParams.get('topic') || '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  useDocumentTitle('Contact Us')

  const update = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }))
    setErrors((previous) => ({ ...previous, [field]: undefined }))
    if (sent) setSent(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = {}

    if (form.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (form.phone && !/^[0-9+\-\s()]{7,20}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.'
    if (!form.subject) next.subject = 'Please choose a subject.'
    if (form.message.trim().length < 15) next.message = 'Tell us a little more — at least 15 characters.'

    if (Object.keys(next).length > 0) {
      setErrors(next)
      const firstError = document.querySelector('[aria-invalid="true"]')
      firstError?.focus()
      return
    }

    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      setSent(true)
      setForm(initialForm)
      toast.success('Message sent — thank you', {
        description: 'A member of our team will reply within one working day.',
      })
    }, 900)
  }

  return (
    <div>
      <div className="border-b border-line bg-surface">
        <div className="shell py-10 sm:py-14">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
                We are here to help
              </p>
              <h1 className="mt-3 text-[clamp(2.1rem,4.5vw,3.4rem)] leading-[1.04] text-ink">
                Let's talk about
                <br className="hidden sm:block" /> your space.
              </h1>
            </div>
            <p className="max-w-md text-[13px] leading-7 text-muted lg:pb-2">
              Whether it is a single chair or a whole home, our team can help with
              sizing, fabrics, delivery and everything in between.
            </p>
          </div>
        </div>
      </div>

      <div className="shell py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-display text-2xl text-ink">Send us a note</h2>
              <p className="mt-1.5 text-[12px] leading-6 text-muted">
                Fill in the form and we will reply within one working day.
              </p>

              {sent && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#56745a]/10 p-4 text-[12px] leading-5 text-[#4c6850]" role="status">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Thank you — your message is with our team. We will reply by
                    email shortly.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="field-label">Full name</label>
                  <input
                    id="contact-name"
                    autoComplete="name"
                    value={form.name}
                    onChange={update('name')}
                    className="field"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && <p id="contact-name-error" className="field-error" role="alert">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="field-label">Email address</label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update('email')}
                    className="field"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && <p id="contact-email-error" className="field-error" role="alert">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="field-label">
                    Phone <span className="font-normal normal-case tracking-normal text-muted/60">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    className="field"
                    placeholder="+92 300 1234567"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  />
                  {errors.phone && <p id="contact-phone-error" className="field-error" role="alert">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="field-label">Subject</label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={update('subject')}
                    className="select-field"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  >
                    <option value="">How can we help?</option>
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                  {errors.subject && <p id="contact-subject-error" className="field-error" role="alert">{errors.subject}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="field-label">Your message</label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    value={form.message}
                    onChange={update('message')}
                    className={cn('field resize-none')}
                    placeholder="Tell us about the piece, room or question you have in mind."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  />
                  {errors.message && <p id="contact-message-error" className="field-error" role="alert">{errors.message}</p>}
                  <p className="mt-1.5 text-[10px] text-muted/60">
                    {form.message.trim().length}/15 minimum characters
                  </p>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-[10px] leading-5 text-muted/70">
                    By sending this form you agree to our privacy policy. We never
                    share your details.
                  </p>
                  <Button type="submit" loading={loading} className="shrink-0">
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    Send message
                  </Button>
                </div>
              </form>
            </div>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={80}>
              <div className="rounded-2xl bg-walnut p-6 text-cream sm:p-7">
                <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-sand/80">
                  Talk to a person
                </p>
                <p className="mt-2 font-display text-xl leading-snug text-cream">
                  Real answers, from people who know the furniture.
                </p>

                <div className="mt-6 space-y-5">
                  <ContactDetail icon={Phone} label="Call us" value={siteInfo.phone} href={siteInfo.phoneHref} />
                  <ContactDetail icon={MessageCircle} label="WhatsApp" value={siteInfo.whatsapp} href={siteInfo.whatsappHref} external />
                  <ContactDetail icon={Mail} label="Email" value={siteInfo.email} href={siteInfo.emailHref} />
                  <ContactDetail icon={MapPin} label="Flagship" value={siteInfo.address} href="https://maps.google.com/?q=MM+Alam+Road+Gulberg+III+Lahore" external />
                  <ContactDetail icon={Clock} label="Opening hours" value={siteInfo.hours} />
                </div>

                <div className="mt-6 border-t border-cream/10 pt-5">
                  <p className="text-[10.5px] leading-5 text-cream/45">
                    Showroom visits are welcome without an appointment. For fabric
                    consultations, we recommend booking ahead.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-wood">
                  A little reading
                </p>
                <h3 className="mt-2 font-display text-xl text-ink">Common questions</h3>
                <Accordion
                  className="mt-4"
                  defaultOpen={0}
                  items={faqs.slice(0, 4).map((faq) => ({ title: faq.question, content: faq.answer }))}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="border-t border-line bg-surface py-14 sm:py-16 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Come and visit"
            title="Our showrooms."
            description="See the pieces in person, feel the materials and talk through your space with an advisor."
          />

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {showrooms.map((showroom) => (
              <div key={showroom.city} className="overflow-hidden rounded-2xl border border-line bg-cream">
                <div className="relative h-[220px] overflow-hidden sm:h-[260px]">
                  <img
                    src={showroom.image}
                    alt={`WOODORA ${showroom.city} showroom`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-walnut">
                    {showroom.label}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-[22px] text-ink">{showroom.city}</h3>
                  <p className="mt-2 text-[12.5px] leading-6 text-muted">{showroom.address}</p>
                  <p className="mt-1 text-[12px] text-muted">{showroom.phone}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-wood">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {showroom.hours}
                  </p>
                  <a
                    href={showroom.mapHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-walnut transition-colors hover:text-wood"
                  >
                    Get directions
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
