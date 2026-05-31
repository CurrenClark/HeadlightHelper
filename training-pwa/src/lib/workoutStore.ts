import { db } from '../db'
import type { Block, BlockLog, Workout } from '../types'
import { SEED_WORKOUT } from '../data/seed'

export async function ensureSeeded() {
  const existing = await db.workouts.get(SEED_WORKOUT.id)
  if (!existing) {
    await db.workouts.put(SEED_WORKOUT)
  }
}

export async function getWorkout(id: string): Promise<Workout | undefined> {
  return db.workouts.get(id)
}

export async function patchBlockLog(
  workoutId: string,
  blockId: Block['id'],
  patch: Partial<BlockLog>,
) {
  const w = await db.workouts.get(workoutId)
  if (!w) return
  const blocks = w.blocks.map((b) =>
    b.id === blockId ? { ...b, log: { ...(b.log ?? {}), ...patch } } : b,
  )
  if (!w.startedAt) w.startedAt = new Date().toISOString()
  await db.workouts.put({ ...w, blocks })
}

export async function setBlockComplete(
  workoutId: string,
  blockId: Block['id'],
  complete: boolean,
) {
  await patchBlockLog(workoutId, blockId, {
    completed: complete,
    completedAt: complete ? new Date().toISOString() : undefined,
  })
  // mark workout complete if all blocks done
  const w = await db.workouts.get(workoutId)
  if (!w) return
  const allDone = w.blocks.every((b) => b.log?.completed)
  if (allDone && !w.completed) {
    await db.workouts.put({ ...w, completed: true, completedAt: new Date().toISOString() })
  } else if (!allDone && w.completed) {
    await db.workouts.put({ ...w, completed: false, completedAt: undefined })
  }
}

export async function saveWorkout(w: Workout) {
  await db.workouts.put(w)
}

export async function blockStatus(
  block: Block,
): Promise<'idle' | 'in-progress' | 'complete'> {
  if (block.log?.completed) return 'complete'
  if (block.log && Object.keys(block.log).length > 0) return 'in-progress'
  return 'idle'
}
