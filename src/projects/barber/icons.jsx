// Line icons for the barber site (stroke = currentColor)
const paths = {
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" />
      <path d="M8.1 8.1 20 20M8.1 15.9 20 4M14.5 12h.01" />
    </>
  ),
  razor: (
    <>
      {/* straight razor: blade, pivot, curved handle */}
      <path d="M3.5 12.5 12 4h7.5l-9 9H3.5z" />
      <circle cx="9.5" cy="14.5" r="1" />
      <path d="M9 15.5c-1.2 2.6-2.8 4.4-5 5.5" />
    </>
  ),
  comb: (
    <>
      <rect x="3" y="4" width="18" height="5" rx="1.5" />
      <path d="M5.5 9v10M8.5 9v8M11.5 9v10M14.5 9v8M17.5 9v10" />
    </>
  ),
  chair: (
    <>
      <path d="M7 3h10v7H7zM5 10h14v4H5zM8 14v4M16 14v4M6 18h12M12 18v3M8 21h8" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  pin: (<><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  camera: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>),
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12 5 5L20 7" />,
}

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
