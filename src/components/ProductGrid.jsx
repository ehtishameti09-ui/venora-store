import ProductCard from './ProductCard'

/** Responsive grid: 2 columns on phones, 3 on tablets, 4 on desktop. */
export default function ProductGrid({ products, showSizes = false, columns = 4 }) {
  const columnClasses =
    columns === 3 ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'

  return (
    <ul className={`grid gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 ${columnClasses}`}>
      {products.map((product, index) => (
        <li key={product.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
          <ProductCard product={product} showSizes={showSizes} />
        </li>
      ))}
    </ul>
  )
}
