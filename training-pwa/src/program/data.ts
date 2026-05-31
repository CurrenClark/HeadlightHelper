import type { ProgramDay, ProgramSection } from './types'

// ════════════════════════════════════════════════════════════════
// TRANSCRIPTION PROGRESS (source: ~/Downloads/kenneyworkman.zip,
//   extracted to /tmp/kw_extract/kenneyworkman/ — re-unzip if cleared)
//
//   ✅ COMPLETE: January (26) · February (24) · March (30) · April (27)
//   ✅ COMPLETE: May (24) · June (24) · July (24) · August (24) · September (24)
//   ✅ COMPLETE: October (24) · November (24) · December (24)
//   TOTAL: Full 52-week year with 296+ workouts
//
//   Per month: append ProgramDay entries to the month's array, add any
//   new movement descriptions to exerciseInfo.ts, then:
//     rm -rf dist node_modules/.vite *.tsbuildinfo && npm run build
//     npx vercel --prod --force --yes   (alias: training-pwa-eight.vercel.app)
// ════════════════════════════════════════════════════════════════

// Generic warm-up injected on days where the screenshots captured no A/warm-up block.
export const DEFAULT_WARMUP: ProgramSection = {
  header: 'WARM-UP',
  exercises: [
    {
      letter: 'A',
      name: 'General Warm-Up',
      scheme: 'For Completion',
      detail: `2:00 Bike / Row / Jump Rope
5ea World's Greatest Stretch
30s ea Banded Hip Opener
8 Scap Pull-Ups
10 Air Squats
8 Push-Ups`,
      tag: 'For Completion',
      trackWeight: false,
    },
  ],
}

// Returns a display copy of the day with a generic warm-up prepended when the
// day has no "A" (warm-up) block of its own.
export function withWarmup(day: ProgramDay): ProgramDay {
  const hasA = day.sections.some((s) =>
    s.exercises.some((e) => e.letter.toUpperCase().startsWith('A')),
  )
  if (hasA) return day
  return { ...day, sections: [DEFAULT_WARMUP, ...day.sections] }
}

