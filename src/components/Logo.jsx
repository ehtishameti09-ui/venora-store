import { Link } from 'react-router-dom'

/** The VÉNORA wordmark. */
export default function Logo({ className = '', light = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="VÉNORA — home"
      className={`font-serif text-2xl tracking-[0.18em] sm:text-[28px] ${light ? 'text-white' : 'text-ink'} ${className}`}
    >
      VÉNORA
    </Link>
  )
}
