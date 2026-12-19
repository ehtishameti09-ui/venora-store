import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, ShoppingBag, X } from 'lucide-react'
import SmartImage from './SmartImage'
import StarRating from './StarRating'
import PriceTag from './PriceTag'
import { ColorSelector, QuantitySelector, SizeSelector } from './ProductOptions'
import useDialog from '../hooks/useDialog'
import { ONE_SIZE, requiresSizeSelection } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'

/**
 * Quick View: a compact product view in a modal dialog, so shoppers can choose
 * size/colour and add to the bag without leaving the page they're on.
 *
 * @param {boolean} promptSize  true when opened from "Add to Cart" on a card —
 *                              shows a hint that a size must be selected
 */
export default function QuickViewModal({ product, promptSize, onAdded, onClose }) {
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { showToast } = useToast()
  const panelRef = useDialog(true, onClose)

  const needsSize = requiresSizeSelection(product)
  const [selectedSize, setSelectedSize] = useState(needsSize ? null : ONE_SIZE)
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [sizeError, setSizeError] = useState('')
  const [activeImage, setActiveImage] = useState(0)

  const saved = isInWishlist(product.id)
  const titleId = `quick-view-title-${product.id}`

  function handleAddToCart() {
    if (!selectedSize) {
      setSizeError('Please select a size.')
      return
    }
    addToCart(product, { size: selectedSize, color: selectedColor, quantity })
    onAdded?.()
    showToast(`${product.name} (${selectedSize}) added to your bag`, { action: { label: 'View bag', to: '/cart' } })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      {/* Backdrop — clicking it closes the modal */}
      <div className="absolute inset-0 animate-fade-in bg-ink/50" onClick={onClose} aria-hidden="true" />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative grid max-h-[92vh] w-full max-w-4xl animate-fade-up overflow-y-auto bg-white md:grid-cols-2"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center rounded-full bg-white/90 hover:bg-cream"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        {/* Images */}
        <div className="bg-cream">
          <div className="relative aspect-[4/5] max-h-[45vh] w-full overflow-hidden md:max-h-none">
            <SmartImage
              key={activeImage}
              src={product.images[activeImage]}
              alt={`${product.name} — image ${activeImage + 1} of ${product.images.length}`}
              width={700}
              aspect={1.25}
              sizes="(min-width: 768px) 450px, 100vw"
              priority
              className="absolute inset-0 size-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 p-3">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={index === activeImage}
                  className={`relative aspect-[4/5] w-14 overflow-hidden border-2 ${
                    index === activeImage ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <SmartImage src={image} alt="" width={120} aspect={1.25} sizes="56px" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div>
            <h2 id={titleId} className="pr-10 text-2xl sm:text-3xl">
              {product.name}
            </h2>
            <div className="mt-2">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} showValue />
            </div>
            <div className="mt-3">
              <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" showPercent />
            </div>
          </div>

          <p className="text-sm leading-relaxed text-muted">{product.description}</p>

          {promptSize && !selectedSize && !sizeError && (
            <p className="bg-cream px-4 py-3 text-sm">Choose your size to add this item to your bag.</p>
          )}

          <ColorSelector colors={product.colors} selectedColor={selectedColor} onSelect={setSelectedColor} />
          <SizeSelector
            idPrefix={`qv-size-${product.id}`}
            sizes={product.sizes}
            selectedSize={selectedSize}
            onSelect={(size) => {
              setSelectedSize(size)
              setSizeError('')
            }}
            error={sizeError}
          />

          <div className="flex flex-wrap items-center gap-3">
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
            <button type="button" onClick={handleAddToCart} className="btn-primary flex-1">
              <ShoppingBag className="size-4" strokeWidth={1.5} aria-hidden="true" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => {
                const added = toggleWishlist(product.id)
                showToast(added ? 'Saved to your wishlist' : 'Removed from your wishlist')
              }}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              className="flex size-11 items-center justify-center border border-line transition-colors hover:border-ink"
            >
              <Heart className={`size-5 ${saved ? 'fill-sale text-sale' : ''}`} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <Link
            to={`/product/${product.id}`}
            onClick={onClose}
            className="group mt-auto inline-flex items-center gap-2 self-start text-xs font-medium uppercase tracking-[0.18em]"
          >
            <span className="link-underline">View full details</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
