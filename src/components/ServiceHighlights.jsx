import { RotateCcw, ShieldCheck, Sparkles, Truck } from 'lucide-react'

const HIGHLIGHTS = [
  { icon: Truck, title: 'Free Shipping', text: 'On all orders over $100' },
  { icon: RotateCcw, title: '30-Day Returns', text: 'Easy, no-fuss exchanges' },
  { icon: ShieldCheck, title: 'Secure Checkout', text: 'Your details stay private' },
  { icon: Sparkles, title: 'Quality Fabrics', text: 'Made to be worn for years' },
]

/** Row of four service promises. */
export default function ServiceHighlights() {
  return (
    <section aria-label="Our service promises" className="border-y border-line">
      <ul className="container-page grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
        {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col items-center gap-3 px-2 text-center sm:flex-row sm:text-left lg:justify-center">
            <Icon className="size-6 shrink-0 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.15em]">{title}</p>
              <p className="mt-0.5 text-xs text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
