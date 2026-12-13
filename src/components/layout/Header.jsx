import { useEffect, useState } from 'react'
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useCatalog } from '../../context/CatalogContext'
import { useShop } from '../../context/ShopContext'
import { navigation } from '../../data/site'
import { cn } from '../../utils/format'
import Logo from '../common/Logo'
import MobileMenu from './MobileMenu'

const navBase =
  'relative py-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink/70 transition-colors duration-300 hover:text-walnut after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-wood after:transition-transform after:duration-300 hover:after:scale-x-100 2xl:text-[11px]'
const navActive = 'text-walnut after:scale-x-100'

function IconButton({ label, onClick, children, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        'relative grid h-9 w-9 place-items-center rounded-full text-walnut transition-colors duration-300 hover:bg-walnut/[0.06] hover:text-wood sm:h-10 sm:w-10',
        className,
      )}
    >
      {children}
    </button>
  )
}

function CountBadge({ count, tone = 'walnut' }) {
  return (
    <span
      className={cn(
        'absolute right-0 top-0 grid h-[17px] min-w-[17px] place-items-center rounded-full px-1 text-[9px] font-semibold leading-none text-cream',
        tone === 'walnut' ? 'bg-walnut' : 'bg-wood',
      )}
      aria-hidden="true"
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}

function MegaMenu({ categories, onNavigate }) {
  const featured = categories.slice(0, 8)

  return (
    <div className="absolute left-1/2 top-full z-50 w-[700px] -translate-x-1/2 pt-4">
      <div className="animate-fade-in overflow-hidden rounded-2xl border border-line bg-cream shadow-soft">
        <div className="grid grid-cols-5">
          <div className="col-span-3 p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-wood">
                Shop by category
              </p>
              <Link
                to="/shop"
                onClick={onNavigate}
                className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:text-walnut"
              >
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
              {featured.map((category) => (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  onClick={onNavigate}
                  className="group flex items-center gap-3 rounded-xl p-2 transition-colors duration-200 hover:bg-surface"
                >
                  <img
                    src={category.image}
                    alt=""
                    loading="lazy"
                    className="h-11 w-11 rounded-lg object-cover"
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-[12px] font-medium text-ink transition-colors group-hover:text-walnut">
                      {category.shortName}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-muted">
                      {category.productCount} pieces
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div className="col-span-2 relative min-h-[260px] overflow-hidden">
            <img
              src="/images/hero-secondary.jpg"
              alt="A considered living room setting by WOODORA"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/90 via-walnut/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-sand/85">
                The sofa edit
              </p>
              <p className="mt-2 font-display text-[22px] leading-tight text-cream">
                Deep seats.
                <br />
                Slow Sundays.
              </p>
              <Link
                to="/category/sofas"
                onClick={onNavigate}
                className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/85 transition-colors hover:text-white"
              >
                Explore sofas
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const { categories } = useCatalog()
  const { cartCount, wishlistCount, openSearch, openCart, openAccount } = useShop()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!megaOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMegaOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [megaOpen])

  const handleMegaNavigate = () => setMegaOpen(false)

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-cream/95 backdrop-blur-md transition-shadow duration-300',
          scrolled
            ? 'border-line shadow-[0_14px_40px_-32px_rgba(36,33,30,0.55)]'
            : 'border-line/60',
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-4 lg:h-[86px]">
          <Logo className="shrink-0" />

          <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {navigation.map((item) =>
              item.hasMegaMenu ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <div className="flex items-center gap-0.5">
                    <NavLink
                      to={item.to}
                      onClick={() => setMegaOpen(false)}
                      className={({ isActive }) =>
                        cn(navBase, isActive && navActive)
                      }
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      aria-label="Browse shop categories"
                      aria-expanded={megaOpen}
                      onClick={() => setMegaOpen((open) => !open)}
                      className="grid h-6 w-5 place-items-center text-muted transition-colors hover:text-walnut"
                    >
                      <ChevronDown
                        className={cn(
                          'h-3 w-3 transition-transform duration-300',
                          megaOpen && 'rotate-180',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {megaOpen && (
                    <MegaMenu
                      categories={categories}
                      onNavigate={handleMegaNavigate}
                    />
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) => cn(navBase, isActive && navActive)}
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <IconButton label="Search furniture" onClick={openSearch}>
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
            </IconButton>

            <IconButton
              label="Your account"
              onClick={openAccount}
              className="hidden sm:grid"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
            </IconButton>

            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} saved items`}
              title="Wishlist"
              className="relative hidden h-9 w-9 place-items-center rounded-full text-walnut transition-colors duration-300 hover:bg-walnut/[0.06] hover:text-wood sm:grid sm:h-10 sm:w-10"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
              <CountBadge count={wishlistCount} tone="wood" />
            </Link>

            <IconButton
              label={`Shopping bag, ${cartCount} items`}
              onClick={openCart}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
              <CountBadge count={cartCount} />
            </IconButton>

            <IconButton
              label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="ml-0.5 xl:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </IconButton>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
