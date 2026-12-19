import { useState } from 'react'
import { Tag, X } from 'lucide-react'
import { formatPrice } from '../utils/format'
import { FREE_SHIPPING_THRESHOLD } from '../utils/pricing'
import { useCart } from '../context/CartContext'

/** Promo code form — the newsletter reveals the demo code VENORA10. */
function PromoCodeForm() {
  const { promoCode, applyPromoCode, removePromoCode, totals } = useCart()
  const [code, setCode] = useState('')
  const [message, setMessage] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    if (!code.trim()) {
      setMessage({ type: 'error', text: 'Please enter a promo code.' })
      return
    }
    if (applyPromoCode(code)) {
      setMessage({ type: 'success', text: 'Promo code applied.' })
      setCode('')
    } else {
      setMessage({ type: 'error', text: 'That promo code is not valid.' })
    }
  }

  if (promoCode) {
    return (
      <div className="flex items-center justify-between gap-3 bg-white px-4 py-3 text-sm">
        <span className="flex items-center gap-2">
          <Tag className="size-4 text-accent-dark" aria-hidden="true" />
          <span>
            <strong className="font-medium">{promoCode}</strong>
            <span className="text-muted"> — {totals.promo?.label}</span>
          </span>
        </span>
        <button
          type="button"
          onClick={() => {
            removePromoCode()
            setMessage(null)
          }}
          aria-label={`Remove promo code ${promoCode}`}
          className="p-1.5 text-muted hover:text-ink"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="promo-code" className="form-label">
        Promo code
      </label>
      <div className="flex">
        <input
          id="promo-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Enter code"
          className="form-input uppercase placeholder:normal-case"
          aria-describedby={message ? 'promo-message' : undefined}
          aria-invalid={message?.type === 'error' ? 'true' : 'false'}
        />
        <button type="submit" className="btn-outline shrink-0 px-5">
          Apply
        </button>
      </div>
      {message && (
        <p id="promo-message" role="status" className={`mt-2 text-xs ${message.type === 'error' ? 'text-sale' : 'text-success'}`}>
          {message.text}
        </p>
      )}
      <p className="mt-2 text-xs text-muted">Tip: subscribe to our newsletter to get a 10% welcome code.</p>
    </form>
  )
}

/**
 * Totals panel used on the Cart and Checkout pages.
 * The numbers come from calculateTotals() in utils/pricing.js, so both pages always agree.
 */
export default function OrderSummary({ totals, showPromo = true, children, title = 'Order Summary' }) {
  const { subtotal, discount, shipping, total, itemCount, amountToFreeShipping } = totals
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)

  return (
    <section aria-labelledby="order-summary-heading" className="bg-cream p-6 sm:p-8">
      <h2 id="order-summary-heading" className="text-2xl">
        {title}
      </h2>

      {/* Free-shipping progress */}
      <div className="mt-5">
        <p className="text-xs text-muted">
          {shipping === 0 ? (
            <span className="text-success">You've unlocked free shipping!</span>
          ) : (
            <>
              You're <strong className="text-ink">{formatPrice(amountToFreeShipping)}</strong> away from free shipping
              on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}.
            </>
          )}
        </p>
        <div className="mt-2 h-1 bg-line" aria-hidden="true">
          <div className="h-full bg-accent transition-[width] duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">
            Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Shipping</dt>
          <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Discount{totals.promo ? ` (${totals.promo.code})` : ''}</dt>
          <dd className={discount > 0 ? 'text-success' : ''}>{discount > 0 ? `−${formatPrice(discount)}` : formatPrice(0)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-4 text-base">
          <dt className="font-medium">Total</dt>
          <dd className="font-serif text-2xl">{formatPrice(total)}</dd>
        </div>
      </dl>

      {showPromo && (
        <div className="mt-6">
          <PromoCodeForm />
        </div>
      )}

      {children && <div className="mt-6">{children}</div>}
    </section>
  )
}
