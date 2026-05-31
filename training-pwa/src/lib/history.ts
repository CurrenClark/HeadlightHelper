import { db, type SetEntry } from '../db'

export interface LastPerformance {
  date: string
  sets: { weightLb?: number; reps?: number }[]
  topWeight?: number
}

// Most recent prior session for an exercise (by name), before `beforeDate`.
export async function lastPerformance(
  exerciseName: string,
  beforeDate: string,
): Promise<LastPerformance | null> {
  const rows = await db.setEntries
    .where('exerciseName')
    .equals(exerciseName)
    .toArray()

  const prior = rows.filter(
    (r) => r.date < beforeDate && (r.weightLb != null || r.reps != null),
  )
  if (prior.length === 0) return null

  // most recent date
  const latestDate = prior.reduce((a, b) => (a > b.date ? a : b.date), prior[0]!.date)
  const sets = prior
    .filter((r) => r.date === latestDate)
    .sort((a, b) => a.setIndex - b.setIndex)
    .map((r) => ({ weightLb: r.weightLb, reps: r.reps }))

  const weights = sets.map((s) => s.weightLb ?? 0)
  const topWeight = weights.length ? Math.max(...weights) : undefined

  return { date: latestDate, sets, topWeight: topWeight || undefined }
}

export function setId(date: string, letter: string, setIndex: number) {
  return `${date}|${letter}|${setIndex}`
}

export async function upsertSet(entry: SetEntry) {
  await db.setEntries.put(entry)
}

export async function getSetsForDay(date: string): Promise<SetEntry[]> {
  return db.setEntries.where('date').equals(date).toArray()
}

// Total weight moved on a day = sum(weight × reps) across logged sets.
export function totalVolume(sets: SetEntry[]): number {
  return sets.reduce((sum, s) => sum + (s.weightLb ?? 0) * (s.reps ?? 0), 0)
}
