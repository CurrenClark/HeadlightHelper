import type { Block } from '../types'
import { NumberInput, Textarea } from '../ui/primitives'
import { patchBlockLog } from '../lib/workoutStore'

export function MetersBlock({ workoutId, block }: { workoutId: string; block: Block }) {
  const splits = block.log?.splits ?? []

  const setSplit = (i: number, v: number | undefined) => {
    const next = [...splits]
    next[i] = v ?? 0
    void patchBlockLog(workoutId, block.id, {
      splits: next,
      meters: next.reduce((s, x) => s + (x || 0), 0),
    })
  }

  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-1.5">
        {block.movements.map((m) => (
          <li key={m.id} className="flex items-baseline justify-between gap-3 py-1.5">
            <span className="text-text-primary">{m.name}</span>
            <span className="tnum text-sm text-text-secondary shrink-0">{m.prescribedReps}</span>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-2">
        {[0, 1].map((i) => (
          <div key={i} className="flex flex-col gap-1">
            <span className="text-xs text-text-secondary">Round {i + 1} meters</span>
            <NumberInput value={splits[i]} onChange={(v) => setSplit(i, v)} min={0} step={5} />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between bg-bg-secondary rounded-xl px-3 py-2">
        <span className="text-sm text-text-secondary">Total</span>
        <span className="text-xl tnum font-mono">{block.log?.meters ?? 0} m</span>
      </div>

      <Textarea
        label="Notes"
        defaultValue={block.log?.notes ?? ''}
        onBlur={(e) => void patchBlockLog(workoutId, block.id, { notes: e.target.value })}
      />
    </div>
  )
}
