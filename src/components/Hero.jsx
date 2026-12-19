import { Link } from 'react-router-dom'
import SmartImage from './SmartImage'
import { unsplash } from '../utils/images'

const HERO_IMAGES = {
  women: {
    src: unsplash('1485968579580-b6d095142e6e'),
    alt: 'Woman in a tailored checked blazer and dark trousers walking through the city',
  },
  men: {
    src: unsplash('1488161628813-04466f872be2'),
    alt: 'Man in a relaxed jacket, tan trousers and white sneakers sitting by a round window',
  },
}

/**
 * Full-width editorial hero.
 * Two lifestyle photos sit side by side on larger screens (one on mobile),
 * with the headline and the two main calls to action centred on top.
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-ink">
      <div className="grid h-[calc(100svh-6.25rem)] min-h-[560px] max-h-[900px] md:grid-cols-2">
        <div className="relative">
          <SmartImage
            src={HERO_IMAGES.women.src}
            alt={HERO_IMAGES.women.alt}
            width={1000}
            aspect={1.3}
            sizes="(min-width: 768px) 50vw, 100vw"
            priority
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <div className="relative hidden md:block">
          <SmartImage
            src={HERO_IMAGES.men.src}
            alt={HERO_IMAGES.men.alt}
            width={1000}
            aspect={1.3}
            sizes="50vw"
            priority
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>

      {/* Darkening overlay keeps the white text readable over any photo */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/25 to-ink/10" aria-hidden="true" />

      <div className="absolute inset-0 flex items-end justify-center pb-16 sm:items-center sm:pb-0">
        <div className="container-page animate-fade-up text-center text-white">
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.35em] text-white/85">New Season Collection</p>
          <h1 id="hero-heading" className="mx-auto max-w-4xl text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-7xl">
            Style that speaks.
            <br />
            <em className="font-normal">Quality that lasts.</em>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            Discover timeless essentials and contemporary pieces designed to elevate your everyday wardrobe.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/products?gender=women" className="btn-light min-w-44">
              Shop Women
            </Link>
            <Link to="/products?gender=men" className="btn-ghost-light min-w-44">
              Shop Men
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
