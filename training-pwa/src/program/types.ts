// The transcribed program: an ordered list of workout days extracted from the
// source coaching app. Order is what matters — these get laid onto Mon–Sat of
// each week, looping when the list runs out.

export type ExerciseTag =
  | 'For Rounds'
  | 'For Time'
  | 'For Completion'
  | 'For Meters'
  | 'For Calories'
  | 'For Yards'
  | 'For Reps'
  | 'For Weight'

export interface ProgramExercise {
  letter: string // "A", "B1", "C2", "D", "E1"
  name: string
  scheme: string // "12, 10, 8" | "3 x 10" | "1 x 5:00" | "MAX"
  detail?: string // multi-line notes / AMRAP descriptions
  tag?: ExerciseTag
  trackWeight?: boolean // show weight + reps logging
}

export interface ProgramSection {
  header?: string // "STRENGTH/POWER", "UPPER PULL", "RECOVERY"
  exercises: ProgramExercise[]
}

export interface ProgramDay {
  title?: string // optional human label, e.g. "Upper Pull"
  coachInstructions?: string
  sections: ProgramSection[]
}
