import { useState } from 'react'
import { Check, ChevronLeft, CreditCard, Lock, ShoppingBag, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import { useCatalog } from '../context/CatalogContext'
import { useShop } from '../context/ShopContext'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { cn, formatPrice } from '../utils/format'

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  notes: '',
  payment: 'cod',
  cardName: '',
  cardNumber: '',
  cardExpiry: '',
  cardCvc: '',
}

const cities = ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Other']

export default function Checkout() {
  const { cartItems, cartCount, subtotal, shipping, total, clearCart } = useShop()
  const { getCategoryName } = useCatalog()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [order, setOrder] = useState(null)
  useDocumentTitle('Checkout')

  const update = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }))
    setErrors((previous) => ({ ...previous, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (form.firstName.trim().length < 2) next.firstName = 'Please enter your first name.'
    if (form.lastName.trim().length < 2) next.lastName = 'Please enter your last name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!/^[0-9+\-\s()]{7,20}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.'
    if (form.address.trim().length < 8) next.address = 'Please enter your full delivery address.'
    if (!form.city) next.city = 'Please select your city.'
    if (form.postalCode && !/^[0-9]{4,6}$/.test(form.postalCode.trim())) next.postalCode = 'Enter a valid postal code.'

    if (form.payment === 'card') {
      if (form.cardName.trim().length < 3) next.cardName = 'Enter the name on your card.'
      if (!/^[0-9\s]{15,19}$/.test(form.cardNumber.trim())) next.cardNumber = 'Enter a valid card number.'
      if (!/^(0[1-9]|1[0-2])\s?\/\s?[0-9]{2}$/.test(form.cardExpiry.trim())) next.cardExpiry = 'Use MM/YY.'
      if (!/^[0-9]{3,4}$/.test(form.cardCvc.trim())) next.cardCvc = 'Enter a valid CVC.'
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) {
      toast.error('Please check the highlighted fields')
      const firstError = document.querySelector('[aria-invalid="true"]')
      firstError?.focus()
      return
    }

    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      setOrder({
        number: `WD-${Math.floor(100000 + Math.random() * 899999)}`,
        email: form.email.trim(),
        total,
      })
      clearCart()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      toast.success('Order placed — thank you', {
        description: 'Our team will confirm your delivery window shortly.',
      })
    }, 1100)
  }

  if (order) {
    return (
      <div className="shell flex min-h-[70vh] items-center justify-center py-16">
        <div className="w-full max-w-xl text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#56745a]/12 text-[#56745a]">
            <Check className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
          </div>
          <p className="mt-6 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
            Order confirmed
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-tight text-ink">
            Thank you, {form.firstName.trim()}.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
            Your order <span className="font-semibold text-ink">#{order.number}</span> has been
            placed. We will email {order.email} with confirmation, and our team will call
            to arrange your delivery window.
          </p>

          <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-line bg-surface p-5 text-left">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-muted">Order total</span>
              <span className="font-semibold text-ink">{formatPrice(order.total)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[12px]">
              <span className="text-muted">Payment</span>
              <span className="font-medium text-ink">
                {form.payment === 'cod' ? 'Cash on delivery' : 'Card'}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[12px]">
              <span className="text-muted">Estimated delivery</span>
              <span className="font-medium text-ink">7–12 working days</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/shop">Continue shopping</Button>
            <Button to="/contact" variant="secondary">
              Contact our team
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="shell py-12 sm:py-16">
        <EmptyState
          icon={<ShoppingBag className="h-7 w-7" strokeWidth={1.3} aria-hidden="true" />}
          eyebrow="Nothing to check out"
          title="Your bag is still empty."
          description="Add a piece or two to your bag and your checkout details will be waiting here."
          action={<Button to="/shop">Explore the collection</Button>}
          secondaryAction={<Button to="/wishlist" variant="ghost">View wishlist</Button>}
        />
      </div>
    )
  }

  return (
    <div className="shell py-9 sm:py-12 lg:py-16">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Bag', to: '/cart' }, { label: 'Checkout' }]}
      />

      <div className="mt-6 border-b border-line pb-6">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.3em] text-wood">
          Almost home
        </p>
        <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-tight text-ink">Checkout.</h1>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-14">
        <div className="space-y-8">
          <fieldset>
            <legend className="font-display text-xl text-ink">Contact details</legend>
            <p className="mt-1 text-[11.5px] text-muted">We will use these to confirm your delivery.</p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className="field-label">First name</label>
                <input
                  id="firstName"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={update('firstName')}
                  className="field"
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                />
                {errors.firstName && <p id="firstName-error" className="field-error" role="alert">{errors.firstName}</p>}
              </div>
              <div>
                <label htmlFor="lastName" className="field-label">Last name</label>
                <input
                  id="lastName"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={update('lastName')}
                  className="field"
                  aria-invalid={Boolean(errors.lastName)}
                  aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                />
                {errors.lastName && <p id="lastName-error" className="field-error" role="alert">{errors.lastName}</p>}
              </div>
              <div>
                <label htmlFor="email" className="field-label">Email address</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update('email')}
                  className="field"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <p id="email-error" className="field-error" role="alert">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="field-label">Phone number</label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+92 300 1234567"
                  value={form.phone}
                  onChange={update('phone')}
                  className="field"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
                {errors.phone && <p id="phone-error" className="field-error" role="alert">{errors.phone}</p>}
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-xl text-ink">Delivery address</legend>
            <p className="mt-1 text-[11.5px] text-muted">For larger pieces, our team will call ahead.</p>

            <div className="mt-4 grid gap-4">
              <div>
                <label htmlFor="address" className="field-label">Street address</label>
                <input
                  id="address"
                  autoComplete="street-address"
                  placeholder="House, street, area"
                  value={form.address}
                  onChange={update('address')}
                  className="field"
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'address-error' : undefined}
                />
                {errors.address && <p id="address-error" className="field-error" role="alert">{errors.address}</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="city" className="field-label">City</label>
                  <select
                    id="city"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={update('city')}
                    className="select-field"
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'city-error' : undefined}
                  >
                    <option value="">Select a city</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  {errors.city && <p id="city-error" className="field-error" role="alert">{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="postalCode" className="field-label">Postal code <span className="font-normal normal-case tracking-normal text-muted/60">(optional)</span></label>
                  <input
                    id="postalCode"
                    autoComplete="postal-code"
                    inputMode="numeric"
                    value={form.postalCode}
                    onChange={update('postalCode')}
                    className="field"
                    aria-invalid={Boolean(errors.postalCode)}
                    aria-describedby={errors.postalCode ? 'postalCode-error' : undefined}
                  />
                  {errors.postalCode && <p id="postalCode-error" className="field-error" role="alert">{errors.postalCode}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="notes" className="field-label">Delivery notes <span className="font-normal normal-case tracking-normal text-muted/60">(optional)</span></label>
                <textarea
                  id="notes"
                  rows="3"
                  placeholder="Gate code, preferred times, anything we should know"
                  value={form.notes}
                  onChange={update('notes')}
                  className="field resize-none"
                />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-xl text-ink">Payment</legend>
            <p className="mt-1 text-[11.5px] text-muted">This is a demonstration checkout — no payment is taken.</p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-xl border bg-surface p-4 transition-colors',
                  form.payment === 'cod' ? 'border-walnut' : 'border-line hover:border-wood/50',
                )}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={form.payment === 'cod'}
                  onChange={update('payment')}
                  className="mt-0.5 h-4 w-4 accent-[#3b2a20]"
                />
                <span>
                  <span className="flex items-center gap-2 text-[13px] font-medium text-ink">
                    <Truck className="h-4 w-4 text-wood" aria-hidden="true" /> Cash on delivery
                  </span>
                  <span className="mt-1 block text-[10.5px] leading-4 text-muted">
                    Pay when your furniture arrives. Available nationwide.
                  </span>
                </span>
              </label>

              <label
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-xl border bg-surface p-4 transition-colors',
                  form.payment === 'card' ? 'border-walnut' : 'border-line hover:border-wood/50',
                )}
              >
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={form.payment === 'card'}
                  onChange={update('payment')}
                  className="mt-0.5 h-4 w-4 accent-[#3b2a20]"
                />
                <span>
                  <span className="flex items-center gap-2 text-[13px] font-medium text-ink">
                    <CreditCard className="h-4 w-4 text-wood" aria-hidden="true" /> Credit / debit card
                  </span>
                  <span className="mt-1 block text-[10.5px] leading-4 text-muted">
                    Demo card form — nothing is charged.
                  </span>
                </span>
              </label>
            </div>

            {form.payment === 'card' && (
              <div className="mt-4 grid gap-4 rounded-xl border border-line bg-surface p-4 sm:p-5">
                <div>
                  <label htmlFor="cardName" className="field-label">Name on card</label>
                  <input
                    id="cardName"
                    autoComplete="cc-name"
                    value={form.cardName}
                    onChange={update('cardName')}
                    className="field"
                    aria-invalid={Boolean(errors.cardName)}
                    aria-describedby={errors.cardName ? 'cardName-error' : undefined}
                  />
                  {errors.cardName && <p id="cardName-error" className="field-error" role="alert">{errors.cardName}</p>}
                </div>
                <div>
                  <label htmlFor="cardNumber" className="field-label">Card number</label>
                  <input
                    id="cardNumber"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                    value={form.cardNumber}
                    onChange={update('cardNumber')}
                    className="field"
                    aria-invalid={Boolean(errors.cardNumber)}
                    aria-describedby={errors.cardNumber ? 'cardNumber-error' : undefined}
                  />
                  {errors.cardNumber && <p id="cardNumber-error" className="field-error" role="alert">{errors.cardNumber}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cardExpiry" className="field-label">Expiry</label>
                    <input
                      id="cardExpiry"
                      autoComplete="cc-exp"
                      placeholder="MM/YY"
                      value={form.cardExpiry}
                      onChange={update('cardExpiry')}
                      className="field"
                      aria-invalid={Boolean(errors.cardExpiry)}
                      aria-describedby={errors.cardExpiry ? 'cardExpiry-error' : undefined}
                    />
                    {errors.cardExpiry && <p id="cardExpiry-error" className="field-error" role="alert">{errors.cardExpiry}</p>}
                  </div>
                  <div>
                    <label htmlFor="cardCvc" className="field-label">CVC</label>
                    <input
                      id="cardCvc"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="123"
                      value={form.cardCvc}
                      onChange={update('cardCvc')}
                      className="field"
                      aria-invalid={Boolean(errors.cardCvc)}
                      aria-describedby={errors.cardCvc ? 'cardCvc-error' : undefined}
                    />
                    {errors.cardCvc && <p id="cardCvc-error" className="field-error" role="alert">{errors.cardCvc}</p>}
                  </div>
                </div>
              </div>
            )}
          </fieldset>
        </div>

        <aside className="lg:sticky lg:top-[104px]">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-ink">Your order</h2>
              <Link
                to="/cart"
                className="inline-flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-walnut transition-colors hover:text-wood"
              >
                <ChevronLeft className="h-3 w-3" aria-hidden="true" /> Edit
              </Link>
            </div>

            <ul className="mt-4 max-h-[280px] space-y-4 overflow-y-auto pr-1">
              {cartItems.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="flex gap-3">
                  <div className="relative shrink-0 overflow-hidden rounded-lg bg-[#efebe4]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-[72px] w-[60px] object-cover"
                    />
                    <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-walnut px-1 text-[9px] font-semibold text-cream">
                      {quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-[14px] text-ink">{product.name}</p>
                    <p className="mt-0.5 text-[9px] uppercase tracking-[0.12em] text-muted">
                      {getCategoryName(product.category)}
                    </p>
                    <p className="mt-1 text-[11.5px] font-medium text-ink">{formatPrice(lineTotal)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-y border-line py-4 text-[12px]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Subtotal ({cartCount})</dt>
                <dd className="font-medium text-ink">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Delivery</dt>
                <dd className="font-medium text-ink">
                  {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Assembly</dt>
                <dd className="font-medium text-[#56745a]">Included</dd>
              </div>
            </dl>

            <div className="flex items-baseline justify-between py-5">
              <span className="font-display text-lg text-ink">Total</span>
              <span className="font-display text-2xl text-ink">{formatPrice(total)}</span>
            </div>

            <Button type="submit" fullWidth size="lg" loading={loading}>
              <Lock className="h-4 w-4" aria-hidden="true" />
              {loading ? 'Placing order' : 'Place order'}
            </Button>
            <p className="mt-3 text-center text-[10px] leading-5 text-muted/70">
              By placing this order you agree to our delivery and returns terms.
            </p>
          </div>

          <div className="mt-3 flex items-start gap-2.5 rounded-xl bg-[#56745a]/8 p-4 text-[10.5px] leading-5 text-[#4c6850]">
            <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Seven-day home trial on stock pieces. White-glove assembly included in major cities.</span>
          </div>
        </aside>
      </form>
    </div>
  )
}
