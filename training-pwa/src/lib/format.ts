import { format, parseISO } from 'date-fns'

export function fmtDateLong(iso: string) {
  return format(parseISO(iso), 'EEEE, MMMM d')
}

export function fmtDateShort(iso: string) {
  return format(parseISO(iso), 'EEE, MMM d')
}

export function todayISO() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
