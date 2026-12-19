import { useEffect, useRef } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Accessibility behaviour shared by modals and drawers:
 *  - closes on the Escape key
 *  - locks page scrolling behind the overlay
 *  - moves focus into the dialog, keeps Tab inside it, and restores focus on close
 *
 * Returns a ref to attach to the dialog panel element.
 */
export default function useDialog(isOpen, onClose) {
  const panelRef = useRef(null)
  // Keep the latest onClose in a ref so the effect below doesn't re-run when the parent re-renders.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return undefined

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const panel = panelRef.current
    // Respect an element that already took focus (e.g. an autoFocus search input);
    // otherwise focus the first interactive element in the dialog.
    if (panel && !panel.contains(document.activeElement)) {
      const firstFocusable = panel.querySelector(FOCUSABLE)
      ;(firstFocusable ?? panel).focus()
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const focusable = [...panel.querySelectorAll(FOCUSABLE)]
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [isOpen])

  return panelRef
}
