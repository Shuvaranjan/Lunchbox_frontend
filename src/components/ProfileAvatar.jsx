import { useState } from 'react'

export default function ProfileAvatar({ name = 'User', photoURL, className = '' }) {
  const [failedPhotoURL, setFailedPhotoURL] = useState('')
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || 'U'

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-brand-light font-bold text-brand-hover ${className}`}
      aria-hidden="true"
    >
      {photoURL && failedPhotoURL !== photoURL ? (
        <img
          src={photoURL}
          alt=""
          className="h-full w-full object-cover"
          onError={() => setFailedPhotoURL(photoURL)}
        />
      ) : (
        initials
      )}
    </span>
  )
}
