import { useId, useState } from 'react'
import { Check, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '../../utils/format'
import Button from './Button'

export default function NewsletterForm({
  variant = 'light',
  className,
  buttonLabel = 'Subscribe',
  compact = false,
}) {
  const inputId = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const dark = variant === 'dark'

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = email.trim()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)

    if (!valid) {
      setError('Please enter a valid email address.')
      setSuccess(false)
      return
    }

    setError('')
    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setEmail('')
      toast.success('Welcome to the WOODORA circle', {
        description: 'Considered interiors and new collections, delivered occasionally.',
      })
    }, 650)
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn('w-full', className)}
    >
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Mail
            className={cn(
              'pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2',
              dark ? 'text-cream/45' : 'text-muted/60',
            )}
            aria-hidden="true"
          />
          <input
            id={inputId}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (error) setError('')
              if (success) setSuccess(false)
            }}
            placeholder="Your email address"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={cn(
              'h-12 w-full rounded-full border pl-11 pr-4 text-sm outline-none transition-colors duration-200',
              dark
                ? 'border-white/15 bg-white/[0.06] text-cream placeholder:text-cream/35 focus:border-sand/70'
                : 'border-line bg-surface text-ink placeholder:text-muted/55 focus:border-wood',
            )}
          />
        </div>
        <Button
          type="submit"
          variant={dark ? 'sand' : 'primary'}
          loading={loading}
          className={cn('h-12 shrink-0', compact && 'sm:px-6')}
        >
          {success ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" /> Subscribed
            </>
          ) : (
            buttonLabel
          )}
        </Button>
      </div>

      {error && (
        <p
          id={`${inputId}-error`}
          className={cn('mt-2 text-xs', dark ? 'text-sand' : 'text-[#a3432f]')}
          role="alert"
        >
          {error}
        </p>
      )}

      {success && (
        <p className={cn('mt-2 text-xs', dark ? 'text-cream/65' : 'text-muted')}>
          Thank you — you are on the list. Watch your inbox for our next letter.
        </p>
      )}

      {!success && !error && (
        <p
          className={cn(
            'mt-2.5 text-[11px] leading-5',
            dark ? 'text-cream/35' : 'text-muted/70',
          )}
        >
          No noise. Just considered interiors, new pieces and quiet offers.
        </p>
      )}
    </form>
  )
}
