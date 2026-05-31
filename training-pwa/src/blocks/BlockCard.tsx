import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Block } from '../types'
import { Card, StatusDot, Tag, Button, Divider } from '../ui/primitives'
import { RPESlider } from '../ui/RPESlider'
import { CompletionBlock } from './CompletionBlock'
import { MetersBlock } from './MetersBlock'
import { RoundsBlock } from './RoundsBlock'
import { TimeBlock } from './TimeBlock'
import { LoadBlock } from './LoadBlock'
import { patchBlockLog, setBlockComplete } from '../lib/workoutStore'

const TYPE_LABEL: Record<Block['type'], string> = {
  completion: 'For Completion',
  meters: 'For Meters',
  rounds: 'For Rounds',
  time: 'For Time',
  load: 'For Load',
}

function blockBody(workoutId: string, block: Block) {
  switch (block.type) {
    case 'completion': return <CompletionBlock workoutId={workoutId} block={block} />
    case 'meters': return <MetersBlock workoutId={workoutId} block={block} />
    case 'rounds': return <RoundsBlock workoutId={workoutId} block={block} />
    case 'time': return <TimeBlock workoutId={workoutId} block={block} />
    case 'load': return <LoadBlock workoutId={workoutId} block={block} />
  }
}

function deriveStatus(block: Block): 'idle' | 'in-progress' | 'complete' {
  if (block.log?.completed) return 'complete'
  if (block.log && Object.keys(block.log).length > 0) return 'in-progress'
  return 'idle'
}

export function BlockCard({
  workoutId,
  block,
  defaultOpen,
}: {
  workoutId: string
  block: Block
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(!!defaultOpen)
  const status = deriveStatus(block)
  const done = status === 'complete'

  return (
    <Card className="overflow-hidden">
      <button
        type="button"
        className="w-full flex items-center gap-3 px-4 py-4 text-left"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent-primary/10 text-accent-primary text-sm font-semibold tnum">
          {block.id}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={`font-medium truncate ${done ? 'text-text-tertiary line-through' : ''}`}>
              {block.title}
            </span>
            <StatusDot status={status} />
          </div>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-text-secondary truncate">
            <Tag tone={done ? 'success' : 'neutral'}>{TYPE_LABEL[block.type]}</Tag>
            <span className="truncate">{block.scheme}</span>
          </div>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="text-text-tertiary"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 30 }}
            className="overflow-hidden"
          >
            <Divider />
            <div className="px-4 py-4 flex flex-col gap-4">
              {block.notes && (
                <p className="text-sm text-text-secondary italic">{block.notes}</p>
              )}
              {blockBody(workoutId, block)}
              <Divider />
              <RPESlider
                value={block.log?.rpe}
                onChange={(v) => void patchBlockLog(workoutId, block.id, { rpe: v })}
              />
              <Button
                variant={done ? 'secondary' : 'primary'}
                size="lg"
                onClick={() => {
                  void setBlockComplete(workoutId, block.id, !done)
                  if (!done) setOpen(false)
                }}
              >
                {done ? 'Mark incomplete' : 'Mark complete'}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
