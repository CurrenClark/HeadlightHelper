import { parseISO, format, addDays } from 'date-fns'
import { PROGRAM_BY_MONTH } from '../program/data'
import type { ProgramDay } from '../program/types'

export function isoOffset(dateISO: string, days: number): string {
  return format(addDays(parseISO(dateISO), days), 'yyyy-MM-dd')
}

// Workouts run Mon–Sat; Sunday is rest. Returns the 0-based ordinal of this
// date among the non-Sunday days of its OWN month, or null for Sunday.
// This is what keeps each month's workouts pinned to that month every year.
export function monthWorkdayOrdinal(dateISO: string): number | null {
  const d = parseISO(dateISO)
  if (d.getDay() === 0) return null // Sunday rest
  const year = d.getFullYear()
  const month = d.getMonth()
  let ordinal = -1
  for (let day = 1; day <= d.getDate(); day++) {
    if (new Date(year, month, day).getDay() !== 0) ordinal++
  }
  return ordinal
}

// Workouts assigned to a calendar month (0 = January). Falls back to all
// transcribed months concatenated so untranscribed months stay usable.
export function workoutsForMonth(month: number): ProgramDay[] {
  const own = PROGRAM_BY_MONTH[month]
  if (own && own.length) return own
  return PROGRAM_BY_MONTH.flat()
}

export function programDayForDate(dateISO: string): ProgramDay | null {
  const ord = monthWorkdayOrdinal(dateISO)
  if (ord == null) return null
  const month = parseISO(dateISO).getMonth()
  const list = workoutsForMonth(month)
  if (!list.length) return null
  return list[ord % list.length] ?? null
}

export interface ScheduleEntry {
  dateISO: string
  day: ProgramDay | null // null = rest day
}

export function scheduleWindow(startISO: string, count: number): ScheduleEntry[] {
  const out: ScheduleEntry[] = []
  for (let i = 0; i < count; i++) {
    const dateISO = isoOffset(startISO, i)
    out.push({ dateISO, day: programDayForDate(dateISO) })
  }
  return out
}
