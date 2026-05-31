import seedrandom from 'seedrandom'
import { db } from '../db'
import type {
  Block,
  Movement,
  MovementCategory,
  Workout,
} from '../types'
import {
  MOVEMENT_LIBRARY,
  MOVEMENTS_BY_CATEGORY,
  type MovementDef,
} from '../data/movements'
import {
  CYCLE_NAMES,
  DAY_FOCUS,
  computeCyclePosition,
  loadingPercentForCycle,
  repsForCycle,
} from './cycle'

interface PickOpts {
  cats: MovementCategory[]
  rng: () => number
  excludeIds?: Set<string>
  filter?: (m: MovementDef) => boolean
}

function pick({ cats, rng, excludeIds, filter }: PickOpts): MovementDef {
  const pool = cats
    .flatMap((c) => MOVEMENTS_BY_CATEGORY[c] ?? [])
    .filter((m) => !excludeIds?.has(m.id) && (!filter || filter(m)))
  if (pool.length === 0) {
    // fallback: ignore exclude
    const wide = cats.flatMap((c) => MOVEMENTS_BY_CATEGORY[c] ?? [])
    return wide[Math.floor(rng() * wide.length)]!
  }
  return pool[Math.floor(rng() * pool.length)]!
}

function repFor(reps: string) {
  return reps
}

async function recentMovementIds(beforeDate: string, days = 5): Promise<Set<string>> {
  const since = new Date(beforeDate)
  since.setDate(since.getDate() - days)
  const sinceISO = since.toISOString().slice(0, 10)
  const recent = await db.workouts
    .where('date')
    .between(sinceISO, beforeDate, true, false)
    .toArray()
  const ids = new Set<string>()
  for (const w of recent) {
    for (const b of w.blocks) {
      for (const m of b.movements) ids.add(m.id)
    }
  }
  return ids
}

function dayKindFor(cycleDayOfWeek: number): {
  primary: MovementCategory
  hasCarry: boolean
  longConditioning: boolean
} {
  switch (cycleDayOfWeek) {
    case 1: return { primary: 'push', hasCarry: false, longConditioning: false }
    case 2: return { primary: 'squat', hasCarry: false, longConditioning: false }
    case 3: return { primary: 'pull', hasCarry: false, longConditioning: false }
    case 4: return { primary: 'hinge', hasCarry: true, longConditioning: false }
    case 5: return { primary: 'push', hasCarry: true, longConditioning: true }
    default: return { primary: 'push', hasCarry: false, longConditioning: false }
  }
}

