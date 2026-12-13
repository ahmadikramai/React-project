import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

export default function ArrowLink({
  to,
  href,
  children,
  tone = 'dark',
  className,
  onClick,
}) {
  const classes = cn(
    'group/link inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300',
    tone === 'light' ? 'text-cream/85 hover:text-white' : 'text-walnut hover:text-wood',
    className,
  )

  const content = (
    <>
      <span className="relative">
        {children}
        <span
          className={cn(
            'absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 transition-transform duration-300 group-hover/link:origin-left',
            tone === 'light' ? 'bg-cream/40' : 'bg-walnut/25',
          )}
        />
      </span>
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        aria-hidden="true"
      />
    </>
  )

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <a
      href={href}
      onClick={onClick}
      className={classes}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noreferrer' : undefined}
    >
      {content}
    </a>
  )
}
