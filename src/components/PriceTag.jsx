import { discountPercent, formatPrice } from '../utils/format'

/** Current price, plus struck-through original price and saving when on sale. */
export default function PriceTag({ price, originalPrice, size = 'sm', showPercent = false }) {
  const percent = discountPercent(price, originalPrice)
  const large = size === 'lg'

  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 ${large ? 'text-2xl' : 'text-sm'}`}>
      <span className={percent ? 'text-sale' : 'text-ink'}>
        <span className="sr-only">{percent ? 'Sale price: ' : 'Price: '}</span>
        {formatPrice(price)}
      </span>
      {percent > 0 && (
        <>
          <span className={`text-muted line-through ${large ? 'text-base' : 'text-xs'}`}>
            <span className="sr-only">Original price: </span>
            {formatPrice(originalPrice)}
          </span>
          {showPercent && (
            <span className="bg-sale px-2 py-0.5 text-xs font-medium tracking-wide text-white">Save {percent}%</span>
          )}
        </>
      )}
    </p>
  )
}
