import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Banknote, CreditCard, Info, LoaderCircle, Lock, ShoppingBag } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import EmptyState from '../components/EmptyState'
import FormField from '../components/FormField'
import OrderSummary from '../components/OrderSummary'
import SmartImage from '../components/SmartImage'
import usePageMeta from '../hooks/usePageMeta'
import { useCart } from '../context/CartContext'
import { ONE_SIZE } from '../data/products'
import { formatPrice } from '../utils/format'
import { validateForm, validators } from '../utils/validation'
import { generateOrderNumber, saveLastOrder } from '../utils/orders'

const COUNTRIES = [
  'Australia',
  'Canada',
  'France',
  'Germany',
  'India',
  'Ireland',
  'Italy',
  'Netherlands',
  'New Zealand',
  'Pakistan',
  'Saudi Arabia',
  'Singapore',
  'Spain',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
]

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  country: '',
  city: '',
  address: '',
  postalCode: '',
}

// One validator per field — see utils/validation.js
const CHECKOUT_SCHEMA = {
  fullName: validators.minLength('Full name', 3),
  email: validators.email,
  phone: validators.phone,
  country: (value) => (value ? '' : 'Please select your country.'),
  city: validators.minLength('City', 2),
  address: validators.address,
  postalCode: validators.postalCode,
}

const PAYMENT_METHODS = [
  { id: 'cod', label: 'Cash on Delivery', description: 'Pay in cash when your order arrives.', icon: Banknote },
  { id: 'card', label: 'Credit / Debit Card', description: 'Demo only — no card details are collected.', icon: CreditCard },
]

