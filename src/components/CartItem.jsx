import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import SmartImage from './SmartImage'
import { QuantitySelector } from './ProductOptions'
import { ONE_SIZE } from '../data/products'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

/** One line in the shopping bag: image, options, unit price, quantity, subtotal, remove. */
export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()
  const { showToast } = useToast()
  const lineSubtotal = item.price * item.quantity
  const productUrl = `/product/${item.productId}`

  function handleRemove() {
    removeFromCart(item.key)
    showToast(`${item.name} removed from your bag`)
  }

  return (
    <li className="flex gap-4 border-b border-line py-6 sm:gap-6">
      <Link to={productUrl} className="block w-24 shrink-0 sm:w-32" tabIndex={-1} aria-hidden="true">
        <div className="aspect-[4/5] overflow-hidden bg-cream">
          <SmartImage src={item.image} alt="" width={260} aspect={1.25} sizes="128px" className="size-full object-cover" />
        </div>
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-sans text-sm font-medium tracking-normal sm:text-base">
              <Link to={productUrl} className="hover:underline hover:underline-offset-4">
                {item.name}
              </Link>
            </h3>
            <dl className="mt-1.5 space-y-0.5 text-xs text-muted sm:text-sm">
              <div className="flex gap-1.5">
                <dt>Size:</dt>
                <dd className="text-ink">{item.size === ONE_SIZE ? 'One Size' : item.size}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <dt>Colour:</dt>
                <dd className="flex items-center gap-1.5 text-ink">
                  <span className="size-3 rounded-full border border-black/10" style={{ background: item.colorHex }} aria-hidden="true" />
                  {item.color}
                </dd>
              </div>
              <div className="flex gap-1.5">
                <dt>Unit price:</dt>
                <dd className="text-ink">{formatPrice(item.price)}</dd>
              </div>
            </dl>
          </div>
          <p className="shrink-0 text-sm font-medium sm:text-base">
            <span className="sr-only">Subtotal: </span>
            {formatPrice(lineSubtotal)}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <QuantitySelector
            size="sm"
            quantity={item.quantity}
            onChange={(quantity) => updateQuantity(item.key, quantity)}
            label={`Quantity for ${item.name}`}
          />
          <button
            type="button"
            onClick={handleRemove}
            className="inline-flex min-h-10 items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-muted transition-colors hover:text-sale"
            aria-label={`Remove ${item.name} (${item.size}, ${item.color}) from bag`}
          >
            <Trash2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      </div>
    </li>
  )
}
