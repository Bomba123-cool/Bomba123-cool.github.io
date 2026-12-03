// Line icons for the garage site (stroke = currentColor)
const paths = {
  badge: (<><circle cx="12" cy="9" r="5.5" /><path d="m9.5 9 1.8 1.8L14.8 7.4M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5" /></>),
  shield: (<><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z" /><path d="m9 12 2 2 4-4" /></>),
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />,
  tag: (<><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.5" /></>),
  oil: (<><path d="M4 10h9l3-2 4 2-5 8H5a1 1 0 0 1-1-1z" /><path d="M8 10V7h3M20 14c0 1.1-.6 2-1.3 2s-1.2-.9-1.2-2 1.2-2.5 1.2-2.5S20 12.9 20 14" /></>),
  disc: (<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="2.5" /><path d="M12 5.5v1M12 17.5v1M5.5 12h1M17.5 12h1M7.4 7.4l.7.7M15.9 15.9l.7.7M7.4 16.6l.7-.7M15.9 8.1l.7-.7" /></>),
  tire: (<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4" /><path d="M12 3.5V8M12 16v4.5M3.5 12H8M16 12h4.5" /></>),
  spark: (<><path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z" /><path d="M19 16c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3z" /></>),
  scan: (<><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M7 12h2l1.5-3 3 6 1.5-3h2" /></>),
  calendar: (<><rect x="3.5" y="5" width="17" height="15" rx="1.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>),
  search: (<><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>),
  wrench: <path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-2 2-1.3-1.3L9 22.4 5.6 19l8.7-8.7L13 9l2-2zM14.7 6.3 13.4 5a4 4 0 0 0-5.3 5.3" />,
  key: (<><circle cx="8" cy="15" r="4.5" /><path d="m11.2 11.8 8.8-8.8M17 6l2.5 2.5M14.5 8.5 16.5 10.5" /></>),
  car: (<><path d="M3 15.5V13l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v2.5a1 1 0 0 1-1 1h-1.5M3 15.5a1 1 0 0 0 1 1h1.5M9.5 16.5h5" /><circle cx="7.5" cy="16.5" r="2" /><circle cx="16.5" cy="16.5" r="2" /><path d="M5 12h14" /></>),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  pin: (<><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  mail: (<><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3 7 9 6 9-6" /></>),
  clock: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>),
  user: (<><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></>),
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  drag: <path d="M9 7 4 12l5 5M15 7l5 5-5 5" />,
  camera: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>),
  play: (<><rect x="3" y="5" width="18" height="14" rx="4" /><path d="m10 9.5 4.5 2.5-4.5 2.5z" /></>),
}

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.6 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
