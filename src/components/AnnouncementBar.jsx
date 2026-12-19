import { Link } from 'react-router-dom'

/** Thin promotional strip above the navigation. */
export default function AnnouncementBar() {
  return (
    <div className="bg-ink text-white">
      <div className="container-page flex min-h-9 items-center justify-center py-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] sm:text-[11px]">
        <p>
          <Link to="/products" className="hover:text-accent">
            <span>Free shipping on orders over $100</span>
            {/* The second message is hidden on very small screens to avoid wrapping onto 3 lines */}
            <span className="hidden sm:inline">
              <span className="mx-3 text-white/40" aria-hidden="true">
                |
              </span>
              New collection available now
            </span>
          </Link>
        </p>
      </div>
    </div>
  )
}
