import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpDown, SearchX, SlidersHorizontal, X } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import EmptyState from '../components/EmptyState'
import ProductFilters from '../components/ProductFilters'
import ProductGrid from '../components/ProductGrid'
import SearchBar from '../components/SearchBar'
import useDialog from '../hooks/useDialog'
import usePageMeta from '../hooks/usePageMeta'
import { products } from '../data/products'
import { GENDERS, getCategoryLabel } from '../data/categories'
import {
  COLLECTIONS,
  LIST_FILTERS,
  PRICE_RANGES,
  RATING_OPTIONS,
  SINGLE_FILTERS,
  SORT_OPTIONS,
  countActiveFilters,
  filterProducts,
  readFilters,
  sortProducts,
} from '../utils/filters'

/** Page title that reflects what the shopper is looking at. */
function getPageTitle(filters) {
  if (filters.q) return `Results for “${filters.q}”`
  const collection = COLLECTIONS.find((c) => c.id === filters.collection)
  if (collection) return collection.label
  if (filters.category.length === 1) return getCategoryLabel(filters.category[0])
  const gender = GENDERS.find((g) => g.id === filters.gender)
  if (gender) return gender.id === 'unisex' ? 'Unisex' : `Shop ${gender.label}`
  return 'Shop All'
}

/** Human-readable chips for every active filter, each with its own "remove" action. */
function getActiveChips(filters) {
  const chips = []
  filters.category.forEach((id) => chips.push({ key: 'category', value: id, label: getCategoryLabel(id) }))
  filters.size.forEach((size) => chips.push({ key: 'size', value: size, label: `Size ${size}` }))
  filters.color.forEach((color) => chips.push({ key: 'color', value: color, label: color }))
  if (filters.gender) chips.push({ key: 'gender', label: GENDERS.find((g) => g.id === filters.gender)?.label })
  if (filters.collection) chips.push({ key: 'collection', label: COLLECTIONS.find((c) => c.id === filters.collection)?.label })
  if (filters.price) chips.push({ key: 'price', label: PRICE_RANGES.find((r) => r.id === filters.price)?.label })
  if (filters.rating) chips.push({ key: 'rating', label: `★ ${RATING_OPTIONS.find((r) => r.id === filters.rating)?.label}` })
  return chips.filter((chip) => chip.label)
}

