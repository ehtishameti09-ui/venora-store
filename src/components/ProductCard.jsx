import { Link } from 'react-router-dom'
import { Eye, Heart, ShoppingBag } from 'lucide-react'
import SmartImage from './SmartImage'
import StarRating from './StarRating'
import PriceTag from './PriceTag'
import { discountPercent } from '../utils/format'
import { getCategoryLabel } from '../data/categories'
import { ONE_SIZE, requiresSizeSelection } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import { useQuickView } from '../context/QuickViewContext'

/**
 * Product card used in every product grid.
 * - Hovering the image reveals a second (detail) photo on devices with a mouse.
 * - "Add to Cart" adds one-size items directly; for sized items it opens
 *   Quick View so the shopper picks a size first (we never guess a size).
 */
export default function ProductCard({ product, showSizes = false, priority = false }) {
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { showToast } = useToast()
  const { openQuickView } = useQuickView()

  const productUrl = `/product/${product.id}`
  const percentOff = discountPercent(product.price, product.originalPrice)
  const saved = isInWishlist(product.id)
  const hoverImage = product.images[1]

  function handleAddToCart() {
    if (requiresSizeSelection(product)) {
      openQuickView(product, { promptSize: true })
      return
    }
    addToCart(product, { size: ONE_SIZE, color: product.colors[0], quantity: 1 })
    showToast(`${product.name} added to your bag`, { action: { label: 'View bag', to: '/cart' } })
  }

  function handleWishlist() {
    const added = toggleWishlist(product.id)
    showToast(added ? `Saved ${product.name} to your wishlist` : `Removed ${product.name} from your wishlist`, {
      action: added ? { label: 'View', to: '/wishlist' } : undefined,
    })
  }

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-cream">
        <Link to={productUrl} tabIndex={-1} aria-hidden="true" className="block aspect-[4/5]">
          <SmartImage
            src={product.images[0]}
            alt=""
            width={600}
            aspect={1.25}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            priority={priority}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
          />
          {hoverImage && (
            <SmartImage
              src={hoverImage}
              alt=""
              width={600}
              aspect={1.25}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              fade={false}
              className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {percentOff > 0 && (
            <span className="bg-sale px-2 py-1 text-[10px] font-medium tracking-[0.12em] text-white">-{percentOff}%</span>
          )}
          {product.isNew && (
            <span className="bg-white px-2 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-ink">New</span>
          )}
        </div>

        {/* Wishlist + Quick View icon buttons */}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={handleWishlist}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className="flex size-10 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-colors hover:bg-white"
          >
            <Heart
              className={`size-[18px] transition-colors ${saved ? 'fill-sale text-sale' : 'text-ink'}`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex size-10 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-all hover:bg-white lg:translate-x-2 lg:opacity-0 lg:group-focus-within:translate-x-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
          >
            <Eye className="size-[18px]" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Desktop: "Quick View" bar slides up on hover */}
        <button
          type="button"
          onClick={() => openQuickView(product)}
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-white/95 py-3 text-[11px] font-medium uppercase tracking-[0.2em] transition-transform duration-300 hover:bg-ink hover:text-white lg:block lg:group-hover:translate-y-0"
        >
          Quick View
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="mb-1 text-[11px] uppercase tracking-[0.15em] text-muted">{getCategoryLabel(product.category)}</p>
        <h3 className="font-sans text-sm font-normal leading-snug tracking-normal">
          <Link to={productUrl} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5">
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        </div>
        <div className="mt-2">
          <PriceTag price={product.price} originalPrice={product.originalPrice} />
        </div>
        {showSizes && (
          <p className="mt-2 text-xs text-muted">
            <span className="sr-only">Available sizes: </span>
            {product.sizes.join(' · ')}
          </p>
        )}
        <div className="mt-auto pt-4">
          <button type="button" onClick={handleAddToCart} className="btn-outline min-h-10 w-full px-3 py-2.5">
            <ShoppingBag className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
