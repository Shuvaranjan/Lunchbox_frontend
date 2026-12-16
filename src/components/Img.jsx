import { useState } from 'react'

// Image with a warm gradient + emoji fallback so layout never breaks offline
export default function Img({ src, alt, className = '', fallback = '🍱' }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-brand-light to-beige text-6xl ${className}`}
      >
        {fallback}
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
