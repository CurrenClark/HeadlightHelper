import { useEffect } from 'react'
import type { Block } from '../types'
import { Button, Textarea } from '../ui/primitives'
import { patchBlockLog } from '../lib/workoutStore'
import { TimerDisplay, useStopwatch } from '../ui/Timer'

export function TimeBlock({ workoutId, block }: { workoutId: string; block: Block }) {
  const initial = block.log?.timeSeconds ?? 0
  const sw = useStopwatch(initial)

  // persist seconds when paused or stopped (debounced via blur-style write on toggle)
  useEffect(() => {
    if (!sw.running && Math.round(sw.seconds) !== Math.round(initial)) {
      void patchBlockLog(workoutId, block.id, { timeSeconds: Math.round(sw.seconds) })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sw.running])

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

      <div className="bg-bg-secondary rounded-xl p-4 flex flex-col items-center gap-3">
        <TimerDisplay seconds={sw.seconds} large />
        <div className="flex gap-2">
          {sw.running ? (
            <Button variant="secondary" onClick={sw.pause}>Pause</Button>
          ) : (
            <Button variant="primary" onClick={sw.start}>
              {sw.seconds > 0 ? 'Resume' : 'Start'}
            </Button>
          )}
          <Button variant="ghost" onClick={sw.reset}>Reset</Button>
        </div>
      </div>

      <Textarea
        label="Notes"
        defaultValue={block.log?.notes ?? ''}
        onBlur={(e) => void patchBlockLog(workoutId, block.id, { notes: e.target.value })}
      />
    </div>
  )
}
