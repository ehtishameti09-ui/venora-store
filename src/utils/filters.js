/**
 * Product filtering & sorting
 * ---------------------------
 * All filters live in the URL query string, e.g.
 *   /products?gender=women&category=dresses,shoes&price=50-100&sort=price-asc
 *
 * Why the URL instead of component state?
 *  - Links from other pages (Home, Categories, the header search) can open the
 *    Products page with filters already applied.
 *  - Refreshing, bookmarking or sharing the page keeps the same results.
 *  - The browser Back button works naturally.
 *
 * These functions are "pure" (no React, no side effects), which keeps the page
 * component small and makes the logic easy to test on its own.
 */
import { matchesSearch } from './search'

export const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'newest', label: 'Newest Arrivals' },
  { id: 'rating', label: 'Highest Rated' },
]

export const PRICE_RANGES = [
  { id: 'under-50', label: 'Under $50', min: 0, max: 50 },
  { id: '50-100', label: '$50 – $100', min: 50, max: 100 },
  { id: '100-150', label: '$100 – $150', min: 100, max: 150 },
  { id: '150-plus', label: '$150 & above', min: 150, max: Infinity },
]

export const RATING_OPTIONS = [
  { id: '4.5', label: '4.5 & up', min: 4.5 },
  { id: '4', label: '4.0 & up', min: 4 },
  { id: '3', label: '3.0 & up', min: 3 },
]

export const COLLECTIONS = [
  { id: 'new', label: 'New Arrivals' },
  { id: 'bestsellers', label: 'Best Sellers' },
  { id: 'sale', label: 'On Sale' },
]

/** Query-string keys that hold comma-separated lists (multi-select filters). */
export const LIST_FILTERS = ['category', 'size', 'color']
/** Query-string keys that hold a single value. */
export const SINGLE_FILTERS = ['gender', 'price', 'rating', 'collection']

/** Read every filter from URLSearchParams into a plain object. */
export function readFilters(searchParams) {
  const filters = {
    q: searchParams.get('q') ?? '',
    sort: searchParams.get('sort') ?? 'featured',
  }
  for (const key of LIST_FILTERS) {
    const raw = searchParams.get(key)
    filters[key] = raw ? raw.split(',').filter(Boolean) : []
  }
  for (const key of SINGLE_FILTERS) {
    filters[key] = searchParams.get(key) ?? ''
  }
  return filters
}

/** Number of active filters (search and sort are not counted). */
export function countActiveFilters(filters) {
  return (
    LIST_FILTERS.reduce((count, key) => count + filters[key].length, 0) +
    SINGLE_FILTERS.filter((key) => filters[key]).length
  )
}

/** Return only the products that pass every active filter. */
export function filterProducts(products, filters) {
  const priceRange = PRICE_RANGES.find((range) => range.id === filters.price)
  const minRating = RATING_OPTIONS.find((option) => option.id === filters.rating)?.min ?? 0

  return products.filter((product) => {
    if (filters.q && !matchesSearch(product, filters.q)) return false

    if (filters.category.length && !filters.category.includes(product.category)) return false

    // "Men" and "Women" also include unisex pieces.
    if (filters.gender && filters.gender !== 'unisex') {
      if (product.gender !== filters.gender && product.gender !== 'unisex') return false
    }
    if (filters.gender === 'unisex' && product.gender !== 'unisex') return false

    if (priceRange && (product.price < priceRange.min || product.price >= priceRange.max)) return false

    if (filters.size.length && !product.sizes.some((size) => filters.size.includes(size))) return false

    if (filters.color.length && !product.colors.some((color) => filters.color.includes(color.name))) return false

    if (product.rating < minRating) return false

    if (filters.collection === 'new' && !product.isNew) return false
    if (filters.collection === 'bestsellers' && !product.bestSeller) return false
    if (filters.collection === 'sale' && !product.originalPrice) return false

    return true
  })
}

/** Return a sorted COPY of the products (never mutate the original array). */
export function sortProducts(products, sortId) {
  const sorted = [...products]
  switch (sortId) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'newest':
      return sorted.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    case 'featured':
    default:
      // Featured first, then best sellers, then the original catalogue order.
      return sorted.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || Number(b.bestSeller) - Number(a.bestSeller) || a.id - b.id,
      )
  }
}
