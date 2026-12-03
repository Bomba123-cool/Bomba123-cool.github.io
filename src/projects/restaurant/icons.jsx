// Thin line icons for the restaurant site (stroke = currentColor)
const paths = {
  crown: <path d="M3 17h18M4 17 3 7l5 4 4-6 4 6 5-4-1 10M12 5V3" />,
  chef: (<><path d="M7 14a4 4 0 1 1 1.2-7.8A4.5 4.5 0 0 1 16 5.6 4 4 0 1 1 17 14" /><path d="M7 14v6h10v-6M7 17h10" /></>),
  leaf: (<><path d="M5 19C5 10 10 5 20 4c0 9-5 15-13 15" /><path d="M5 19c3-5 6-8 10-10" /></>),
  candle: (<><path d="M9 21h6M10 21V10h4v11" /><path d="M12 7c-1.2-1-1.2-2.5 0-4 1.2 1.5 1.2 3 0 4z" /></>),
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  award: (<><circle cx="12" cy="9" r="5" /><path d="m9 13.5-1.5 7.5L12 18.5 16.5 21 15 13.5" /></>),
  gem: (<><path d="M6 3h12l3 6-9 12L3 9z" /><path d="M3 9h18M9 3 7.5 9 12 21l4.5-12L15 3" /></>),
  play: <path d="M9 7v10l8-5z" fill="currentColor" />,
  calendar: (<><rect x="3.5" y="5" width="17" height="15" rx="1.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>),
  clock: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>),
  user: (<><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></>),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  pin: (<><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  mail: (<><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3 7 9 6 9-6" /></>),
  send: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  camera: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>),
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3" /></>),
  diamond: <path d="m12 4 3 8-3 8-3-8z" />,
}

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.4 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
