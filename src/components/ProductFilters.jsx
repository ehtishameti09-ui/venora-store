import { Check, ChevronDown } from 'lucide-react'
import { GENDERS, PRODUCT_CATEGORIES } from '../data/categories'
import { ALL_COLORS, ALL_SIZES, LETTER_SIZES } from '../data/products'
import { COLLECTIONS, PRICE_RANGES, RATING_OPTIONS } from '../utils/filters'

/** Collapsible filter group built on the native <details> element (keyboard accessible for free). */
function FilterGroup({ title, children, defaultOpen = true }) {
  return (
    <details open={defaultOpen} className="group border-b border-line py-5 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between text-xs font-medium uppercase tracking-[0.18em]">
        {title}
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="pt-4">{children}</div>
    </details>
  )
}

/** Checkbox (multi-select) or radio (single-select) option with a custom look. */
function OptionRow({ type, name, label, checked, onChange }) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center gap-3 text-sm text-ink/85 hover:text-ink">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={`flex size-[18px] shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-dark ${
          type === 'radio' ? 'rounded-full' : 'rounded-[2px]'
        } ${checked ? 'border-ink bg-ink text-white' : 'border-line bg-white'}`}
      >
        {checked && (type === 'radio' ? <span className="size-1.5 rounded-full bg-white" /> : <Check className="size-3" strokeWidth={3} />)}
      </span>
      {label}
    </label>
  )
}

/**
 * The filter sidebar (also reused inside the mobile filter drawer).
 *
 * @param {object} filters     current filters (from the URL — see utils/filters.js)
 * @param {(key, value) => void} onToggle   add/remove a value of a multi-select filter
 * @param {(key, value) => void} onSet      set (or clear with '') a single-select filter
 */
export default function ProductFilters({ filters, onToggle, onSet, idPrefix = 'filters' }) {
  const letterSizes = ALL_SIZES.filter((size) => LETTER_SIZES.includes(size))
  const numericSizes = ALL_SIZES.filter((size) => !LETTER_SIZES.includes(size))

  const sizeButton = (size) => {
    const active = filters.size.includes(size)
    return (
      <button
        key={size}
        type="button"
        onClick={() => onToggle('size', size)}
        aria-pressed={active}
        className={`min-h-10 min-w-11 rounded-[2px] border px-2 text-xs transition-colors ${
          active ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'
        }`}
      >
        {size}
      </button>
    )
  }

  return (
    <div className="-mt-5">
      <FilterGroup title="Category">
        <fieldset>
          <legend className="sr-only">Category</legend>
          {PRODUCT_CATEGORIES.map((category) => (
            <OptionRow
              key={category.id}
              type="checkbox"
              label={category.label}
              checked={filters.category.includes(category.id)}
              onChange={() => onToggle('category', category.id)}
            />
          ))}
        </fieldset>
      </FilterGroup>

      <FilterGroup title="Gender">
        <fieldset>
          <legend className="sr-only">Gender</legend>
          <OptionRow
            type="radio"
            name={`${idPrefix}-gender`}
            label="All"
            checked={!filters.gender}
            onChange={() => onSet('gender', '')}
          />
          {GENDERS.map((gender) => (
            <OptionRow
              key={gender.id}
              type="radio"
              name={`${idPrefix}-gender`}
              label={gender.label}
              checked={filters.gender === gender.id}
              onChange={() => onSet('gender', gender.id)}
            />
          ))}
        </fieldset>
      </FilterGroup>

      <FilterGroup title="Collection">
        <fieldset>
          <legend className="sr-only">Collection</legend>
          <OptionRow
            type="radio"
            name={`${idPrefix}-collection`}
            label="Everything"
            checked={!filters.collection}
            onChange={() => onSet('collection', '')}
          />
          {COLLECTIONS.map((collection) => (
            <OptionRow
              key={collection.id}
              type="radio"
              name={`${idPrefix}-collection`}
              label={collection.label}
              checked={filters.collection === collection.id}
              onChange={() => onSet('collection', collection.id)}
            />
          ))}
        </fieldset>
      </FilterGroup>

      <FilterGroup title="Price">
        <fieldset>
          <legend className="sr-only">Price range</legend>
          <OptionRow
            type="radio"
            name={`${idPrefix}-price`}
            label="Any price"
            checked={!filters.price}
            onChange={() => onSet('price', '')}
          />
          {PRICE_RANGES.map((range) => (
            <OptionRow
              key={range.id}
              type="radio"
              name={`${idPrefix}-price`}
              label={range.label}
              checked={filters.price === range.id}
              onChange={() => onSet('price', range.id)}
            />
          ))}
        </fieldset>
      </FilterGroup>

      <FilterGroup title="Size">
        <div role="group" aria-label="Clothing sizes" className="flex flex-wrap gap-2">
          {letterSizes.map(sizeButton)}
        </div>
        <p className="mt-4 mb-2 text-[11px] uppercase tracking-[0.12em] text-muted">Waist & shoe sizes</p>
        <div role="group" aria-label="Waist and shoe sizes" className="flex flex-wrap gap-2">
          {numericSizes.map(sizeButton)}
        </div>
      </FilterGroup>

      <FilterGroup title="Colour">
        <div role="group" aria-label="Colour" className="grid grid-cols-2 gap-x-2 gap-y-1">
          {ALL_COLORS.map((color) => {
            const active = filters.color.includes(color.name)
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => onToggle('color', color.name)}
                aria-pressed={active}
                className="flex min-h-9 items-center gap-2.5 text-left text-sm text-ink/85 hover:text-ink"
              >
                <span
                  aria-hidden="true"
                  className={`size-5 shrink-0 rounded-full border ${active ? 'ring-2 ring-ink ring-offset-2' : 'border-black/10'}`}
                  style={{ background: color.hex }}
                />
                <span className={active ? 'font-medium text-ink' : ''}>{color.name}</span>
              </button>
            )
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Rating">
        <fieldset>
          <legend className="sr-only">Minimum rating</legend>
          <OptionRow
            type="radio"
            name={`${idPrefix}-rating`}
            label="Any rating"
            checked={!filters.rating}
            onChange={() => onSet('rating', '')}
          />
          {RATING_OPTIONS.map((option) => (
            <OptionRow
              key={option.id}
              type="radio"
              name={`${idPrefix}-rating`}
              label={`★ ${option.label}`}
              checked={filters.rating === option.id}
              onChange={() => onSet('rating', option.id)}
            />
          ))}
        </fieldset>
      </FilterGroup>
    </div>
  )
}
