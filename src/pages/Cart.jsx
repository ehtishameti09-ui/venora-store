import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Lock, ShoppingBag } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import CartItem from '../components/CartItem'
import EmptyState from '../components/EmptyState'
import OrderSummary from '../components/OrderSummary'
import ProductGrid from '../components/ProductGrid'
import SectionHeading from '../components/SectionHeading'
import usePageMeta from '../hooks/usePageMeta'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

const suggestions = products.filter((product) => product.bestSeller).slice(0, 4)

export default function Cart() {
  const { items, totals, clearCart } = useCart()
  const navigate = useNavigate()
  usePageMeta('Shopping Bag', 'Review the items in your VÉNORA shopping bag.')

  if (items.length === 0) {
    return (
      <>
        <div className="container-page">
          <EmptyState
            icon={ShoppingBag}
            title="Your bag is empty"
            message="Looks like you haven't added anything yet. Explore our latest collection and find something you'll love."
          >
            <Link to="/products" className="btn-primary">
              Start Shopping
            </Link>
            <Link to="/wishlist" className="btn-outline">
              View Wishlist
            </Link>
          </EmptyState>
        </div>
        <section aria-labelledby="cart-suggestions" className="border-t border-line">
          <div className="container-page py-16 sm:py-20">
            <SectionHeading id="cart-suggestions" eyebrow="Customer favourites" title="Our Best Sellers" linkTo="/products?collection=bestsellers" />
            <ProductGrid products={suggestions} />
          </div>
        </section>
      </>
    )
  }

  return (
    <div className="container-page pt-8 pb-16 sm:pb-24">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shopping Bag' }]} />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl sm:text-5xl">
          Shopping Bag <span className="font-sans text-base text-muted">({totals.itemCount})</span>
        </h1>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Remove all items from your bag?')) clearCart()
          }}
          className="min-h-10 text-xs uppercase tracking-[0.15em] text-muted underline underline-offset-4 hover:text-sale"
        >
          Clear bag
        </button>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
        <section aria-label="Items in your bag">
          {/* Column headings (desktop only) */}
          <div className="hidden border-b border-line pb-3 text-[11px] uppercase tracking-[0.18em] text-muted sm:flex sm:justify-between">
            <span>Product</span>
            <span>Subtotal</span>
          </div>
          <ul>
            {items.map((item) => (
              <CartItem key={item.key} item={item} />
            ))}
          </ul>
          <Link to="/products" className="group mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em]">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            <span className="link-underline">Continue Shopping</span>
          </Link>
        </section>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <OrderSummary totals={totals}>
            <button type="button" onClick={() => navigate('/checkout')} className="btn-primary w-full">
              <Lock className="size-4" strokeWidth={1.5} aria-hidden="true" />
              Proceed to Checkout
            </button>
            <Link to="/products" className="btn-outline mt-3 w-full">
              Continue Shopping
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  )
}
