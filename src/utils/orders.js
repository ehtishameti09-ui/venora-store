/**
 * Demo order helpers.
 * The last order is kept in sessionStorage (cleared when the tab closes) so the
 * confirmation page still works after a refresh — but nothing is sent anywhere.
 */
const LAST_ORDER_KEY = 'venora-last-order'

/** Demo order number, e.g. VN-261220-4831 (YYMMDD + random digits). */
export function generateOrderNumber(date = new Date()) {
  const datePart = [date.getFullYear() % 100, date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('')
  const randomPart = Math.floor(1000 + Math.random() * 9000)
  return `VN-${datePart}-${randomPart}`
}

export function saveLastOrder(order) {
  try {
    window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order))
  } catch {
    /* storage unavailable — the confirmation still shows via router state */
  }
}

export function loadLastOrder() {
  try {
    const stored = window.sessionStorage.getItem(LAST_ORDER_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}
