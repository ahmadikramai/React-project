import { siteInfo } from '../../data/site'
import { cn } from '../../utils/format'

function SocialGlyph({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
    className: 'h-[17px] w-[17px]',
  }

  if (name === 'instagram') {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'facebook') {
    return (
      <svg {...common} fill="currentColor">
        <path d="M14.55 21v-7.05h2.37l.35-2.75h-2.72V9.44c0-.8.22-1.34 1.37-1.34h1.46V5.64c-.25-.03-1.12-.11-2.13-.11-2.11 0-3.55 1.29-3.55 3.65v2.02H9.3v2.75h2.4V21h2.85Z" />
      </svg>
    )
  }

  if (name === 'pinterest') {
    return (
      <svg {...common} fill="currentColor">
        <path d="M12.05 3C7.6 3 5 5.95 5 9.3c0 1.52.83 3.4 2.17 4 .23.1.35.05.4-.17l.34-1.36c.04-.16.02-.3-.1-.46-.5-.6-.9-1.7-.9-2.72 0-2.62 1.98-5.16 5.35-5.16 2.92 0 4.96 1.99 4.96 4.84 0 3.22-1.63 5.45-3.75 5.45-1.17 0-2.05-.97-1.77-2.15.34-1.42 1.02-2.95 1.02-3.98 0-.92-.5-1.68-1.53-1.68-1.2 0-2.17 1.25-2.17 2.92 0 1.07.36 1.79.36 1.79l-1.47 6.24c-.27 1.14-.16 2.53-.08 3.5l.06.4c.02.14.2.18.27.06.12-.18 1.65-2.04 2.17-3.92.15-.54.75-2.94.75-2.94.37.7 1.46 1.3 2.6 1.3 3.43 0 5.76-3.13 5.76-7.3C19.4 5.53 16.48 3 12.05 3Z" />
      </svg>
    )
  }

  return (
    <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2.5" y="5" width="19" height="14" rx="4.2" />
      <path d="m10.2 8.9 5.1 3.1-5.1 3.1V8.9Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function SocialLinks({ inverted = false, className }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {siteInfo.socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`WOODORA on ${social.name}`}
          className={cn(
            'grid h-10 w-10 place-items-center rounded-full border transition-all duration-300',
            inverted
              ? 'border-cream/15 text-cream/70 hover:border-sand/60 hover:bg-sand hover:text-walnut'
              : 'border-line text-muted hover:border-walnut hover:bg-walnut hover:text-cream',
          )}
        >
          <SocialGlyph name={social.icon} />
        </a>
      ))}
    </div>
  )
}
