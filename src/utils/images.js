/**
 * Image helpers.
 *
 * Product photography comes from Unsplash's image CDN, which resizes and crops
 * images on the fly using URL parameters. Storing a *base* URL in our data and
 * adding the width at render time lets every component request exactly the
 * size it needs (small for cards, large for the product page) — fast pages,
 * no oversized downloads.
 */

export const FALLBACK_IMAGE = '/images/placeholder.svg'

/**
 * Build a base Unsplash URL from a photo id.
 * @param {string} photoId  e.g. "1521572163474-6864f9cf17ab"
 * @param {object} [detail] optional close-up crop: { x, y, zoom } (0–1 focal point)
 */
export function unsplash(photoId, detail) {
  let url = `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&q=75`
  if (detail) {
    url += `&crop=focalpoint&fp-x=${detail.x}&fp-y=${detail.y}&fp-z=${detail.zoom}`
  }
  return url
}

/**
 * Add size parameters to a base image URL.
 * Local images (e.g. the fallback SVG) are returned unchanged.
 */
export function sizedImage(url, width, height) {
  if (!url || !url.startsWith('https://images.unsplash.com')) return url
  let sized = `${url}&w=${width}`
  if (height) sized += `&h=${height}`
  return sized
}

/** Build a srcSet string so the browser can choose the best resolution. */
export function imageSrcSet(url, widths, aspectRatio) {
  if (!url || !url.startsWith('https://images.unsplash.com')) return undefined
  return widths
    .map((w) => `${sizedImage(url, w, aspectRatio ? Math.round(w * aspectRatio) : undefined)} ${w}w`)
    .join(', ')
}
