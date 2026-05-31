import { useMemo } from 'react'
import type { Block, SetLog } from '../types'
import { NumberInput, Textarea } from '../ui/primitives'
import { patchBlockLog } from '../lib/workoutStore'

const SET_COUNT_DEFAULT = 4

export function LoadBlock({ workoutId, block }: { workoutId: string; block: Block }) {
  const sets: SetLog[] = useMemo(() => block.log?.sets ?? [], [block.log?.sets])

  const findSet = (movementId: string, idx: number) =>
    sets.find((s) => s.movementId === movementId && s.setIndex === idx)

  const updateSet = (movementId: string, idx: number, patch: Partial<SetLog>) => {
    const others = sets.filter(
      (s) => !(s.movementId === movementId && s.setIndex === idx),
    )
    const existing =
      findSet(movementId, idx) ?? { movementId, setIndex: idx, reps: 0, loadLb: 0 }
    const next = [...others, { ...existing, ...patch }]
    next.sort(
      (a, b) =>
        a.movementId.localeCompare(b.movementId) || a.setIndex - b.setIndex,
    )
    void patchBlockLog(workoutId, block.id, { sets: next })
  }

  return (
    <div className="flex flex-col gap-4">
      {block.movements.map((m) => {
        const setCount = SET_COUNT_DEFAULT
        return (
          <div key={m.id} className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
              <span className="text-text-primary font-medium">{m.name}</span>
              <span className="text-xs text-text-secondary tnum">
                {m.prescribedReps}
                {m.prescribedLoadLb ? ` @ ${m.prescribedLoadLb} lb` : ''}
              </span>
            </div>
            <div className="grid grid-cols-[28px_1fr_1fr] gap-2 items-center text-xs text-text-tertiary px-1">
              <span>Set</span>
              <span className="text-center">Reps</span>
              <span className="text-center">Load (lb)</span>
            </div>
            {Array.from({ length: setCount }, (_, i) => {
              const s = findSet(m.id, i)
              return (
                <div key={i} className="grid grid-cols-[28px_1fr_1fr] gap-2 items-center">
                  <span className="text-sm text-text-secondary tnum text-center">{i + 1}</span>
                  <NumberInput
                    value={s?.reps}
                    onChange={(v) => updateSet(m.id, i, { reps: v ?? 0 })}
                    min={0}
                  />
                  <NumberInput
                    value={s?.loadLb}
                    onChange={(v) => updateSet(m.id, i, { loadLb: v ?? 0 })}
                    min={0}
                    step={2.5}
                  />
                </div>
              )
            })}
          </div>
        )
      })}

      <Textarea
        label="Notes"
        defaultValue={block.log?.notes ?? ''}
        onBlur={(e) => void patchBlockLog(workoutId, block.id, { notes: e.target.value })}
      />
    </div>
  )
}
