import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import SearchBar from './SearchBar'
import SmartImage from './SmartImage'
import { products } from '../data/products'
import { searchProducts } from '../utils/search'
import { formatPrice } from '../utils/format'
import useDialog from '../hooks/useDialog'

const POPULAR_SEARCHES = ['Hoodie', 'Denim', 'Dress', 'Leather', 'Sneakers', 'Bag']

/**
 * Full-width search panel that drops down from the header.
 * Shows live suggestions as you type; pressing Enter opens the Products page
 * with the search applied (/products?q=...).
 */
export default function SearchPanel({ onClose }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const panelRef = useDialog(true, onClose)

  const suggestions = useMemo(() => (query.trim() ? searchProducts(products, query).slice(0, 4) : []), [query])

  function goToResults(searchTerm) {
    if (!searchTerm) return
    navigate(`/products?q=${encodeURIComponent(searchTerm)}`)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 animate-fade-in bg-ink/40" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search the store"
        className="relative max-h-screen animate-fade-in overflow-y-auto bg-white"
      >
        <div className="container-page py-8 sm:py-12">
          <div className="mb-6 flex items-center justify-between">
            <p className="eyebrow">Search VÉNORA</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="-mr-2 flex size-11 items-center justify-center hover:text-accent-dark"
            >
              <X className="size-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <SearchBar
            id="header-search"
            value={query}
            onChange={setQuery}
            onSubmit={goToResults}
            size="lg"
            autoFocus
            placeholder="What are you looking for?"
          />

          {!query.trim() && (
            <div className="mt-8">
              <p className="mb-3 text-xs uppercase tracking-[0.15em] text-muted">Popular searches</p>
              <ul className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((term) => (
                  <li key={term}>
                    <button
                      type="button"
                      onClick={() => goToResults(term)}
                      className="min-h-10 rounded-full border border-line px-4 text-sm transition-colors hover:border-ink"
                    >
                      {term}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {query.trim() && (
            <div className="mt-8" aria-live="polite">
              {suggestions.length === 0 ? (
                <p className="text-sm text-muted">No products match “{query}”. Try another word, like “shirt” or “black”.</p>
              ) : (
                <>
                  <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
                    {suggestions.map((product) => (
                      <li key={product.id}>
                        <Link to={`/product/${product.id}`} onClick={onClose} className="group block">
                          <div className="aspect-[4/5] overflow-hidden bg-cream">
                            <SmartImage
                              src={product.images[0]}
                              alt={product.name}
                              width={300}
                              aspect={1.25}
                              sizes="200px"
                              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <p className="mt-2 text-sm group-hover:underline">{product.name}</p>
                          <p className="text-sm text-muted">{formatPrice(product.price)}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => goToResults(query.trim())}
                    className="group mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em]"
                  >
                    <span className="link-underline">See all results for “{query.trim()}”</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
