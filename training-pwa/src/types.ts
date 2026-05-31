export type BlockId = 'A' | 'B' | 'C' | 'D' | 'E'
export type BlockType = 'completion' | 'meters' | 'rounds' | 'time' | 'load'
export type MovementCategory =
  | 'push'
  | 'pull'
  | 'squat'
  | 'hinge'
  | 'core'
  | 'conditioning'
  | 'mobility'

export type CycleNumber = 1 | 2 | 3 | 4
export type CycleWeek = 1 | 2 | 3 | 4 | 5 | 6
export type CycleDayOfWeek = 1 | 2 | 3 | 4 | 5

export interface Movement {
  id: string
  name: string
  prescribedReps: string
  prescribedLoadLb?: number
  category: MovementCategory
  notes?: string
}

export interface SetLog {
  movementId: string
  setIndex: number
  reps: number
  loadLb: number
  rpe?: number
}

export interface BlockLog {
  rpe?: number
  rounds?: number
  partialReps?: number
  meters?: number
  splits?: number[]
  timeSeconds?: number
  sets?: SetLog[]
  notes?: string
  startedAt?: string
  completedAt?: string
  completed?: boolean
}

export interface Block {
  id: BlockId
  title: string
  type: BlockType
  scheme: string
  movements: Movement[]
  postTo?: 'leaderboard' | null
  notes?: string
  log?: BlockLog
}

export interface Workout {
  id: string // YYYY-MM-DD
  date: string
  cycleNumber: CycleNumber
  cycleWeek: CycleWeek
  cycleDayOfWeek: CycleDayOfWeek
  focus: string
  coachInstructions: string
  blocks: Block[]
  bcSplit?: boolean
  completed: boolean
  startedAt?: string
  completedAt?: string
}

export interface BodyweightEntry {
  id: string
  date: string
  weightLb: number
  notes?: string
}

export interface OneRepMax {
  movementId: string
  estimatedLb: number
  updatedAt: string
  source: 'logged' | 'epley'
}

export interface UserSettings {
  id: 'singleton'
  units: 'lb' | 'kg'
  darkMode: 'system' | 'light' | 'dark'
  cycleStartDate: string
  startingWeightLb: number
  targetWeightLb: number
  programStartMonday?: string // anchor Monday for the transcribed program
}
