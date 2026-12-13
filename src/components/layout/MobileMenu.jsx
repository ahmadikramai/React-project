import { useEffect } from 'react'
import { ArrowUpRight, Heart, Phone, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useCatalog } from '../../context/CatalogContext'
import { useShop } from '../../context/ShopContext'
import useScrollLock from '../../hooks/useScrollLock'
import { navigation, siteInfo } from '../../data/site'
import { cn } from '../../utils/format'
import Button from '../common/Button'
import Logo from '../common/Logo'
import SocialLinks from '../common/SocialLinks'

export default function MobileMenu({ open, onClose }) {
  const { categories } = useCatalog()
  const { wishlistCount, openAccount } = useShop()
  const location = useLocation()
  useScrollLock(open)

  useEffect(() => {
    onClose()
    // Close whenever the route changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  return (
    <div
      className={cn(
        'fixed inset-0 z-[120] xl:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-walnut-deep/55 backdrop-blur-[2px] transition-opacity duration-400',
          open ? 'opacity-100' : 'opacity-0',
        )}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className={cn(
          'absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-cream shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)]',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5 sm:px-6">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-walnut transition-colors hover:bg-walnut hover:text-cream"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
          <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-wood">
            Explore WOODORA
          </p>
          <nav aria-label="Mobile" className="mt-3">
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={onClose}
                className={cn(
                  'group flex items-center justify-between border-b border-line/80 py-3.5',
                  location.pathname === item.to && 'text-walnut',
                )}
              >
                <span className="flex items-baseline gap-3">
                  <span className="text-[9px] font-medium tracking-[0.12em] text-muted/50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[23px] leading-tight text-ink transition-colors group-hover:text-wood">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-wood"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>

          <div className="mt-7">
            <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-muted">
              Shop by category
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  onClick={onClose}
                  className="py-1 text-[12px] text-ink/75 transition-colors hover:text-wood"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center gap-2">
            <Link
              to="/wishlist"
              onClick={onClose}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-surface py-3 text-[11px] font-medium uppercase tracking-[0.1em] text-walnut transition-colors hover:border-walnut"
            >
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              Wishlist ({wishlistCount})
            </Link>
            <button
              type="button"
              onClick={() => {
                onClose()
                openAccount()
              }}
              className="flex-1 rounded-full border border-line bg-surface py-3 text-[11px] font-medium uppercase tracking-[0.1em] text-walnut transition-colors hover:border-walnut"
            >
              Account
            </button>
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-wood">
              Need a hand?
            </p>
            <a
              href={siteInfo.phoneHref}
              className="mt-2 flex items-center gap-2 font-display text-lg text-ink transition-colors hover:text-wood"
            >
              <Phone className="h-4 w-4 text-wood" aria-hidden="true" />
              {siteInfo.phone}
            </a>
            <p className="mt-2 text-[11px] text-muted">{siteInfo.hours}</p>
            <SocialLinks className="mt-4" />
          </div>
        </div>

        <div className="shrink-0 border-t border-line bg-cream px-5 py-4 sm:px-6">
          <Button to="/contact" fullWidth onClick={onClose}>
            Book a showroom visit
          </Button>
        </div>
      </aside>
    </div>
  )
}