export async function generateWorkoutFor(
  date: string,
  cycleStartISO: string,
): Promise<Workout | null> {
  const pos = computeCyclePosition(date, cycleStartISO)
  if (!pos.isTrainingDay || !pos.cycleDayOfWeek) return null

  const existing = await db.workouts.get(date)
  if (existing) return existing

  const rng = seedrandom(`${date}:${cycleStartISO}`)
  const exclude = await recentMovementIds(date)
  const kind = dayKindFor(pos.cycleDayOfWeek)
  const { sets, reps } = repsForCycle(pos.cycleNumber)
  const pct = loadingPercentForCycle(pos.cycleNumber)
  const midPct = Math.round(((pct.min + pct.max) / 2) * 100)

  // A — warmup
  const mobilityPick = (n: number) => {
    const picked: MovementDef[] = []
    for (let i = 0; i < n; i++) {
      const m = pick({ cats: ['mobility'], rng, excludeIds: new Set(picked.map((p) => p.id)) })
      picked.push(m)
    }
    return picked
  }

  const A: Block = {
    id: 'A',
    title: 'Warm-up',
    type: 'completion',
    scheme: 'For Completion · 8–12 min',
    movements: [
      { id: 'wu-bike', name: '2:00 Easy Bike or Row', prescribedReps: '2:00', category: 'conditioning' },
      ...mobilityPick(4).map<Movement>((m) => ({
        id: m.id,
        name: m.name,
        prescribedReps: '5–8ea',
        category: m.category,
        notes: m.notes,
      })),
      {
        id: 'wu-prime',
        name: 'Primer set: 8 push-ups + 8 air squats + 6 scap pulls',
        prescribedReps: '1 round',
        category: 'mobility',
      },
    ],
  }

  // B — conditioning
  const condPrimary = pick({ cats: ['conditioning'], rng, excludeIds: exclude })
  const condScheme = kind.longConditioning
    ? '4 Rounds · 3:00 Work / 1:00 Rest · For Meters'
    : '3 Rounds · 2:00 Work / 1:00 Rest · For Meters'
  const B: Block = {
    id: 'B',
    title: 'Aerobic Capacity',
    type: 'meters',
    scheme: condScheme,
    movements: [
      { id: condPrimary.id, name: condPrimary.name, prescribedReps: 'AMRAP', category: 'conditioning' },
      ...(kind.hasCarry
        ? [
            {
              id: 'mixed-carry',
              name: 'Mixed Carry (alternate every 20yds)',
              prescribedReps: 'continuous',
              category: 'conditioning' as MovementCategory,
            },
          ]
        : []),
    ],
    postTo: 'leaderboard',
  }

  // C — strength circuit (compound + accessories)
  const compoundCat: MovementCategory[] = (() => {
    switch (kind.primary) {
      case 'push': return ['push']
      case 'pull': return ['pull']
      case 'squat': return ['squat']
      case 'hinge': return ['hinge']
      default: return ['push']
    }
  })()

  const compound = pick({
    cats: compoundCat,
    rng,
    excludeIds: exclude,
    filter: (m) => !!m.isCompound,
  })
  const accessory1Cat = oppositeUpperOrLower(kind.primary)
  const accessory1 = pick({ cats: [accessory1Cat], rng, excludeIds: new Set([compound.id, ...exclude]) })
  const accessory2 = pick({ cats: ['core'], rng, excludeIds: exclude })

  const C: Block = {
    id: 'C',
    title: pos.cycleNumber === 2 ? 'Strength' : 'Strength Circuit',
    type: 'load',
    scheme:
      pos.cycleNumber === 2
        ? `${sets}×${reps} @ ${midPct}% · For Load`
        : `${sets}×${reps} · For Rounds or Load`,
    movements: [
      {
        id: compound.id,
        name: compound.name,
        prescribedReps: repFor(reps),
        category: compound.category,
        notes: compound.notes,
      },
      {
        id: accessory1.id,
        name: accessory1.name,
        prescribedReps: '10–12',
        category: accessory1.category,
      },
      {
        id: accessory2.id,
        name: accessory2.name,
        prescribedReps: '12–15',
        category: accessory2.category,
      },
    ],
  }

  // D — core finisher
  const core1 = pick({ cats: ['core'], rng, excludeIds: new Set([accessory2.id]) })
  const core2 = pick({ cats: ['core'], rng, excludeIds: new Set([accessory2.id, core1.id]) })
  const D: Block = {
    id: 'D',
    title: 'Core Finisher',
    type: 'time',
    scheme: '3 RFT · 6:00 cap',
    movements: [
      { id: core1.id, name: core1.name, prescribedReps: '12', category: 'core' },
      { id: 'hollow-30', name: 'Hollow Hold', prescribedReps: '30s', category: 'core' },
      { id: core2.id, name: core2.name, prescribedReps: '10ea', category: 'core' },
    ],
  }

  // E — cool-down
  const E: Block = {
    id: 'E',
    title: 'Cool-Down',
    type: 'completion',
    scheme: 'For Completion · ~5 min',
    movements: [
      { id: 'cd-pigeon', name: 'Pigeon Stretch', prescribedReps: '45s ea', category: 'mobility' },
      { id: 'cd-couch', name: 'Couch Stretch', prescribedReps: '45s ea', category: 'mobility' },
      { id: 'cd-tspine', name: 'T-Spine Rotation on Roller', prescribedReps: '8ea', category: 'mobility' },
    ],
  }

  const workout: Workout = {
    id: date,
    date,
    cycleNumber: pos.cycleNumber,
    cycleWeek: pos.cycleWeek,
    cycleDayOfWeek: pos.cycleDayOfWeek,
    focus: DAY_FOCUS[pos.cycleDayOfWeek],
    coachInstructions: `${CYCLE_NAMES[pos.cycleNumber]} · ${DAY_FOCUS[pos.cycleDayOfWeek]}

Compound work at ${pct.min * 100}–${pct.max * 100}% of 1RM. Accessory at RPE 7–8.

If energy is low: drop one accessory and finish the core block clean rather than rushing.`,
    blocks: [A, B, C, D, E],
    bcSplit: false,
    completed: false,
  }

  await db.workouts.put(workout)
  return workout
}

function oppositeUpperOrLower(cat: MovementCategory): MovementCategory {
  switch (cat) {
    case 'push': return 'pull'
    case 'pull': return 'push'
    case 'squat': return 'hinge'
    case 'hinge': return 'squat'
    default: return 'core'
  }
}

export function _movements_referenced_to_avoid_unused_warning() {
  return MOVEMENT_LIBRARY.length
}
