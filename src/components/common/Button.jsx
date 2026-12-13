import { Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

const variants = {
  primary:
    'bg-walnut text-cream shadow-[0_10px_30px_-18px_rgba(59,42,32,0.7)] hover:bg-walnut-deep hover:shadow-[0_18px_40px_-22px_rgba(59,42,32,0.8)]',
  secondary:
    'border border-walnut/25 bg-transparent text-walnut hover:border-walnut hover:bg-walnut hover:text-cream',
  sand: 'bg-sand text-walnut hover:bg-[#cdb693]',
  light: 'bg-cream text-walnut hover:bg-white',
  'outline-light':
    'border border-white/35 bg-transparent text-white hover:border-white hover:bg-white hover:text-walnut',
  ghost: 'bg-transparent text-walnut hover:bg-walnut/[0.06]',
  dark: 'bg-ink text-cream hover:bg-walnut',
}

const sizes = {
  sm: 'h-10 px-5 text-[11px] tracking-[0.14em] uppercase',
  md: 'h-12 px-6 text-[12px] tracking-[0.14em] uppercase',
  lg: 'h-14 px-8 text-[12px] tracking-[0.16em] uppercase',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  to,
  href,
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  ...rest
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-45',
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    fullWidth && 'w-full',
    className,
  )

  const content = (
    <>
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled || loading} {...rest}>
      {content}
    </button>
  )
}
