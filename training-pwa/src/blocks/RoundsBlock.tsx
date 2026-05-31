import type { Block } from '../types'
import { Button, NumberInput, Textarea } from '../ui/primitives'
import { patchBlockLog } from '../lib/workoutStore'

export function RoundsBlock({ workoutId, block }: { workoutId: string; block: Block }) {
  const rounds = block.log?.rounds ?? 0
  const partial = block.log?.partialReps ?? 0

  const setRounds = (n: number) =>
    void patchBlockLog(workoutId, block.id, { rounds: Math.max(0, n) })
  const setPartial = (n: number | undefined) =>
    void patchBlockLog(workoutId, block.id, { partialReps: Math.max(0, n ?? 0) })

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

      <div className="grid grid-cols-[1fr,auto,1fr] items-center gap-2 bg-bg-secondary rounded-xl p-2">
        <Button variant="ghost" size="lg" onClick={() => setRounds(rounds - 1)} aria-label="Decrement rounds">
          −
        </Button>
        <div className="flex flex-col items-center px-2">
          <span className="text-xs text-text-secondary uppercase tracking-wide">Rounds</span>
          <span className="text-4xl tnum font-mono leading-none mt-1">{rounds}</span>
        </div>
        <Button variant="ghost" size="lg" onClick={() => setRounds(rounds + 1)} aria-label="Increment rounds">
          +
        </Button>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-xs text-text-secondary">Partial reps in final round</span>
        <NumberInput value={partial} onChange={setPartial} min={0} />
      </div>

      <Textarea
        label="Notes"
        defaultValue={block.log?.notes ?? ''}
        onBlur={(e) => void patchBlockLog(workoutId, block.id, { notes: e.target.value })}
      />
    </div>
  )
}
