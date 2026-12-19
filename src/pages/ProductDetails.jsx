import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, PackageSearch, RotateCcw, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import EmptyState from '../components/EmptyState'
import PriceTag from '../components/PriceTag'
import ProductGrid from '../components/ProductGrid'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import StarRating from '../components/StarRating'
import { ColorSelector, QuantitySelector, SizeSelector } from '../components/ProductOptions'
import usePageMeta from '../hooks/usePageMeta'
import { ONE_SIZE, getProductById, getRelatedProducts, requiresSizeSelection } from '../data/products'
import { getCategoryLabel } from '../data/categories'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '../utils/pricing'
import { formatPrice } from '../utils/format'

const INFO_TABS = ['Details', 'Shipping', 'Returns']

/** Image gallery: large main image + clickable thumbnails. */
function ProductGallery({ product }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="flex min-w-0 flex-col-reverse gap-3 md:flex-row md:gap-4">
      {product.images.length > 1 && (
        <ul className="flex gap-3 md:flex-col" aria-label="Product images">
          {product.images.map((image, index) => (
            <li key={image}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1} of ${product.images.length}`}
                aria-current={index === activeIndex}
                className={`block aspect-[4/5] w-16 overflow-hidden border-2 transition-opacity sm:w-20 ${
                  index === activeIndex ? 'border-ink' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <SmartImage src={image} alt="" width={160} aspect={1.25} sizes="80px" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="relative aspect-[4/5] min-w-0 flex-1 overflow-hidden bg-cream">
        <SmartImage
          key={activeIndex}
          src={product.images[activeIndex]}
          alt={`${product.name}${activeIndex > 0 ? ` — view ${activeIndex + 1}` : ''}`}
          width={1000}
          aspect={1.25}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          className="absolute inset-0 size-full animate-fade-in object-cover"
        />
      </div>
    </div>
  )
}

/** Tabbed product information (specifications, shipping, returns). */
function ProductInfoTabs({ product }) {
  const [activeTab, setActiveTab] = useState(INFO_TABS[0])

  // Arrow keys move between tabs, as recommended for the ARIA tabs pattern.
  function handleKeyDown(event) {
    const index = INFO_TABS.indexOf(activeTab)
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const nextIndex = (index + (event.key === 'ArrowRight' ? 1 : -1) + INFO_TABS.length) % INFO_TABS.length
      setActiveTab(INFO_TABS[nextIndex])
      document.getElementById(`tab-${INFO_TABS[nextIndex]}`)?.focus()
    }
  }

  return (
    <div className="mt-10 border-t border-line">
      <div role="tablist" aria-label="Product information" className="flex gap-6" onKeyDown={handleKeyDown}>
        {INFO_TABS.map((tab) => (
          <button
            key={tab}
            id={`tab-${tab}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            aria-controls={`panel-${tab}`}
            tabIndex={activeTab === tab ? 0 : -1}
            onClick={() => setActiveTab(tab)}
            className={`-mt-px min-h-12 border-t-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
              activeTab === tab ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div id={`panel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`} className="pt-5 text-sm leading-relaxed text-muted">
        {activeTab === 'Details' && (
          <dl className="grid grid-cols-[120px_1fr] gap-y-3">
            <dt className="text-ink">Category</dt>
            <dd>{getCategoryLabel(product.category)}</dd>
            <dt className="text-ink">Material</dt>
            <dd>{product.material}</dd>
            <dt className="text-ink">Fit</dt>
            <dd>{product.fit}</dd>
            <dt className="text-ink">Care</dt>
            <dd>{product.care}</dd>
            <dt className="text-ink">Product code</dt>
            <dd>VN-{String(product.id).padStart(4, '0')}</dd>
          </dl>
        )}
        {activeTab === 'Shipping' && (
          <ul className="list-disc space-y-2 pl-5">
            <li>Free standard shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}.</li>
            <li>Orders under {formatPrice(FREE_SHIPPING_THRESHOLD)} ship for a flat {formatPrice(SHIPPING_FEE)}.</li>
            <li>Standard delivery: 3–5 business days. Express: 1–2 business days.</li>
            <li>Orders placed before 2pm on business days are dispatched the same day.</li>
          </ul>
        )}
        {activeTab === 'Returns' && (
          <ul className="list-disc space-y-2 pl-5">
            <li>Free returns and exchanges within 30 days of delivery.</li>
            <li>Items must be unworn, unwashed and have their original tags attached.</li>
            <li>Refunds are issued to the original payment method within 5–7 business days.</li>
            <li>
              Need help? <Link to="/contact" className="text-ink underline underline-offset-4">Contact our support team</Link>.
            </li>
          </ul>
        )}
      </div>
    </div>
  )
}

export default function ProductDetails() {
  const { id } = useParams()
  const product = getProductById(id)

  // When there's no product, render the "not found" state (hooks below live in a separate component).
  if (!product) return <ProductNotFound />

  // `key` resets all selections when navigating from one product to another (e.g. via Related Products).
  return <ProductView key={product.id} product={product} />
}

function ProductNotFound() {
  usePageMeta('Product not found')
  return (
    <div className="container-page">
      <EmptyState
        icon={PackageSearch}
        title="Product not found"
        message="This product doesn't exist or is no longer available. Explore the rest of the collection instead."
      >
        <Link to="/products" className="btn-primary">
          Browse all products
        </Link>
      </EmptyState>
    </div>
  )
}

function ProductView({ product }) {
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { showToast } = useToast()

  const needsSize = requiresSizeSelection(product)
  const [selectedSize, setSelectedSize] = useState(needsSize ? null : ONE_SIZE)
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [sizeError, setSizeError] = useState('')

  usePageMeta(product.name, `${product.name} — ${product.description.slice(0, 140)}`)

  const saved = isInWishlist(product.id)
  const related = getRelatedProducts(product, 4)
  const categoryLabel = getCategoryLabel(product.category)

  function handleAddToCart() {
    // A size is required for everything except one-size accessories.
    if (!selectedSize) {
      setSizeError('Please select a size before adding to your bag.')
      document.getElementById('pdp-size-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    addToCart(product, { size: selectedSize, color: selectedColor, quantity })
    showToast(
      `${quantity} × ${product.name} (${selectedSize}, ${selectedColor.name}) added to your bag`,
      { action: { label: 'View bag', to: '/cart' } },
    )
  }

  function handleWishlist() {
    const added = toggleWishlist(product.id)
    showToast(added ? 'Saved to your wishlist' : 'Removed from your wishlist', {
      action: added ? { label: 'View', to: '/wishlist' } : undefined,
    })
  }

  return (
    <>
      <div className="container-page pt-6 pb-16 sm:pt-8 sm:pb-24">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/products' },
            { label: categoryLabel, to: `/products?category=${product.category}` },
            { label: product.name },
          ]}
        />

        <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <ProductGallery product={product} />

          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">
              {categoryLabel}
              {product.isNew && <span className="ml-3 text-ink">· New</span>}
            </p>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">{product.name}</h1>
            <div className="mt-3">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} size="lg" showValue />
            </div>
            <div className="mt-5">
              <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" showPercent />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted sm:text-base">{product.description}</p>

            <div className="mt-8 space-y-7">
              <ColorSelector colors={product.colors} selectedColor={selectedColor} onSelect={setSelectedColor} />
              <SizeSelector
                idPrefix="pdp-size"
                sizes={product.sizes}
                selectedSize={selectedSize}
                onSelect={(size) => {
                  setSelectedSize(size)
                  setSizeError('')
                }}
                error={sizeError}
              />
              <div>
                <p className="form-label">Quantity</p>
                <QuantitySelector quantity={quantity} onChange={setQuantity} />
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button type="button" onClick={handleAddToCart} className="btn-primary min-h-13 flex-1">
                <ShoppingBag className="size-4" strokeWidth={1.5} aria-hidden="true" />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={handleWishlist}
                aria-pressed={saved}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                className="flex size-13 shrink-0 items-center justify-center border border-line transition-colors hover:border-ink"
              >
                <Heart className={`size-5 ${saved ? 'fill-sale text-sale' : ''}`} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-8 space-y-3 bg-cream p-5 text-sm">
              <li className="flex items-center gap-3">
                <Truck className="size-5 shrink-0 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
                Free shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}
              </li>
              <li className="flex items-center gap-3">
                <RotateCcw className="size-5 shrink-0 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
                Free 30-day returns & exchanges
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="size-5 shrink-0 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
                Quality checked before dispatch
              </li>
            </ul>

            <ProductInfoTabs product={product} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-line">
          <div className="container-page py-16 sm:py-24">
            <SectionHeading
              id="related-heading"
              eyebrow="Complete the look"
              title="You May Also Like"
              linkTo={`/products?category=${product.category}`}
              linkLabel={`More ${categoryLabel}`}
            />
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  )
}
