import { useState } from 'react'
import { FALLBACK_IMAGE, imageSrcSet, sizedImage } from '../utils/images'

/**
 * <img> with sensible defaults for a shop:
 *  - lazy loading + async decoding (unless `priority` is set for above-the-fold images)
 *  - responsive srcSet so phones download smaller files
 *  - a soft placeholder background while loading, then a fade-in
 *  - automatic fallback to a local placeholder if the remote image fails
 *
 * @param {number} width        base width requested from the CDN
 * @param {number} [aspect]     height / width ratio, e.g. 1.25 for 4:5 portraits
 * @param {string} [sizes]      the HTML `sizes` attribute for srcSet selection
 * @param {boolean} [fade]      fade in once loaded (turn off when the parent controls opacity)
 */
export default function SmartImage({
  src,
  alt,
  width = 800,
  aspect,
  sizes = '100vw',
  priority = false,
  fade = true,
  className = '',
  ...rest
}) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const height = aspect ? Math.round(width * aspect) : undefined
  const finalSrc = failed ? FALLBACK_IMAGE : sizedImage(src, width, height)
  const srcSet = failed ? undefined : imageSrcSet(src, [Math.round(width / 2), width, Math.round(width * 1.5)], aspect)

  return (
    <img
      src={finalSrc}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      onLoad={() => setLoaded(true)}
      onError={() => {
        setFailed(true)
        setLoaded(true)
      }}
      className={`bg-cream ${fade ? `transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}` : ''} ${className}`}
      {...rest}
    />
  )
}
