import { useCallback } from 'react'
import type { Block } from '../types'
import { Textarea } from '../ui/primitives'
import { patchBlockLog } from '../lib/workoutStore'

export function CompletionBlock({
  workoutId,
  block,
}: {
  workoutId: string
  block: Block
}) {
  const onNotes = useCallback(
    (v: string) => patchBlockLog(workoutId, block.id, { notes: v }),
    [workoutId, block.id],
  )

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
      <Textarea
        label="Notes"
        defaultValue={block.log?.notes ?? ''}
        placeholder="Optional notes…"
        onBlur={(e) => void onNotes(e.target.value)}
      />
    </div>
  )
}
