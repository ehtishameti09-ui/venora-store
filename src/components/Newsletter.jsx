import { useState } from 'react'
import { ArrowRight, CircleCheck } from 'lucide-react'
import { isValidEmail } from '../utils/validation'

/**
 * Newsletter sign-up with email validation and a success state.
 * There is no backend, so the subscription is a front-end demo: we validate,
 * show the welcome code, and remember the address locally.
 *
 * variant="section" -> large block on the home page
 * variant="compact" -> small form in the footer
 */
export default function Newsletter({ variant = 'section' }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const inputId = `newsletter-email-${variant}`

  function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address, e.g. name@example.com.')
      return
    }
    setError('')
    setSubscribed(true)
    try {
      window.localStorage.setItem('venora-newsletter', email.trim())
    } catch {
      /* ignore storage errors */
    }
  }

  const successMessage = (
    <div role="status" className="flex items-start gap-3">
      <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
      <p className={variant === 'section' ? 'text-base' : 'text-sm'}>
        Welcome to VÉNORA! Use code <strong className="font-semibold tracking-wider">VENORA10</strong> at checkout
        for 10% off your first order.
        <span className="mt-1 block text-xs opacity-70">(Demo store — no emails are actually sent.)</span>
      </p>
    </div>
  )

  const form = (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className={`flex ${variant === 'section' ? 'flex-col gap-3 sm:flex-row' : ''}`}>
        <input
          id={inputId}
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (error) setError('')
          }}
          placeholder="Enter your email address"
          autoComplete="email"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={
            variant === 'section'
              ? 'form-input min-h-12 flex-1'
              : 'min-h-11 w-full flex-1 border-b border-white/30 bg-transparent py-2 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none'
          }
        />
        {variant === 'section' ? (
          <button type="submit" className="btn-primary min-h-12">
            Subscribe
          </button>
        ) : (
          <button
            type="submit"
            aria-label="Subscribe to newsletter"
            className="flex size-11 items-center justify-center border-b border-white/30 hover:text-accent"
          >
            <ArrowRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}
      </div>
      {error && (
        <p id={`${inputId}-error`} role="alert" className={`mt-2 text-xs ${variant === 'section' ? 'text-sale' : 'text-red-300'}`}>
          {error}
        </p>
      )}
    </form>
  )

  if (variant === 'compact') {
    return subscribed ? successMessage : form
  }

  return (
    <section aria-labelledby="newsletter-heading" className="bg-cream">
      <div className="container-page py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">The VÉNORA Letter</p>
          <h2 id="newsletter-heading" className="text-3xl leading-tight sm:text-5xl">
            Get 10% off your first order
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            Join our list for early access to new collections, styling notes and members-only offers.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">{subscribed ? successMessage : form}</div>
          {!subscribed && (
            <p className="mt-4 text-xs text-muted">By subscribing you agree to receive marketing emails. Unsubscribe anytime.</p>
          )}
        </div>
      </div>
    </section>
  )
}
