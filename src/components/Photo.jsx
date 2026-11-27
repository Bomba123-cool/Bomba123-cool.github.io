import { useState } from 'react'

// Image from /public, or a styled placeholder with initials if the file is missing.
export default function Photo({ src, alt, initials, className = '', ...rest }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden bg-surface-2 ${className}`}>
        <div className="grid-bg absolute inset-0" />
        <div className="glow absolute inset-0" />
        <span className="accent relative text-7xl font-light">{initials}</span>
      </div>
    )
  }
  return <img src={import.meta.env.BASE_URL + src} alt={alt} width={800} height={1000} decoding="async" onError={() => setFailed(true)} className={`object-cover object-top ${className}`} {...rest} />
}
