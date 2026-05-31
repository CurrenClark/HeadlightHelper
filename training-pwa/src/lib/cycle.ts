import { differenceInCalendarDays, parseISO } from 'date-fns'
import type { CycleNumber, CycleWeek, CycleDayOfWeek } from '../types'

const WEEKS_PER_CYCLE = 6

export interface CyclePosition {
  cycleNumber: CycleNumber
  cycleWeek: CycleWeek
  cycleDayOfWeek: CycleDayOfWeek | null // null = weekend
  dayOfWeek: number // 0 Sun..6 Sat
  isTrainingDay: boolean
}

export function computeCyclePosition(date: string, cycleStartISO: string): CyclePosition {
  const target = parseISO(date)
  const start = parseISO(cycleStartISO)
  const days = differenceInCalendarDays(target, start)
  const dayOfWeek = target.getDay() // 0 Sun..6 Sat
  const isTrainingDay = dayOfWeek >= 1 && dayOfWeek <= 5

  // floor div, allowing negative dates to wrap into earlier cycles
  const totalWeeks = Math.floor(days / 7)
  const cycleIndex = ((Math.floor(totalWeeks / WEEKS_PER_CYCLE)) % 4 + 4) % 4
  const cycleNumber = ((cycleIndex + 1) as CycleNumber)
  const weekInCycle = (((totalWeeks % WEEKS_PER_CYCLE) + WEEKS_PER_CYCLE) % WEEKS_PER_CYCLE) + 1
  const cycleWeek = weekInCycle as CycleWeek

  let cycleDayOfWeek: CycleDayOfWeek | null = null
  if (isTrainingDay) cycleDayOfWeek = dayOfWeek as CycleDayOfWeek

  return { cycleNumber, cycleWeek, cycleDayOfWeek, dayOfWeek, isTrainingDay }
}

export const CYCLE_NAMES: Record<CycleNumber, string> = {
  1: 'Hypertrophy Foundation',
  2: 'Strength',
  3: 'Power & Conditioning',
  4: 'Functional Capacity',
}

export const DAY_FOCUS: Record<number, string> = {
  1: 'Upper Push + Aerobic',
  2: 'Lower / Core + Aerobic',
  3: 'Upper Pull + Mixed CC',
  4: 'Lower Hinge + Sled / Carries',
  5: 'Full Body + Long Conditioning',
}

export function loadingPercentForCycle(cycle: CycleNumber): { min: number; max: number } {
  switch (cycle) {
    case 1: return { min: 0.65, max: 0.75 } // Hypertrophy
    case 2: return { min: 0.8, max: 0.9 } // Strength
    case 3: return { min: 0.6, max: 0.7 } // Power
    case 4: return { min: 0.5, max: 0.65 } // Functional
  }
}

export function repsForCycle(cycle: CycleNumber): { sets: number; reps: string } {
  switch (cycle) {
    case 1: return { sets: 4, reps: '8–12' }
    case 2: return { sets: 5, reps: '4–6' }
    case 3: return { sets: 5, reps: '3–5' }
    case 4: return { sets: 3, reps: '8–10' }
  }
}
