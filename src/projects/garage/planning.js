// Small helpers for the booking demo: Dutch number plates and fake (but stable) free slots.

// "ab123c" → "AB-123-C". Dutch plates are 6 letters/digits in groups; a group changes where
// letters switch to digits, and a run of 4 of the same kind is split 2 + 2 ("AB-12-34").
export function formatPlate(raw) {
  const s = raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)
  const runs = s.match(/[A-Z]+|[0-9]+/g) || []
  const groups = runs.flatMap((r) => (r.length === 4 ? [r.slice(0, 2), r.slice(2)] : [r]))
  return groups.join('-')
}
export const plateOk = (p) => p.replace(/-/g, '').length === 6 && p.split('-').length === 3

const fmtDay = new Intl.DateTimeFormat('nl-NL', { weekday: 'short' })
const fmtMonth = new Intl.DateTimeFormat('nl-NL', { month: 'short' })
const fmtLong = new Intl.DateTimeFormat('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })

// the next `count` days the garage is open (no Sundays), starting tomorrow
export function openDays(count = 12) {
  const days = []
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  while (days.length < count) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() === 0) continue
    days.push({
      key: d.toISOString().slice(0, 10),
      weekday: fmtDay.format(d).replace('.', ''),
      day: d.getDate(),
      month: fmtMonth.format(d).replace('.', ''),
      long: fmtLong.format(d),
      saturday: d.getDay() === 6,
    })
  }
  return days
}

// a tiny hash so the same day always shows the same "booked" slots
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)

export function slotsFor(day) {
  const times = day.saturday
    ? ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00']
    : ['07:30', '08:30', '09:30', '10:30', '11:30', '13:00', '14:00', '15:00', '16:00', '17:00']
  return times.map((t) => ({ time: t, taken: hash(day.key + t) % 3 === 0 }))
}

export function firstFree() {
  for (const d of openDays(6)) {
    const s = slotsFor(d).find((x) => !x.taken)
    if (s) return { day: d, time: s.time }
  }
  return null
}

// the hero's quick form and the service cards hand their choice to the wizard with this
export const prefill = (detail) => {
  window.dispatchEvent(new CustomEvent('garage:prefill', { detail }))
  document.getElementById('afspraak')?.scrollIntoView({ behavior: 'smooth' })
}
