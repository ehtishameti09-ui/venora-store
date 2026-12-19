import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * React Router keeps the scroll position when the URL changes, which feels wrong
 * when opening a new page. This scrolls to the top on page changes, or to the
 * element named in the URL hash (e.g. /contact#faq-returns).
 * Filter changes on the Products page only change the query string, so they don't jump.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Wait a frame so the new page has rendered before looking for the element.
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          // <details> sections open automatically when linked to.
          if (target.tagName === 'DETAILS') target.open = true
          return
        }
        window.scrollTo(0, 0)
      })
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo(0, 0)
    return undefined
  }, [pathname, hash])

  return null
}
