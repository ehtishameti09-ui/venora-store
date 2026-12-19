import { useEffect } from 'react'

const SITE_NAME = 'VÉNORA'
const DEFAULT_DESCRIPTION =
  'VÉNORA is a contemporary fashion store for modern, minimal clothing. Shop timeless essentials for men and women.'

/**
 * Set the document <title> and meta description for the current page.
 * A single-page app only has one index.html, so each page updates these itself.
 */
export default function usePageMeta(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Define Your Style. Own Your Look.`

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', description)
  }, [title, description])
}
