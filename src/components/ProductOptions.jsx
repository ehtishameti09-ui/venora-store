/**
 * Size, colour and quantity pickers shared by the Product Details page
 * and the Quick View modal, so both behave identically.
 */
import { Minus, Plus } from 'lucide-react'
import { ONE_SIZE } from '../data/products'
import { MAX_QUANTITY } from '../context/CartContext'

export function SizeSelector({ sizes, selectedSize, onSelect, error, idPrefix = 'size' }) {
  if (sizes.length === 1 && sizes[0] === ONE_SIZE) {
    return (
      <p className="text-sm text-muted">
        <span className="form-label inline">Size: </span>One Size
      </p>
    )
  }

  return (
    <fieldset aria-describedby={error ? `${idPrefix}-error` : undefined}>
      <legend className="form-label">
        Size{selectedSize && <span className="font-normal normal-case tracking-normal text-muted"> — {selectedSize}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const selected = size === selectedSize
          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelect(size)}
              aria-pressed={selected}
              className={`min-h-11 min-w-12 rounded-[2px] border px-3 text-sm transition-colors ${
                selected ? 'border-ink bg-ink text-white' : error ? 'border-sale/60 hover:border-ink' : 'border-line hover:border-ink'
              }`}
            >
              {size}
            </button>
          )
        })}
      </div>
      {error && (
        <p id={`${idPrefix}-error`} role="alert" className="form-error">
          {error}
        </p>
      )}
    </fieldset>
  )
}

export function ColorSelector({ colors, selectedColor, onSelect }) {
  return (
    <fieldset>
      <legend className="form-label">
        Colour <span className="font-normal normal-case tracking-normal text-muted">— {selectedColor?.name}</span>
      </legend>
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => {
          const selected = color.name === selectedColor?.name
          return (
            <button
              key={color.name}
              type="button"
              onClick={() => onSelect(color)}
              aria-pressed={selected}
              aria-label={color.name}
              title={color.name}
              className={`flex size-10 items-center justify-center rounded-full border transition-colors ${
                selected ? 'border-ink' : 'border-transparent hover:border-line'
              }`}
            >
              <span className="size-7 rounded-full border border-black/10" style={{ background: color.hex }} />
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function QuantitySelector({ quantity, onChange, max = MAX_QUANTITY, size = 'md', label = 'Quantity' }) {
  const buttonSize = size === 'sm' ? 'size-9' : 'size-11'
  return (
    <div className="inline-flex items-center border border-line" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
        className={`flex ${buttonSize} items-center justify-center transition-colors hover:bg-cream disabled:opacity-30`}
      >
        <Minus className="size-3.5" aria-hidden="true" />
      </button>
      <span className="min-w-8 text-center text-sm tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className={`flex ${buttonSize} items-center justify-center transition-colors hover:bg-cream disabled:opacity-30`}
      >
        <Plus className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}
