import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import Logo from './Logo'
import SearchPanel from './SearchPanel'
import SocialLinks from './SocialIcons'
import useDialog from '../hooks/useDialog'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Shop' },
  { to: '/categories', label: 'Categories' },
  { to: '/contact', label: 'Contact' },
]

/** Small count bubble on the wishlist and cart icons. */
function CountBadge({ count }) {
  if (count === 0) return null
  return (
    <span
      aria-hidden="true"
      className="absolute top-1 right-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-ink px-1 text-[10px] leading-[18px] font-medium text-white"
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}

function IconLink({ to, label, count, children }) {
  return (
    <NavLink
      to={to}
      aria-label={`${label}${count ? `, ${count} item${count === 1 ? '' : 's'}` : ''}`}
      className={({ isActive }) =>
        `relative flex size-11 items-center justify-center transition-colors hover:text-accent-dark ${isActive ? 'text-accent-dark' : ''}`
      }
    >
      {children}
      <CountBadge count={count} />
    </NavLink>
  )
}

function MobileMenu({ onClose, wishlistCount, itemCount }) {
  const panelRef = useDialog(true, onClose)

  const linkClass = ({ isActive }) =>
    `flex min-h-12 items-center border-b border-line font-serif text-2xl ${isActive ? 'text-accent-dark' : ''}`

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 animate-fade-in bg-ink/40" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm animate-slide-in-left flex-col bg-white"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <Logo onClick={onClose} />
          <button type="button" onClick={onClose} aria-label="Close menu" className="-mr-2 flex size-11 items-center justify-center">
            <X className="size-6" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end} onClick={onClose} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/wishlist" onClick={onClose} className={linkClass}>
                Wishlist {wishlistCount > 0 && <span className="ml-2 font-sans text-sm text-muted">({wishlistCount})</span>}
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" onClick={onClose} className={linkClass}>
                Shopping Bag {itemCount > 0 && <span className="ml-2 font-sans text-sm text-muted">({itemCount})</span>}
              </NavLink>
            </li>
          </ul>
          <div className="mt-8 space-y-2 text-sm text-muted">
            <p className="eyebrow mb-3">Shop by</p>
            <NavLink to="/products?gender=women" onClick={onClose} className="block py-1.5 hover:text-ink">
              Women
            </NavLink>
            <NavLink to="/products?gender=men" onClick={onClose} className="block py-1.5 hover:text-ink">
              Men
            </NavLink>
            <NavLink to="/products?collection=new&sort=newest" onClick={onClose} className="block py-1.5 hover:text-ink">
              New Arrivals
            </NavLink>
          </div>
        </nav>
        <div className="border-t border-line px-5 py-5">
          <SocialLinks linkClassName="border-line hover:border-ink" />
        </div>
      </div>
    </div>
  )
}

/**
 * Sticky site header.
 * Desktop: links left, logo centred, icons right. Mobile: menu button, logo, icons.
 */
export default function Navbar() {
  const { itemCount } = useCart()
  const { wishlistCount } = useWishlist()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Close any open overlay when the route changes.
  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.search])

  // Add a subtle border once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-[border-color] duration-300 ${
          scrolled ? 'border-b border-line' : 'border-b border-transparent'
        }`}
      >
        <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-20">
          {/* Left: mobile menu button / desktop links */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="-ml-2 flex size-11 items-center justify-center lg:hidden"
            >
              <Menu className="size-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.end}
                      className={({ isActive }) =>
                        `relative py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors hover:text-accent-dark after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-ink after:transition-all after:duration-300 ${
                          isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Logo />

          {/* Right: icons */}
          <div className="-mr-2 flex items-center justify-end sm:gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              aria-expanded={searchOpen}
              className="flex size-11 items-center justify-center transition-colors hover:text-accent-dark"
            >
              <Search className="size-[21px]" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <span className="hidden sm:block">
              <IconLink to="/wishlist" label="Wishlist" count={wishlistCount}>
                <Heart className="size-[21px]" strokeWidth={1.5} aria-hidden="true" />
              </IconLink>
            </span>
            <IconLink to="/cart" label="Shopping bag" count={itemCount}>
              <ShoppingBag className="size-[21px]" strokeWidth={1.5} aria-hidden="true" />
            </IconLink>
          </div>
        </div>
      </header>

      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} wishlistCount={wishlistCount} itemCount={itemCount} />}
      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
    </>
  )
}
