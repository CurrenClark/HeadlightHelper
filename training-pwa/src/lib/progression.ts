import { db } from '../db'
import type { OneRepMax, SetLog } from '../types'

export function epley1RM(weight: number, reps: number) {
  if (reps <= 0 || weight <= 0) return 0
  return Math.round(weight * (1 + reps / 30))
}

export async function updateOneRepMaxFromSets(sets: SetLog[]) {
  // Find heaviest set per movement and update if higher than stored
  const byMove = new Map<string, SetLog>()
  for (const s of sets) {
    if (!s.loadLb || !s.reps) continue
    const cur = byMove.get(s.movementId)
    const est = epley1RM(s.loadLb, s.reps)
    if (!cur || est > epley1RM(cur.loadLb, cur.reps)) byMove.set(s.movementId, s)
  }

  for (const [movementId, heaviest] of byMove) {
    const est = epley1RM(heaviest.loadLb, heaviest.reps)
    const existing = await db.oneRepMaxes.get(movementId)
    if (!existing || est > existing.estimatedLb) {
      const next: OneRepMax = {
        movementId,
        estimatedLb: est,
        updatedAt: new Date().toISOString(),
        source: 'epley',
      }
      await db.oneRepMaxes.put(next)
    }
  }
}

export interface ProgressionAdvice {
  delta: number // multiplier, e.g., 1.025
  label: '↑' | '→' | '↓'
}

export function rpeToAdjustment(rpe: number): ProgressionAdvice {
  if (rpe <= 7) return { delta: 1.025, label: '↑' }
  if (rpe <= 9) return { delta: 1.0, label: '→' }
  return { delta: 0.95, label: '↓' }
}
