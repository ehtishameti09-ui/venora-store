/**
 * QuickViewContext — opens the Quick View modal from anywhere.
 *
 * Product cards use it for "Quick View", and also when a shopper clicks
 * "Add to Cart" on a product that needs a size: instead of guessing a size,
 * we open the modal so they can choose one.
 */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import QuickViewModal from '../components/QuickViewModal'

const QuickViewContext = createContext(null)

export function QuickViewProvider({ children }) {
  const [state, setState] = useState({ product: null, promptSize: false, onAdded: null })

  /**
   * @param {object} product
   * @param {{ promptSize?: boolean, onAdded?: () => void }} [options]
   *        onAdded runs after the item is added to the bag (used by "Move to Bag").
   */
  const openQuickView = useCallback((product, { promptSize = false, onAdded = null } = {}) => {
    setState({ product, promptSize, onAdded })
  }, [])

  const closeQuickView = useCallback(() => setState({ product: null, promptSize: false, onAdded: null }), [])

  const value = useMemo(() => ({ openQuickView, closeQuickView }), [openQuickView, closeQuickView])

  return (
    <QuickViewContext.Provider value={value}>
      {children}
      {state.product && (
        <QuickViewModal
          // A new key resets the modal's internal state when a different product opens.
          key={state.product.id}
          product={state.product}
          promptSize={state.promptSize}
          onAdded={state.onAdded}
          onClose={closeQuickView}
        />
      )}
    </QuickViewContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useQuickView() {
  const context = useContext(QuickViewContext)
  if (!context) throw new Error('useQuickView must be used inside <QuickViewProvider>')
  return context
}
