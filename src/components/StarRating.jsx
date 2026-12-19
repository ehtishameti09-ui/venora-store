import { Star } from 'lucide-react'

/**
 * Displays a 0–5 star rating with partial stars (e.g. 4.6 fills 60% of the fifth star).
 * The visual stars are hidden from screen readers; a text label is announced instead.
 */
export default function StarRating({ rating, reviewCount, size = 'sm', showValue = false }) {
  const starSize = size === 'lg' ? 'size-[18px]' : 'size-3.5'

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => {
          const fill = Math.min(Math.max(rating - index, 0), 1) * 100
          return (
            <span key={index} className={`relative ${starSize}`}>
              <Star className={`absolute inset-0 ${starSize} text-line`} fill="currentColor" strokeWidth={0} />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill}%` }}>
                <Star className={`${starSize} text-accent`} fill="currentColor" strokeWidth={0} />
              </span>
            </span>
          )
        })}
      </div>
      <span className="sr-only">Rated {rating} out of 5{reviewCount ? ` from ${reviewCount} reviews` : ''}</span>
      {(showValue || reviewCount) && (
        <span aria-hidden="true" className={`text-muted ${size === 'lg' ? 'text-sm' : 'text-xs'}`}>
          {showValue && <span className="font-medium text-ink">{rating.toFixed(1)}</span>}
          {reviewCount ? ` (${reviewCount})` : ''}
        </span>
      )}
    </div>
  )
}
