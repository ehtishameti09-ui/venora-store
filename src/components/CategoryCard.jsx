import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SmartImage from './SmartImage'

/**
 * Visual category tile. The whole card is one link to the filtered Products page.
 * size="lg" is used on the Categories page (taller, with description and button).
 */
export default function CategoryCard({ category, size = 'md' }) {
  const large = size === 'lg'

  return (
    <Link
      to={category.link}
      className={`group relative block overflow-hidden bg-cream ${large ? 'aspect-[4/5] sm:aspect-[3/4]' : 'aspect-[3/4]'}`}
    >
      <SmartImage
        src={category.image}
        alt={category.imageAlt}
        width={large ? 900 : 700}
        aspect={large ? 1.33 : 1.33}
        sizes={large ? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
        className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-soft)] group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent transition-opacity duration-500 group-hover:from-ink/85" aria-hidden="true" />

      <div className={`absolute inset-x-0 bottom-0 text-white ${large ? 'p-6 sm:p-8' : 'p-4 sm:p-6'}`}>
        <h3 className={large ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}>{large ? category.title : category.shortTitle}</h3>
        {large && <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/85">{category.description}</p>}
        <span
          className={`mt-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] ${
            large ? 'border-b border-white/60 pb-1' : ''
          }`}
        >
          Shop Now
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
