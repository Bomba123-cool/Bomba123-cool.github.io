import { formatPlate } from './planning'

// Dutch number plate. As an input it formats while you type: "ab123c" → "AB-123-C".
export default function Plate({ value, onChange, size = 'md', id, className = '' }) {
  const h = size === 'lg' ? 'h-14' : size === 'sm' ? 'h-9' : 'h-12'
  return (
    <div className={`plate ${h} ${size === 'sm' ? 'plate-sm' : ''} ${className}`}>
      <span className="plate-eu relative">
        <span className="absolute left-1/2 top-1.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-dotted border-plate" />
        NL
      </span>
      {onChange ? (
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(formatPlate(e.target.value))}
          placeholder="AB-123-C"
          autoComplete="off"
          spellCheck="false"
          inputMode="text"
          aria-label="Kenteken"
          className={size === 'sm' ? '!text-base' : ''}
        />
      ) : (
        <span className="plate-text grid place-items-center">{value}</span>
      )}
    </div>
  )
}
