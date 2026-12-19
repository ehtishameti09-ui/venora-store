import { Link } from 'react-router-dom'
import Logo from './Logo'
import Newsletter from './Newsletter'
import SocialLinks from './SocialIcons'

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Shop All' },
  { to: '/categories', label: 'Categories' },
  { to: '/products?collection=new&sort=newest', label: 'New Arrivals' },
  { to: '/wishlist', label: 'Wishlist' },
]

// Support links jump to the matching section of the Help/FAQ area on the Contact page.
const SUPPORT_LINKS = [
  { to: '/contact', label: 'Contact Us' },
  { to: '/contact#faq-shipping', label: 'Shipping Information' },
  { to: '/contact#faq-returns', label: 'Returns & Exchanges' },
  { to: '/contact#faq-sizing', label: 'Size Guide' },
  { to: '/contact#faq', label: 'FAQs' },
]

function FooterColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-white">{title}</h2>
      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="inline-block py-1.5 text-sm text-white/65 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
            Contemporary essentials and considered pieces for men and women who value clean design, quality fabrics
            and effortless style.
          </p>
          <SocialLinks className="mt-6" linkClassName="border-white/20 text-white/80 hover:border-white hover:text-white" />
        </div>

        <div className="lg:col-span-2">
          <FooterColumn title="Shop" links={QUICK_LINKS} />
        </div>
        <div className="lg:col-span-2">
          <FooterColumn title="Customer Care" links={SUPPORT_LINKS} />
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <h2 className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-white">Newsletter</h2>
          <p className="mb-4 text-sm leading-relaxed text-white/65">
            Subscribe for 10% off your first order, plus early access to new drops.
          </p>
          <Newsletter variant="compact" />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} VÉNORA. All rights reserved.</p>
          <p>A student portfolio project — a demo store. No real orders or payments are processed.</p>
        </div>
      </div>
    </footer>
  )
}
