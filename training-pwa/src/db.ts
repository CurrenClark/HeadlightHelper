import Dexie, { type Table } from 'dexie'
import type {
  Workout,
  BodyweightEntry,
  OneRepMax,
  UserSettings,
} from './types'

// Per-set log keyed by date + exercise letter + set index.
export interface SetEntry {
  id: string // `${date}|${letter}|${setIndex}`
  date: string // YYYY-MM-DD
  exerciseName: string // normalized lookup key for "last time" history
  letter: string
  setIndex: number
  weightLb?: number
  reps?: number
  done?: boolean
}

// One row per training day: feeling + notes + completion.
export interface DayEntry {
  date: string // YYYY-MM-DD (primary key)
  feeling?: number // 1–5
  notes?: string
  completedAt?: string
}

class TrainingDB extends Dexie {
  workouts!: Table<Workout, string>
  bodyweightEntries!: Table<BodyweightEntry, string>
  oneRepMaxes!: Table<OneRepMax, string>
  settings!: Table<UserSettings, string>
  setEntries!: Table<SetEntry, string>
  dayEntries!: Table<DayEntry, string>

  constructor() {
    super('training-pwa')
    this.version(1).stores({
      workouts: 'id, date, [cycleNumber+cycleWeek], completed',
      bodyweightEntries: 'id, date',
      oneRepMaxes: 'movementId, updatedAt',
      settings: 'id',
    })
    this.version(2).stores({
      setEntries: 'id, date, exerciseName, [exerciseName+date], letter',
      dayEntries: 'date',
    })
  }
}

export const db = new TrainingDB()

export const DEFAULT_SETTINGS: UserSettings = {
  id: 'singleton',
  units: 'lb',
  darkMode: 'system',
  cycleStartDate: '2026-05-19',
  startingWeightLb: 180,
  targetWeightLb: 188,
}

export async function getSettings(): Promise<UserSettings> {
  const existing = await db.settings.get('singleton')
  if (existing) return existing
  await db.settings.put(DEFAULT_SETTINGS)
  return DEFAULT_SETTINGS
}

export async function patchSettings(patch: Partial<UserSettings>) {
  const current = await getSettings()
  await db.settings.put({ ...current, ...patch })
}
