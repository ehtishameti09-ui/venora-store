import Hero from '../components/Hero'
import CategoryCard from '../components/CategoryCard'
import ProductGrid from '../components/ProductGrid'
import PromoBanner from '../components/PromoBanner'
import Newsletter from '../components/Newsletter'
import SectionHeading from '../components/SectionHeading'
import ServiceHighlights from '../components/ServiceHighlights'
import usePageMeta from '../hooks/usePageMeta'
import { products } from '../data/products'
import { HOME_CATEGORIES } from '../data/categories'

// Derived once at module load — the catalogue is static.
const featuredProducts = products.filter((product) => product.featured).slice(0, 8)
const newArrivals = products
  .filter((product) => product.isNew)
  .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
  .slice(0, 8)

export default function Home() {
  usePageMeta(
    null,
    'Shop VÉNORA for modern, minimal clothing. Discover timeless essentials and contemporary pieces for men and women — free shipping on orders over $100.',
  )

  return (
    <>
      <Hero />
      <ServiceHighlights />

      <section aria-labelledby="categories-heading" className="container-page py-16 sm:py-24">
        <SectionHeading
          id="categories-heading"
          eyebrow="Explore"
          title="Shop by Category"
          linkTo="/categories"
          linkLabel="All categories"
        />
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {HOME_CATEGORIES.map((category) => (
            <li key={category.id}>
              <CategoryCard category={category} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="featured-heading" className="container-page pb-16 sm:pb-24">
        <SectionHeading
          id="featured-heading"
          eyebrow="Curated for you"
          title="Featured Pieces"
          description="Our most-loved styles, chosen for quality, versatility and timeless appeal."
          linkTo="/products"
          linkLabel="Shop all"
        />
        <ProductGrid products={featuredProducts} />
      </section>

      <PromoBanner />

      <section aria-labelledby="new-arrivals-heading" className="container-page py-16 sm:py-24">
        <SectionHeading
          id="new-arrivals-heading"
          eyebrow="Just landed"
          title="New Arrivals"
          description="Fresh silhouettes and seasonal colours — the latest additions to the VÉNORA wardrobe."
          linkTo="/products?collection=new&sort=newest"
          linkLabel="View all new"
        />
        <ProductGrid products={newArrivals} />
      </section>

      <Newsletter />
    </>
  )
}
