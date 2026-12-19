/**
 * Brand icons (Lucide no longer ships brand logos), drawn as simple inline SVGs.
 * The links go to each platform's home page because VÉNORA is a demo brand
 * with no real social accounts — the labels say so for screen-reader users too.
 */
const ICONS = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  Facebook: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />,
  Pinterest: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M11 8.5c2.5-.8 5 .6 4.6 3.2-.3 2-1.8 3.1-3.3 2.6-1-.3-1.2-1.3-1-2.1M11.5 12l-2 8" />
    </>
  ),
  TikTok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.1 4.2 5 4.5" />,
  X: <path d="M4 4l16 16M20 4L4 20" />,
}

export const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/' },
  { name: 'Facebook', href: 'https://www.facebook.com/' },
  { name: 'Pinterest', href: 'https://www.pinterest.com/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/' },
]

export function SocialIcon({ name, className = 'size-[18px]' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  )
}

export default function SocialLinks({ className = '', linkClassName = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {SOCIAL_LINKS.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.name} (opens the platform's website — demo brand link)`}
            title={`${social.name} — demo link`}
            className={`flex size-10 items-center justify-center rounded-full border transition-colors ${linkClassName}`}
          >
            <SocialIcon name={social.name} />
          </a>
        </li>
      ))}
    </ul>
  )
}
