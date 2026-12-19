import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, X } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import EmptyState from '../components/EmptyState'
import PriceTag from '../components/PriceTag'
import SmartImage from '../components/SmartImage'
import usePageMeta from '../hooks/usePageMeta'
import { ONE_SIZE, requiresSizeSelection } from '../data/products'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useQuickView } from '../context/QuickViewContext'

/** Saved products, with "Move to bag" and "Remove" actions. */
export default function Wishlist() {
  const { wishlistProducts, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { showToast } = useToast()
  const { openQuickView } = useQuickView()
  usePageMeta('Wishlist', 'Your saved VÉNORA pieces.')

  function moveToCart(product) {
    // Sized items need a size choice first, so open Quick View. The item leaves
    // the wishlist only once it has actually been added to the bag.
    if (requiresSizeSelection(product)) {
      openQuickView(product, { promptSize: true, onAdded: () => removeFromWishlist(product.id) })
      return
    }
    addToCart(product, { size: ONE_SIZE, color: product.colors[0], quantity: 1 })
    removeFromWishlist(product.id)
    showToast(`${product.name} moved to your bag`, { action: { label: 'View bag', to: '/cart' } })
  }

  return (
    <div className="container-page pt-8 pb-16 sm:pb-24">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
      <h1 className="mt-6 text-4xl sm:text-5xl">
        Wishlist <span className="font-sans text-base text-muted">({wishlistProducts.length})</span>
      </h1>

      {wishlistProducts.length === 0 ? (
        <EmptyState
          titleAs="h2"
          icon={Heart}
          title="Your wishlist is empty"
          message="Tap the heart on any product to save it here for later."
        >
          <Link to="/products" className="btn-primary">
            Discover Products
          </Link>
        </EmptyState>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {wishlistProducts.map((product) => (
            <li key={product.id} className="flex animate-fade-up flex-col">
              <div className="relative">
                <Link to={`/product/${product.id}`} className="block aspect-[4/5] overflow-hidden bg-cream">
                  <SmartImage
                    src={product.images[0]}
                    alt={product.name}
                    width={500}
                    aspect={1.25}
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="size-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    removeFromWishlist(product.id)
                    showToast(`${product.name} removed from your wishlist`)
                  }}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="absolute top-2 right-2 flex size-10 items-center justify-center rounded-full bg-white/90 hover:bg-white"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
              <h2 className="mt-4 font-sans text-sm tracking-normal">
                <Link to={`/product/${product.id}`} className="hover:underline hover:underline-offset-4">
                  {product.name}
                </Link>
              </h2>
              <div className="mt-1.5">
                <PriceTag price={product.price} originalPrice={product.originalPrice} />
              </div>
              <div className="mt-auto pt-4">
                <button type="button" onClick={() => moveToCart(product)} className="btn-primary min-h-10 w-full px-3 py-2.5">
                  <ShoppingBag className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  Move to Bag
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
