/** Formatting helpers shared across the app. */

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

/** 49.5 -> "$49.50" */
export function formatPrice(amount) {
  return currencyFormatter.format(amount)
}

/** Percentage saved when a product is on sale. Returns 0 if not discounted. */
export function discountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

/** Round to 2 decimals to avoid floating point artefacts like 0.30000000000000004. */
export function roundMoney(value) {
  return Math.round(value * 100) / 100
}
