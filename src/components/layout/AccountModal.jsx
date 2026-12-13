import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { useShop } from '../../context/ShopContext'
import useScrollLock from '../../hooks/useScrollLock'
import Button from '../common/Button'

function AccountPanel() {
  const { closeAccount } = useShop()
  const [mode, setMode] = useState('signin')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  useScrollLock(true)

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') closeAccount()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [closeAccount])

  const update = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }))
    setErrors((previous) => ({ ...previous, [field]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (mode === 'signup' && form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (form.password.length < 6) {
      nextErrors.password = 'Your password must be at least 6 characters.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      closeAccount()
      toast.success(
        mode === 'signup' ? 'Your WOODORA account is ready' : 'Welcome back to WOODORA',
        {
          description:
            'Sign-in is ready to connect to the Laravel API when your backend is live.',
        },
      )
      setForm({ name: '', email: '', password: '' })
      setMode('signin')
      setErrors({})
    }, 700)
  }

  return (
    <div className="fixed inset-0 z-[115] flex items-end justify-center overflow-y-auto bg-walnut-deep/60 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="absolute inset-0" onClick={closeAccount} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-title"
        className="relative w-full max-w-md animate-fade-up overflow-hidden rounded-t-3xl bg-cream shadow-soft sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-wood">
              WOODORA account
            </p>
            <h2 id="account-title" className="mt-1.5 font-display text-2xl text-ink">
              {mode === 'signin' ? 'Welcome back' : 'Join the atelier'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeAccount}
            aria-label="Close account"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-walnut transition-colors hover:bg-walnut hover:text-cream"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-6">
          <p className="text-xs leading-6 text-muted">
            Keep your wishlist, orders and delivery details in one considered
            place.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {mode === 'signup' && (
              <div>
                <label htmlFor="account-name" className="field-label">
                  Full name
                </label>
                <input
                  id="account-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={update('name')}
                  className="field"
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'account-name-error' : undefined}
                />
                {errors.name && (
                  <p id="account-name-error" className="field-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
            )}

            <div>
              <label htmlFor="account-email" className="field-label">
                Email address
              </label>
              <input
                id="account-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update('email')}
                className="field"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'account-email-error' : undefined}
              />
              {errors.email && (
                <p id="account-email-error" className="field-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="account-password" className="field-label">
                Password
              </label>
              <input
                id="account-password"
                name="password"
                type="password"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                value={form.password}
                onChange={update('password')}
                className="field"
                placeholder="At least 6 characters"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'account-password-error' : undefined
                }
              />
              {errors.password && (
                <p id="account-password-error" className="field-error" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            <Button type="submit" fullWidth loading={loading} className="mt-1">
              {mode === 'signin' ? 'Sign in' : 'Create account'}
            </Button>
          </form>

          <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-muted">
            <span>
              {mode === 'signin' ? 'New to WOODORA?' : 'Already have an account?'}
            </span>
            <button
              type="button"
              onClick={() => {
                setMode((previous) => (previous === 'signin' ? 'signup' : 'signin'))
                setErrors({})
              }}
              className="font-semibold text-walnut underline decoration-line underline-offset-4 transition-colors hover:text-wood"
            >
              {mode === 'signin' ? 'Create one' : 'Sign in'}
            </button>
          </div>

          <p className="mt-5 text-center text-[10px] leading-5 text-muted/60">
            Your details stay private. Need help?{' '}
            <Link
              to="/contact"
              onClick={closeAccount}
              className="text-walnut underline underline-offset-2"
            >
              Talk to our team
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}

export default function AccountModal() {
  const { accountOpen } = useShop()
  if (!accountOpen) return null
  return <AccountPanel />
}
