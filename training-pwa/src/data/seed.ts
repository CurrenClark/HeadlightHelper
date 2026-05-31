import type { Workout } from '../types'

export const SEED_WORKOUT: Workout = {
  id: '2026-05-20',
  date: '2026-05-20',
  cycleNumber: 1,
  cycleWeek: 1,
  cycleDayOfWeek: 2,
  focus: 'Lower / Core + Aerobic Capacity',
  coachInstructions: `Points of Performance

B & C Block — Athletes will ONLY PERFORM EITHER B or C Block. Get B Block group started while having C Block group warm up. Both groups will finish on the same timer.

C Block WU — 1×8 DB Hex Press, 1×5ea Walking Lunge, 1×8 Ring Face Pulls

Modifications and Notes — Set Timer: A-3:00, P-1:00, C-6:00`,
  bcSplit: true,
  completed: false,
  blocks: [
    {
      id: 'A',
      title: 'WU: Condo/Full Body',
      type: 'completion',
      scheme: 'For Completion · Equipment: Mat',
      movements: [
        { id: 'a1', name: '2:00 Bike / Jump Rope / 7/11 Run, then Coach-Led Quick Feet Circuit', prescribedReps: '2:00', category: 'conditioning' },
        { id: 'a2', name: 'Kneeling T-Spine Rotation', prescribedReps: '5ea', category: 'mobility' },
        { id: 'a3', name: 'Side Pillar', prescribedReps: '20s ea', category: 'mobility' },
        { id: 'a4', name: 'Pigeon Stretch', prescribedReps: '15s ea', category: 'mobility' },
        { id: 'a5', name: 'Plank w/ Shoulder Tap', prescribedReps: '5ea', category: 'core' },
        { id: 'a6', name: 'Push-Ups', prescribedReps: '8', category: 'push' },
        { id: 'a7', name: 'Bridges', prescribedReps: '10', category: 'mobility' },
        { id: 'a8', name: 'Good Mornings', prescribedReps: '10', category: 'hinge' },
        { id: 'a9', name: 'Split Squats', prescribedReps: '5ea', category: 'squat' },
      ],
    },
    {
      id: 'B',
      title: 'Aerobic Capacity',
      type: 'meters',
      scheme: '3:00 Work, 1:00 Rotate · 2 Rounds · For Meters',
      postTo: 'leaderboard',
      movements: [
        { id: 'b1', name: 'Assault Bike', prescribedReps: '3:00', category: 'conditioning' },
        { id: 'b2', name: 'Rower', prescribedReps: '3:00', category: 'conditioning' },
        { id: 'b3', name: 'Mixed Carry (alternate every 20yds)', prescribedReps: '3:00', category: 'conditioning' },
      ],
      notes: 'Post Total Meters Rowed to Leaderboard',
    },
    {
      id: 'C',
      title: 'Full Body CC',
      type: 'rounds',
      scheme: 'Max Rounds in 20:00 · For Rounds',
      postTo: 'leaderboard',
      movements: [
        { id: 'c1', name: 'DB Hex Press', prescribedReps: '12', category: 'push' },
        { id: 'c2', name: 'Ring Face Pulls', prescribedReps: '12', category: 'pull' },
        { id: 'c3', name: '30-Degree Walking Lunge', prescribedReps: '10ea', category: 'squat' },
        { id: 'c4', name: 'Heel Touches', prescribedReps: '25ea', category: 'core' },
      ],
      notes: 'Post Rounds completed to Leaderboard',
    },
    {
      id: 'D',
      title: 'Core Crumper',
      type: 'time',
      scheme: '3 RFT · 6:00 cap',
      movements: [
        { id: 'd1', name: 'Reverse Crunches', prescribedReps: '10', category: 'core' },
        { id: 'd2', name: 'Hollow Hold', prescribedReps: '30s', category: 'core' },
        { id: 'd3', name: 'KB Teapots', prescribedReps: '10ea', category: 'core' },
      ],
    },
    {
      id: 'E',
      title: 'Coach Discretion Cool-Down',
      type: 'completion',
      scheme: 'For Completion',
      movements: [
        { id: 'e1', name: 'Use the cool-down below or tackle any limitations seen during the session', prescribedReps: '~5:00', category: 'mobility' },
      ],
    },
  ],
}
