import { Search, X } from 'lucide-react'

/**
 * Reusable search input (used in the header search panel and on the Products page).
 * It is "controlled": the parent owns the value and decides what submitting does.
 */
export default function SearchBar({
  id = 'search',
  value,
  onChange,
  onSubmit,
  placeholder = 'Search products, categories…',
  autoFocus = false,
  size = 'md',
  inputRef,
}) {
  const large = size === 'lg'

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit?.(value.trim())
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="relative w-full">
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <Search
        className={`pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-muted ${large ? 'size-6' : 'left-3.5 size-4'}`}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        className={
          large
            ? 'w-full border-b border-ink bg-transparent py-3 pr-10 pl-10 font-serif text-2xl placeholder:text-muted/60 focus:outline-none sm:text-3xl [&::-webkit-search-cancel-button]:hidden'
            : 'form-input pr-10 pl-10 [&::-webkit-search-cancel-button]:hidden'
        }
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className={`absolute top-1/2 -translate-y-1/2 p-2 text-muted hover:text-ink ${large ? 'right-0' : 'right-1.5'}`}
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </form>
  )
}
