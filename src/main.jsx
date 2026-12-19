import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ToastProvider } from './context/ToastContext'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { QuickViewProvider } from './context/QuickViewContext'
import './index.css'

/*
 * Provider order matters: a provider can only use contexts that wrap it.
 * QuickViewProvider renders the Quick View modal, which needs the router,
 * toasts, cart and wishlist — so it sits innermost.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <CartProvider>
          <WishlistProvider>
            <QuickViewProvider>
              <App />
            </QuickViewProvider>
          </WishlistProvider>
        </CartProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
