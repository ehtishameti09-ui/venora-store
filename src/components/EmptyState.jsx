/**
 * Friendly empty/zero-results state with an icon, message and optional actions.
 * `titleAs` sets the heading level: h1 when the empty state IS the page (e.g. empty bag),
 * h2 when it sits under an existing page heading (e.g. no search results).
 */
export default function EmptyState({ icon: Icon, title, message, children, titleAs: Title = 'h1' }) {
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center sm:py-24">
      {Icon && (
        <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-cream">
          <Icon className="size-8 text-accent-dark" strokeWidth={1.3} aria-hidden="true" />
        </div>
      )}
      <Title className="text-2xl sm:text-3xl">{title}</Title>
      {message && <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{message}</p>}
      {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  )
}
