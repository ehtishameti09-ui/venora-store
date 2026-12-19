import { Link, useLocation } from 'react-router-dom'
import { CircleCheck, PackageSearch } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import SmartImage from '../components/SmartImage'
import usePageMeta from '../hooks/usePageMeta'
import { ONE_SIZE } from '../data/products'
import { formatPrice } from '../utils/format'
import { loadLastOrder } from '../utils/orders'

/** Read the order passed from Checkout, or the copy saved in sessionStorage (survives a refresh). */
function useLastOrder() {
  const location = useLocation()
  return location.state?.order ?? loadLastOrder()
}

export default function OrderConfirmation() {
  const order = useLastOrder()
  usePageMeta('Order Confirmed', 'Your demo VÉNORA order has been placed.')

  if (!order) {
    return (
      <div className="container-page">
        <EmptyState icon={PackageSearch} title="No recent order" message="We couldn't find a recent order in this browser session.">
          <Link to="/products" className="btn-primary">
            Start Shopping
          </Link>
        </EmptyState>
      </div>
    )
  }

  const { customer, totals, items } = order
  const placedAt = new Date(order.placedAt).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })

  return (
    <div className="container-page py-12 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="animate-fade-up text-center">
          <CircleCheck className="mx-auto size-14 text-success" strokeWidth={1.2} aria-hidden="true" />
          <p className="eyebrow mt-6">Demo order confirmed</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Thank you, {customer.fullName.split(' ')[0]}!</h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            Your demo order has been placed successfully. In a real store a confirmation email would be sent to{' '}
            <span className="text-ink">{customer.email}</span>.
          </p>
          <p className="mx-auto mt-4 max-w-lg bg-cream px-4 py-3 text-xs text-muted">
            This is a student portfolio project: no payment was taken, no real order was created and nothing will be
            shipped.
          </p>
        </div>

        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-3">
          {[
            ['Order number', order.orderNumber],
            ['Date', placedAt],
            ['Payment', order.paymentMethod],
          ].map(([label, value]) => (
            <div key={label} className="bg-white p-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">{label}</p>
              <p className="mt-1.5 text-sm font-medium">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_260px]">
          <section aria-labelledby="ordered-items-heading">
            <h2 id="ordered-items-heading" className="text-2xl">
              Order summary
            </h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <div className="aspect-[4/5] w-16 shrink-0 overflow-hidden bg-cream">
                    <SmartImage src={item.image} alt="" width={140} aspect={1.25} sizes="64px" className="size-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1 text-sm">
                    <p>{item.name}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {item.size === ONE_SIZE ? 'One Size' : `Size ${item.size}`} · {item.color} · Qty {item.quantity} ×{' '}
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="text-sm">{formatPrice(item.price * item.quantity)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd>{formatPrice(totals.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Shipping</dt>
                <dd>{totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}</dd>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between">
                  <dt className="text-muted">Discount{totals.promo ? ` (${totals.promo.code})` : ''}</dt>
                  <dd className="text-success">−{formatPrice(totals.discount)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-line pt-3">
                <dt className="font-medium">Total</dt>
                <dd className="font-serif text-2xl">{formatPrice(totals.total)}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="shipping-to-heading">
            <h2 id="shipping-to-heading" className="text-2xl">
              Shipping to
            </h2>
            <address className="mt-4 text-sm leading-relaxed text-muted not-italic">
              <span className="text-ink">{customer.fullName}</span>
              <br />
              {customer.address}
              <br />
              {customer.city}, {customer.postalCode}
              <br />
              {customer.country}
              <br />
              {customer.phone}
            </address>
            <p className="mt-4 text-xs text-muted">Estimated delivery (if this were real): 3–5 business days.</p>
          </section>
        </div>

        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/products" className="btn-primary">
            Continue Shopping
          </Link>
          <Link to="/" className="btn-outline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
