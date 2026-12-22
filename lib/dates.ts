export type DayOption = {
  iso: string
  weekday: string
  day: number
  month: string
  dow: number
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

export function addDays(iso: string, days: number) {
  const date = new Date(`${iso}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

export function toDayOption(iso: string): DayOption {
  const date = new Date(`${iso}T00:00:00Z`)
  return {
    iso,
    weekday: date.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
    day: date.getUTCDate(),
    month: date.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
    dow: date.getUTCDay(),
  }
}

/** Bookable days start tomorrow so no slot can already be in the past. */
export function upcomingDays(count = 14): DayOption[] {
  const today = todayIso()
  return Array.from({ length: count }, (_, i) => toDayOption(addDays(today, i + 1)))
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatTime(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  const suffix = hours >= 12 ? 'PM' : 'AM'
  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${suffix}`
}
