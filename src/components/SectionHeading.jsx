import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/** Consistent section header: eyebrow label, serif title, optional "View all" link. */
export default function SectionHeading({ eyebrow, title, description, linkTo, linkLabel = 'View all', align = 'left', id }) {
  const centered = align === 'center'
  return (
    <div
      className={`mb-8 flex flex-col gap-4 sm:mb-12 ${
        centered ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'
      }`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 id={id} className="text-3xl leading-tight sm:text-4xl">
          {title}
        </h2>
        {description && <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{description}</p>}
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em]"
        >
          <span className="link-underline">{linkLabel}</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