function MobileFilterDrawer({ onClose, resultCount, children, onClear, activeCount }) {
  const panelRef = useDialog(true, onClose)
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 animate-fade-in bg-ink/40" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-drawer-title"
        className="absolute inset-y-0 right-0 flex w-[90%] max-w-sm animate-slide-in-right flex-col bg-white"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
          <h2 id="filter-drawer-title" className="font-sans text-xs font-medium uppercase tracking-[0.2em]">
            Filters {activeCount > 0 && `(${activeCount})`}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close filters" className="-mr-2 flex size-11 items-center justify-center">
            <X className="size-6" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pt-5">{children}</div>
        <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-line p-4">
          <button type="button" onClick={onClear} className="btn-outline px-3" disabled={activeCount === 0}>
            Clear all
          </button>
          <button type="button" onClick={onClose} className="btn-primary px-3">
            Show {resultCount}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  // 1) Read filters from the URL  2) filter  3) sort. Recomputed only when the URL changes.
  const filters = useMemo(() => readFilters(searchParams), [searchParams])
  const visibleProducts = useMemo(
    () => sortProducts(filterProducts(products, filters), filters.sort),
    [filters],
  )
  // --- Search box ---
  // The input keeps its own state and writes to the URL after a short pause (debounce).
  // Binding the input directly to the URL would drop keystrokes when typing quickly,
  // because each URL update is processed as a (slower) navigation.
  const [searchText, setSearchText] = useState(filters.q)
  const lastSyncedQuery = useRef(filters.q)

  // URL -> input: when the query changes from elsewhere (header search, "View all products").
  useEffect(() => {
    if (filters.q !== lastSyncedQuery.current) {
      lastSyncedQuery.current = filters.q
      setSearchText(filters.q)
    }
  }, [filters.q])

  // Input -> URL: 250ms after the shopper stops typing.
  useEffect(() => {
    const query = searchText.trim()
    if (query === lastSyncedQuery.current) return undefined
    const timer = setTimeout(() => {
      lastSyncedQuery.current = query
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          if (query) next.set('q', query)
          else next.delete('q')
          return next
        },
        { replace: true },
      )
    }, 250)
    return () => clearTimeout(timer)
  }, [searchText, setSearchParams])

  const activeCount = countActiveFilters(filters)
  const chips = getActiveChips(filters)
  const title = getPageTitle(filters)

  usePageMeta(title === 'Shop All' ? 'Shop All Products' : title, 'Browse the full VÉNORA collection. Filter by category, size, colour, price and rating to find your perfect piece.')

  /** Write a new value into the URL. `replace` avoids filling history with every click. */
  function updateParam(key, value) {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (!value || (Array.isArray(value) && value.length === 0)) next.delete(key)
        else next.set(key, Array.isArray(value) ? value.join(',') : value)
        return next
      },
      { replace: true },
    )
  }

  function toggleListFilter(key, value) {
    const current = filters[key]
    updateParam(key, current.includes(value) ? current.filter((v) => v !== value) : [...current, value])
  }

  function removeChip(chip) {
    if (LIST_FILTERS.includes(chip.key)) toggleListFilter(chip.key, chip.value)
    else updateParam(chip.key, '')
  }

  /** Clear filters but keep the search term and sort order. */
  function clearAllFilters() {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        ;[...LIST_FILTERS, ...SINGLE_FILTERS].forEach((key) => next.delete(key))
        return next
      },
      { replace: true },
    )
  }

  function resetEverything() {
    setSearchParams({}, { replace: true })
  }

  const filterPanel = <ProductFilters filters={filters} onToggle={toggleListFilter} onSet={updateParam} />

  return (
    <>
      <header className="bg-cream">
        <div className="container-page py-10 sm:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/products' }, ...(title !== 'Shop All' ? [{ label: title }] : [])]} />
          <h1 className="mt-5 text-4xl sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-muted" aria-live="polite">
            {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>
      </header>

      <div className="container-page py-8 sm:py-12">
        {/* Toolbar: search, mobile filter button, sort */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-sm">
            <SearchBar
              id="products-search"
              value={searchText}
              onChange={setSearchText}
              placeholder="Search by name, category, colour…"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="btn-outline flex-1 px-4 lg:hidden"
              aria-expanded={filtersOpen}
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              Filters {activeCount > 0 && `(${activeCount})`}
            </button>
            <label htmlFor="sort" className="sr-only">
              Sort products
            </label>
            <div className="relative flex-1 sm:flex-none">
              <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <select
                id="sort"
                value={filters.sort}
                onChange={(event) => updateParam('sort', event.target.value === 'featured' ? '' : event.target.value)}
                className="form-input min-w-0 cursor-pointer appearance-none pr-9 pl-10 sm:min-w-56"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-xs" aria-hidden="true">
                ▾
              </span>
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {chips.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
              <button
                key={`${chip.key}-${chip.value ?? ''}`}
                type="button"
                onClick={() => removeChip(chip)}
                aria-label={`Remove filter: ${chip.label}`}
                className="inline-flex min-h-9 items-center gap-2 rounded-full bg-cream px-4 text-xs transition-colors hover:bg-line"
              >
                {chip.label}
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAllFilters}
              className="ml-1 min-h-9 px-2 text-xs font-medium uppercase tracking-[0.15em] underline underline-offset-4 hover:text-accent-dark"
            >
              Clear all filters
            </button>
          </div>
        )}

        <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
          <aside aria-label="Product filters" className="hidden lg:block">
            <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 no-scrollbar">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em]">Filters</h2>
                {activeCount > 0 && (
                  <button type="button" onClick={clearAllFilters} className="text-xs text-muted underline underline-offset-4 hover:text-ink">
                    Clear all
                  </button>
                )}
              </div>
              <div className="pt-5">{filterPanel}</div>
            </div>
          </aside>

          <section aria-label="Products">
            {visibleProducts.length > 0 ? (
              <ProductGrid products={visibleProducts} showSizes columns={3} />
            ) : (
              <EmptyState
                titleAs="h2"
                icon={SearchX}
                title="No products found"
                message="We couldn't find anything matching your search and filters. Try removing a filter or searching for something else."
              >
                {activeCount > 0 && (
                  <button type="button" onClick={clearAllFilters} className="btn-primary">
                    Clear all filters
                  </button>
                )}
                <button type="button" onClick={resetEverything} className="btn-outline">
                  View all products
                </button>
              </EmptyState>
            )}
          </section>
        </div>
      </div>

      {filtersOpen && (
        <MobileFilterDrawer
          onClose={() => setFiltersOpen(false)}
          resultCount={visibleProducts.length}
          onClear={clearAllFilters}
          activeCount={activeCount}
        >
          <ProductFilters filters={filters} onToggle={toggleListFilter} onSet={updateParam} idPrefix="mobile-filters" />
        </MobileFilterDrawer>
      )}
    </>
  )
}
