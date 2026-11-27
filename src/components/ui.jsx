import { Fragment } from 'react'

// "tekst [accent] tekst" → accent words in mint gradient
export function Accent({ text }) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith('[') ? <span key={i} className="accent">{part.slice(1, -1)}</span> : <Fragment key={i}>{part}</Fragment>
  )
}

const paths = {
  circle: <circle cx="12" cy="12" r="7" />,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>,
  layers: <><path d="M12 4l8 4-8 4-8-4 8-4z" /><path d="M4 12l8 4 8-4M4 16l8 4 8-4" /></>,
  code: <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
}

export function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {paths[name]}
    </svg>
  )
}

// small "◯ LABEL" eyebrow used above headings
export function Eyebrow({ icon = 'circle', children, number }) {
  return (
    <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
      {number ? (
        <span className="rounded border border-line bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-mint">{number}</span>
      ) : (
        <Icon name={icon} className="h-3.5 w-3.5 text-mint" />
      )}
      {children}
    </div>
  )
}