export default function Checkout() {
  const { items, totals, clearCart } = useCart()
  const navigate = useNavigate()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [submitting, setSubmitting] = useState(false)
  const submitTimer = useRef(null)

  usePageMeta('Checkout', 'Complete your VÉNORA order.')

  // If the shopper leaves the page while the order is "processing", cancel it.
  useEffect(() => () => clearTimeout(submitTimer.current), [])

  if (items.length === 0 && !submitting) {
    return (
      <div className="container-page">
        <EmptyState icon={ShoppingBag} title="Nothing to check out yet" message="Your bag is empty. Add a few pieces before checking out.">
          <Link to="/products" className="btn-primary">
            Continue Shopping
          </Link>
        </EmptyState>
      </div>
    )
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // Re-validate a field as the user fixes it (only after they've left it once).
    if (touched[name]) {
      setErrors((current) => ({ ...current, [name]: CHECKOUT_SCHEMA[name](value) }))
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({ ...current, [name]: CHECKOUT_SCHEMA[name](value) }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const formErrors = validateForm(values, CHECKOUT_SCHEMA)
    setErrors(formErrors)
    setTouched(Object.fromEntries(Object.keys(INITIAL_VALUES).map((key) => [key, true])))

    const firstInvalid = Object.keys(INITIAL_VALUES).find((key) => formErrors[key])
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    setSubmitting(true)

    // Simulate a short processing delay so the loading state is visible.
    // No real payment or order is processed — this is a front-end demo.
    submitTimer.current = setTimeout(() => {
      const order = {
        orderNumber: generateOrderNumber(),
        placedAt: new Date().toISOString(),
        items,
        totals,
        paymentMethod: PAYMENT_METHODS.find((method) => method.id === paymentMethod).label,
        customer: {
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          address: values.address.trim(),
          city: values.city.trim(),
          postalCode: values.postalCode.trim(),
          country: values.country,
        },
      }
      saveLastOrder(order) // keeps the confirmation visible if the page is refreshed
      navigate('/order-confirmation', { replace: true, state: { order } })
      clearCart()
    }, 1200)
  }

  const fieldProps = (name) => ({
    id: name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] ? errors[name] : '',
    required: true,
  })

  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <div className="container-page pt-8 pb-16 sm:pb-24">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shopping Bag', to: '/cart' }, { label: 'Checkout' }]} />
      <h1 className="mt-6 text-4xl sm:text-5xl">Checkout</h1>

      <p className="mt-4 flex items-start gap-2 bg-cream px-4 py-3 text-sm text-muted">
        <Info className="mt-0.5 size-4 shrink-0 text-accent-dark" aria-hidden="true" />
        This is a demo store for a student project. Placing an order does not charge you or ship anything.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
        <form onSubmit={handleSubmit} noValidate aria-describedby={errorCount ? 'checkout-errors' : undefined}>
          {errorCount > 0 && (
            <div id="checkout-errors" role="alert" className="mb-8 border-l-2 border-sale bg-sale/5 px-4 py-3 text-sm text-sale">
              Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'} highlighted below.
            </div>
          )}

          <fieldset className="space-y-5">
            <legend className="mb-5 font-serif text-2xl">1. Contact information</legend>
            <FormField label="Full name" autoComplete="name" placeholder="e.g. Sara Ahmed" {...fieldProps('fullName')} />
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Email" type="email" autoComplete="email" placeholder="name@example.com" {...fieldProps('email')} />
              <FormField label="Phone number" type="tel" autoComplete="tel" placeholder="+1 555 123 4567" {...fieldProps('phone')} />
            </div>
          </fieldset>

          <fieldset className="mt-12 space-y-5">
            <legend className="mb-5 font-serif text-2xl">2. Shipping address</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Country" as="select" autoComplete="country-name" {...fieldProps('country')}>
                <option value="">Select country</option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </FormField>
              <FormField label="City" autoComplete="address-level2" placeholder="City" {...fieldProps('city')} />
            </div>
            <FormField
              label="Complete address"
              as="textarea"
              rows={3}
              autoComplete="street-address"
              placeholder="House / apartment number, street, area"
              {...fieldProps('address')}
            />
            <div className="sm:w-1/2 sm:pr-2.5">
              <FormField label="Postal code" autoComplete="postal-code" placeholder="e.g. 10001" {...fieldProps('postalCode')} />
            </div>
          </fieldset>

          <fieldset className="mt-12">
            <legend className="mb-5 font-serif text-2xl">3. Payment method</legend>
            <div className="space-y-3">
              {PAYMENT_METHODS.map(({ id, label, description, icon: Icon }) => (
                <label
                  key={id}
                  className={`flex cursor-pointer items-center gap-4 border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-dark ${
                    paymentMethod === id ? 'border-ink bg-cream' : 'border-line hover:border-ink/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={id}
                    checked={paymentMethod === id}
                    onChange={() => setPaymentMethod(id)}
                    className="size-4 accent-ink"
                  />
                  <Icon className="size-6 shrink-0 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-medium">{label}</span>
                    <span className="block text-xs text-muted">{description}</span>
                  </span>
                </label>
              ))}
            </div>

            {paymentMethod === 'card' && (
              <div className="mt-4 animate-fade-in border border-dashed border-line p-5">
                {/* A purely decorative card — no input fields, so no card data can be entered or stored. */}
                <div
                  aria-hidden="true"
                  className="flex aspect-[1.6] max-w-xs flex-col justify-between rounded-lg bg-gradient-to-br from-ink to-[#3a3a3a] p-5 text-white"
                >
                  <span className="font-serif tracking-[0.2em]">VÉNORA</span>
                  <span className="font-mono tracking-[0.2em] text-white/80">•••• •••• •••• ••••</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">Demo card</span>
                </div>
                <p className="mt-4 text-sm text-muted">
                  Card payment is shown as a <strong className="text-ink">demo interface only</strong>. This academic
                  project does not collect, store or process card details, and no payment will be taken.
                </p>
              </div>
            )}
          </fieldset>

          <button type="submit" disabled={submitting} className="btn-primary mt-10 min-h-13 w-full">
            {submitting ? (
              <>
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                Placing order…
              </>
            ) : (
              <>
                <Lock className="size-4" strokeWidth={1.5} aria-hidden="true" />
                Place Demo Order · {formatPrice(totals.total)}
              </>
            )}
          </button>
          <p className="mt-3 text-center text-xs text-muted">No real payment will be taken.</p>
        </form>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <OrderSummary totals={totals}>
            <h3 className="sr-only">Items in your order</h3>
            <ul className="max-h-80 space-y-4 overflow-y-auto border-t border-line pt-6">
              {items.map((item) => (
                <li key={item.key} className="flex gap-3">
                  <div className="relative w-16 shrink-0">
                    <div className="aspect-[4/5] overflow-hidden bg-white">
                      <SmartImage src={item.image} alt="" width={140} aspect={1.25} sizes="64px" className="size-full object-cover" />
                    </div>
                    <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-ink text-[10px] text-white">
                      <span className="sr-only">Quantity: </span>
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="truncate">{item.name}</p>
                    <p className="text-xs text-muted">
                      {item.size === ONE_SIZE ? 'One Size' : `Size ${item.size}`} · {item.color} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm">{formatPrice(item.price * item.quantity)}</p>
                </li>
              ))}
            </ul>
          </OrderSummary>
        </div>
      </div>
    </div>
  )
}
