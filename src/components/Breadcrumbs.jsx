import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/** @param {{ items: Array<{ label: string, to?: string }> }} props — the last item is the current page */
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.to && !isLast ? (
                <Link to={item.to} className="transition-colors hover:text-ink">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className={isLast ? 'text-ink' : ''}>
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRight className="size-3" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
