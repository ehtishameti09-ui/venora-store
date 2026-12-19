/**
 * Labelled input/textarea/select with an accessible error message.
 * `aria-describedby` links the error text to the field so screen readers read it out.
 */
export default function FormField({ id, label, error, as = 'input', className = '', children, required, ...inputProps }) {
  const Element = as
  const errorId = `${id}-error`

  return (
    <div className={className}>
      <label htmlFor={id} className="form-label">
        {label}
        {required && (
          <span className="text-sale" aria-hidden="true">
            {' '}*
          </span>
        )}
      </label>
      <Element
        id={id}
        name={id}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
        aria-required={required || undefined}
        className={`form-input ${as === 'textarea' ? 'min-h-36 resize-y' : ''}`}
        {...inputProps}
      >
        {children}
      </Element>
      {error && (
        <p id={errorId} className="form-error">
          {error}
        </p>
      )}
    </div>
  )
}
