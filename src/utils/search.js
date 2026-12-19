import { getCategoryLabel } from '../data/categories'

/**
 * Simple client-side product search.
 * The query is split into words and a product matches when EVERY word appears
 * somewhere in its name, category, description, gender or colours.
 * e.g. "black jacket" matches the Biker Leather Jacket.
 */
export function matchesSearch(product, query) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (terms.length === 0) return true

  const searchableText = [
    product.name,
    product.category,
    getCategoryLabel(product.category),
    product.description,
    product.gender,
    ...product.colors.map((color) => color.name),
  ]
    .join(' ')
    .toLowerCase()

  return terms.every((term) => searchableText.includes(term))
}

export function searchProducts(products, query) {
  return products.filter((product) => matchesSearch(product, query))
}
