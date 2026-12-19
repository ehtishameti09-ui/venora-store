import { Link } from 'react-router-dom'
import SmartImage from './SmartImage'
import { unsplash } from '../utils/images'

/** Editorial split banner promoting the seasonal collection. */
export default function PromoBanner() {
  return (
    <section aria-labelledby="promo-heading" className="bg-cream">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[640px]">
          <SmartImage
            src={unsplash('1539533018447-63fcce2678e3')}
            alt="Woman in a camel belted wool coat sitting on stone steps"
            width={1100}
            aspect={1.1}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <div className="flex items-center px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <div className="max-w-md">
            <p className="eyebrow mb-5">Autumn / Winter Edit</p>
            <h2 id="promo-heading" className="text-4xl leading-[1.1] sm:text-5xl">
              The New Season Edit
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Refresh your wardrobe with pieces made for every occasion — tailored coats, relaxed knits and
              considered essentials designed to be worn on repeat.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/products?collection=new&sort=newest" className="btn-primary">
                Shop Collection
              </Link>
              <Link to="/categories" className="btn-outline">
                Explore Categories
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
