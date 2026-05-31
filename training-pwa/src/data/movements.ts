import type { MovementCategory } from '../types'

export interface MovementDef {
  id: string
  name: string
  category: MovementCategory
  bodyweightMultiplier?: number // for accessory scaling, per implement
  isCompound?: boolean
  notes?: string
}

export const MOVEMENT_LIBRARY: MovementDef[] = [
  // squat
  { id: 'back-squat', name: 'Back Squat', category: 'squat', isCompound: true, notes: 'Knees track over toes. Brace before descent.' },
  { id: 'front-squat', name: 'Front Squat', category: 'squat', isCompound: true, notes: 'Elbows high, vertical torso.' },
  { id: 'goblet-squat', name: 'Goblet Squat', category: 'squat', bodyweightMultiplier: 0.3 },
  { id: 'bulgarian-split-squat', name: 'Bulgarian Split Squat', category: 'squat', bodyweightMultiplier: 0.2 },
  { id: 'walking-lunge', name: 'Walking Lunge', category: 'squat', bodyweightMultiplier: 0.15 },
  { id: 'reverse-lunge', name: 'Reverse Lunge', category: 'squat', bodyweightMultiplier: 0.18 },
  { id: 'step-up', name: 'Step-Up', category: 'squat', bodyweightMultiplier: 0.18 },
  { id: 'box-squat', name: 'Box Squat', category: 'squat', isCompound: true },
  { id: 'tempo-squat', name: 'Tempo Squat', category: 'squat', isCompound: true, notes: '3-count descent.' },
  { id: 'pause-squat', name: 'Pause Squat', category: 'squat', isCompound: true, notes: '2-count pause at bottom.' },
  { id: 'jump-squat', name: 'Jump Squat', category: 'squat' },

  // hinge
  { id: 'conventional-dl', name: 'Conventional Deadlift', category: 'hinge', isCompound: true },
  { id: 'sumo-dl', name: 'Sumo Deadlift', category: 'hinge', isCompound: true },
  { id: 'rdl', name: 'Romanian Deadlift', category: 'hinge', isCompound: true },
  { id: 'single-leg-rdl', name: 'Single-Leg RDL', category: 'hinge', bodyweightMultiplier: 0.25 },
  { id: 'kb-swing', name: 'KB Swing', category: 'hinge', bodyweightMultiplier: 0.3 },
  { id: 'kb-clean', name: 'KB Clean', category: 'hinge', bodyweightMultiplier: 0.25 },
  { id: 'hip-thrust', name: 'Hip Thrust', category: 'hinge', isCompound: true },
  { id: 'good-morning', name: 'Good Morning', category: 'hinge' },
  { id: 'snatch-grip-dl', name: 'Snatch-Grip Deadlift', category: 'hinge', isCompound: true },
  { id: 'deficit-dl', name: 'Deficit Deadlift', category: 'hinge', isCompound: true },

  // push
  { id: 'db-bench', name: 'DB Bench Press', category: 'push', bodyweightMultiplier: 0.4 },
  { id: 'db-incline', name: 'DB Incline Press', category: 'push', bodyweightMultiplier: 0.35 },
  { id: 'db-z-press', name: 'DB Z-Press', category: 'push', bodyweightMultiplier: 0.22 },
  { id: 'kb-strict-press', name: 'KB Strict Press', category: 'push', bodyweightMultiplier: 0.25 },
  { id: 'push-press', name: 'Push Press', category: 'push', isCompound: true },
  { id: 'landmine-press', name: 'Landmine Press', category: 'push', bodyweightMultiplier: 0.3 },
  { id: 'db-hex-press', name: 'DB Hex Press', category: 'push', bodyweightMultiplier: 0.25 },
  { id: 'push-up', name: 'Push-Up', category: 'push', notes: 'Variations: deficit, archer, decline.' },
  { id: 'dip', name: 'Dip', category: 'push' },
  { id: 'bb-bench', name: 'BB Bench Press', category: 'push', isCompound: true },
  { id: 'close-grip-bench', name: 'Close-Grip Bench', category: 'push', isCompound: true },
  { id: 'band-tricep-pressdown', name: 'Band Tricep Press-Down', category: 'push' },

  // pull
  { id: 'pull-up', name: 'Pull-Up', category: 'pull' },
  { id: 'weighted-pull-up', name: 'Weighted Pull-Up', category: 'pull', isCompound: true },
  { id: 'chin-up', name: 'Chin-Up', category: 'pull' },
  { id: 'ring-row', name: 'Ring Row', category: 'pull' },
  { id: 'db-row-single', name: 'Single-Arm DB Row', category: 'pull', bodyweightMultiplier: 0.35 },
  { id: 'db-row-double', name: 'Double-Arm DB Row', category: 'pull', bodyweightMultiplier: 0.3 },
  { id: 'bent-bb-row', name: 'Bent BB Row', category: 'pull', isCompound: true },
  { id: 'pendlay-row', name: 'Pendlay Row', category: 'pull', isCompound: true },
  { id: 'band-pull-apart', name: 'Band Pull-Apart', category: 'pull' },
  { id: 'ring-face-pull', name: 'Ring Face Pull', category: 'pull' },
  { id: 'kb-high-pull', name: 'KB High Pull', category: 'pull', bodyweightMultiplier: 0.2 },
  { id: 'band-row', name: 'Band Row', category: 'pull' },

  // core
  { id: 'hollow-hold', name: 'Hollow Hold', category: 'core' },
  { id: 'v-up', name: 'V-Up', category: 'core' },
  { id: 'reverse-crunch', name: 'Reverse Crunch', category: 'core' },
  { id: 'heel-touch', name: 'Heel Touch', category: 'core' },
  { id: 'kb-teapot', name: 'KB Teapot', category: 'core', bodyweightMultiplier: 0.15 },
  { id: 'side-plank', name: 'Side Plank', category: 'core' },
  { id: 'pallof-press', name: 'Pallof Press', category: 'core' },
  { id: 'dead-bug', name: 'Dead Bug', category: 'core' },
  { id: 'l-sit', name: 'L-Sit', category: 'core' },
  { id: 'plank-shoulder-tap', name: 'Plank w/ Shoulder Tap', category: 'core' },
  { id: 'weighted-carry', name: 'Weighted Carry', category: 'core', bodyweightMultiplier: 0.4 },
  { id: 'ab-wheel', name: 'Ab Wheel Rollout', category: 'core' },

  // conditioning
  { id: 'assault-bike', name: 'Assault Bike', category: 'conditioning' },
  { id: 'rower', name: 'Rower', category: 'conditioning' },
  { id: 'sled-push', name: 'Sled Push', category: 'conditioning' },
  { id: 'sled-drag', name: 'Sled Drag', category: 'conditioning' },
  { id: 'mixed-carry', name: 'Mixed Carry', category: 'conditioning' },
  { id: 'jump-rope', name: 'Jump Rope', category: 'conditioning' },
  { id: 'run-711', name: '7/11 Run', category: 'conditioning' },
  { id: 'burpee', name: 'Burpee', category: 'conditioning' },

  // mobility
  { id: 't-spine-rotation', name: 'Kneeling T-Spine Rotation', category: 'mobility' },
  { id: 'side-pillar', name: 'Side Pillar', category: 'mobility' },
  { id: 'pigeon', name: 'Pigeon Stretch', category: 'mobility' },
  { id: 'wgs', name: "World's Greatest Stretch", category: 'mobility' },
  { id: 'banded-hip-opener', name: 'Banded Hip Opener', category: 'mobility' },
  { id: 'ankle-mobility', name: 'Ankle Mobility', category: 'mobility' },
  { id: 'scap-cars', name: 'Scap CARs', category: 'mobility' },
  { id: 'bridge', name: 'Bridge', category: 'mobility' },
]

export const MOVEMENTS_BY_ID: Record<string, MovementDef> = Object.fromEntries(
  MOVEMENT_LIBRARY.map((m) => [m.id, m]),
)

export const MOVEMENTS_BY_CATEGORY = MOVEMENT_LIBRARY.reduce(
  (acc, m) => {
    ;(acc[m.category] ||= []).push(m)
    return acc
  },
  {} as Record<MovementCategory, MovementDef[]>,
)