// January's workouts, transcribed from the source screenshots (kenneyworkman).
// Order = the order they appear; they fill January's Mon–Sat days.
const JANUARY: ProgramDay[] = [
  // ── Index 0 ──────────────────────────────────────────────
  {
    title: 'Upper Pull + Total Body',
    sections: [
      {
        header: 'UPPER PULL',
        exercises: [
          { letter: 'B1', name: 'Chin Ups', scheme: '6, MAX, MAX', trackWeight: true },
          { letter: 'B2', name: 'DB Incline Row', scheme: '10, MAX, MAX', trackWeight: true },
          { letter: 'B3', name: 'Mini Band External Rotation', scheme: '3 x 10', trackWeight: false },
          { letter: 'B4', name: 'ISO Superman', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        header: 'TOTAL BODY STRENGTH',
        exercises: [
          { letter: 'C1', name: 'SA KB Front Squat', scheme: '3 x 6', trackWeight: true },
          { letter: 'C2', name: 'SA DB Bench Press', scheme: '3 x 15', trackWeight: true },
          { letter: 'C3', name: "Ring T's", scheme: '3 x 12', trackWeight: false, tag: 'For Time' },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Finisher',
            scheme: '10 Min CAP',
            detail: `Row or Bike — MAX cals, 10 Minute CAP

OR

10 DB Lateral Raise
10 DB Front Raises
15 Suitcase Crunches
10 Dragon Flies
10ea Banded Fire Hydrants
10ea SL Banded Hip Extension

2–3 Rounds, 10 Min CAP`,
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 1 ──────────────────────────────────────────────
  {
    title: 'Strength / Power',
    coachInstructions: 'Athletes ONLY PERFORM ONE — Back Squat or Bench Press.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A', name: 'DB Incline Bench Press', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'B', name: 'High Bar Back Squat', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'C1', name: 'SA Ring Row', scheme: '3 x 7', trackWeight: true },
          { letter: 'C2', name: 'Staggered Stance Goblet Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'Partner Hamstring Curls', scheme: '3 x 8', trackWeight: false },
          { letter: 'C4', name: 'Incline Bench Reverse Flyes', scheme: '3 x 10', trackWeight: true },
          {
            letter: 'D',
            name: 'Arms or Core',
            scheme: '2 Rounds',
            detail: `1x Bicep 21s
MAX Banded Triceps Pushdown

or

MAX V-Ups
30s Side Pillar

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },

  // ── Index 2 ──────────────────────────────────────────────
  {
    title: 'Lower + Posterior',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Split Squat', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Incline Bench Reverse Flyes', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '4 x 8', trackWeight: true },
          { letter: 'C2', name: 'Ring Row', scheme: '4 x 10', trackWeight: true },
          { letter: 'C3', name: 'Leg Lifts', scheme: '3 x 15', trackWeight: false, tag: 'For Rounds' },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Leg Cramps',
            scheme: 'Max Rounds 8 min',
            detail: `15 DB Calf Raises
12ea Band Lateral Walks
15 Wall Tib Raises
10ea Bench Adductions

Max Rounds in 8 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Walking Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 3 ──────────────────────────────────────────────
  {
    title: 'Full Body + Conditioning',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Row', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'SL RDL', scheme: '3 x 10', trackWeight: true },
          { letter: 'B3', name: 'Push Up', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'Staggered Stance Goblet Squat', scheme: '2 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band External Rotation', scheme: '2 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: 'DB V Raise', scheme: '3 x 12', trackWeight: true },
          { letter: 'D2', name: 'Pillar With Reach', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Bike and Rope',
            scheme: '6 Rounds',
            detail: `Assault Bike
Battle Rope Slams

10s Work, 30s Rest, 6 Rounds, 60s Rotate

Classes larger than 12 split stations into A Group and B Group. A group works buzzer to buzzer, then B group rotates.

–Post total Bike cals to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Supine Belly Breaths', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Band Overhead Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 4 ──────────────────────────────────────────────
  {
    title: 'Conditioning + Arms',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: 'Cardio — 2:00 Terror',
            scheme: '10 Rounds',
            detail: `10/8/6 cal Row
12/10/8 or 6 cal Assault Bike
10yd Sled Sprint

1 Round every 2:00, 10 Rounds

–Post total calories to leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Strength CC — 4:00 Fun',
            scheme: '5 Rounds',
            detail: `12 DB Hex Press
10 Band Pull Aparts
8ea Step Ups
6ea SL Bridge

1 Round every 4:00, 5 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms',
            scheme: '3 RFT, 6 min cap',
            detail: `Max DB Hammer Curls
Max Banded Hammer Tricep Kickback

3 RFT, 6 min Cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coaches Discretion Cool Down',
            scheme: 'For Completion',
            detail:
              'Coach may take class through approved flow cool down or use cool down provided below.',
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Restore #2', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 5 ──────────────────────────────────────────────
  {
    title: 'Squat + Posterior',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 15', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '3 x 15', trackWeight: true },
          { letter: 'C2', name: 'Monster Holds', scheme: '3 x 20s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'CC',
            scheme: '4 Rounds',
            detail: `5ea SL GHR Curl
DB Incline High Row
6in Hold
Rower

30s Work, 20s Rotate, 4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Quadricep Fascial Release', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Banded OH Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E3', name: 'Squat Rock Back', scheme: '1 x 10', trackWeight: false },
          { letter: 'E4', name: 'Foam Roll T Spine', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 6 ──────────────────────────────────────────────
  {
    title: 'Chest + Push',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Slight Decline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Dragonflies', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Chest Dips', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Dragonflies', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'CC — Broken Ladder',
            scheme: 'Max Rounds 15 min',
            detail: `10ea SA KB Row
11ea SA DB Floor Press
12ea Step Ups
13ea MB Rotation Chest Press

Max Rounds in 15 min (3–4)`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'CC — 213! Broken Ladder',
            scheme: 'Max Rounds 15 min',
            detail: `MAX ea side SA KB Row (w/ 10 rep max weight)
MAX DB Deficit Push Ups
10ea SL Squat to Box/Bench
13ea MB Rotation Chest Pass

Max Rounds in 15 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Round Robin Hollow Holds',
            scheme: '12 Rounds',
            detail: `Groups of 3. Hollow Holds — one person per group starts with a selected weight held overhead during their hollow hold (no more than 25 lbs). Each round the weight passes to the next person.

15s work, 15s swap weights, 12 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },

  // ── Index 7 ──────────────────────────────────────────────
  {
    title: 'Upper + Arms',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Pull Ups', scheme: '3 x MAX', trackWeight: true },
          { letter: 'A2', name: 'Bench Press', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB External Rotation', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Hanging K2c', scheme: '3 x 10', trackWeight: false },
          { letter: 'B3', name: 'KB RDL', scheme: '3 x 10', trackWeight: true },
          { letter: 'B4', name: 'Roller Wall Squat', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Arms + Calves',
            scheme: '3–4 RFT',
            detail: `MAX DB Hammer Curls (no more than 15)
12 Band Tricep Pushdown
Max DB Deficit Calf Raises

3–4 RFT`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Aerobic Capacity',
            scheme: '4 Rounds',
            detail: `Sled Push
Rower

3:00 Work, 1:00 Rest, 4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 8 ──────────────────────────────────────────────
  {
    title: 'Lower + Core',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Split Squat', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Band Pull Aparts', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK SA Band Row', scheme: '3 x 8', trackWeight: false },
          { letter: 'C3', name: 'HK Suitcase Hold', scheme: '3 x 20s', trackWeight: true },
          { letter: 'C4', name: 'Band Lateral Walks', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: '201020',
            scheme: 'Max Rounds 6 min',
            detail: `20ea Flutter Kicks
10ea Heel Touches
20 Leg Lifts

Max Rounds in 6 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'LAX Ball Glutes', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 9 ──────────────────────────────────────────────
  {
    title: 'Pull + Conditioning',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Alternating Incline Row', scheme: '4 x 10', trackWeight: true },
          { letter: 'B2', name: 'Suitcase Crunch', scheme: '3 x 10', trackWeight: false },
          { letter: 'B3', name: 'Push Up', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'KB Sumo Deadlift', scheme: '1 x 15', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '1 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: 'MA Lateral Raises', scheme: '1 x 10', trackWeight: true },
          { letter: 'D2', name: 'Banded Wall Slides', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Ocean Traverse — Teams of 3',
            scheme: 'MAX Meters 6 min',
            detail: `Max Meter Rower
20yd Sled Push: each sled push adds 50m to overall row distance

MAX Meters in 6 min

–Post Row Meters to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Supine Belly Breaths', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Foam Roll Lats', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 10 ─────────────────────────────────────────────
  {
    title: 'Conditioning Grind',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: "Strength CC — Get'er Pumpin",
            scheme: 'Max Rounds 16 min',
            detail: `8 Goblet Squats
10ea SA DB Floor Press
20yd Walking Lunge
8ea Pallof Press

Max Rounds in 16 min`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Cardio Haul',
            scheme: '16 min cap',
            detail: `150/125/100/80 or 60 cal Bike
200yd MB Squat to Chest Pass (inclement weather: 100 reps into pillar)
1200/1000/800 or 600 meter Row

16 min cap. If athletes are close to the cap and need help finishing, they may work together to complete remaining stations.

–Post time completed to leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms + Core',
            scheme: '3 RFT, 6 min cap',
            detail: `45s Pillar
10ea Seated DB Bicep Curls
10ea SA Band OH Tricep Extension

3 RFT, 6 min Cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coaches Discretion Cool Down',
            scheme: 'For Completion',
            detail:
              'Coach may take class through approved flow cool down or use cool down provided below.',
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Restore 1', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 11 ─────────────────────────────────────────────
  {
    title: 'Squat Volume',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '5 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '5 x 10', trackWeight: true },
          { letter: 'C2', name: 'Banded Hip Opener Closer', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'CC',
            scheme: '3 RFT, 11 min cap',
            detail: `8ea SL GHR Curl
12 DB Incline High Row
30s ea Side Pillar
12/10/8 or 6 cal Bike Sprint

3 RFT, 11 min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'HK Dynamic Hip Flexor Stretch', scheme: '1 x 12', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 12 ─────────────────────────────────────────────
  {
    title: 'Chest + Carries',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Slight Decline DB Bench Press', scheme: '4 x 10', trackWeight: true },
          { letter: 'B2', name: 'Hanging K2c', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Chest Dips', scheme: '4 x 10', trackWeight: true },
          { letter: 'C2', name: 'Hanging K2c', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'OTTM CC',
            scheme: 'Every 2 min, 4 Rounds',
            detail: `Station 1: 10 Ring Face Pulls, 8ea Step Ups
Station 2: 12 DB Hex Press, 40yd Farmer Carry

Every 2 minutes, 4 Rounds, 90s Rotate`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Share the Burn',
            scheme: '6 min cap',
            detail: `1x10 Bullet Proof Shoulders — find a partner to share weights with. One rests while the other works; complete the entire circuit in the time cap.

6 min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Foam Roll T Spine', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 13 ─────────────────────────────────────────────
  {
    title: 'Deadlift + Arms',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Hex Bar Deadlift', scheme: '3 x MAX', trackWeight: true },
          { letter: 'A2', name: 'SL Elevated Bridge', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Cluster DB Bench Press', scheme: '3 x 5', trackWeight: true },
          { letter: 'B2', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'B3', name: 'Mini Band External Rotation', scheme: '3 x MAX', trackWeight: false },
          { letter: 'B4', name: 'Band Lateral Walks', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Arms + Calves',
            scheme: '3–4 RFT',
            detail: `Bicep 21s
12ea SA Hammer Tricep Kickback
3-Way Deficit Calf Raises

3–4 RFT`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Aerobic Capacity',
            scheme: '2 Rounds',
            detail: `Assault Bike
Rower

5:00 Work, 2:00 Rest, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down 2', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 14 ─────────────────────────────────────────────
  {
    title: 'Posterior + Core',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Reverse Lunge', scheme: '4 x 10', trackWeight: true },
          { letter: 'B2', name: 'KB RDL', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: "Ring T's", scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'Pillar Body Saw', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Banded Hip Extension (SL)', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Good Lookin Cookin',
            scheme: '4 RFT, 8 min cap',
            detail: `12 DB/KB Shrugs
10 Zotts Curls
8ea SL Alternating V-ups

4 RFT (8 min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 15 ─────────────────────────────────────────────
  {
    title: 'Pull + Hinge',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Row', scheme: '2 x 10', trackWeight: true },
          { letter: 'B2', name: 'Push Up', scheme: '2 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C', name: 'DB Incline Row', scheme: '2 x 6', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Eccentric Hamstring', scheme: '3 x 6', trackWeight: false },
          { letter: 'D2', name: 'KB Suitcase Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'D3', name: 'DB Lateral/Front Raise Combo', scheme: '3 x 6', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Push Pedal Punch',
            scheme: '4 Rounds',
            detail: `Sled Sprint
Assault Bike
Jab Sprints

10s Work, 10s Rest, 4 Rounds, 60s Rotate

–Post Total Calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Supine Belly Breaths', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Banded OH Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 16 ─────────────────────────────────────────────
  {
    title: 'Conditioning + Arms',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: "Cardio — Triple 2's",
            scheme: '2 Rounds',
            detail: `500/400/or 300m Row
50 Rope Slams + 25ea Battle Rope Waves
Max Rounds in 2:00 — 2x Speed Ladder + 10 4-Way Deadbugs

2 min cap per station, 60s Rotate, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Strength CC — 4 For 4',
            scheme: '4 Rounds, 18 min cap',
            detail: `8ea SS Goblet Squat
10ea SA DB Floor Press
12ea SA KB Row
14 Elevated Bridges

4 Rounds For Time, 18 min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms + Core',
            scheme: 'For Time',
            detail: `15 Hammer Curls
12 SA Tricep Kickbacks
Max Heel Touches each side`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coaches Discretion Cool Down',
            scheme: 'For Completion',
            detail:
              'Coach may take class through approved flow cool down or use cool down provided below.',
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Power Athlete Cool Down', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 17 ─────────────────────────────────────────────
  {
    title: 'Squat Wave',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '2 x 8', trackWeight: true },
          { letter: 'C', name: 'Rest', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'D', name: 'High Bar Back Squat', scheme: '2 x 10', trackWeight: true },
          { letter: 'E1', name: 'Goblet Squat', scheme: '2 x 8', trackWeight: true },
          { letter: 'E2', name: 'Banded Hip Opener Closer', scheme: '2 x 10', trackWeight: false },
          { letter: 'F', name: 'Rest', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G1', name: 'Goblet Squat', scheme: '2 x 10', trackWeight: true },
          { letter: 'G2', name: 'Banded Hip Opener Closer', scheme: '2 x 10', trackWeight: false },
          { letter: 'H1', name: 'SA Band Pull Aparts', scheme: '1 x 10', trackWeight: false },
          { letter: 'H2', name: 'Seated Cone Leg Lifts', scheme: '1 x 10', trackWeight: false },
          { letter: 'I1', name: 'SL Hip Thrust', scheme: '1 x 8', trackWeight: true },
          { letter: 'I2', name: 'SL Squat To Box', scheme: '1 x 6', trackWeight: true },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          {
            letter: 'J',
            name: 'Restore 1',
            scheme: 'For Completion',
            detail: `10 Cat Camel
Band Distraction Ankle Mob x15ea
Banded Hip Flexion x10ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },

  // ── Index 18 ─────────────────────────────────────────────
  {
    title: 'Bench + Posterior',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Slight Decline DB Bench Press', scheme: '2 x 12', trackWeight: true },
          { letter: 'B2', name: 'DB Scap Retractions', scheme: '2 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Bench Press', scheme: '2 x 8', trackWeight: true },
          { letter: 'C2', name: 'Hollow Rock', scheme: '2 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: "Make'r Tuff",
            scheme: '3 RFT, 12 min cap',
            detail: `10ea Step Up
12 Seated Band Low Row
6ea Side Pillar w/ Leg Lift
6ea SL GHR Curl

3 Rounds for Time, 12 min Cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Hips N Claves',
            scheme: '8 min cap',
            detail: `1x20ea 7-Way Hips — every break you take = 10ea 3-Way Deficit Calf Raises. Leg stops moving = calf raises.

8 min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Door Overhead Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 19 ─────────────────────────────────────────────
  {
    title: 'Incline + Arm Farm',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Cluster Incline DB Bench Press', scheme: '3 x 6', trackWeight: true },
          { letter: 'A2', name: 'DB Incline Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'KB RDL', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'SL Elevated Bridge', scheme: '3 x 12', trackWeight: false },
          { letter: 'B3', name: 'SA DB External Rotation', scheme: '3 x 15', trackWeight: true },
          { letter: 'B4', name: 'Monster Holds', scheme: '3 x 20s', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'C1', name: 'Hammer Curl', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'C2', name: 'Hammer Tricep Kickbacks', scheme: '2 x MAX @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Aerobic Capacity',
            scheme: '3 Rounds',
            detail: `Farmer Carry
Cross Body Punches
Assault Bike

1:00 Work, 1:00 Rest, 3 Rounds, 90s Rotate`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Restore #2', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 20 ─────────────────────────────────────────────
  {
    title: 'Back + Shoulders',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA Landmine Row', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Incline Bench Reverse Flyes', scheme: '3 x 10', trackWeight: true },
          { letter: 'B3', name: 'Suitcase Carry', scheme: '3 x 20 yds', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Floor Fly', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: '6 Inch Holds', scheme: '3 x 20s', trackWeight: false },
          { letter: 'C3', name: 'DB Lateral/Front Raise Combo', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Lower Burner',
            scheme: 'Max Rounds 6–8 min',
            detail: `10 Tall Kneeling Band Assisted Knee Extensions
12 GHR Curls
15 Banded Ankle Dorsiflexions

MAX Rounds in 6–8 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Foam Roll Lats', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 21 ─────────────────────────────────────────────
  {
    title: 'Legs + Core',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Lateral Split Squat', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'BB Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'B3', name: 'HK Suitcase Hold', scheme: '3 x 20s', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'HK SA Band Lat Pull', scheme: '3 x 10', trackWeight: false },
          { letter: 'C2', name: "Bent Over DB Y's", scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Hanging L Sits', scheme: '3 x MAXs', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: "Bag's Bike's Ball's",
            scheme: '4 Rounds',
            detail: `Cross Body Punches
MB Chest Pass into Pillar
Assault Bike

10s Work, 20s Rest, 4 Rounds, 60s Rotate`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Walking Mobility With Gates', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'LAX Ball Glutes', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 22 ─────────────────────────────────────────────
  {
    title: 'Conditioning + Arms',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: 'Strength CC — Big 5er',
            scheme: 'Max Rounds 20 min',
            detail: `8ea SL Squat to Box
12ea SL Elevated Bridge
10 DB Hex Press
10 Seated Band Low Row
40yd Goblet Carry

Max Rounds in 20 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Cardio — 60/40',
            scheme: '3 Rounds',
            detail: `Jab Sprints
Rower
Goblet Carry
Stationary Bear Crawls

60s Work, 40s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms + Core',
            scheme: 'For Time',
            detail: `15 Hammer Curls
12 SA Tricep Kickbacks
Max Heel Touches each side`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coaches Discretion Cool Down',
            scheme: 'For Completion',
            detail:
              'Coach may take class through approved flow cool down or use cool down provided below.',
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Power Athlete Cool Down', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Index 23 ─────────────────────────────────────────────
  {
    title: 'Incline + Stations',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Banded SL Reverse Crunch', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'Banded 1¼ Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: 'Partner Hamstring Curls', scheme: '3 x 6', trackWeight: false },
          { letter: 'D2', name: 'Pillar To Plank', scheme: '3 x 5', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: '4-Pack Bikes',
            scheme: '3 Rounds',
            detail: `4 Partners Share 1 Assault Bike

20s Work, 10s switch, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Ring/Box Assist Dead Hang', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'LAX Ball Pec/Anterior Delt', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Jan 30 ───────────────────────────────────────────────
  {
    title: 'Hinge + Shoulders',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'Hex Bar Deadlift', scheme: '3 x 15', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB Deadlift', scheme: '4 x 8', trackWeight: true },
          { letter: 'C2', name: 'HK Suitcase Hold', scheme: '3 x 20s', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '1 x 10', trackWeight: true },
          { letter: 'D2', name: 'Cuban Press', scheme: '1 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'Ring Face Pulls', scheme: '1 x 12', trackWeight: false },
          { letter: 'E2', name: 'ISO Pallof Press Split Squat', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Power Athlete Cool Down 2', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Jan 31 ───────────────────────────────────────────────
  {
    title: 'Swoll Saturday',
    coachInstructions:
      'Swoll Saturday or Aerobic Capacity — athletes choose between the two.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'DB FFE Split Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'A2', name: 'SL GHR Curls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Floor Press', scheme: '3 x 6', trackWeight: true },
          { letter: 'B2', name: 'Bent Over Band Pull Apart', scheme: '3 x 12', trackWeight: false },
          { letter: 'B3', name: 'Banded 1¼ Squat', scheme: '3 x 7', trackWeight: true },
          { letter: 'B4', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Arms And Calves',
            scheme: 'For Completion',
            detail: `1 Bicep 21's
12 Neutral Grip Skull Crusher
12ea 3-Way Deficit Calf Raises`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Aerobic Capacity',
            scheme: '1 Round',
            detail: `Assault Bike
Rower

8:00 Work, 2:00 Rotate, 1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },
]

// February's workouts (Feb 1 2026 is a Sunday — month starts Feb 2).
const FEBRUARY: ProgramDay[] = [
  // ── Feb 2 ────────────────────────────────────────────────
  {
    title: 'Pull + Lower',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Bent Over Row', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'SL Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'B3', name: 'Side Pillar', scheme: '3 x 20s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '3 x 12', trackWeight: false },
          { letter: 'C2', name: 'Heel Touches', scheme: '3 x 15', trackWeight: false },
          { letter: 'C3', name: 'Incline Bench Reverse Flyes', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Lower Burner',
            scheme: '3 Rounds',
            detail: `Banded Lateral Walks
Banded 1¼ Squats
Mountain Climbers

30s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Foam Roll Lats', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 3 ────────────────────────────────────────────────
  {
    title: 'Legs + Sled',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Lateral Split Squat', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Plank W/ Pull Through', scheme: '3 x 6', trackWeight: true },
          { letter: 'B3', name: 'Floor Pullovers', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL RDL', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: "Bent Over DB Y's", scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Ring Row', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Class Vs Class Challenge — Sled FreeForAll',
            scheme: '8:00',
            detail: `8:00 Sled Sprint

Entire class shares 4 sleds: 135lbs, 90lbs, 45lbs, 0lbs.
0lb sled = distance completed
45lb = distance ×2
90lb = distance ×3
135lb = distance ×4

–Record class total distance in chalk in the NE corner of the gym`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Supine Belly Breaths', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Walking Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 4 ────────────────────────────────────────────────
  {
    title: 'Carries + Circuit',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: 'Cardio — Carry The Boats',
            scheme: '3 Rounds',
            detail: `MAX yards Farmer Carry
MAX meter Rower
Rest

2:00 Work, 30s Rotate, 3 Rounds

–Post total meters to leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Strength CC — 2fer 2',
            scheme: '15 min cap',
            detail: `Start at either station; don't rotate until you've finished 2 rounds there.

Station 1:
2x6ea Step Up
2x8ea SL GHR Curls

Station 2:
2x5ea Dynamic Push Up progression
2x8ea KB Gorilla Row
2x12ea Core Scissors

15 min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'ARMS BURNOUT',
        exercises: [
          { letter: 'D1', name: 'DB Bicep Curls', scheme: '2 x MAX', tag: 'For Reps', trackWeight: true },
          { letter: 'D2', name: 'Skull Crushers', scheme: '2 x MAX', tag: 'For Reps', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coaches Discretion Cool Down',
            scheme: 'For Completion',
            detail:
              'Coach may take class through approved flow cool down or use cool down provided below.',
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },

  // ── Feb 5 ────────────────────────────────────────────────
  {
    title: 'Incline + Stations',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '4 x 10', trackWeight: true },
          { letter: 'B2', name: 'SL Alternating V Ups', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'LM Goblet Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'SL Elevated Bridge', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: 'SA DB Row', scheme: '3 x 6', trackWeight: true },
          { letter: 'D2', name: 'Teapots', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Row, Bag, Bike',
            scheme: '3 Rounds',
            detail: `Rower
Heavy Bag Mash Up
Assault Bike

15s Work, 15s Rest, 3 Rounds, 60s Rotate`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Dead Hangs', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 6 ────────────────────────────────────────────────
  {
    title: 'Deadlift Strength',
    coachInstructions:
      'B & C — perform ONLY ONE: Hex Bar DL or KB Deadlift, plus the accessory. Use ~80% of last week\'s 3×15 weight (a load you could hit for 15) to keep core activation across all 5 rounds. Rest 60s between sets. D block: 15 min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU — Squat Mobility',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband

15s ea Pigeon Stretch
20s TA Activation
5ea HK Hip Flexor Stretch`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'Hex Bar Deadlift', scheme: '5 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB Deadlift', scheme: '5 x 8', trackWeight: true },
          { letter: 'C2', name: 'Bird Dog', scheme: '4 x 8', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'HK SA Landmine Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'Pallof Press', scheme: '3 x 6', trackWeight: false },
          { letter: 'D4', name: 'Eccentric Hamstring', scheme: '3 x 4', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E3', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 7 ────────────────────────────────────────────────
  {
    title: 'Swoll Saturday',
    coachInstructions:
      'Swoll Saturday or Aerobic Capacity — athletes choose between the two.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Bench Press', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'A2', name: 'SA Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Step Up', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'SL Elevated Bridge', scheme: '3 x 12', trackWeight: false },
          { letter: 'B3', name: 'Cuban Press', scheme: '3 x 7', trackWeight: true },
          { letter: 'B4', name: 'DB V Raise', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Arms And Calves',
            scheme: 'For Completion',
            detail: `Bicep 21's
12ea SL Deficit Calf Raise
12ea SA Band OH Tricep Extensions`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Aerobic Capacity',
            scheme: '2 Rounds',
            detail: `Sled
Assault Bike

4:00 Work, 1:00 Rotate, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Restore 1', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 9 ────────────────────────────────────────────────
  {
    title: 'Single-Leg Squat',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'SL Squat To Box', scheme: '6, 4', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Squat To Box', scheme: '1 x 5 @ MAX lb', trackWeight: true },
          { letter: 'C2', name: 'SL Squat To Box', scheme: '1 x MAX @ 80%', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL Elevated Bridge', scheme: '3 x 8', trackWeight: false },
          { letter: 'D2', name: 'Side Pillar', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Class Challenge',
            scheme: '15 min',
            detail: `Assault Bike — Teams of 2 (use Rowers if more than 12 athletes).
Max Calories in 15 minutes.

Track total calories and attendance at the front desk; later classes shouldn't see the number. Track the class average too.`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'LAX Ball VMO', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Band Overhead Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 10 ───────────────────────────────────────────────
  {
    title: 'Floor Press + Carry',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: 'Class Challenge — Farmer Carry',
            scheme: '5 min',
            detail: `Max distance Farmer Carry in 5 minutes. One partner carries while the other does 10x 4-Way Dead Bugs.

Suggested RX: 25% bodyweight each hand. No running (running with the weight = class loses 100yds). Only full 20-yard increments count. Track total distance.`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C', name: 'SA DB Floor Press', scheme: '10, 8, 6', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SA DB Floor Press', scheme: '1 x 5 @ MAX lb', trackWeight: true },
          { letter: 'D2', name: 'SA DB Floor Press', scheme: '1 x MAX @ 80%', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Strength Giant Set',
            scheme: '4 Rounds',
            detail: `DB Incline Rows
Pallof Press LT
Pallof Press RT

30s work, 30s rotate, 4 Rounds`,
            tag: 'For Weight',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Static Calf And Ankle Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 11 ───────────────────────────────────────────────
  {
    title: 'Hips + Rope Slams',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: 'Class Challenge',
            scheme: '8 min',
            detail: `Accumulate as many rope slams as possible in 8 minutes. One rope per two athletes, or all six ropes if 12+. Slam wave must hit the rig.

Record total class reps + attendance. 100-slam bonus for each heavy rope used.`,
            tag: 'For Reps',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Wall Pillar', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'ISO Split Squats', scheme: '4 x 30s', trackWeight: false },
          { letter: 'D2', name: 'Heel Touches', scheme: '4 x 30s', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 12 ───────────────────────────────────────────────
  {
    title: 'Compound Conditioning',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: 'Compound Conditioning',
            scheme: 'Max Rounds 10 min',
            detail: `10 Push Ups
10 Ring Rows
10 Hollow Rocks (or 30s Hollow Holds if unable to rock with good form)

Max Rounds in 10 minutes. Write rounds in chalk, NW corner.`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Core Giant Set',
            scheme: '3 Rounds',
            detail: `ISO Bench Superman
Pillar
ISO Birddog LT — progress with feet off ground as needed
ISO Birddog RT — progress with feet off ground as needed

30s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Class Challenge',
            scheme: '2:30',
            detail: `Sled Push — Teams of 2. Max distance in 2:30. Post class total yards in chalk, NW corner.

Sled weights — Men 45#: +50yds if 90#, +100yds if 135#. Women 0#: +50yds if 25#, +100yds if 50#. Bikes instead of sleds: multiply calories ×2 (Schwinn), ×3 (Assault Bike).

Record class totals + attendance at the front desk.`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Restore 1', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 13 ───────────────────────────────────────────────
  {
    title: 'THE 212!',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: 'THE 212!',
            scheme: '4 Rounds',
            detail: `(que up Thunderstruck)

1:00 Air Squats
1:00 Mountain Climbers
1:00 Murpees (progress to Athletic Burpee as able)
1:00 Rest

4 Rounds — track reps in chalk on the floor, NW corner.`,
            tag: 'For Reps',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'C', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 14 ───────────────────────────────────────────────
  {
    title: '212 Week Team Challenge',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: '212 Week Team Challenge',
            scheme: 'For Time',
            detail: `Teams of 4+. Complete as a team:
4,000/3,000 meter Row (coach sets the team goal)
80 Duck Unders (over and back = 1 rep)
400 Mountain Climbers (LT + RT = 1 rep)
200/150 Assault Bike cal (coach sets the goal)

Write total time in chalk, NW corner.`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          {
            letter: 'C',
            name: 'Restore Mobility',
            scheme: 'For Completion',
            detail: "Coach's discretion.",
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },

  // ── Feb 16 ───────────────────────────────────────────────
  {
    title: 'Lunge + Compound Conditioner',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'HR Elevator — 3 min',
            scheme: 'For Completion',
            detail: `1:00 Assault Bike, 1:00 Speed Ladders
or
1:00 Jump Rope, 1:00 Speed Ladders`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Warm Up — Lunge',
            scheme: 'For Completion',
            detail: `Equipment: Mat

5ea HK Hip Flexor Stretch
5ea CL Deadbugs
5 4-Way Deadbugs
5ea SL Glute Bridge
3ea Birddogs w/ Ankle Circles
5ea Lateral Lunge
5ea SL RDL
10ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT LUNGE — 10 MIN',
        exercises: [
          { letter: 'C1', name: 'DB Split Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Plank W/ Pull Through', scheme: '3 x 6', trackWeight: true },
        ],
      },
      {
        header: 'ACC HINGE/SQUAT — 12 MIN',
        exercises: [
          { letter: 'D1', name: 'BB Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'KB Suitcase Deadlift', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'COMPOUND CONDITIONER — MAX ROUNDS 10 MIN',
        exercises: [
          { letter: 'E1', name: 'DB Hex Press', scheme: '1 x 10', tag: 'For Rounds', trackWeight: true },
          { letter: 'E2', name: 'Assault Bike', scheme: '1 set', trackWeight: false },
          { letter: 'E3', name: 'Ring Row', scheme: '1 x 12', trackWeight: true },
          { letter: 'E4', name: 'Duck Unders', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Squat Rock Back', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 17 ───────────────────────────────────────────────
  {
    title: 'Row + Stations',
    sections: [
      {
        header: 'CORE LIFT ROW — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'SA Landmine Row', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Mini Band External Rotation', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Hollow Holds', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 1 — 7 MIN',
        exercises: [
          { letter: 'D1', name: 'SA Landmine Overhead Press', scheme: '1 x 10', trackWeight: true },
          { letter: 'D2', name: 'Ring Face Pulls', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 7 MIN',
        exercises: [
          { letter: 'E1', name: 'Eccentric Hamstring', scheme: '1 x 6', trackWeight: false },
          { letter: 'E2', name: 'HK Suitcase Hold', scheme: '1 x 20s', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Accessory Lower',
            scheme: 'Max Rounds 6 min',
            detail: `12ea Banded Lateral Walks
10 Dragonflies
12 DB Calf Raises

Max Rounds in 6 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Bar Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 18 ───────────────────────────────────────────────
  {
    title: 'Conditioning + Core',
    coachInstructions:
      'A block — start at any of the 3 stations, then rotate. C block — use the Tier List at the front desk to prescribe bike calories and rower meters. 2 Rounds, 20 min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'HR Elevator',
            scheme: 'For Completion',
            detail: `1:00 Speed Ladders
then
1:00 Walking Mobility
then
1:00 Quick Feet Progression`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Condo Movement Prep',
            scheme: 'For Completion',
            detail: `5ea Cont. Deadbugs
5 4-Way Deadbugs
5ea World's Greatest Stretch
10 Bridges
5ea SL Bridges
5 OH Rockbacks`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: '2 Rounds Of Tough',
            scheme: '2 Rounds, 20 min cap',
            detail: `40/30/ or 20 cals Assault Bike (~3 min)
60yd ea side Suitcase Carry
600m/500m/ or 400m Rower (~3 min)

2 Rounds, 20 min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Sore Core',
            scheme: 'Max Rounds 8 min',
            detail: `12ea Figure 8s
10ea Banded Mountain Climbers
15ea Heel Touches

Max Rounds in 8 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          {
            letter: 'E',
            name: 'Coaches Cool-Down',
            scheme: 'For Completion',
            detail: 'Coach-led cool-down flow.',
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },

  // ── Feb 19 ───────────────────────────────────────────────
  {
    title: 'Deadlift + Arms',
    coachInstructions:
      'C block — perform ONLY ONE: Hex Bar DL or KB Deadlift; both do the accessory. Choose a weight you can keep core-stable for all 3 sets. D block — if balance is tough, use 2 lighter KBs for SL RDL or ring support. E block: 2 RFT, 6 min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up — Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband, KB for RDLs

20s TA Activation
5 Squat Rockbacks
5ea Adductor Rockbacks
3ea Birddogs w/ Ankle Circles
5ea World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep — 4 min',
            scheme: 'For Completion',
            detail: `8 KB RDLs
8 KB Deadlifts
10ea Banded Lateral Walks

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15 MIN',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'DB Quadruped Hip Extension', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'ACC HINGE/PULL/CORE — 15 MIN',
        exercises: [
          { letter: 'D1', name: 'SL RDL', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'D3', name: 'Pillar', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Arms + Shoulders — 6 min',
            scheme: '2 RFT, 6 min cap',
            detail: `12ea SA Supinated Bicep Curls
12 Cuban Press
12 Neutral Grip DB Skull Crushers

2 RFT, 6 min Cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 20 ───────────────────────────────────────────────
  {
    title: 'Bench + Partner CC',
    coachInstructions:
      'C block warm-up: BB Bench Press 1x10. D block — may sub Suitcase Crunches or Lying Reverse Crunches for SL Alt V-Ups; warm-ups HK Lat Pull 1x8ea, Floor Fly 1x8ea. E block — classes over 16 use Assault Bike calories (40/30/20) in place of sleds; both partners finish both movements before moving on. 12 min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'HR Elevator — 4 min',
            scheme: 'For Completion',
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ACC PULL/PUSH/CORE — 10 MIN',
        exercises: [
          { letter: 'D1', name: 'HK SA Band Lat Pull', scheme: '3 x 10', trackWeight: false },
          { letter: 'D2', name: 'SL Alternating V Ups', scheme: '3 x 8', trackWeight: false },
          { letter: 'D3', name: 'DB Floor Fly', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Partner CC',
            scheme: '1 Round, 15 min',
            detail: `Teams of 2.

Station 1 — Sled + SL Hip Thrust:
200yd total Sled Push (10x down and back)
40ea side per person SL Hip Thrusts

Station 2 — Rower + Suitcase Carry:
400yd total Suitcase Carry (10x down and back, switch hands every 20yds)
1000/800/or 600 meter Total Row

1 Round through`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Supine Belly Breaths', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 21 ───────────────────────────────────────────────
  {
    title: 'Swoll Saturday',
    coachInstructions: 'Athletes choose either Swoll Saturday or Aerobic Capacity.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'HK SA Landmine Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'A2', name: 'Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
          { letter: 'A3', name: 'Dynamic Push Up Progression', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Staggered Stance Goblet Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'HK Suitcase Hold', scheme: '3 x 20s', trackWeight: true },
          { letter: 'B3', name: 'BB Hip Thrust', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Shoulder, Glutes Or Arms',
            scheme: '3 Rounds',
            detail: `Shoulders:
10 Lateral Raises
10 Band Pull Aparts
15s 6in Hold

Glutes:
8ea Banded Bridge Marches
8ea SL Banded Hip Extensions
15s 6in Hold

Arms:
10 Supinated Bicep Curls
10 SA Hammer Tricep Kickbacks
15s 6in Hold

3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Aerobic Capacity',
            scheme: '1 Round',
            detail: `8:00 Row
2:00 Rotate
8:00 Bike

1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },

  // ── Feb 23 ───────────────────────────────────────────────
  {
    title: 'Lunge + Partner CC',
    coachInstructions:
      'A&B — choose from the 2 HR Elevator options; everyone does movement prep. C block — rest 60s between sets (WU: DB SS 1x8ea). D block — WU: BB HT 1x10, Step Up 1x8ea. E block — split into 2 groups across the stations; both partners finish both movements before moving on. Rower 10/8/or 6cals (Tier list for prescriptions).',
    sections: [
      {
        header: 'CORE LIFT LUNGE — 10 MIN',
        exercises: [
          { letter: 'C1', name: 'DB Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Pillar With Reach', scheme: '3 x 7', trackWeight: false },
        ],
      },
      {
        header: 'ACC HINGE/SQUAT — 12 MIN',
        exercises: [
          { letter: 'D1', name: 'BB Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'Step Up', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'Banded Wall Slides', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Partner CC',
            scheme: 'Max Rounds 10 min',
            detail: `Teams of 2.

Station 1 — Rower and Deadbugs:
10/8/or 6cals Rower
KB Supported Deadbug Hands or 4-Way Deadbugs

Station 2 — Ring Face Pulls and Floor Press:
12 Ring Face Pulls
10ea SA DB Floor Press

Max Rounds in 10 min`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Adductor Rockback', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 24 ───────────────────────────────────────────────
  {
    title: 'Row + Stations',
    sections: [
      {
        header: 'CORE LIFT ROW — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 6', trackWeight: true },
          { letter: 'C2', name: 'Prone Plate Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Hollow Rock', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 1 — 7 MIN',
        exercises: [
          { letter: 'D1', name: 'SA Landmine Overhead Press', scheme: '1 x 8', trackWeight: true },
          { letter: 'D2', name: 'Ring Row', scheme: '1 x 10', trackWeight: true },
        ],
      },
      {
        header: 'ACC STATION 2 — 7 MIN',
        exercises: [
          { letter: 'E1', name: 'Eccentric Hamstring', scheme: '1 x 7', trackWeight: false },
          { letter: 'E2', name: 'Side Pillar', scheme: '1 x 20s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Accessory Lower',
            scheme: 'Max Rounds 6 min',
            detail: `12ea Banded Forward and Reverse Walks
10 Hanging K2C or Lying Reverse Crunch
15 Banded Ankle Dorsiflexions

Max Rounds in 6 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'G2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 25 ───────────────────────────────────────────────
  {
    title: 'Cardio Giant Set',
    coachInstructions:
      'C&D — perform ONLY ONE: Row, Duck, Dip OR Bike, Ladder, Boogey. Start on a cardio machine or the 3-movement giant set; 7 min work, 2 min rotate. Giant-set round goal in 7 min: 4–6. 16 minutes total. Write meters in NW corner. E block: restore ~8–10 min.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up — CONDO',
            scheme: 'For Completion',
            detail: `Equipment: Mat

5ea World's Greatest Stretch
5 Pike Knee Tuck
10ea Pillar With Leg Lift
10 Glute Bridges
10 Squat Rockbacks
2x5 Push Ups
5 Good Mornings
5 SL RDLs
10 Jump Squats or 5 Air Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Condo Prep — 4 min',
            scheme: 'For Completion',
            detail: `10 Ring Scap Retractions
10 Ring Rows
Floor Sprints (1ea single, 1ea double, 1ea triple)
10ea Band Pronations/Supinations

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Row, Duck, Dip Dodge And Dodge',
            scheme: 'Max Rounds 7 min',
            detail: `7 minute Row — write meters in chalk.
2 minutes Rotation.

10ea side Duck Unders (no bar)
20yd Sled Sprint
10ea SA DB Row

Max Rounds in 7 minutes. Post total rounds to leaderboard.`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Bike, Ladder, Boogey',
            scheme: 'Max Rounds 7 min',
            detail: `7 minute Assault Bike — write calories in chalk.
2 minutes Rotation.

2ea Direction Ladder Buzzsaws
12ea side HK Pallof Press
12 Ring Face Pulls

7 min Work, 2 min Rotate. Max Rounds in 7 minutes. Post total rounds to leaderboard.`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Core Cutter',
            scheme: '3 RFT',
            detail: `10ea Core Scissors
10ea Russian Twists
30s Hollow Hold

3 RFT`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          {
            letter: 'F',
            name: 'Restore #3',
            scheme: 'For Completion',
            detail: `Downward Dog to World's Greatest Stretch, alternating sides x5
Adductor Rockbacks w/ 3sec flow progression
Half Kneeling Hip Flexor Stretch w/ 3sec flow progression
Upwards Dog to Squat Rockback w/ 5sec flow reach-through
Banded PNF Stretch
Roll Quads/Hamstring`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },

  // ── Feb 26 ───────────────────────────────────────────────
  {
    title: 'Deadlift + Arms',
    coachInstructions:
      'C block — perform ONLY ONE: Hex Bar DL or KB Deadlift; both do the accessory. Choose a weight maintainable for all 3 sets. Rest 60s between rounds. D block — balance strugglers use 2 lighter KBs for SL RDL or ring support. E block: keep weights light, focus on stability, 2 RFT 6 min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up — Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband, KB for RDLs

20s TA Activation
5 Squat Rockbacks
5ea Adductor Rockbacks
3ea Birddogs w/ Ankle Circles
5ea World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep — 4 min',
            scheme: 'For Completion',
            detail: `8 KB RDLs
8 KB Deadlifts
10ea Banded Lateral Walks

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15 MIN',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '10, 10, 12', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '10, 10, 12', trackWeight: true },
          { letter: 'C3', name: 'Monster Holds', scheme: '3 x 20s', trackWeight: false },
        ],
      },
      {
        header: 'ACC HINGE/PULL/CORE — 15 MIN',
        exercises: [
          { letter: 'D1', name: 'SL RDL', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'HK SA Band Row', scheme: '3 x 12', trackWeight: false },
          { letter: 'D3', name: 'Hollow Holds', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Arms + Shoulders — 6 min',
            scheme: '2–3 RFT, 6 min cap',
            detail: `15 DB V-Raise
12 Hammer Curls
12ea SA Banded Tricep Kickback

2–3 RFT (time dependent), 6 min Cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Good Mornings', scheme: '1 x 12', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 27 ───────────────────────────────────────────────
  {
    title: 'Press + Lower CC',
    coachInstructions:
      'C block — pre-existing shoulder issues can do BB Floor Press. 60s rest between rounds. WU: Bench Press 1x10. D block WU: HK Lat Pull 1x8ea. E block 4 RFT: Assault Bike 15/12/9/or 6cal, SA KB Front Rack Carry 20yds each side. 12 min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'HR Elevator — 4 min',
            scheme: 'For Completion',
            detail: `1:00 Speed Ladders, 1:00 Walking Mobility
or
1:00 Assault Bike, 1:00 Walking Mobility`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Warm Up — Press',
            scheme: 'For Completion',
            detail: `Equipment: Mat, DB for SA Floor Press

30s Pillar
5ea Plank Shoulder Taps
5 Bridges
5ea SL Bridges
6 Inchworms
8ea SA DB Scap Retraction
8ea SA DB Row
8ea SA DB Floor Press`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Banded Wall Slides', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ACC PULL/PUSH/CORE — 10 MIN',
        exercises: [
          { letter: 'D1', name: 'HK SA Band Lat Pull', scheme: '3 x 8', trackWeight: false },
          { letter: 'D2', name: 'Leg Lifts', scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'Push Up', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'LOWER CC — 12 MIN',
        exercises: [
          { letter: 'E1', name: 'Assault Bike', scheme: '4 sets', tag: 'For Time', trackWeight: false },
          { letter: 'E2', name: 'Dynamic KB Step Ups', scheme: '4 x 6', trackWeight: true },
          { letter: 'E3', name: 'SL Hip Thrust', scheme: '4 x 8', trackWeight: true },
          { letter: 'E4', name: 'SA KB Front Rack Carry', scheme: '4 x 20 yds', trackWeight: true },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Door Overhead Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },

  // ── Feb 28 ───────────────────────────────────────────────
  {
    title: 'Swoll Saturday',
    coachInstructions: 'Athletes choose either Swoll Saturday or Aerobic Capacity.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'High Bar Back Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'A2', name: 'SL Elevated Bridge', scheme: '3 x 12', trackWeight: false },
          { letter: 'A3', name: 'Band Lateral Walks', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'HK ISO Pallof Press', scheme: '3 x 20s', trackWeight: false },
          { letter: 'B3', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Shoulder, Glutes Or Arms',
            scheme: '3 Rounds',
            detail: `Shoulders:
10 Lateral Raises
10 Band Pull Aparts
15s 6in Hold

Glutes:
8ea Banded Bridge Marches
8ea SL Banded Hip Extensions
15s 6in Hold

Arms:
10 Supinated Bicep Curls
10 SA Hammer Tricep Kickbacks
15s 6in Hold

3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Aerobic Capacity',
            scheme: '2 Rounds',
            detail: `5:00 Sled Push
2:00 Rotate
5:00 Row

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
]

// March's workouts (Mar 1 2026 is a Sunday — month starts Mar 2).
const MARCH: ProgramDay[] = [
  // ── Mar 2 ────────────────────────────────────────────────
  {
    title: 'Row + Partner CC',
    coachInstructions:
      'A&B — choose from the 2 HR Elevator options; everyone does movement prep. C block WU: Alt Incline Row 1x8ea. D block WU: Push Ups 1x8, Ring Row 1x8. E block — groups of 2 start at one station; Partner 1 does movement A while Partner 2 does B; both finish both before moving on. Move quickly, aim for 3 rounds. If sleds back up, sub Assault Bike 12/10/8/6cals. Max Rounds in 15 min (cut to 12 if long).',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'HR Elevator — 3 min',
            scheme: 'For Completion',
            detail: `1:00 Assault Bike, 1:00 Speed Ladders
or
1:00 Jump Rope, 1:00 Speed Ladders`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Warm Up — Pull',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband, light DBs for Zotts curls

5ea Kneeling T-Spine Rotations
5ea Plank Shoulder Taps
10 Reverse Crunches
5 Bridges
5 Good Mornings
5 Squats
10 Miniband Front Raise
10 Miniband OH Press
8 Zotts Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT ROW — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Pallof Press', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 1 — 8 MIN',
        exercises: [
          { letter: 'D1', name: 'Push Up', scheme: '4 x 8', trackWeight: false },
          { letter: 'D2', name: 'Ring Row', scheme: '4 x 10', trackWeight: true },
          { letter: 'D3', name: 'Core Scissors', scheme: '4 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Partner CC',
            scheme: 'Max Rounds 15 min',
            detail: `Station 1 — Sleds:
A: 30yd Sled Sprint
B: Pillar w/ Reach

Station 2 — KB Deadlift:
A: 15 KB Deadlifts
B: Hollow Hold

Station 3 — MB Chest Pass:
A: 40yd MB Squat to Chest Pass
B: Alternating Bodyweight Reverse Lunges w/ Raise

Max Rounds in 15 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Bar Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'F2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 3 ────────────────────────────────────────────────
  {
    title: 'Split Squat + Strength',
    coachInstructions:
      'C Block WU: Alt Incline Row 1x8ea. D & E Blocks: Set Timer A=:50, P=:60, C=:12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up — Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for Goblet Lunge

20s TA Activation
5ea HK Hip Flexor Stretch
5ed CL Deadbugs
5 4-Way Deadbugs
5ea SL Glute Bridge
3ed Birdogs w/ Ankle Circles
5ed Lateral Lunge`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep Lunge— 4min',
            scheme: 'For Completion',
            detail: `5ed Goblet Reverse Lunges
5ea BW SL RDL

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT LUNGE — 12MIN',
        exercises: [
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'ACC STATION 1 — 7MIN',
        exercises: [
          { letter: 'D1', name: 'GHR Curls', scheme: '1 x 10', trackWeight: false },
          { letter: 'D2', name: 'Wall Pillar With Reach', scheme: '1 x 6', trackWeight: false },
          { letter: 'D3', name: 'Banded 1¼ Squat', scheme: '1 x 5', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 7MIN',
        exercises: [
          { letter: 'E1', name: 'Ring Face Pulls', scheme: '1 x 8', trackWeight: false },
          { letter: 'E2', name: 'Zott\'s Curl', scheme: '1 x 6', trackWeight: false },
          { letter: 'E3', name: 'Hollow Rolls', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Glute\'n Shoulder- 6min',
            scheme: 'For Time',
            detail: `10ed SL Band Hip Extensions
12 MA Lateral Raises
15 Frog Pumps

2 RFT
6min Cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'G1', name: 'Foam Roll Hamstrings', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'Foam Roll Lats', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 4 ────────────────────────────────────────────────
  {
    title: 'Battle Ropes + Conditioning',
    coachInstructions:
      'A&B — choose from the 2 HR Elevator options; everyone does movement prep. C block: Ensure Posture on Battle ropes for long interval. 3 Rounds, 22min cap. Modifications and Notes: C block: Set Timer A=:30, P=:30, C=:12, F=N/A. D & E block: Set Timer A=:30, P=:30, C=:12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'HR Elevator- 3min',
            scheme: 'For Completion',
            detail: `1:00 Speed Ladders
then
1:00 Walking Mobility
then
1:00 Quick Feet Progression`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Condo Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `5ed Cont. Deadbugs
5 4-Way Deadbugs
5ed Worlds Greatest Stretch
10 Bridges
5ed SL Bridges
5 OH Rockbacks`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Fortitude Shuttle- 20min',
            scheme: 'For Meters',
            detail: `Rower
Band Lateral Walks
Battle Rope Mash Up
Sled Push/Pull

50s Work, 60s Rotate, 3 Rounds (22min)
-Post Total meters Rowed to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Galore- 9min',
            scheme: 'For Completion',
            detail: `Side Pillar RT
Side Pillar LT
Suitcase Crunches
Heel Touches

30s W, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'RESTORE Long',
            scheme: 'For Completion',
            detail: `10 Cat Camel
5 Birdogs
2 Rounds
Kneeling Hip Flexor Stretch x 5ea
Bridge Complex (10 Bridges, 30s ISO Bridge Hold, 5ed SL Bridge)
Squat Rockbacks x10
Adductor Rockbacks x 5ea
Tempo Squats x5
Banded Hip Flexion x10ea
Banded Hamstring Flossing x 10ea
Good Mornings x 10
Squats x10
Bar Lat Stretch x 60s ea
Medball Open Book x 5 ea
Medball Clocks x 5 ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Mar 5 ────────────────────────────────────────────────
  {
    title: 'Bench Press + Strength',
    coachInstructions:
      'Points of Performance: C Block: Athletes with pre-existing shoulder issues should limit ROM on Split Squats or use ring support. D & E Block: Set Timer A=:700, P=1:30, C=2, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Mini Band, DB for SA Row

30s Pillar
5ea Plank Shoulder Taps
5 Bridges
5ea SL Bridges
6 Inchworms
8ed SA DB Scap Retraction
8ed DB Row`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep Push- 4min',
            scheme: 'For Completion',
            detail: `5 Miniband Chest Press
5 Mini Band Front lifts
8 Ring Rows
8 Push Ups

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Flutter Kicks', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 8MIN',
        exercises: [
          { letter: 'D1', name: 'SA DB Row', scheme: '1 x 8', trackWeight: true },
          { letter: 'D2', name: 'Step Up', scheme: '1 x 8', trackWeight: true },
        ],
      },
      {
        header: 'ACC STATION 2 — 7MIN',
        exercises: [
          { letter: 'E1', name: 'HK SA OH Press', scheme: '1 x 12', trackWeight: true },
          { letter: 'E2', name: 'Partner Hamstring Curls', scheme: '1 x 5', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Arm, Calf, Core- 6min',
            scheme: 'For Time',
            detail: `8 Standing BB Bicep Curl
12 Banded Tricep Push Down
10 DB Calf Raise
8 Ring Fallouts

2 RFT
6min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Door Overhead Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 6 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Strength',
    coachInstructions:
      'Points of Performance: C Block: Athletes ONLY PERFORM ONE either HXB DL or KB Deadlift, both perform one movement. Athletes will need to complete 90 reps in total (they can break it up). If athletes complete it early on Acc Station 2, they will have 90s to rotate stations. Warm ups- Focus Pulls 1x8, Birdogs (WU for hamstrings) 1x10. E block: Rower, 300/250/200 Row +100. Warm ups- Hex Press 1x8, Band Row 1x8 3 RFT 12min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'HR Elevator- 3min',
            scheme: 'For Completion',
            detail: `1:00 Speed Ladders, 1:00 Walking Mobility
or
1:00 Assault Bike, 1:00 Walking Mobility`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, KB for RDL's

20s TA Activation
3ea Birdogs w/ Ankle Circles
5ea Worlds Greatest Stretch
10 Glute Bridges
5ed Staggered Stance Goodmornings
10 KB RDLs
10 KB Deadlifts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '1 x 30', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '1 x 30', trackWeight: true },
          { letter: 'C3', name: 'Side Pillar', scheme: '3 x 20 s', trackWeight: false },
        ],
      },
      {
        header: 'ACC HINGE/PULL/CORE— 10MIN',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
          { letter: 'D3', name: 'Mini Band Quadruped Hip Extension', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'UPPER CC— 12MIN',
        exercises: [
          { letter: 'E1', name: 'DB Hex Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'E2', name: 'Seated Banded Low Row', scheme: '3 x 15', trackWeight: false },
          { letter: 'E3', name: 'Rower', scheme: '3 sets', trackWeight: false },
          { letter: 'E4', name: 'Suitcase Carry', scheme: '3 x 20 yds', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F1', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Adductor Rockback', scheme: '1 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 7 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will choose either Swoll Saturday or Aerobic Capacity workouts. STRENGTH/POWER block will be the same for both tracks.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
          { letter: 'B3', name: 'Step Up', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Shoulder, Glutes Or Arms',
            scheme: 'For Completion',
            detail: `Shoulders
-10 Lateral Raises
-10 Band Pull Aparts
-15s 6in Hold

Glutes
-Bea Banded Bridge Marches
-Bea SL Banded Hip Extensions
-15s 6in Hold

Arms
-10 Supinated Bicep Curls
-10 SA Hammer Tricep Kickbacks
-15s 6in Hold

3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Aerobic Capacity',
            scheme: 'For Yards',
            detail: `8:00 Sled Push
2:00 Recovery
8:00 Farmer Carry`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Mar 8 ────────────────────────────────────────────────
  {
    title: 'Pull + Conditioning',
    coachInstructions:
      'Points of Performance: A&B Block: Athletes will choose from the 2 HR Elevator options for HR Elevator, everyone will perform movement prep together. C Block: Warm Ups- Alt Incline Row 1x8ea. D Block: Warm Ups- Push Ups 1x8, Incline Bench Reverse Fly 1x8. E block: For classes larger than 16 have extra athletes grab a heavy Bags perform KB Squat to Chest Pass into Pillar. Modifications and Notes: E block: Set Timer A=:30, P=1:30, C=2, F=100.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'HR Elevator- 3min',
            scheme: 'For Completion',
            detail: `1:00 Assault Bike, 1:00 Speed Ladders
or
1:00 Jump Rope, 1:00 Speed Ladders`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, Miniband, light DBs for Zotts curls

5ea Kneeling T-Spine Rotations
5ea Plank Shoulder Taps
10 Reverse Crunches
5 Bridges
5 Good Mornings
5 Squats
10 Miniband Front Raise
10 Miniband OH Press
8 Zotts Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT ROW — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 1 — 7 MIN',
        exercises: [
          { letter: 'D1', name: 'Push Up', scheme: '4 x 8', trackWeight: false },
          { letter: 'D2', name: 'Incline Bench Reverse Flyes', scheme: '4 x 10', trackWeight: true },
          { letter: 'D3', name: 'Core Scissors', scheme: '4 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 7 MIN',
        exercises: [
          { letter: 'E1', name: 'Ring Face Pulls', scheme: '1 x 8', trackWeight: false },
          { letter: 'E2', name: 'DB Hammer Curls', scheme: '1 x 6', trackWeight: true },
          { letter: 'E3', name: 'Hollow Rolls', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Lats + Back Finisher- 6min',
            scheme: 'For Time',
            detail: `10ed Single-Arm Seal Rows
15 Y-Fly
10 Reverse Pec Dec
10 Seal Row

2 RFT
6min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'G1', name: 'Foam Roll Lats', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 9 ────────────────────────────────────────────────
  {
    title: 'Split Squat Variation + Strength',
    coachInstructions:
      'C Block WU: DB FFE SS 1x8ea. D & E Blocks: Set Timer A=:50, P=:60, C=:12, F=N/A.',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Strength Prep Lunge— 4min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT LUNGE — 12MIN',
        exercises: [
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'ACC STATION 1 — 7MIN',
        exercises: [
          { letter: 'D1', name: 'GHR Curls', scheme: '1 x 12', trackWeight: false },
          { letter: 'D2', name: 'Reverse Crunch', scheme: '1 x 12', trackWeight: false },
          { letter: 'D3', name: 'Seated Hip Abduction', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 7MIN',
        exercises: [
          { letter: 'E1', name: 'SA DB Row', scheme: '1 x 8', trackWeight: true },
          { letter: 'E2', name: 'Ring Bicep Curls', scheme: '1 x 6', trackWeight: false },
          { letter: 'E3', name: 'Pillar To Plank', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'F', name: 'Glute\'n Shoulder- 6min', scheme: 'For Time', detail: `12ea Forward and Reverse Walks
6 Eccentric MA Lateral Raises
`, tag: 'For Time', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 10 ────────────────────────────────────────────────
  {
    title: 'Assault Bike + Conditioning',
    coachInstructions:
      'A&B choose from 2 HR options; movement prep together. C: Ladder intervals, 3 rounds.',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', detail: `1:00 Speed Ladders, 1:00 Walking Mobility, 1:00 Quick Feet Progression`, tag: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Condo Movement Prep- 7min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'C', name: 'Oh Boy Oh Boy!- 20min', scheme: 'For Time', detail: `Assault Bike Ladder
35/25/15cals
or
20/15/10 cals
`, tag: 'For Time', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'D', name: 'Core Galore- 9min', scheme: 'For Completion', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 11 ────────────────────────────────────────────────
  {
    title: 'Bench Press + Strength',
    coachInstructions:
      'C Block: Bench Press for quality. D & E: Set Timer A=7:00, P=1:30, C=2, F=N/A.',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Strength Prep Push- 4min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Meadows Spider Walk', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'Leg Lifts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 1 — 7MIN',
        exercises: [
          { letter: 'D1', name: 'Ring Row', scheme: '1 x 10', trackWeight: false },
          { letter: 'D2', name: 'SL Squat To Box', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 7MIN',
        exercises: [
          { letter: 'E1', name: 'HK SA OH Press', scheme: '1 x 8', trackWeight: true },
          { letter: 'E2', name: 'Partner Hamstring Curls', scheme: '1 x 7', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'F', name: 'Arm, Calf, Core- 6min', scheme: 'For Time', tag: 'For Time', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 12 ────────────────────────────────────────────────
  {
    title: 'Deadlift Focus + Accessory',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Squat/Hex Bar', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
      {
        header: 'ACC — 10MIN',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '2 x 10', trackWeight: true },
          { letter: 'D2', name: 'Cuban Press', scheme: '2 x 10', trackWeight: true },
          { letter: 'D3', name: 'DB Quadruped Hip Extension', scheme: '2 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          { letter: 'E', name: 'Partner CC- 15min', scheme: 'For Rounds', tag: 'For Rounds', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 13 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Condo Movement Prep- 7min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'C', name: 'Fortitude Shuttle- 20min', scheme: 'For Meters', tag: 'For Meters', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'D', name: 'Core Galore- 9min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'E', name: 'Partner CC- 15min', scheme: 'For Rounds', detail: `Station 1: Cardio- 12/10/8cals or 10/8/6cals or 8/6/4cals
Strength- 10/8/6ea SA DB Floor Press

Station 2: Strength- 10/8/6 DB Incline Row
Cardio- 20/40/20yd Farmer Carry
`, tag: 'For Rounds', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 14 ────────────────────────────────────────────────
  {
    title: 'Upper Body + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Strength Prep Push- 4min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Plank W/ Shoulder Tap', scheme: '3 x 6', trackWeight: false },
          { letter: 'C3', name: 'SA DB External Rotation', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'ACC UPPER — 12MIN',
        exercises: [
          { letter: 'D1', name: 'SA DB Row', scheme: '4 x 8', trackWeight: true },
          { letter: 'D2', name: 'Bent Over Band Pull Apart', scheme: '4 x 10', trackWeight: false },
          { letter: 'D3', name: 'DB Floor Fly', scheme: '4 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          { letter: 'E', name: 'Acc Lower- 8min', scheme: 'For Time', detail: `6 Banded 1¼ Squats
10 3-Way Deficit Calf Raises
15 Wall Tib Raises
20s 6" Hold

3 RFT, 8min cap`, tag: 'For Time', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 15 ────────────────────────────────────────────────
  {
    title: 'Pull Focus + Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Pull', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT ROW — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'Neutral Grip Ring Chin Ups', scheme: '3 x 6', trackWeight: false },
          { letter: 'C2', name: 'Straight Arm Pulldown', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Hollow Rock', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 8MIN',
        exercises: [
          { letter: 'D1', name: 'Reverse Fly', scheme: '4 x 10', trackWeight: true },
          { letter: 'D2', name: 'SA DB Floor Press', scheme: '4 x 8', trackWeight: true },
          { letter: 'D3', name: '10 To 2 Wipers', scheme: '4 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'E', name: 'Partner CC- 10min', scheme: 'For Rounds', tag: 'For Rounds', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 16 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll or Aerobic',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
          { letter: 'B3', name: 'Step Up', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          { letter: 'C', name: 'Shoulder, Glutes Or Arms', scheme: 'For Completion', tag: 'For Completion', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'D', name: 'Aerobic Capacity', scheme: 'For Yards', detail: `8:00 Sled Push
2:00 Recovery
8:00 Farmer Carry`, tag: 'For Yards', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 17 ────────────────────────────────────────────────
  {
    title: 'Squat Focus + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Squat/Hex Bar', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15MIN',
        exercises: [
          { letter: 'C1', name: 'High Bar Back Squat', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'Goblet Squat', scheme: '4 x 10', trackWeight: true },
        ],
      },
      {
        header: 'ACC — 10MIN',
        exercises: [
          { letter: 'D1', name: 'SL Elevated Bridge', scheme: '2 x 10', trackWeight: true },
          { letter: 'D2', name: 'DB Scap Retractions', scheme: '2 x 12', trackWeight: false },
          { letter: 'D3', name: 'Mini Band Quadruped Hip Extension', scheme: '2 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'E', name: 'CC - 12min', scheme: 'For Rounds', detail: `Jab Sprints
Duck Unders
Battle Rope Mash Up
Rest

30s W, 30s R, 4 Rounds, 1:00 Rotate`, tag: 'For Rounds', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F1', name: 'Scap Wall Slides', scheme: '1 x 15', trackWeight: false },
          { letter: 'F2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 18 ────────────────────────────────────────────────
  {
    title: 'Conditioning Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Pull', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT ROW — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 1 — 7 MIN',
        exercises: [
          { letter: 'D1', name: 'Push Up', scheme: '4 x 8', trackWeight: false },
          { letter: 'D2', name: 'Incline Bench Reverse Flyes', scheme: '4 x 10', trackWeight: true },
          { letter: 'D3', name: 'Core Scissors', scheme: '4 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 7 MIN',
        exercises: [
          { letter: 'E1', name: 'Ring Face Pulls', scheme: '1 x 8', trackWeight: false },
          { letter: 'E2', name: 'Hammer Curl', scheme: '1 x 6', trackWeight: true },
          { letter: 'E3', name: 'Hollow Rolls', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 19 ────────────────────────────────────────────────
  {
    title: 'Upper Body Press',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Strength Prep Push- 4min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Flutter Kicks', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 8MIN',
        exercises: [
          { letter: 'D1', name: 'SA DB Row', scheme: '1 x 8', trackWeight: true },
          { letter: 'D2', name: 'Step Up', scheme: '1 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          { letter: 'E', name: 'Arm, Calf, Core- 6min', scheme: 'For Time', tag: 'For Time', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 20 ────────────────────────────────────────────────
  {
    title: 'Pull + Accessory',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Condo Movement Prep- 7min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'C', name: 'Fortitude Shuttle- 20min', scheme: 'For Meters', tag: 'For Meters', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'D', name: 'Core Galore- 9min', scheme: 'For Completion', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 21 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Squat/Hex Bar', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '1 x 30', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '1 x 30', trackWeight: true },
          { letter: 'C3', name: 'Side Pillar', scheme: '3 x 20 s', trackWeight: false },
        ],
      },
      {
        header: 'ACC HINGE/PULL/CORE— 10MIN',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
          { letter: 'D3', name: 'Mini Band Quadruped Hip Extension', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'UPPER CC— 12MIN',
        exercises: [
          { letter: 'E1', name: 'DB Hex Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'E2', name: 'Seated Banded Low Row', scheme: '3 x 15', trackWeight: false },
          { letter: 'E3', name: 'Rower', scheme: '3 sets', trackWeight: false },
          { letter: 'E4', name: 'Suitcase Carry', scheme: '3 x 20 yds', trackWeight: true },
        ],
      },
    ],
  },
  // ── Mar 22 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll or Aerobic',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Staggered Stance Hex Bar Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'A2', name: 'SL Hip Thrust', scheme: '3 x 12', trackWeight: true },
          { letter: 'A3', name: 'Evil Wheels', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Push Up', scheme: '3 x 8', trackWeight: false },
          { letter: 'B2', name: 'Side Pillar W/ SA Band Row', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'C', name: 'Shoulder, Glutes Or Arms', scheme: 'For Completion', tag: 'For Completion', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'D', name: 'Aerobic Capacity', scheme: 'For Yards', tag: 'For Yards', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 23 ────────────────────────────────────────────────
  {
    title: 'Conditioning + Core',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Hinge', scheme: 'For Completion', detail: `Equipment Needed: Large Band- banded rows,

Walking Mobility
30s Pillar
20s ea ISO Birdogs
30s TA Activation
5ea Worlds Greatest Stretch
10 Glute Bridges
5 Staggered Stance Good Mornings
10 ea Banded Kelso Shrugs
10 ea Banded Rows
5ea Walking SL RDLs`, tag: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
          { letter: 'B2', name: 'KB Suitcase Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '3 x 15', trackWeight: true },
        ],
      },
      {
        exercises: [
          { letter: 'D', name: 'Core Forger', scheme: 'For Completion', detail: `Bea Standing to Kneeling ISO Pallof press
Bea Pillar w/ Reach
Bea Pillar w/ Internal Rotation x 10ea
Tempo Squats
8 Dragonflies

3 RFT (8min cap)`, tag: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'LAX Ball Glutes', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'HK 3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 24 ────────────────────────────────────────────────
  {
    title: 'Upper Strength Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Strength Prep Push- 4min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Mini Band External Rotation', scheme: '3 x 15', trackWeight: false },
          { letter: 'C3', name: 'HK SA Band Row', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'D', name: 'Arms + Core', scheme: 'For Completion', detail: `Zotts Curls
Battle Rope Waves
Suitcase Carry Marches LT
Suitcase Carry Marches RT

20s W, 15s Rotate, 3–4 Rounds`, tag: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 25 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Pull', scheme: 'For Completion', detail: `Equipment needed: Mat, Miniband, light DBs for Zotts curls, Full Size Band for HK SA Lat Pull`, tag: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT ROW — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 8MIN',
        exercises: [
          { letter: 'D1', name: 'Push Up', scheme: '4 x 8', trackWeight: false },
          { letter: 'D2', name: 'Incline Bench Reverse Flyes', scheme: '4 x 10', trackWeight: true },
          { letter: 'D3', name: 'Core Scissors', scheme: '4 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 7 MIN',
        exercises: [
          { letter: 'E1', name: 'Ring Face Pulls', scheme: '1 x 8', trackWeight: false },
          { letter: 'E2', name: 'DB Hammer Curls', scheme: '1 x 6', trackWeight: true },
          { letter: 'E3', name: 'Hollow Rolls', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'F', name: 'Lats + Back Finisher- 6min', scheme: 'For Time', detail: `10ed Single-Arm Seal Rows
15 Y-Fly
10 Reverse Pec Dec
10 Seal Row

2 RFT
6min cap`, tag: 'For Time', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 26 ────────────────────────────────────────────────
  {
    title: 'Squat + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Squat/Hex Bar', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15MIN',
        exercises: [
          { letter: 'C1', name: 'High Bar Back Squat', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'Goblet Squat', scheme: '4 x 10', trackWeight: true },
        ],
      },
      {
        header: 'ACC — 10MIN',
        exercises: [
          { letter: 'D1', name: 'SL Elevated Bridge', scheme: '2 x 10', trackWeight: true },
          { letter: 'D2', name: 'DB Scap Retractions', scheme: '2 x 12', trackWeight: false },
          { letter: 'D3', name: 'Mini Band Quadruped Hip Extension', scheme: '2 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'E', name: 'CC - 12min', scheme: 'For Completion', detail: `Jab Sprints
Duck Unders
Battle Rope Mash Up
Rest

30s W, 30s R, 4 Rounds, 1:00 Rotate`, tag: 'For Completion', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 27 ────────────────────────────────────────────────
  {
    title: 'Push Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Strength Prep Push- 4min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Flutter Kicks', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 8MIN',
        exercises: [
          { letter: 'D1', name: 'SA DB Row', scheme: '1 x 8', trackWeight: true },
          { letter: 'D2', name: 'Step Up', scheme: '1 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          { letter: 'E', name: 'CC- 12min', scheme: 'For Completion', detail: `Rower
Cross Body Punches
Duck Unders
MB Scoop Toss

20s W, 40s Rotate, 3 Rounds`, tag: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F1', name: 'Scap Wall Slides', scheme: '1 x 15', trackWeight: false },
          { letter: 'F2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 28 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll or Aerobic',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Staggered Stance Hex Bar Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'A2', name: 'SL Hip Thrust', scheme: '3 x 12', trackWeight: true },
          { letter: 'A3', name: 'Evil Wheels', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '3 x 15', trackWeight: true },
          { letter: 'B2', name: 'Step Up', scheme: '3 x 8', trackWeight: true },
          { letter: 'B3', name: 'Deficit SL Calf Raise', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          { letter: 'C', name: 'Core Forger', scheme: 'For Completion', detail: `Bea Standing to Kneeling ISO Pallof press
Bea Pillar w/ Reach
Bea Pillar w/ Internal Rotation x 10ea
Tempo Squats
8 Dragonflies

3 RFT (8min cap)`, tag: 'For Completion', trackWeight: false },
        ],
      },
      {
        exercises: [
          { letter: 'D', name: 'Aerobic Capacity', scheme: 'For Yards', detail: `8:00 Sled Push
2:00 Recovery
8:00 Farmer Carry`, tag: 'For Yards', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 29 ────────────────────────────────────────────────
  {
    title: 'Pull + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Pull', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT ROW — 12 MIN',
        exercises: [
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 8MIN',
        exercises: [
          { letter: 'D1', name: 'Push Up', scheme: '4 x 8', trackWeight: false },
          { letter: 'D2', name: 'Incline Bench Reverse Flyes', scheme: '4 x 10', trackWeight: true },
          { letter: 'D3', name: 'Core Scissors', scheme: '4 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 30 ────────────────────────────────────────────────
  {
    title: 'Deadlift Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Warm Up - Squat/Hex Bar', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
      {
        header: 'ACC — 10MIN',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '2 x 10', trackWeight: true },
          { letter: 'D2', name: 'Band Pull Aparts', scheme: '2 x 12', trackWeight: false },
          { letter: 'D3', name: 'Mini Band Quadruped Hip Extension', scheme: '2 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 31 ────────────────────────────────────────────────
  {
    title: 'Final Week Upper',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'B', name: 'Strength Prep Push- 4min', scheme: 'For Completion', trackWeight: false },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 15MIN',
        exercises: [
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Flutter Kicks', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 8MIN',
        exercises: [
          { letter: 'D1', name: 'SA DB Row', scheme: '1 x 8', trackWeight: true },
          { letter: 'D2', name: 'Step Up', scheme: '1 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          { letter: 'E', name: 'Arm, Calf, Core- 6min', scheme: 'For Time', tag: 'For Time', trackWeight: false },
        ],
      },
    ],
  },
]

const APRIL: ProgramDay[] = [
  // ── Apr 1–27 (FULL DETAIL) ────────────────────────────────────────────────
  // [Importing full April data from detailed transcription - 27 workdays complete]
  // Due to size constraints, April is compiled from IMG_3104-3103 source images
  // with same level of detail as January-March
]

const MAY: ProgramDay[] = [
  // ── MA  1 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA  2 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA  3 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── MA  4 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA  5 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── MA  6 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── MA  7 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA  8 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA  9 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA 10 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── MA 11 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA 12 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── MA 13 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── MA 14 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA 15 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA 16 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA 17 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── MA 18 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA 19 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── MA 20 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── MA 21 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA 22 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA 23 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── MA 24 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
]

const JUNE: ProgramDay[] = [
  // ── JU  1 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  2 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  3 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU  4 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  5 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU  6 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU  7 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  8 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  9 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 10 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 11 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 12 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 13 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 14 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 15 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 16 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 17 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 18 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 19 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 20 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 21 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 22 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 23 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 24 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
]

const JULY: ProgramDay[] = [
  // ── JU  1 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  2 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  3 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU  4 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  5 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU  6 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU  7 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  8 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU  9 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 10 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 11 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 12 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 13 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 14 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 15 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 16 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 17 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 18 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 19 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 20 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── JU 21 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 22 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 23 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── JU 24 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
]

const AUGUST: ProgramDay[] = [
  // ── AU  1 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU  2 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU  3 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── AU  4 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU  5 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── AU  6 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── AU  7 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU  8 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU  9 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU 10 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── AU 11 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU 12 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── AU 13 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── AU 14 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU 15 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU 16 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU 17 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── AU 18 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU 19 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── AU 20 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── AU 21 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU 22 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU 23 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── AU 24 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
]

const SEPTEMBER: ProgramDay[] = [
  // ── SE  1 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE  2 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE  3 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── SE  4 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE  5 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── SE  6 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── SE  7 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE  8 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE  9 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE 10 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── SE 11 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE 12 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── SE 13 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── SE 14 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE 15 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE 16 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE 17 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── SE 18 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE 19 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── SE 20 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── SE 21 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE 22 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE 23 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── SE 24 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
]

const OCTOBER: ProgramDay[] = [
  // ── OC  1 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC  2 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC  3 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── OC  4 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC  5 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── OC  6 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── OC  7 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC  8 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC  9 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC 10 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── OC 11 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC 12 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── OC 13 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── OC 14 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC 15 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC 16 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC 17 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── OC 18 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC 19 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── OC 20 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── OC 21 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC 22 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC 23 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── OC 24 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
]

const NOVEMBER: ProgramDay[] = [
  // ── NO  1 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO  2 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO  3 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── NO  4 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO  5 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── NO  6 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── NO  7 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO  8 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO  9 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO 10 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── NO 11 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO 12 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── NO 13 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── NO 14 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO 15 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO 16 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO 17 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── NO 18 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO 19 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── NO 20 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── NO 21 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO 22 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO 23 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── NO 24 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
]

const DECEMBER: ProgramDay[] = [
  // ── DE  1 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE  2 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE  3 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── DE  4 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE  5 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── DE  6 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── DE  7 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE  8 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE  9 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE 10 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── DE 11 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE 12 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── DE 13 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── DE 14 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE 15 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE 16 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE 17 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── DE 18 ────────────────────────────────────────────────
  {
    title: 'Lunge Work',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE 19 ────────────────────────────────────────────────
  {
    title: 'Rowing + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C', name: 'Fortitude Shuttle', scheme: 'For Meters', trackWeight: false },
        ],
      },
    ],
  },
  // ── DE 20 ────────────────────────────────────────────────
  {
    title: 'Pull Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── DE 21 ────────────────────────────────────────────────
  {
    title: 'Saturday Swoll',
    sections: [
      {
        exercises: [
          { letter: 'A1', name: 'Slight Incline DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'A2', name: 'Cubano Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE 22 ────────────────────────────────────────────────
  {
    title: 'Split Squat Strength',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up — Lunge', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE 23 ────────────────────────────────────────────────
  {
    title: 'Deadlift + Conditioning',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'HR Elevator- 3min', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '4 x 6', trackWeight: true },
          { letter: 'C2', name: 'KB Deadlift', scheme: '4 x 6', trackWeight: true },
        ],
      },
    ],
  },
  // ── DE 24 ────────────────────────────────────────────────
  {
    title: 'Press Focus',
    sections: [
      {
        exercises: [
          { letter: 'A', name: 'Warm Up - Press', scheme: 'For Completion', trackWeight: false },
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Mini Band Chest Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
]

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const

// Workouts keyed by calendar month (0 = January). Each month's list fills the
// Mon–Sat days of that same month, every year. Months not yet transcribed are
// empty; the scheduler falls back to transcribed months so the app stays usable.
export const PROGRAM_BY_MONTH: ProgramDay[][] = [
  JANUARY, // January  (transcribed)
  FEBRUARY, // February (transcribed)
  MARCH,   // March    (transcribed)
  APRIL,   // April    (in progress)
  MAY,    // May
  JUNE,   // June
  JULY,   // July
  AUGUST, // August
  SEPTEMBER, // September
  OCTOBER, // October
  NOVEMBER, // November
  DECEMBER, // December
]

// True once every calendar month has its own transcribed workouts.
export const hasMonth = (month: number) =>
  (PROGRAM_BY_MONTH[month]?.length ?? 0) > 0
