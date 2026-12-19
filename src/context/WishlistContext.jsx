/**
 * WishlistContext — the customer's saved products.
 * We only store product ids (small and always in sync with the catalogue).
 */
import { createContext, useCallback, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { getProductById } from '../data/products'

const WishlistContext = createContext(null)

const isValidWishlist = (value) => Array.isArray(value) && value.every((id) => typeof id === 'number')

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage('venora-wishlist', [], isValidWishlist)

  const isInWishlist = useCallback((productId) => ids.includes(productId), [ids])

  const addToWishlist = useCallback(
    (productId) => setIds((current) => (current.includes(productId) ? current : [...current, productId])),
    [setIds],
  )

  const removeFromWishlist = useCallback(
    (productId) => setIds((current) => current.filter((id) => id !== productId)),
    [setIds],
  )

  /** Adds or removes the product. Returns true if it is now in the wishlist. */
  const toggleWishlist = useCallback(
    (productId) => {
      const willAdd = !ids.includes(productId)
      if (willAdd) addToWishlist(productId)
      else removeFromWishlist(productId)
      return willAdd
    },
    [ids, addToWishlist, removeFromWishlist],
  )

  // Resolve ids to full product objects (skipping any that no longer exist).
  const wishlistProducts = useMemo(() => ids.map(getProductById).filter(Boolean), [ids])

  const value = useMemo(
    () => ({
      wishlistProducts,
      wishlistCount: wishlistProducts.length,
      isInWishlist,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
    }),
    [wishlistProducts, isInWishlist, addToWishlist, removeFromWishlist, toggleWishlist],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error('useWishlist must be used inside <WishlistProvider>')
  return context
}
