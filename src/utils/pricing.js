/**
 * Order pricing rules — kept in one pure function so the Cart page,
 * Checkout page and order confirmation always agree on the numbers.
 */
import { roundMoney } from './format'

export const FREE_SHIPPING_THRESHOLD = 100
export const SHIPPING_FEE = 7.99

/** Demo promo codes. VENORA10 is revealed after subscribing to the newsletter. */
export const PROMO_CODES = {
  VENORA10: { code: 'VENORA10', percent: 10, label: '10% off your first order' },
}

export function findPromo(code) {
  if (!code) return null
  return PROMO_CODES[code.trim().toUpperCase()] ?? null
}

/**
 * @param {Array<{price:number, quantity:number}>} items cart line items
 * @param {string|null} promoCode applied promo code (optional)
 */
export function calculateTotals(items, promoCode = null) {
  const subtotal = roundMoney(items.reduce((sum, item) => sum + item.price * item.quantity, 0))
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const promo = findPromo(promoCode)
  const discount = promo ? roundMoney((subtotal * promo.percent) / 100) : 0

  // Free shipping applies when the merchandise subtotal is above $100.
  const shipping = subtotal === 0 || subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE

  const total = roundMoney(subtotal - discount + shipping)
  // How far the customer is from the free-shipping threshold (used for a progress hint).
  const amountToFreeShipping = shipping > 0 ? roundMoney(Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0.01)) : 0

  return { subtotal, discount, shipping, total, itemCount, promo, amountToFreeShipping }
}
