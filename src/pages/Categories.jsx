import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import Breadcrumbs from '../components/Breadcrumbs'
import usePageMeta from '../hooks/usePageMeta'
import { PRODUCT_CATEGORIES, SHOP_CATEGORIES } from '../data/categories'
import { products } from '../data/products'

// Count products per type for the "Browse by product type" list.
const categoryCounts = PRODUCT_CATEGORIES.map((category) => ({
  ...category,
  count: products.filter((product) => product.category === category.id).length,
}))

export default function Categories() {
  usePageMeta('Shop by Category', "Browse VÉNORA by category: men's and women's fashion, accessories, footwear, new arrivals and best sellers.")

  return (
    <>
      <header className="bg-cream">
        <div className="container-page py-10 sm:py-16">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} />
          <h1 className="mt-6 text-4xl sm:text-6xl">Shop by Category</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            From sharp tailoring to relaxed weekend staples — find exactly what you're looking for.
          </p>
        </div>
      </header>

      <section aria-label="Collections" className="container-page py-12 sm:py-16">
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {SHOP_CATEGORIES.map((category) => (
            <li key={category.id}>
              <CategoryCard category={category} size="lg" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="types-heading" className="container-page pb-16 sm:pb-24">
        <h2 id="types-heading" className="mb-6 text-2xl sm:text-3xl">
          Browse by product type
        </h2>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-3">
          {categoryCounts.map((category) => (
            <li key={category.id} className="bg-white">
              <Link
                to={`/products?category=${category.id}`}
                className="group flex min-h-16 items-center justify-between px-5 py-4 transition-colors hover:bg-cream"
              >
                <span className="text-sm">{category.label}</span>
                <span className="text-xs text-muted group-hover:text-ink">
                  {category.count} {category.count === 1 ? 'item' : 'items'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
