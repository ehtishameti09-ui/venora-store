/**
 * CartContext — global shopping cart state.
 *
 * Why Context + useReducer?
 *  - Context lets any component (Navbar badge, product cards, Cart page, Checkout)
 *    read and update the cart without passing props through every level.
 *  - useReducer keeps every cart change in one predictable function (`cartReducer`),
 *    which is easier to reason about and test than scattered setState calls.
 *
 * Each cart line is identified by product + size + colour, so the same T-shirt
 * in two sizes appears as two separate lines.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import { readStorage, writeStorage } from '../hooks/useLocalStorage'
import { calculateTotals, findPromo } from '../utils/pricing'

const CART_STORAGE_KEY = 'venora-cart'
const PROMO_STORAGE_KEY = 'venora-promo'
export const MAX_QUANTITY = 10

const CartContext = createContext(null)

/** Build the unique key for a cart line. */
export function makeLineKey(productId, size, colorName) {
  return `${productId}__${size}__${colorName}`
}

/** Basic shape check so corrupted localStorage data can't crash the app. */
function isValidCart(value) {
  return (
    Array.isArray(value) &&
    value.every((line) => line && typeof line.key === 'string' && typeof line.price === 'number' && line.quantity > 0)
  )
}

function clampQuantity(quantity) {
  return Math.min(Math.max(quantity, 1), MAX_QUANTITY)
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size, color, quantity } = action.payload
      const key = makeLineKey(product.id, size, color.name)
      const existing = state.find((line) => line.key === key)

      if (existing) {
        return state.map((line) =>
          line.key === key ? { ...line, quantity: clampQuantity(line.quantity + quantity) } : line,
        )
      }

      // Store a small snapshot of the product so the cart can render on its own.
      const newLine = {
        key,
        productId: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0],
        size,
        color: color.name,
        colorHex: color.hex,
        quantity: clampQuantity(quantity),
      }
      return [...state, newLine]
    }

    case 'UPDATE_QUANTITY': {
      const { key, quantity } = action.payload
      return state.map((line) => (line.key === key ? { ...line, quantity: clampQuantity(quantity) } : line))
    }

    case 'REMOVE_ITEM':
      return state.filter((line) => line.key !== action.payload.key)

    case 'CLEAR_CART':
      return []

    default:
      return state
  }
}

export function CartProvider({ children }) {
  // Third argument = lazy initialiser: restore the saved cart once on startup.
  const [items, dispatch] = useReducer(cartReducer, [], () => readStorage(CART_STORAGE_KEY, [], isValidCart))
  const [promoCode, setPromoCodeState] = useReducer((_, next) => next, null, () =>
    readStorage(PROMO_STORAGE_KEY, null, (value) => value === null || Boolean(findPromo(value))),
  )

  // Persist on every change.
  useEffect(() => writeStorage(CART_STORAGE_KEY, items), [items])
  useEffect(() => writeStorage(PROMO_STORAGE_KEY, promoCode), [promoCode])

  const addToCart = useCallback((product, { size, color, quantity = 1 }) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, size, color, quantity } })
  }, [])

  const updateQuantity = useCallback((key, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { key, quantity } })
  }, [])

  const removeFromCart = useCallback((key) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { key } })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' })
    setPromoCodeState(null)
  }, [])

  /** Returns true if the code was valid and applied. */
  const applyPromoCode = useCallback((code) => {
    const promo = findPromo(code)
    if (!promo) return false
    setPromoCodeState(promo.code)
    return true
  }, [])

  const removePromoCode = useCallback(() => setPromoCodeState(null), [])

  // Derived values are recalculated only when the cart or promo changes.
  const totals = useMemo(() => calculateTotals(items, promoCode), [items, promoCode])

  const value = useMemo(
    () => ({
      items,
      totals,
      itemCount: totals.itemCount,
      promoCode,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      applyPromoCode,
      removePromoCode,
    }),
    [items, totals, promoCode, addToCart, updateQuantity, removeFromCart, clearCart, applyPromoCode, removePromoCode],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside <CartProvider>')
  return context
}
