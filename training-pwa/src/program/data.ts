import type { ProgramDay, ProgramSection } from './types'

// ════════════════════════════════════════════════════════════════
// TRANSCRIPTION PROGRESS (source: ~/Downloads/kenneyworkman.zip,
//   extracted to /tmp/kw_extract/kenneyworkman/ — re-unzip if cleared)
//
//   ✅ COMPLETE (real transcription from photos): January (26) · February (24) · March (30) · April (27)
//   ⏳ TODO (need real transcription): May · June · July · August · September · October · November · December
//   RESUME AT: May 1 — next source image ≈ IMG_3200.PNG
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
  // ── Jan 1 (Thu) ──────────────────────────────────────────
  // (Verified from IMG_2906 — only B/C/D blocks visible; A warmup cut off in source photo)
  {
    title: 'New Year, New You',
    sections: [
      {
        exercises: [
          {
            letter: 'B',
            name: 'Conditioning Circuit',
            scheme: 'For Completion',
            detail: `Rower
Band Lateral Walks
Battle Rope Mash Up
Sled Push/Pull

60s Work, 45s Rotate, 3 Rounds (~21min)
-Post Total meters Rowed to Leaderboard`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'New You, Now Move',
            scheme: 'Max Rounds 8 min',
            detail: `15 Goblet Squats
12 Ring Rows
10 Push Ups
8ea Split Squats

MAX Rounds in 8min
-post Rounds completed to Leaderboard`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'D', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jan 2 (Fri) ──────────────────────────────────────────
  // (Verified from IMG_2907-2908 — Upper Pull + Total Body)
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

  // ── Jan 3 (Sat) ────────────────────────────────────────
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

  // ── Jan 5 (Mon) ────────────────────────────────────────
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

  // ── Jan 6 (Tue) ────────────────────────────────────────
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

  // ── Jan 7 (Wed) ────────────────────────────────────────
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

  // ── Jan 8 (Thu) ────────────────────────────────────────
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

  // ── Jan 9 (Fri) ────────────────────────────────────────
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

  // ── Jan 10 (Sat) ────────────────────────────────────────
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

  // ── Jan 12 (Mon) ────────────────────────────────────────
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

  // ── Jan 13 (Tue) ────────────────────────────────────────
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

  // ── Jan 14 (Wed) ────────────────────────────────────────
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

  // ── Jan 15 (Thu) ────────────────────────────────────────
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

  // ── Jan 16 (Fri) ────────────────────────────────────────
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

  // ── Jan 17 (Sat) ────────────────────────────────────────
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

  // ── Jan 19 (Mon) ────────────────────────────────────────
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

  // ── Jan 20 (Tue) ────────────────────────────────────────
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

  // ── Jan 21 (Wed) ────────────────────────────────────────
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

  // ── Jan 22 (Thu) ────────────────────────────────────────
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

  // ── Jan 23 (Fri) ────────────────────────────────────────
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

  // ── Jan 24 (Sat) ────────────────────────────────────────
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

  // ── Jan 26 (Mon) ────────────────────────────────────────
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

  // ── Jan 27 (Tue) ────────────────────────────────────────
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

  // ── Jan 28 (Wed) ────────────────────────────────────────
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

  // ── Jan 29 (Thu) ────────────────────────────────────────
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
  // ── Mar 2 (Mon) ────────────────────────────────────────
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
  // ── Mar 3 (Tue) ────────────────────────────────────────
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
  // ── Mar 4 (Wed) ────────────────────────────────────────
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
  // ── Mar 5 (Thu) ────────────────────────────────────────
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
  // ── Mar 6 (Fri) ────────────────────────────────────────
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
  // ── Mar 7 (Sat) ────────────────────────────────────────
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
  // ── Mar 9 (Mon) ──────────────────────────────────────── (Verified: IMG_3040-3042)
  {
    title: 'Pull + CC',
    coachInstructions:
      'A&B Block: Athletes will choose from the 2 options for HR Elevator, everyone will perform movement prep together. C Block: Warm Ups- Alt Incline Row 1x8ea. D Block: Warm Ups- Push Ups 1x8, Incline Bench Reverse Fly 1x8. E block: For classes larger than 16 have extra athletes grab a heavy Bag perform KB Squat to Chest Pass into Pillar. Mods: E block: Set Timer A=:30, P=1:30, C=2, F=1:00.',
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
            detail: `Equipment Needed: Mat, Miniband, Light DBs for Zotts curls

5ea Kneeling T-Spine Rotations
5ea Plank Shoulder Taps
10 Reverse Crunches
5 Bridges
5 Good Mornings
5 Squats
10 Miniband Front Raise
10 Miniband OH Press
8ea DB Scap Retractions
8ea SA DB Row
8 Zotts Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT ROW — 12MIN',
        exercises: [
          { letter: 'C1', name: 'DB Alternating Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK Pallof Press', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 8MIN',
        exercises: [
          { letter: 'D1', name: 'Push Up', scheme: '4 x 10', trackWeight: false },
          { letter: 'D2', name: 'Incline Bench Reverse Flyes', scheme: '4 x 10', trackWeight: true },
          { letter: 'D3', name: 'Foam Roller Figure 8s', scheme: '4 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'CC- 12min',
            scheme: 'For Completion',
            detail: `Jab Sprints
Duck Unders
Battle Rope Mash Up
Rest

30s W, 30s R, 4 Rounds, 1:00 Rotate`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Scap Wall Slides', scheme: '1 x 20', trackWeight: false },
          { letter: 'F2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 10 (Tue) ──────────────────────────────────────── (Verified: IMG_3043-3046)
  {
    title: 'DB FFE Split Squat + Glute\'n Shoulder',
    coachInstructions:
      'C Block: Warm Ups- DB FFE SS 1x8ea. D & E Block: Split the class into 2 groups, one group will start on "Acc Station 1" the other will start on "Acc Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations. Warm Ups- GHR Curls 1x5, SA DB Row 1x5ea. F Block: 2-3 RFT time dependent.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for Goblet Lunge

20s TA Activation
5ea HK Hip Flexor Stretch
5ea CL Deadbugs
5 4-Way Deadbugs
5ea SL Glute Bridge
3ea Birddogs w/ Ankle Circles
5ea Lateral Lunge`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep Lunge- 4min',
            scheme: 'For Completion',
            detail: `5ea Goblet Reverse Lunges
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
          {
            letter: 'F',
            name: 'Glute\'n Shoulder- 6min',
            scheme: 'For Time',
            detail: `12ea Banded Forward and Reverse Walks
6 Eccentric MA Lateral Raises
10 Standing Band Reverse Fly

2 RFT`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Foam Roll T Spine', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 11 (Wed) ──────────────────────────────────────── (Verified: IMG_3047-3050)
  {
    title: 'Oh Boy Oh Boy! Ladder Conditioning',
    coachInstructions:
      'C Block: Athletes will move at their own pace while deciding their own rest times. Assault Bike: prescribe high tier for those who can hit max RPM of >90. Rower: Prescribe high tier ladder for athlete who can hold under a 2:00 pace for 2 minutes. Sled Weights: 90lbs/45lbs/25lbs/15lbs. Athletes will complete each ladder 1 time through. Athletes must stay at their station until the ladder is complete, each station should take NO MORE than 5min. 20min cap. Mods: C Block: Have athletes write their time completed in chalk in the NW corner of the gym.',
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
            detail: `5ea Cont. Deadbugs
5 4-Way Deadbugs
5ea Worlds Greatest Stretch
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
            name: 'Oh Boy Oh Boy!- 20min',
            scheme: 'For Time',
            detail: `Assault Bike Ladder
35/25/15 cals
or
20/15/10 cals

Row Ladder
500/400/300 meters
or
300/200/100 meters

Sled Ladder
80/60/40yds
or
60/40/20yds

Core Ladder
40 Leg Lifts
30ea Heel Touches
20 4-Way Deadbugs
10 V-Ups or Suitcase Crunches

Athletes will complete each ladder 1 time through. Athletes must stay at their station until the ladder is complete, each station should take NO MORE than 5min.
20min cap
-Post Time complete to Leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Kneehab- 8min',
            scheme: 'For Completion',
            detail: `12 Wall Tib Raises (add weight as needed)
12ea side Banded TKE
10 Kneeling Knee Extension Progression

2-3 Rounds time permitting`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coaches Cool-Down',
            scheme: 'For Completion',
            detail: `Coaches choice cool down complex

8-10min progression`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Mar 12 (Thu) ──────────────────────────────────────── (Verified: IMG_3051-3054)
  {
    title: 'Bench Press + Arms & Core',
    coachInstructions:
      'C Block: Athletes with pre-existing shoulder issues can perform BB Floor Press or Hex Press. 60s Rest between rounds. Athletes will spot one another, then perform the band work and core together. Warm Ups- Bench Press 1x10. D&E Block: Split the class into 2 groups, one group will start on "Acc Station 1" the other will start on "Acc Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations. Warm Ups- Ring Row 1x8, Bridges (WU for hamstrings) 1x10. Mods: D & E Block: For athletes that struggle with overhead mobility, prescribe LM OH Press. Set Timer: A-7:00, P-1:30, C-2, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Mini Band, DB for SA Row

30s Pillar
5ea Worlds Greatest Stretch
10 Bridges
5ea SL Bridge
20s ea Side Pillar
5ea Plank Shoulder Taps
8ea SA DB Scap Retraction
8ea SA DB Row`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep Push- 4min',
            scheme: 'For Completion',
            detail: `5 Miniband Chest Press
5 Mini Band Front Lifts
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
          {
            letter: 'F',
            name: 'Arms & Core- 6min',
            scheme: 'For Time',
            detail: `10 Standing BB Bicep Curl
12ea SA Hammer Kickbacks
8 GHR Rollouts

2 RFT 6min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 13 (Fri) ──────────────────────────────────────── (Verified: IMG_3055-3059)
  {
    title: 'Hex Bar Deadlift + Ladder Party',
    coachInstructions:
      'C Block: Athletes ONLY PERFORM ONE either HXB DL or KB Deadlift. Have athletes use a weight they could complete 10 reps with, as we are doing 4 sets so the higher volume will build up. Have athletes rest 60s between rounds. Warm Ups- Hex Bar DL 1x10. Cap athletes at 15min for this block. D Block: Warm Ups- SL HT 1x6ea. F Block: Sled Weights: 90/45/25/0lbs. E Block: Keep weight light and keep athletes moving quick on this one. Partner 1 will complete the entire Cardio Ladder while partner 2 completes the entire strength ladder. Then both partners will head to Station 2, Partner 1 will then complete the strength Ladder while Partner 2 completes the cardio ladder. Groups will then go back and complete the ladders they have not yet done. Rest as needed. 15min cap. Mods: If workout runs short, bump D Block to 3 Rounds. E Block: Athletes should try to keep the same weight for their entire strength ladders. For Teams of 3: 2 Partners will be doing the same ladder at the same time.',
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
            detail: `Equipment needed: Mat, Miniband, KB for RDL's Deadlifts

20s TA Activation
3ea Birddogs w/ Ankle Circles
5ea Worlds Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5ea Staggered Stance Goodmornings
10 KB RDL
10 KB Deadlifts`,
            tag: 'For Completion',
            trackWeight: false,
          },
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
        header: 'ACC HINGE/PULL/CORE — 10MIN',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '2 x 10', trackWeight: true },
          { letter: 'D2', name: 'Cuban Press', scheme: '2 x 10', trackWeight: true },
          { letter: 'D3', name: 'DB Quadruped Hip Extension', scheme: '2 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Partner CC- 15min',
            scheme: 'For Time',
            detail: `Ladder Party- Teams of 2

Station 1:
Cardio- 12/10/8cal or 10/8/6cal or 8/6/4cal Assault Bike
Strength- 10/8/6ea SA DB Floor Press

Station 2:
Strength- 10/8/6 DB Incline Row
Cardio- 20/40/20yd Farmer Carry

Partner 1 will complete the entire Cardio Ladder while partner 2 completes the entire strength ladder. Then both partners will head to Station 2, Partner 1 will then complete the strength Ladder while Partner 2 completes the cardio ladder. Groups will then go back and complete the ladders they have not yet done. Rest as needed.
For Teams of 3- 2 Partners will be doing the same ladder at the same time

15min cap
-Post time completed to Leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Adductor Rockback', scheme: '1 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 14 (Sat) ──────────────────────────────────────── (Verified: IMG_3060-3061)
  {
    title: 'Swoll Saturday or Aerobic',
    coachInstructions: 'Athletes will choose either Swoll Saturday or Aerobic Capacity.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'A2', name: 'GHR Curls', scheme: '3 x 12', trackWeight: false },
          { letter: 'A3', name: 'Monster Holds', scheme: '3 x 20 s', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Hex Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Vertical Pallof Press', scheme: '3 x 10', trackWeight: false },
          { letter: 'B3', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Shoulders',
            scheme: 'For Completion',
            detail: `10 SA Band Internal Rotations
10 SA Band External Rotations
12 Db Seated Lateral Raises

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
            scheme: 'For Completion',
            detail: `5:00 Assault Bike
2:00 Rotate
5:00 Farmer Carry

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Mar 16 (Mon) ──────────────────────────────────────── (Verified: IMG_3062-3065)
  {
    title: 'Squat + CC Row',
    coachInstructions:
      'C Block: Athletes ONLY PERFORM ONE either HBBS or KB Goblet Squat. Have athletes use a weight they could complete 12 reps with. Have athletes keep the weight the same from set 2 to set 3. Have athletes rest 90s between rounds. Warm Ups- HBBS 1x10. D&E Block: Split the class into 2 groups, one group will start on "Acc Station 1" the other will start on "Acc Station 2", they will have 5min to complete MAX Rounds at each station then have 60s to rotate stations. Warm Ups- GHR Curl 1x8, KB RDL 1x8. Mods: C Block: For groups of 3, add 2x10 scap wallslides as an active rest station. D&E Block: Athletes can replace SA Ring Row standard ring rows for 12 reps. Athletes with pre-existing back issues may sub KB RDL\'s for Elevated Bridges. Set Timer: A-5:00, P-1:00, C-2, F-N/A. F Block: 4 Rounds For Time, 15min cap.',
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
            detail: `Equipment needed: Mat, Miniband, KB for goblet squats

20s TA Activation
5 4-way Deadbugs
5ea Worlds Greatest Stretch
10 Glute Bridges
5ea Staggered Stance Goodmornings
10 Goblet Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15MIN',
        exercises: [
          { letter: 'C1', name: 'High Bar Back Squat', scheme: '10, 10, 12', trackWeight: true },
          { letter: 'C2', name: 'Goblet Squat', scheme: '10, 10, 12', trackWeight: true },
        ],
      },
      {
        header: 'ACC STATION 1 — 5MIN',
        exercises: [
          { letter: 'D1', name: 'SL GHR Curls', scheme: '1 x 6', trackWeight: false },
          { letter: 'D2', name: 'Banded SL Reverse Crunch', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 5MIN',
        exercises: [
          { letter: 'E1', name: 'SA Ring Row', scheme: '1 x 8', trackWeight: true },
          { letter: 'E2', name: 'KB RDL', scheme: '1 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'CC- 12min',
            scheme: 'For Time',
            detail: `10 DB Incline Row
20yds Explosive Sled Chest Press
12ea Vertical Pallof Press

4 RFT, 12min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'Adductor Rockback', scheme: '1 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 17 (Tue) ──────────────────────────────────────── (Verified: IMG_3066-3069)
  {
    title: 'Cluster DB Bench Press + Acc',
    coachInstructions:
      'C Block: Athletes with pre-existing shoulder issues can perform DB Hex Press. 60s Rest between rounds. Athletes will spot one another, then perform the band work and core together. Warm Ups- DB Bench Press 1x10. D Block: Make it Tough! Warm ups- SA DB Row 1x8. Mods: E Block: 3 RFT 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Mini Band, DB for SA Row

30s Pillar
5ea Worlds Greatest Stretch
10 Bridges
5ea SL Bridge
20s ea Side Pillar
5ea Plank Shoulder Taps
8ea SA DB Scap Retraction
8ea SA DB Row`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep Push- 4min',
            scheme: 'For Completion',
            detail: `5 Miniband Chest Press
5 Mini Band Front Lifts
8 Ring Rows
8 Push Ups

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PRESS — 12MIN',
        exercises: [
          { letter: 'C1', name: 'Cluster DB Bench Press', scheme: '3 x 5', trackWeight: true },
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
          {
            letter: 'E',
            name: 'Acc Lower- 8min',
            scheme: 'For Time',
            detail: `6 Banded 1 1/4 Squats
10 3-Way Deficit Calf Raises
15 Wall Tib Raises
20s 6" Hold

3 RFT, 8min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Kneeling Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 18 (Wed) ──────────────────────────────────────── (Verified: IMG_3070-3072)
  {
    title: 'Get After It Then — Conditioning',
    coachInstructions:
      'C Block: Use Tier List at front desk for prescribing Bike Calories and Rower Meters. 20min cap. Mods: C Block: Use Tier List at front desk for prescribing Bike Calories and Rower Meters. 2 Rounds, 20min cap. Have athletes write their time completed in chalk in the NW corner of the gym.',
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
            detail: `5ea Cont. Deadbugs
5 4-Way Deadbugs
5ea Worlds Greatest Stretch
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
            name: 'Get After It Then- 22min',
            scheme: 'For Time',
            detail: `4 Rounds For Time (22:00 Cap):

10ea Bodyweight Walking Lunges OR Step Ups
14/12/or 10cal Row
15ea Crossbody Punches
10ea MB Rotational Passes
40yd Mixed Carry (SA Front Rack + SA Suitcase)

4 RFT
-Post Time completed to Leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Hiphab',
            scheme: 'For Completion',
            detail: `10ea Banded Open/Closers
20yd Banded Forward and Reverse Walks
10 Banded Bridge w/ Pulse
8ea Adductor Plate lifts

2 Rounds 8min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Restore #4',
            scheme: 'For Completion',
            detail: `-Rocking Childs Pose w/ 3sec flow progression x3
-Standing Bottom-to-Top Spinal flow x3
-Banded or Ring I, T, Y; 5sec pulses x5 each
-30sec box supported Deadhang
-LAX Ball forearms and Tricep
-Foam Roll/LAX Ball Traps and Upper Back`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Mar 19 (Thu) ──────────────────────────────────────── (Verified: IMG_3073-3075)
  {
    title: 'Bulgarian Split Squat + Arm\'n Shoulder',
    coachInstructions:
      'C Block: Warm Ups- Bulgarian SS 1x8ea. D & E Block: Split the class into 2 groups, one group will start on "Acc Station 1" the other will start on "Acc Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations. Warm Ups- SL RDL 1x5ea, Push Ups 1x5. Mods: C Block: Athlete with preexisting knee issues should limit ROM and can perform Step ups, Split Squats or use ring support. D & E Block: Set Timer: A-7:00, P-1:30, C-2, F-N/A. F Block: Keep weight light and focus on stability. Max Rounds in 8min.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for Goblet Lunge

20s TA Activation
5ea HK Hip Flexor Stretch
5ea CL Deadbugs
5 4-Way Deadbugs
5ea SL Glute Bridge
3ea Birddogs w/ Ankle Circles
5ea Lateral Lunge`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep Lunge- 4min',
            scheme: 'For Completion',
            detail: `5ea Goblet Reverse Lunges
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
          { letter: 'C1', name: 'Bulgarian Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Pillar', scheme: '3 x 30 s', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 1 — 7MIN',
        exercises: [
          { letter: 'D1', name: 'SL RDL', scheme: '1 x 12', trackWeight: true },
          { letter: 'D2', name: 'Step Up', scheme: '1 x 10', trackWeight: true },
        ],
      },
      {
        header: 'ACC STATION 2 — 7MIN',
        exercises: [
          { letter: 'E1', name: 'Push Up', scheme: '1 x 10', trackWeight: false },
          { letter: 'E2', name: '10 To 2 Banded Russian Twists', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Arm\'n Shoulder- 8min',
            scheme: 'Max Rounds 8 min',
            detail: `12 Incline DB Curls
10 Cuban Press
10 Banded Tricep Push Downs

Max Rounds in 8min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 20 (Fri) ──────────────────────────────────────── (Verified: IMG_3076-3079)
  {
    title: 'Ring Chin Ups + Partner CC',
    coachInstructions:
      'A&B Block: Athletes will choose from the 2 options for HR Elevator, everyone will perform movement prep together. C Block: Athletes will ONLY PERFORM ONE, either NG Ring Chin Ups or Straight Arm Pulldowns, both will perform acc movement. Warm Ups- Chin Ups 1x3. D Block: Warm Ups- SA DB Floor Press 1x8ea, Reverse Fly 1x8. E Block: For classes larger than 16 have extra athletes on Heavy Bags perform MB Squat to Chest Pass into Pillar. Mods: E Block: Athletes will complete 4 Rounds at their starting station, then have 90s to switch to the next station. Set Timer: A-:20, P-:15, C-8, F-1:30.',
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
            detail: `Equipment Needed: Mat, Miniband, Light DBs for Zotts curls, Full Size Band for HK SA Lat Pull

5ea Kneeling Lat Stretch
5ea Plank Shoulder Taps
10 Reverse Crunches
5 Bridges
5 Good Mornings
5 Squats
10 Miniband Front Raise
10 Miniband OH Press
8ea HK SA Band Lat Pull
8 Zotts Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT ROW — 12MIN',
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
          {
            letter: 'E',
            name: 'Partner CC- 10min',
            scheme: 'For Completion',
            detail: `Station 1:
Heavy Bag Mash Up
Battle Rope Waves w/ Squat

Station 2:
Flutter Kicks
6ea SL Elevated Bridge

20s W, 15s Rotate, 4 Rounds, 1:30 rotate

1 time through`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Open Book', scheme: '1 x 10', trackWeight: false },
          { letter: 'F2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 21 (Sat) ──────────────────────────────────────── (Verified: IMG_3080-3081)
  {
    title: 'Swoll Saturday or Aerobic',
    coachInstructions: 'Athletes will choose either Swoll Saturday or Aerobic Capacity.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Bench Press', scheme: '3 x 5', trackWeight: true },
          { letter: 'A2', name: 'Standing Band Reverse Flys', scheme: '3 x 10', trackWeight: false },
          { letter: 'A3', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Side Pillar', scheme: '3 x 20 s', trackWeight: false },
          { letter: 'B3', name: 'Step Up', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Glutes Or Arms',
            scheme: 'For Completion',
            detail: `Glutes
-20 Frog pumps
-10ea SL Banded Hip Extensions
-20ea Flutter kicks

Arms
-10 Hammer Curls
-10 SA Hammer Tricep Kickbacks
-20ea Flutter kicks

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
            detail: `8:00 Row
2:00 Rotate
8:00 Suitcase Carry (switch every 20yds)

1 Round`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Mar 23 (Mon) ──────────────────────────────────────── (Verified: IMG_3082-3086)
  {
    title: 'Squat 30 Reps + Partner CC',
    coachInstructions:
      'C Block: Athletes ONLY PERFORM ONE either HBBS or KB Goblet Squat. Athletes will need to complete 30 reps in total, they can break it up however they choose. Tell athletes they should be doing no more than 15 reps, and no less than 6 reps per set. Have athletes rest 60s between sets. Warm Ups- HBBS 1x10. Cap athletes at 15min for this block. D&E Block: Split the class into 2 groups, one group will start on "Acc Station 1" the other will start on "Acc Station 2", they will have 5min to complete MAX Rounds at each station then have 60s to rotate stations. Warm Ups- GHR Curl 1x8, Ring Row 1x8. F Block: Sled Weights: 90/45/25/0lbs. Mods: C Block: For groups of 3, add 2x5 Squat Rockbacks as an active rest station. D&E Block: Athletes can replace SA Ring Rows with standard ring rows for 12 reps. Set Timer: A-5:00, P-1:00, C-2, F-N/A. F Block: On The Minute for 3 Rounds. Athletes will switch back and forth between both in their station movements for 3 Rounds (from :30-:10). For Teams of 3 or Classes Larger than 16- Split teams into A and B Group, A group Works from 1:00 to :40, B Group will then work from :30-:10. Set Timer: A-1:00, P-0:00, C-6, F-1:30.',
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
            detail: `Equipment needed: Mat, KB for goblet squats

20s TA Activation
5ea Contralateral Deadbugs
5 4-way Deadbugs
5ea Worlds Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5ea Staggered Stance Goodmornings
10 Goblet Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT SQUAT — 15MIN',
        exercises: [
          { letter: 'C1', name: 'High Bar Back Squat', scheme: '1 x 30', trackWeight: true },
          { letter: 'C2', name: 'Goblet Squat', scheme: '1 x 30', trackWeight: true },
        ],
      },
      {
        header: 'ACC STATION 1 — 5MIN',
        exercises: [
          { letter: 'D1', name: 'SA Ring Row', scheme: '1 x 10', trackWeight: true },
          { letter: 'D2', name: 'Plank W/ Pull Through', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 5MIN',
        exercises: [
          { letter: 'E1', name: 'SL GHR Curls', scheme: '1 x 8', trackWeight: false },
          { letter: 'E2', name: 'SL Hip Thrust', scheme: '1 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Partner CC- 15min',
            scheme: 'For Completion',
            detail: `Teams of 2: On The Minute

Station 1:
8ea SA DB Row
rotate
20yd Explosive Sled Chest Press
3 Rounds

2:00 Rotate

Station 2:
12 Floor Pullovers
rotate
15/12/10/8 or 6cal Bike Sprint (~15s)
3 Rounds

Set Timer: A-1:00, P-0:00, C-6, F-1:30`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'LAX Ball VMO', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'Foam Roll Hamstrings', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 24 (Tue) ──────────────────────────────────────── (Verified: IMG_3087-3090)
  {
    title: 'Cluster DB Bench + Acc Upper',
    coachInstructions:
      'C Block: Athletes with pre-existing shoulder issues may substitute with a floor press variation or Hex Press/Push ups. Athletes will spot one another, then perform the band work and core together. Progress with 4s eccentric. 60s rest between sets. Warm Ups- DB Bench Press 1x10. D Block: Have athletes really challenge the weight here today. Warm ups- DB Incline Row 1x8. Mods: E Block: 3 RFT 8min Cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Mini Band

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10 bridges
5ea SL Bridges
10 Goodmornings`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep Push- 4min',
            scheme: 'For Completion',
            detail: `5 Miniband Chest Press
5 Mini Band Front Lifts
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
          { letter: 'C1', name: 'Cluster DB Bench Press', scheme: '3 x 3', trackWeight: true },
          { letter: 'C2', name: 'Mini Band External Rotation', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Hollow Rolls', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 12MIN',
        exercises: [
          { letter: 'D1', name: 'DB Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: "Ring T's", scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'DB Floor Fly', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Acc Lower- 8min',
            scheme: 'For Time',
            detail: `15 Frog Pumps
12 Quadruped Mini Band Hip Extensions
12 Banded Ankle Dorsiflexions

3 RFT, 8min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Foam Roll Lats', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Quadricep Myofacial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 25 (Wed) ──────────────────────────────────────── (Verified: IMG_3091-3093)
  {
    title: 'Partner Bike/Row Max Cals + Core Cramper',
    coachInstructions:
      'C&D Block: Have Athletes partner in teams of 2, one athlete will Bike/Row while the other Rests. The partners are going switch (Work-Rest) every 60 seconds for 10min, striving for MAX calories on the Assault Bike in 10min and MAX meters on the Rower in 10min. 2 minute Rotation between Bike and Rower. Athletes will do both Assault Bike and Rower. -Post Calories and Meters to Leaderboard. Mods: C&D Block: Teams of 3 will run the same. Set Timer: A-10:00, P-2:00, C-2, F-N/A. -Have athletes write bike cals and Row Meters in chalk in NW Corner of the gym.',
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
            detail: `5ea Cont. Deadbugs
5 4-Way Deadbugs
5ea Worlds Greatest Stretch
10 Bridges
5ea SL Bridges
5 OH Rockbacks`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CONDITIONING',
        exercises: [
          { letter: 'C', name: 'Assault Bike', scheme: '1 x 10:00', tag: 'For Calories', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Rower', scheme: '1 x 10:00', tag: 'For Meters', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Core Cramper',
            scheme: 'For Completion',
            detail: `12 Leg Lifts or V-Ups as progression
16 Total Roller Figures 8s
12 Reverse Crunches or 12 Hanging Knees to Chest

3 Rounds
8min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Restore #4',
            scheme: 'For Completion',
            detail: `-Rocking Childs Pose w/ 3sec flow progression x3
-Standing Bottom-to-Top Spinal flow x3
-Banded or Ring I, T, Y; 5sec pulses x5 each
-30sec box supported Deadhang
-LAX Ball forearms and Tricep
-Foam Roll/LAX Ball Traps and Upper Back`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Mar 26 (Thu) ──────────────────────────────────────── (Verified: IMG_3094-3096)
  {
    title: 'Bulgarian Split Squat + Bulletproof Shoulders',
    coachInstructions:
      'C Block: 90s Rest between sets. Warm Ups- Bulgarian SS 1x8ea. D & E Block: Split the class into 2 groups, one group will start on "Acc Station 1" the other will start on "Acc Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations. Warm Ups- SL Bridge 1x5ea, Hex Press 1x6. Mods: C Block: Athlete with preexisting knee issues should limit ROM and can perform Step ups, Split Squats or use ring support. D & E Block: Set Timer: A-7:00, P-1:30, C-2, F-N/A. F Block: Keep weight light and focus on stability 8min.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for Goblet Lunge

20s TA Activation
5ea HK Hip Flexor Stretch
5ea CL Deadbugs
5 4-Way Deadbugs
5ea SL Glute Bridge
3ea Birddogs w/ Ankle Circles
5ea Lateral Lunge`,
            tag: 'For Completion',
            trackWeight: false,
          },
          {
            letter: 'B',
            name: 'Strength Prep Lunge- 4min',
            scheme: 'For Completion',
            detail: `5ea Goblet Reverse Lunges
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
          { letter: 'C', name: 'Bulgarian Split Squat', scheme: '4 x 5', trackWeight: true },
        ],
      },
      {
        header: 'ACC STATION 1 — 7MIN',
        exercises: [
          { letter: 'D1', name: 'SL Squat To Box', scheme: '1 x 8', trackWeight: true },
          { letter: 'D2', name: 'SL Bridge', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ACC STATION 2 — 7MIN',
        exercises: [
          { letter: 'E1', name: 'DB Hex Press', scheme: '1 x 10', trackWeight: true },
          { letter: 'E2', name: 'Side Pillar W/ Leg Raises', scheme: '1 x 6', trackWeight: false },
        ],
      },
      {
        header: 'SHOULDERS — 8MIN',
        exercises: [
          { letter: 'F', name: 'Bulletproof Shoulders', scheme: '1 x 12', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 27 (Fri) ──────────────────────────────────────── (Verified: IMG_3097-3100)
  {
    title: 'Ring Chin Ups + CC',
    coachInstructions:
      'A&B Block: Athletes will choose from the 2 options for HR Elevator, everyone will perform movement prep together. C Block: Athletes will ONLY PERFORM ONE, either NG Ring Chin Ups or Straight Arm Pulldowns, both will perform acc movement. Warm Ups- Chin Ups 1x3. D Block: Warm Ups- Push Ups 1x8. E Block: Keep them moving Quickly. For classes larger than 16 have extra athletes on Heavy Bags perform Sled Sprints. Mods: E Block: For classes larger than 16, have extra athletes on Heavy Bags alternate to a Mountain Climber station. Athletes will work for 20s, have 40s rotate, and go through the entire rotation 3 times.',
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
            detail: `Equipment Needed: Mat, Miniband, Light DBs for Zotts curls, Full Size Band for HK SA Lat Pull

5ea Kneeling Lat Stretch
5ea Plank Shoulder Taps
10 Reverse Crunches
5 Bridges
5 Good Mornings
5 Squats
10 Miniband Front Raise
10 Miniband OH Press
8ea HK SA Band Lat Pull
8 Zotts Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT ROW — 12MIN',
        exercises: [
          { letter: 'C1', name: 'Neutral Grip Ring Chin Ups', scheme: '3 x MAX', trackWeight: false },
          { letter: 'C2', name: 'Straight Arm Pulldown', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Suitcase Crunch', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER — 12MIN',
        exercises: [
          { letter: 'D1', name: 'SA Band Pull Aparts', scheme: '4 x 12', trackWeight: false },
          { letter: 'D2', name: 'Push Up', scheme: '4 x 8', trackWeight: false },
          { letter: 'D3', name: 'ISO Bench Supermans', scheme: '4 x 20 s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'CC- 12min',
            scheme: 'For Completion',
            detail: `Rower
Cross Body Punches
Duck Unders
MB Scoop Toss

20s W, 40s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Scap Wall Slides', scheme: '1 x 15', trackWeight: false },
          { letter: 'F2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 28 (Sat) ──────────────────────────────────────── (Verified: IMG_3101-3102)
  {
    title: 'Swoll Saturday or Aerobic',
    coachInstructions:
      'Athletes will choose either Swoll Saturday or Aerobic Capacity. C Block: DOUBLE MAX! Pick a heavy weight you think you can do 12 reps with. If you do more than 15 reps, go heavier for set 2. If you do less than 10 reps, go lighter for set 2.',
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
          { letter: 'B1', name: 'Push Up', scheme: '3 x MAX', trackWeight: false },
          { letter: 'B2', name: 'Side Pillar W/ SA Band Row', scheme: '3 x 8', trackWeight: false },
          { letter: 'B3', name: 'Ring Face Pulls', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'C1', name: 'Hammer Tricep Kickbacks', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'C2', name: 'Hammer Curls', scheme: '2 x MAX @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `5:00 Assault Bike
2:00 Rotate
5:00 Rower

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Mar 30 (Mon) ──────────────────────────────────────── (Verified: IMG_3103-3105)
  {
    title: 'Hinge + Core Forger',
    coachInstructions:
      'B Block: On Suitcase KB DL ensure athletes use a weight they can maintain for all 16 total reps. Warm Up: SL RDL 1x8ea, KB Suitcase DL 1x6ea. C Block: Keep athletes moving through this block as the Hip Thrust tend to take some time for weight adjustments. Warm Ups: Hip Thrust 1x10, Step Up 1x8ea. D Block: Athletes will have 8 min to complete 3 Rounds of the core finisher. Mods: B Block: For athletes that struggle to maintain neutral spine on Suitcase DL, have them elevate their weight on a box or plate. D Block: 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Hinge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Large Band- banded rows

Walking Mobility
30s Pillar
20s ea ISO Birddogs
30s TA Activation
5ea Worlds Greatest Stretch
10 Glute Bridges
5 360 Breath Good Mornings
10 ea Banded Kelso Shrugs
10 ea Banded Rows
5ea Walking SL RDLs`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
          { letter: 'B2', name: 'KB Suitcase Deadlift', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '3 x 15', trackWeight: true },
          { letter: 'C2', name: 'Step Up', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'Deficit SL Calf Raise', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Forger',
            scheme: 'For Time',
            detail: `5ea Standing to Kneeling ISO Pallof press
6ea Pillar w/ Reach
8ea MB Scoop Rotation
8 Dragonflies

3 RFT (8min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'LAX Ball Glutes', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'HK 3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Mar 31 (Tue) ──────────────────────────────────────── (Verified: IMG_3106-3109)
  {
    title: 'Cluster Incline DB Bench + Shoulder-Smith',
    coachInstructions:
      'B Block: Athletes get to choose their approach today, they will have 15min to get as many sets of Cluster Press and Band Pull-Aparts as they would like depending on their goals. STRENGTH: 2-4 heavier sets. CAPACITY/Endurance: 3-5 lighter sets. Warm ups: Cluster Press 1x3. C Block: Ensure athletes are keeping a strong hinge posture on SA Landmine Rows. Warm ups: Landmine Row 1x8ea, HK SA Lat Pull 1x10ea. D Block: Have athletes keep weights light and focus on shoulder stability. Mods: B Block: Athletes with shoulder issues may perform DB Hex Press or Push Ups 3x10.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, Mini Band, Light Dumbbell for HK OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
10 Mini Band OH Press
10 Mini Band Chest Press
7 HK SA DB OH Press
7 DB Scap Retractions
5 Eccentric Pushups
5 Good Mornings
5ea Hip Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: '15MIN STRENGTH OR CAPACITY ATHLETE CHOICE',
        exercises: [
          { letter: 'B1', name: 'Cluster Incline DB Bench Press', scheme: '1 x 3', trackWeight: true },
          { letter: 'B2', name: 'SA Band Pull Aparts', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA Landmine Row', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'HK SA Band Lat Pull', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Hollow Rock', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Shoulder-Smith',
            scheme: 'Max Rounds 8 min',
            detail: `12 Band Pull Aparts
20yds ea Bottoms Up KB Carry
6 Eccentric MA Lateral Raises

Max Rounds in 8min`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Bar Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Door Overhead Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
]

const APRIL: ProgramDay[] = [
  // ── Apr 1 (Wed) ────────────────────────────────────────────────
  {
    title: 'No Looking Back Conditioning',
    coachInstructions:
      'B Block: Ensure athletes maintain neutral spine on Rower. Athletes will pick the highest tier based on their MAX RPMs on Assault Bike and based on 2min Row pace on Rower. Assault Bike: 110+ 60cals, 100–110 50cals, 90–100 40cals, >90 30cals (~5min). Rower: <1:50 1500m, 1:50–2:10 1250m, 2:10+ 1000m (~5min). C Block: Athletes can choose from any of the 3 Giant Sets.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

Heart Rate Circuit: ~40s ea station
-10/15cal Bike (conversational pace)
-30 Jump Ropes or 12ea walking Lunges (low impact)
-Quick Feet Circuit (coach led)

5ea Worlds Greatest Stretch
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
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'No Looking Back',
            scheme: 'For Time',
            detail: `60/50/40/ or 30 cal Assault Bike
1500/1250/ or 1000m Row
120yd ea side Suitcase Carry (6x Down and Back switching every 20yds)
30s on, 30s off, 5 rounds Pillar or Hollow Hold

1 Round (20min cap)
-Post time to Leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Shoulders, Glutes, Or Arms + Core',
            scheme: 'For Completion',
            detail: `Shoulders
- 12 Cuban Presses
- 12 Incline Bench Reverse Flys
- 15 Leg lifts

Glutes/flexors
- 15 Elevated Bridges
- 8ea Miniband Marches
- 15 Leg Lifts

Arms
- 12 Hammer Curls
- 12 Banded Tricep pushdowns
- 15 leg Lifts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'D1', name: 'Supine Belly Breaths', scheme: '1 x 4:00', trackWeight: false },
          { letter: 'D2', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 2 (Thu) ────────────────────────────────────────────────
  {
    title: 'Hex Bar Deadlift Volume',
    coachInstructions:
      'B Block: Ensure athletes understand today is more volume focused and to keep weight more moderate for the higher rep count. Warm up: HXB DL 2x8, 1x6. C Block: Athletes get to choose their approach today, they will have 12min to get as many sets of each movement as they would like depending on their goals. STRENGTH focus: 2–4 heavier sets. CAPACITY/Endurance focus: 3–5 lighter sets. Warm ups: SL Squat 1x5ea. Mods: C Block: Athletes can progress SL Squat to Box by lowering box, adding weight, or progressing to Ring assisted Pistol Squat for a focus on ROM. Frog pumps can be progressed by adding weight or a band above the knees. D Block: Set Timer: A=:30, P=:15, C=12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, light weight for steering wheel squats

20s TA Activation
5 Squat Rockbacks
5ea Adductor Rockbacks
10 Leg Lifts
3ea Birddogs w/ Ankle Circles
20s ea Pulsing World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 360 Breathes
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER — 15MIN',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'B2', name: 'GHR Curls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER — 12MIN',
        exercises: [
          { letter: 'C1', name: 'SL Squat To Box', scheme: '1 x 6', trackWeight: true },
          { letter: 'C2', name: 'Frog Pumps', scheme: '1 x 20', trackWeight: false },
          { letter: 'C3', name: 'Core Scissors', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'ISO Core',
            scheme: 'For Completion',
            detail: `HK Pallof Press LT
HK Pallof Press RT
ISO Bench Superman
Pillar w/ Leg lifts

30s W, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Apr 3 (Fri) ────────────────────────────────────────────────
  {
    title: 'SA DB Row + Pull Focus',
    coachInstructions:
      'B Block: Warm up: SA DB Row 1x6ea, Face Pulls 1x8. C Block: Warm up: Push Up 1x5, Reverse Flyes 1x10. D Block: 3–4 Rounds time permitting. Mods: D Block: Set Timer: A=:20, P=:15, C=16, F: N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for marches and pull throughs, Large band for shoulder mobility

2:00 Shoulder Mobility
10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea KB Pull Through
5ea Kneeling Lat Stretch
10 Good Mornings
8 Bent Over Banded Pull-Aparts
5 Hanging Scap Retractions OR Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
8 Zottman Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '4 x 10', trackWeight: true },
          { letter: 'B2', name: 'Ring Face Pulls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '3 x 10', trackWeight: false },
          { letter: 'C2', name: 'Mini Band External Rotation', scheme: '3 x 15', trackWeight: false },
          { letter: 'C3', name: 'HK SA Band Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms + Core',
            scheme: 'For Completion',
            detail: `Zotts Curls
Battle Rope Waves
Suitcase Carry Marches LT
Suitcase Carry Marches RT

20s W, 15s Rotate, 3-4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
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
  // ── Apr 4 (Sat) ────────────────────────────────────────────────
  {
    title: 'Swoll Saturday or Aerobic',
    coachInstructions:
      'Swoll Saturday or Aerobic Capacity. Athletes will choose either Swoll Saturday strength work or Aerobic Capacity.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'High Bar Back Squat', scheme: '8, 10, 12', trackWeight: true },
          { letter: 'A2', name: 'RFD Step Up', scheme: '3 x 6', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'B Stance SL RDL', scheme: '3 x 12', trackWeight: true },
          { letter: 'B3', name: 'Seated Banded Low Row', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Arms And Tibs',
            scheme: 'For Completion',
            detail: `12 Pronated Bicep Curls
12ea SA Hammer Tricep Kickback
15 Banded Ankle Dorsiflexion

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Carry And Bike',
            scheme: 'Max Rounds 15 min',
            detail: `240yd Farmer Carry (6x down and back)
20/15/or 10 cal Bike

Max Rounds in 15min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Apr 6 (Mon) ────────────────────────────────────────────────
  {
    title: 'Landmine Row + Lat Pull',
    coachInstructions:
      'B Block: Focus on keeping a weight that athletes can control through full ROM, Core needs to stay locked!! WU: SA LM Row 1x6ea, Lat Pull 1x6ea. C Block: DB Floor Fly — Keep weights lighter and focus on tension through the chest. D Block: Athletes may modify as needed in later rounds as they fatigue. Mods: D Block: Set Timer: A=:20, P=:15, C=16, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for marches/pull throughs/rows, miniband for upper body

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull Through
5 Good Mornings
10 Miniband Front Raise
10 Miniband Chest Press
8ea SA KB Scap Retractions
8ea SA KB Row
5ea Reverse Lunge w/ Leg Raise
10 Miniband Pronations
10 Miniband Supinations`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA Landmine Row', scheme: '4 x 10', trackWeight: true },
          { letter: 'B2', name: 'HK SA Band Lat Pull', scheme: '4 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Floor Fly', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Leg Lifts', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Banded Wall Slides', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Clock',
            scheme: 'For Completion',
            detail: `Hollow Hold
Side Pillar RT
Pillar
Side Pillar LT

20s W, 15s Rot, 4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'LAX Ball Pec/Anterior Delt', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Open Book', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Clocks', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 7 (Tue) ────────────────────────────────────────────────
  {
    title: 'SIT — Sprint Interval Training',
    coachInstructions:
      '6min Warm Up. B Block: Ensure athletes know these intervals are designed for a hard push in the 8 seconds of work. D Block: 10min cap, keep weight moderate, ensure Athletes are keeping a NEUTRAL SPINE. WU: RDL 1x6ea, SL Squat 1x6ea. Mods: B Block: Set Timer: A=:08, P=:12, C=20, F=1:30. For classes >16 have extra athletes on Jab Sprints perform MB Chest Pass into Pillar. Athletes will stay at their station for all 20 rounds, then have 90s to rotate to the next. C Block: 10min Cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

8ea Worlds Greatest Stretch
30s ISO Glute Bridge
30s Hollow Hold
6ea Reverse Lunge
5ea SL RDL

Quick Feet Progression: 10s work, 5s rest (Scissors, LT Lead Buzzsaw, RT Lead Buzzsaw, Bunny Hops, Lateral Bunny Hops, In Outs, Scissors)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'SIT',
            scheme: 'For Calories',
            detail: `Assault Bikes
Jab Sprints
Battle Rope Slams

8s Work, 12s Rest, 20 Rounds, 90s Rotate
-Post total Biked calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Active Recovery — 5min',
            scheme: 'For Completion',
            detail: `1:00 Supine Belly Breaths
10ea Adductor Rockbacks
10 Seated Goodmornings

1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: '10MIN CAP',
        exercises: [
          { letter: 'D1', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'SL Squat To Box', scheme: '3 x 6', trackWeight: true },
          { letter: 'D3', name: 'Pillar', scheme: '3 x 1:00', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Foam Roll Quads', scheme: '1 x 10', trackWeight: false },
          { letter: 'E2', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 8 (Wed) ────────────────────────────────────────────────
  {
    title: 'Volume Sprints + Accessory Strength',
    coachInstructions:
      'B Block: If class is <18, group athletes into groups 3(10s swap); >18 groups of 4 (5s swap)— set timer accordingly. C Block: Have athletes push based on how they are feeling after the condo. D Block: Get em pumped out. Mods: B Block: <18 Set Timer: A=:10, P=:10, C=30, F-N/A. >18 Set Timer: A=:10, P=:05, C=40, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU - Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

2:00 Bike/Jump Rope/ or Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Volume Sprints',
            scheme: 'For Completion',
            detail: `<18 athletes 3 athletes per Bikes
>18 athletes 4 athletes per Bike

Assault Bike

10s Work, 50s Rest, 10 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Accessory Strength',
            scheme: 'Max Rounds 10min',
            detail: `MAX Push Up
MAX Ring Row
8ea side KB Front Squat

Max Rounds 10min
-Post total Rounds to Leaderboard`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Crowd Pleaser',
            scheme: 'For Completion',
            detail: `10 DB Hammer Curls
10 Band OH Tricep Extensions
MAX ea side Heel Touches

3 Rounds (8min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 6:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 9 (Thu) ────────────────────────────────────────────────
  {
    title: 'OH Press + HIIT',
    coachInstructions:
      'B Block: Have athletes focus on core tension and getting full overhead range of motion. C Block: Only 3 Rounds — This should be ALL OUT. Mods: C Block: Class >16 split class into A and B Group — have B group hop on while Group A Rotates. Set Timer: A=:45, P=1:30, C=6, F-N/A. For classes Larger than 16 put extra athletes on Sleds on the Assault Bike.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - VT Press',
            scheme: 'For Completion',
            detail: `Equipment: Mini Band, Big Band Dumbbell

2:00 Banded Shoulder Mobility
20s TA Activation
10 Leg Lifts
5ea Plank shoulder taps
5ea Kneeling Thoracic Rotation
10 Mini Band Front Lift
10 Mini Band OH Press
5 HK DB OH Press
5 Front Raises
5 Cuban Press`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'HK SA OH Press', scheme: '4 x 12', trackWeight: true },
          { letter: 'B2', name: 'Ring Face Pulls', scheme: '4 x 10', trackWeight: false },
          { letter: 'B3', name: 'Suitcase Crunch', scheme: '4 x 12', trackWeight: false },
          { letter: 'B4', name: 'Side Pillar', scheme: '4 x 20 s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'HIIT',
            scheme: 'For Completion',
            detail: `Rower
Sled Sprint (Class >17 put extra's on Assault Bike)

45s Work, 90s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'D1', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'D2', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 10 (Fri) ────────────────────────────────────────────────
  {
    title: 'Squat Strength + Cook The Goose',
    coachInstructions:
      'B & C Block: Athletes will ONLY PERFORM ONE, either Back Squat or Goblet Squat and Core Squats. Athletes need to rest 90s between sets to ensure adequate recovery. WU: Squat 1x8. D Block: SL Hip Thrusts — Heavy for 6. E Block: Max rounds in 6min. If class is finishing early, do 8min cap. Mods: D Block: Athletes with pre-existing knee issues may sub Cross over step ups for standard Step ups or less elevated cross overs on a plate.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU - Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev lunge

5ea HK Hip Flexor Stretch
10 ea Static Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Reverse Crunch', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '3 x 6', trackWeight: true },
          { letter: 'D2', name: 'Crossover Step Up', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'HK KB Teapot', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Cook The Goose',
            scheme: 'Max Rounds 6 min',
            detail: `MAX Monster Hold (progress by adding weight)
10 Pillar Body Saws
10 DB Deficit Calf Raises

Max Rounds 6min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 11 (Sat) ────────────────────────────────────────────────
  {
    title: 'Swoll Saturday or Aerobic',
    coachInstructions:
      'Athletes will choose one: Swoll Saturday or Aerobic Capacity. A & B Block: Athletes can choose Upper or Lower Body focus based on what they missed during the week.',
    sections: [
      {
        header: 'UPPER FOCUS',
        exercises: [
          { letter: 'A1', name: 'Bench Press', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'A2', name: 'Band Pull Aparts', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'LOWER FOCUS',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'B2', name: 'Monster Holds', scheme: '3 x 30 s', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Lateral Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Ring Row', scheme: '3 x MAX', trackWeight: false },
          { letter: 'C3', name: 'Bench Adduction', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'D1', name: 'Hammer Curl', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'D2', name: 'Hammer Tricep Kickbacks', scheme: '2 x MAX @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Yards',
            detail: `MAX Assault Bike 10:00
5:00 rotate
MAX yards Sled or MAX Distance Run 10:00`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Apr 13 (Mon) ────────────────────────────────────────────────
  {
    title: 'Landmine Row + DB Hex Press',
    coachInstructions:
      'B Block: Have athletes try to keep the same weight as last week. Core needs to stay locked!! Athletes should rest 60s between sets. WU: Lat Pull 1x6ea. C Block: DB Hex Press — Keep weights lighter and focus on tension through the chest. D Block: Athletes may modify as needed in later rounds as they fatigue. Mods: D Block: Hard 6min cap — keep em movin.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: mat, KB for marches/pull throughs/rows, miniband for upper body

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull Through
5 Good Mornings
10 Miniband Front Raise
10 Miniband Chest Press
8ea SA KB Scap Retractions
8ea SA KB Row
5ea Reverse Lunge w/ Leg Raise
10 Miniband Pronations
10 Miniband Supinations`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA Landmine Row', scheme: '5 x 8', trackWeight: true },
          { letter: 'B2', name: 'HK SA Band Lat Pull', scheme: '4 x 6', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Hex Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Dragonflies', scheme: '3 x 8', trackWeight: false },
          { letter: 'C3', name: 'ISO Mini Band External Rotation', scheme: '3 x 15 s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Met. Core',
            scheme: 'For Time',
            detail: `10ea MB Rotational Scoop Toss
8ea SL Alternating V-Ups
30s Pillar

3 RFT 8min cap!`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Banded OH Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Clocks', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 14 (Tue) ────────────────────────────────────────────────
  {
    title: 'SIT — Sprint Interval Training',
    coachInstructions:
      'B Block: Ensure athletes know these intervals are designed for a hard push in the 8 seconds of work. D Block: 10min cap, keep weight moderate, Ensure Athletes are keeping a NEUTRAL SPINE. WU: RDL 1x6ea, SL Squat 1x6ea. Mods: B Block: Set Timer: A=:08, P=:12, C=20, F=1:30. For classes >16 have extra athletes on Jab Sprints perform MB Chest Pass into Pillar. Athletes will stay at their station for all 20 rounds, then have 90s to rotate to the next.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5ea HK Hip Flexor Stretch
30s ISO Glute Bridge
30s Hollow Hold
6ea Reverse Lunge
5ea SL RDL

Quick Feet Progression: 10s work, 5s rest (Scissors, LT Lead Buzzsaw, RT Lead Buzzsaw, Bunny Hops, Lateral Bunny Hops, In Outs, Scissors)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'SIT',
            scheme: 'For Calories',
            detail: `Assault Bikes
Jab Sprints
Battle Rope Slams

8s Work, 12s Rest, 20 Rounds, 90s Rotate
-Post total Biked calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Active Recovery — 5min',
            scheme: 'For Completion',
            detail: `1:00 Supine Belly Breaths
10ea Kneeling T-Spine Rotations
10ea HK Hip Flexor Stretch

1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'B Stance SL RDL', scheme: '4 x 8', trackWeight: true },
          { letter: 'D2', name: 'SL Squat To Box', scheme: '4 x 5', trackWeight: true },
          { letter: 'D3', name: 'Hollow Holds', scheme: '3 x 35 s', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Seated Goodmorning', scheme: '1 x 10', trackWeight: false },
          { letter: 'E2', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 15 (Wed) ────────────────────────────────────────────────
  {
    title: 'Volume Sprints + 5 Rep Maxes',
    coachInstructions:
      'B Block: Athletes can choose between Sled and Bike — first come first serve or they can decide to rotate. Sled — Athletes should choose a weight they can hit 10yds in the 10s. If class is <18, group athletes into groups 3(10s swap); >18 groups of 4 (5s swap) — set timer accordingly. C Block: Lets find some 5 Rep Maxes we can measure again later. Give athletes 10mins to find their 5 rep maxes in the listed movements. D Block: Get em pumped out. Mods: B Block: <18 Set Timer: A=:10, P=:10, C=36, F-N/A. >18 Set Timer: A=:10, P=:05, C=48, F-N/A. C Block: Encourage athletes to record their weights in TH here to compare later. Have athletes use KB\'s for sing arm rows, to keep DBs available for floor press. 10min cap! D Block: 6min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU - Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/ or Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Volume Sprints',
            scheme: 'For Completion',
            detail: `<18 athletes 3 athletes per Bikes
>18 athletes 4 athletes per Bike

Assault Bike OR Sled

10s Work, 50s Rest, 12 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'FIND 5 REP MAXES — 10MIN CAP',
        exercises: [
          { letter: 'C1', name: 'SA DB Floor Press', scheme: '1 x 5', trackWeight: true },
          { letter: 'C2', name: 'SL KB Hula', scheme: '1 x 5', trackWeight: true },
          { letter: 'C3', name: 'SA DB Row', scheme: '1 x 5', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Crowd Pleaser',
            scheme: 'For Completion',
            detail: `8 DB Hammer Curls
15 Band OH Tricep Extensions
MAX Suitcase Crunches

3 Rounds (6min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 6:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 16 (Thu) ────────────────────────────────────────────────
  {
    title: 'OH Press + HIIT',
    coachInstructions:
      'B Block: Encourage Athletes to TAKE THEIR TIME, to get the most out of this rep scheme they need to be Failing on their MAX set and fully recovered before their last set of 10. Have athletes focus on core tension and getting full overhead range of motion. Have Athletes who struggle with Shoulder mobility perform LM OH Press. C Block: Give athletes suggested calories based on the tier chart at the front desk. Mods: C Block: 6 Rounds — 15min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - VT Press',
            scheme: 'For Completion',
            detail: `Equipment: Mini Band, Big Band Dumbbell, light set of dumbbells

2:00 Banded Shoulder Mobility
20s TA Activation
10 Leg Lifts
5ea Plank shoulder taps
5ea Kneeling Thoracic Rotation
10 Mini Band Front Lift
10 Mini Band OH Press
5 HK DB OH Press
5 Front Raises
5 Cuban Press`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'HK SA OH Press', scheme: '10, MAX, 10', trackWeight: true },
          { letter: 'B2', name: 'Band Pull Aparts', scheme: '3 x 10', trackWeight: false },
          { letter: 'B3', name: 'Hollow Rock', scheme: '3 x 12', trackWeight: false },
          { letter: 'B4', name: 'Side Pillar', scheme: '3 x 20 s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'HIIT',
            scheme: 'For Completion',
            detail: `25/20/15/10/or 7 cal Assault Bike (30s cap)
20yd ea Suitcase Carry
5ea Plank w/ Shoulder tap (or Birddog for shoulder issues)
Rest 30s

6 Rounds 15min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'D1', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'D2', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'D3', name: 'Ring/Box Assist Dead Hang', scheme: '2 x 00:30', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 17 (Fri) ────────────────────────────────────────────────
  {
    title: 'Squat Strength + Cook The Geese',
    coachInstructions:
      'B & C Block: Athletes will ONLY PERFORM ONE, either Back Squat or Goblet Squat and Core Squats. Athletes need to rest 90s between sets to ensure adequate recovery. WU: Squat 1x8. D Block: Keep them moving here. E Block: Max rounds in 6min. Mods: D Block: Athletes with pre-existing knee issues may sub Cross over step ups for standard Step ups or less elevated cross overs on a plate.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU - Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev lunge

5ea HK Hip Flexor Stretch
10 ea Static Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Side Pillar', scheme: '3 x 20 s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Crossover Step Up', scheme: '3 x 10', trackWeight: true },
          { letter: 'D3', name: 'HK KB Teapot', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Cook The Geese',
            scheme: 'Max Rounds 6 min',
            detail: `12ea Banded Lateral Walks
10ea Pillar w/ Reach
15ea SL Deficit Calf Raises

Max Rounds 6min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Seated Goodmorning', scheme: '1 x 15', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 18 (Sat) ────────────────────────────────────────────────
  {
    title: 'Swoll Saturday or Aerobic',
    coachInstructions:
      'Athletes will choose one: Swoll Saturday or Aerobic Capacity. A & B Block: Athletes can choose Upper or Lower Body focus based on what they missed during the week.',
    sections: [
      {
        header: 'UPPER FOCUS',
        exercises: [
          { letter: 'A1', name: 'Bench Press', scheme: '8, 10, 12', trackWeight: true },
          { letter: 'A2', name: 'Band Pull Aparts', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'LOWER FOCUS',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '8, 10, 12', trackWeight: true },
          { letter: 'B2', name: 'Monster Holds', scheme: '3 x 30 s', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Lateral Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Ring Row', scheme: '3 x MAX', trackWeight: false },
          { letter: 'C3', name: 'Bench Adduction', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Bicep 21s', scheme: '3 x 1', trackWeight: true },
          { letter: 'D2', name: 'Band Tricep Pushdown', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `MAX Row meters 5:00
2:00 rotate
MAX Suitcase Carry 5:00 (switch hands every 20yds)

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 20 (Mon) ────────────────────────────────────────────────
  {
    title: 'Landmine Row + Straight Arm Pulldown',
    coachInstructions:
      'B Block: Focus on keeping a weight that athletes can control through full ROM. Core needs to stay locked!! Athletes should rest 60s between sets. WU: SA LM Row 1x6ea, Lat Pull 1x6. C Block: DB Hex Press — Keep weights lighter and focus on tension through the chest. D Block: Athletes may modify as needed in later rounds as they fatigue. Mods: D Block: Hard 6min cap — keep em movin.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: mat, KB for marches/pull throughs/rows, miniband for upper body

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull Through
5 Good Mornings
10 Miniband Front Raise
10 Miniband Chest Press
8ea SA KB Scap Retractions
8ea SA KB Row
5ea Reverse Lunge w/ Leg Raise
10 Miniband Pronations
10 Miniband Supinations`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA Landmine Row', scheme: '3 x MAX', trackWeight: true },
          { letter: 'B2', name: 'Straight Arm Pulldown', scheme: '4 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Hex Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Dragonflies', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Mini Band External Rotation', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Met. Core',
            scheme: 'For Time',
            detail: `40yd ea side Suitcase Carry (keep it lighter)
10 Suitcase Crunches
20s ea Side Pillar

3-4 RFT 6-8min cap!`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Banded OH Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Clocks', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 21 (Tue) ────────────────────────────────────────────────
  {
    title: 'SIT — Sprint Interval Training',
    coachInstructions:
      'B Block: Ensure athletes know these intervals are designed for a hard push in the 10 seconds of work. Set Up sled with: 0lbs, 25lbs, 45lbs, & 70lbs — adjust as needed per class. D Block: SL RDL — have athletes aim for 12–15 reps (Same weight as last week on these). SL Squat — have athletes aim for 6–12 reps. 10min cap. Ensure Athletes are keeping a NEUTRAL SPINE. WU: RDL 1x6ea, SL Squat 1x6ea. Mods: B Block: Set Timer: A=:10, P=:20, C=8, F=1:00. Classes >16 have extra athletes on sleds perform a heavy farmer carry for 10s. Athletes will stay at their station for all 8 rounds, then have 60s to rotate to the next.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

8ea Worlds Greatest Stretch
30s ISO Glute Bridge
30s Hollow Hold
6ea Reverse Lunge
5ea SL RDL

Quick Feet Progression: 10s work, 5s rest (Scissors, LT Lead Buzzsaw, RT Lead Buzzsaw, Bunny Hops, Lateral Bunny Hops, In Outs, Scissors)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'SIT',
            scheme: 'For Calories',
            detail: `Assault Bikes
Battle Rope Mash Up
Sled Sprint
MB Rotational Chest Pass (alternate sides each round)

10s Work, 20s Rest, 8 Rounds, 60s Rotate
-Post total Biked calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Active Recovery — 5min',
            scheme: 'For Completion',
            detail: `1:00 Supine Belly Breaths
10 Floor Slides
10ea Hip Airplane`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'B Stance SL RDL', scheme: '2 x MAX', trackWeight: true },
          { letter: 'D2', name: 'SL Squat To Box', scheme: '2 x MAX', trackWeight: true },
          { letter: 'D3', name: 'Banded Marches', scheme: '2 x 12', trackWeight: false },
          { letter: 'D4', name: 'ISO Birddog', scheme: '2 x 30 s', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Seated Goodmorning', scheme: '1 x 10', trackWeight: false },
          { letter: 'E2', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 22 (Wed) ────────────────────────────────────────────────
  {
    title: 'Volume Sprints OTM + BW Strength',
    coachInstructions:
      'B Block: Half of the athletes will start at each station — Athletes will perform X cal on bike and have the remainder of the minute to rest, they will then rotate to the MB Rotation tosses and perform 6ea side and have the remainder of the minute to rotate (we are aiming for about 15s on 45s off). C Block: Athletes can choose between each of the 2 movements. MAX Reps 2 rounds through. D Block: Get em pumped out — 8min cap. Mods: B Block: Class >12 split class into A and B Group — have B group hop in when the timer hits 30s. Set Timer: A=1:00, P=0:00, C=14, F=1:00. C Block: RECOMMEND AN OPTION FOR EACH ATHLETE BASED ON THEIR GOALS AND LIMITATIONS.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU - Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/ or Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Volume Sprints - OTM',
            scheme: 'For Completion',
            detail: `12/9/6/4/ or 3 cal Assault Bike Sprint
6ea MB Chest Pass Rotation

On The Minute, 60s Rotate, 7 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'BW Strength',
            scheme: 'For Completion',
            detail: `MAX Chin Ups or Ring Rows
MAX Push Ups or body weight on Bench Press
MAX Air Squats or 30% body weight Goblet Squat
MAX Band Pull Aparts

2 Rounds, 10min Cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Beach Body Baby',
            scheme: 'For Completion',
            detail: `1x Bicep 21s
12ea SA Hammer Tricep Kickback
10 Incline Bench Reverse Crunch or Leg Lifts

3 Rounds (8min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 6:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 23 (Thu) ────────────────────────────────────────────────
  {
    title: 'OH Press + Rower/Sled HIIT',
    coachInstructions:
      'B Block: Have athletes focus on core tension and getting full overhead range of motion. C Block: All out 45s. Mods: C Block: Class >8 split class into A and B Group — have B group work while A Group Rotates. Set Timer: A=:45, P=1:30, C=8, F-N/A. For classes >16 put extra athletes on Sleds on the Assault Bike.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - VT Press',
            scheme: 'For Completion',
            detail: `Equipment: Mini Band, Big Band Dumbbell

2:00 Banded Shoulder Mobility
20s TA Activation
10 Leg Lifts
5ea Plank shoulder taps
5ea Kneeling Thoracic Rotation
10 Mini Band Front Lift
10 Mini Band OH Press
5 HK DB OH Press
5 Front Raises
5 Cuban Press`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'HK SA OH Press', scheme: '5 x 8', trackWeight: true },
          { letter: 'B2', name: '6 Inch Holds', scheme: '3 x 45 s', trackWeight: false },
          { letter: 'B3', name: 'HK Suitcase Hold', scheme: '3 x 30 s', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'HIIT',
            scheme: 'For Completion',
            detail: `Rower
Sled Sprint (Class >16 put extra's on Assault Bike)

45s Work, 90s Rotate, 4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'D1', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'D2', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 24 (Fri) ────────────────────────────────────────────────
  {
    title: 'Squat Strength + Cook The Gooses',
    coachInstructions:
      'B & C Block: Athletes will ONLY PERFORM ONE, either Back Squat or Goblet Squat and Core Squats. Athletes need to rest 90s between sets to ensure adequate recovery. WU: Squat 1x8. D Block: Keep them moving here. E Block: Max rounds in 6min. Mods: D Block: Athletes with pre-existing knee issues may sub Cross over step ups for standard Step ups or less elevated cross overs on a plate.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU - Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev lunge

5ea HK Hip Flexor Stretch
10 ea Static Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Reverse Crunch', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'Crossover Step Up', scheme: '3 x 6', trackWeight: true },
          { letter: 'D3', name: 'Teapots', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Cook The Gooses',
            scheme: 'Max Rounds 6 min',
            detail: `MAX Monster Hold
10ea Wall Pillar w/ Reach
12ea 3-Way Deficit Calf Raises

Max Rounds 6min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Seated Goodmorning', scheme: '1 x 15', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 25 (Sat) ────────────────────────────────────────────────
  {
    title: 'Swoll Saturday or Aerobic',
    coachInstructions:
      'Athletes will choose one: Swoll Saturday or Aerobic Capacity. A & B Block: Athletes can choose Upper or Lower Body focus based on what they missed during the week.',
    sections: [
      {
        header: 'UPPER FOCUS',
        exercises: [
          { letter: 'A1', name: 'Bench Press', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'A2', name: 'Mini Band External Rotation', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'LOWER FOCUS',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'B2', name: 'Monster Walk', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Row', scheme: '3 x 15', trackWeight: true },
          { letter: 'C2', name: 'Lateral Lunge Raise', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Bench Adduction', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Bicep 21s', scheme: '3 x 1', trackWeight: true },
          { letter: 'D2', name: 'Band Tricep Pushdown', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `MAX Row meters 5:00
2:00 rotate
MAX Suitcase Carry 5:00 (switch hands every 20yds)

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Apr 27 (Mon) ────────────────────────────────────────────────
  {
    title: 'Pull + Prone Plate Press',
    coachInstructions:
      'B Block: Focus on keeping a weight that athletes can control through full ROM. Core needs to stay locked!! Athletes should rest 60s between sets. Prone Plate Press — Light and Tight. C Block: Athletes should pause 3s at the point of peak tension in the chest — focus on making sure athletes are pushing with their chest, not their shoulders. WU: Push Up 1x8. D Block: Athletes may modify as needed in later rounds as they fatigue. Any break down in form on any movement is considered failure. Mods: D Block: Have athletes start pallof on separate sides each round. Hard 6min cap — keep em movin.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: mat, KB for marches/pull throughs/rows, miniband for upper body

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull Through
5 Good Mornings
10 Miniband Front Raise
10 Miniband Chest Press
8ea SA KB Scap Retractions
8ea SA KB Row
5ea Reverse Lunge w/ Leg Raise
10 Miniband Pronations
10 Miniband Supinations`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '4 x 6', trackWeight: true },
          { letter: 'B2', name: 'Prone Plate Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'B3', name: 'Bicycles', scheme: '3 x 20', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Pause Push Ups', scheme: '3 x 6', trackWeight: false },
          { letter: 'C2', name: 'Ring Face Pulls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'CORE',
            scheme: 'For Time',
            detail: `MAX Hollow Hold (strict form)
MAX ISO Bench Superman
MAX ISO Pallof each side (same time each side)

2 Rounds — 6:00 cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Open Book', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Clocks', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 28 (Tue) ────────────────────────────────────────────────
  {
    title: 'SIT — Sprint Interval Training',
    coachInstructions:
      'B Block: Athletes should aim for 20yds each sled sprint. Ensure athletes know these intervals are designed for a hard push in the 10 seconds of work. D&E Block: Keep em moving here. Keep weight moderate based on fatigue from conditioner. WU: Split Squat 1x6ea. Mods: B Block: Set Timer: A=:10, P=:20, C=8, F=1:00. For classes >16 have extra athletes on Cross Body Punches perform MB Chest Pass into Pillar. Classes >16 have extra athletes on sleds perform a heavy farmer carry for 10s. Athletes will stay at their station for all 8 rounds, then have 60s to rotate to the next.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

8ea Worlds Greatest Stretch
30s ISO Glute Bridge
30s Hollow Hold
6ea Reverse Lunge
5ea SL RDL

Quick Feet Progression: 10s work, 5s rest (Scissors, LT Lead Buzzsaw, RT Lead Buzzsaw, Bunny Hops, Lateral Bunny Hops, In Outs, Scissors)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'SIT',
            scheme: 'For Calories',
            detail: `Assault Bikes
Battle Rope Mash Up
Sled Sprint
Cross Body Punches

10s Work, 20s Rest, 8 Rounds, 60s Rotate
-Post total Biked calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Active Recovery — 5min',
            scheme: 'For Completion',
            detail: `1:00 Supine Belly Breaths
10 Floor Slides
10ea Hip Airplane`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Split Squat', scheme: '2 x 10', trackWeight: true },
          { letter: 'D2', name: 'Eccentric Hamstring', scheme: '2 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'GHR Curls', scheme: '2 x 10', trackWeight: false },
          { letter: 'E2', name: 'Side Pillar', scheme: '2 x 20 s', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Seated Goodmorning', scheme: '1 x 10', trackWeight: false },
          { letter: 'F2', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 29 (Wed) ────────────────────────────────────────────────
  {
    title: 'Volume Sprints + Primitive Strength',
    coachInstructions:
      'B Block: Athletes will remain at their station for all 6 Rounds, then have a minute to rotate stations. C Block: Max Rounds in 10min. Goal of 3–4 Rounds. D Block: Get em pumped out. Mods: B Block: Class 8–16 split class into A, B Group — give B group 10s to rotate in and then hit their 15s work from :35–:20. Classes >16 Have extra athletes on Bags perform Rotation MB Chest Pass Rotations. Set Timer: A=:15, P=:45, C=6, F=1:00. C Block: RECOMMEND AN OPTION FOR EACH ATHLETE BASED ON THEIR GOALS AND LIMITATIONS.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU - Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/ or Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Volume Sprints',
            scheme: 'For Calories',
            detail: `Assault Bike Sprint
Heavy Bag Mash Up (>16 add MB Chest Pass Rotations)

15s Work, 45s Rest, 6 Rounds, 60s Rotate`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Primitive Strength',
            scheme: 'Max Rounds 10 min',
            detail: `20yd Bear Crawl (down and back on carpet) or 10ea Birddogs
20yd ea Mixed Carry
8ea ISO Pallof Press Split Squat
MAX Ring Row or Chin Up

Max Rounds in 10min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Beach Body Boy',
            scheme: 'For Completion',
            detail: `1x Bicep 21s
12 Band Tricep Pushdown
10 Hanging K2C or Lying Reverse Crunch

3 Rounds (8min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 6:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Apr 30 (Thu) ────────────────────────────────────────────────
  {
    title: 'Landmine OH Press + Rower/Sled HIIT',
    coachInstructions:
      'B Block: Have athletes focus on core tension and getting full overhead range of motion. C Block: WU-SA FP 1x6ea. D Block: All out 30s. Mods: D Block: Class >8 split class into A and B Group — have B group work while A Group Rotates. Set Timer: A=:30, P=1:30, C=6, F-N/A. For classes >16 put extra athletes on Sleds on the Assault Bike.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - VT Press',
            scheme: 'For Completion',
            detail: `Equipment: Mini Band, Big Band, light set of Dumbbells

2:00 Banded Shoulder Mobility
20s TA Activation
10 Leg Lifts
5ea Plank shoulder taps
5ea Kneeling Thoracic Rotation
10 Mini Band Front Lift
10 Mini Band OH Press
5 HK DB OH Press
5 Front Raises
5 Cuban Press`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA Landmine Overhead Press', scheme: '4 x 10', trackWeight: true },
          { letter: 'B2', name: 'Banded SL Reverse Crunch', scheme: '4 x 8', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Floor Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'SA DB External Rotation', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'HIIT',
            scheme: 'For Completion',
            detail: `Rower
Sled Sprint (Class >16 put extra's on Assault Bike)

30s Work, 90s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
]

const MAY: ProgramDay[] = [
  // ── May 1 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3190-3192)
  {
    title: 'Squat Strength',
    coachInstructions:
      'B & C Block: Athletes will ONLY PERFORM ONE, either Back Squat or Goblet Squat and Core Squats- Athletes need to rest 90s Between Sets to ensure adequate recovery. WU: Squat 1x8. D Block: Keep them moving here. E Block: Max rounds in 6min.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev Lunge

5ea HK Hip Flexor Stretch
10 ea Static Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '4 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '4 x 10', trackWeight: true },
          { letter: 'C2', name: 'Wall Pillar', scheme: '3 x 30 s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL GHR Curls', scheme: '3 x MAX', trackWeight: false },
          { letter: 'D2', name: 'Teapots', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Cook The Gooses',
            scheme: 'Max Rounds 6 min',
            detail: `8 Banded 1 1/4 Squats
15 Frog Pumps
15ea 3-Way Deficit Calf Raises
15ea Heel Touches

Max Rounds 6min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Seated Goodmorning', scheme: '1 x 15', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 2 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3193)
  {
    title: 'Rowathon (Row 4 ALS)',
    coachInstructions: '9th Annual Row 4 ALS!',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Rowathon',
            scheme: 'For Meters',
            detail: `Teams of 5

MAX meter Row
50ea side Split Squat per person
50 Push Ups per person
50 4-way Deadbugs per person
50ea Heel Touches

30min to complete
-Post team total meters to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── May 4 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3194-3196)
  {
    title: 'Pull + Push',
    coachInstructions:
      'B Block: Focus on keeping a weight that athletes can control through full ROM, Core needs to stay locked!! Athletes should rest 60s between sets. Prone Plate Press- Light and Tight. WU: SA Row 1x6ea. C Block: Athletes should pause 3s at the point of peak tension in the chest- focus on making sure athletes are pushing with their chest, not their shoulders. WU: Push Up 1x8. D Block: Athletes may modify as needed in later rounds as they fatigue. Mods: D Block: Have athletes start pallof on separate sides each round. 8min cap - keep em movin.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: mat, KB for marches/pull throughs/rows, miniband for upper body

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull Through
5 Good Mornings
10 Miniband Front Raise
10 Miniband Chest Press
8ea SA KB Scap Retractions
8ea SA KB Row
5ea Reverse Lunge w/ Leg Raise
10 Miniband Pronations
10 Miniband Supinations`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '8, MAX, MAX', trackWeight: true },
          { letter: 'B2', name: 'Prone Plate Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'B3', name: 'SL Alternating V Ups', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Pause Push Ups', scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'DB Incline High Row', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: '50/60/70 Core',
            scheme: 'For Time',
            detail: `50 V-Ups (3:00 Cap) or Leg Lifts
60 ea Heel Touches
70 ea Bodyweight Russian Twists

For Time (8min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Open Book', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Clocks', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 5 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3197-3200)
  {
    title: 'SIT — Sprint Interval Training',
    coachInstructions:
      'B Block: This is a push, prep athletes to get after it. D Block: Keep weight moderate. WU: Split Squat Squat 1x6ea. Mods: B Block: Set Timer: A=:08, P=:12, C=20, F=1:30. For classes >16 have extra athletes on Bags perform Battle Rope Waves. Athletes will stay at their station for all 20 rounds, then have 90s to rotate to the next.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

8ea Worlds Greatest Stretch
30s ISO Glute Bridge
30s Hollow Hold
6ea Reverse Lunge
5ea SL RDL

Quick Feet Progression: 10s work, 5s rest (Scissors, LT Lead Buzzsaw, RT Lead Buzzsaw, Bunny Hops, Lateral Bunny Hops, In Outs, Scissors)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'SIT',
            scheme: 'For Calories',
            detail: `Assault Bikes
MB Chest Pass into Pillar
Heavy Bag Mash Up

8s Work, 12s Rest, 20 Rounds, 90s Rotate
-Post total Biked calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Active Recovery- 3min',
            scheme: 'For Completion',
            detail: `1:00 Supine Belly Breaths
10 Scap Wall Slides`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Eccentric Hamstring', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'SL Elevated Bridge', scheme: '2 x MAX', trackWeight: false },
          { letter: 'E2', name: 'Plank w/ Pull Through', scheme: '2 x 10', trackWeight: true },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Seated Goodmorning', scheme: '1 x 10', trackWeight: false },
          { letter: 'F2', name: 'Quadricep Fascial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 6 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3201-3204)
  {
    title: 'Volume + Acc Strength + Beach Body Boy',
    coachInstructions:
      'B Block: Athletes will remain at their station for all 8 Rounds, then have a minute to rotate stations. C Block: Max Rounds in 10min. D Block: Get em pumped out. Mods: B Block: Class 8-16 split class into A, B Group- give B group 10s to rotate in and then hit their 15s work from :35-:20. Classes >16 Have extra athletes on Sleds hop on a bike. Set Timer: A-:20, P-:10, C-8, F-1:30. C Block: RECOMMEND AN OPTION FOR EACH ATHLETE BASED ON THEIR GOALS AND LIMITATIONS.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/ or Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Volume',
            scheme: 'For Meters',
            detail: `Sled Sprint
Rower
Sledgehammer Strikes (alternate sides each round)

20s Work, 10s Rest, 8 Rounds, 90s Rotate
-Post total meters to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Acc Strength',
            scheme: 'Max Rounds 10 min',
            detail: `8ea Lateral Step Up
6ea SA Ring Row or 12 Ring Rows
10ea SL Hip Thrust
8 Straight Arm Pull Downs

Max Rounds in 10min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Beach Body Boy',
            scheme: 'For Completion',
            detail: `MAX Hammer Curls
MAX ea Miniband External Rotations
MAX time Hanging L Sit or 6" hold

3 Rounds (8min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 4:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 7 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3205-3208)
  {
    title: 'SA Landmine OH Press + HIIT',
    coachInstructions:
      'Mods: B Block: Have athletes focus on core tension and getting full overhead range of motion. C Block: Core needs to stay LOCKED during Push up hold. WU- Push Up 1x6. D Block: ALL OUT 30s. Mods: C Block: Group 1 will work on rounds: 1, 5, 9, 13 & 17. Set Timer: A=:30, P=:15, C=20, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - VT Press',
            scheme: 'For Completion',
            detail: `Equipment: Mini Band, Big Band, light set of Dumbbells

2:00 Banded Shoulder Mobility
20s TA Activation
10 Leg Lifts
5ea Plank Shoulder Taps
5ea Kneeling Thoracic Rotation
10 Mini Band Front Lift
10 Mini Band OH Press
5 HK DB OH Press
5 Front Raises
5 Cuban Press`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA Landmine Overhead Press', scheme: '5 x 8', trackWeight: true },
          { letter: 'B2', name: 'Pallof Press', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Incline Bench Reverse Flyes', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'SA DB External Rotation', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'HIIT- WG',
            scheme: 'For Calories',
            detail: `Groups of 4

Assault Bike

30s Work, 2:30 Rest, 5 Rounds
-Post total calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 8 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3209-3211)
  {
    title: 'Squat Strength + Cook The Gooses',
    coachInstructions:
      'B & C Block: Athletes will ONLY PERFORM ONE, either Back Squat or Goblet Squat and Core. Athletes should start light, bump up weight for 8 and then decide if they need to adjust for their last set of 10. Squats- Athletes need to rest 90s Between Sets to ensure adequate recovery. WU: Squat 1x8. D Block: Keep them moving here. E Block: encourage athletes to add weight to their calf raises for the lower volume. Max rounds in 6min.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Squat

5ea HK Hip Flexor Stretch
10 ea Static Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10 Goblet Squat`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '10, 8, 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: 'MAX, 8, 10', trackWeight: true },
          { letter: 'C2', name: 'Wall Pillar', scheme: '3 x 30 s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL GHR Curls', scheme: '3 x 10', trackWeight: false },
          { letter: 'D2', name: 'Teapots', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Cook The Gooses',
            scheme: 'Max Rounds 6 min',
            detail: `8 Banded 1 1/4 Squats
15 KB RDL
8ea 3-Way Deficit Calf Raises (add weight)

Max Rounds 6min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Seated Goodmorning', scheme: '1 x 15', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 9 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3212-3213)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will choose one Swoll Saturday or Aerobic Capacity. A & B Block: Athlete\'s can choose Upper or Lower Body focus based on what they missed during the week.',
    sections: [
      {
        header: 'UPPER FOCUS',
        exercises: [
          { letter: 'A1', name: 'DB Incline Row', scheme: '3 x 8', trackWeight: true },
          { letter: 'A2', name: 'Ring Row', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'LOWER FOCUS',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'SL Elevated Bridge', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Incline Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Lateral Step Up', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'Bench Adduction', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Debilitator',
            scheme: 'For Completion',
            detail: `10ea Banded Mountain Climbers
12ea DB Pass Under (Hollow hold passing dumbbell under bent legs)
10ea side Pallof Press
5 Hanging K2C (progress to Toes to Bar)

3 RFT`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Rower
Assault Bike

8:00 Work, 2:00 Rest, 1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── May 11 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3214-3216)
  {
    title: 'Pull + Push + Sore Core',
    coachInstructions:
      'B Block: Encourage athletes to increase weight each round. Focus on keeping a weight that athletes can control through full ROM, Core needs to stay locked!! Athletes should rest 60s between sets. Prone Plate Press- Light and Tight. WU: SA Row 1x6ea. C Block: WU: Push Up 1x8. Mods: D Block: Have athletes start pallof on separate sides each round. Hard 8min cap - keep em movin.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: mat, KB for marches/pull throughs/rows, miniband for upper body

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull Through
5 Good Mornings
10 Miniband Front Raise
10 Miniband Chest Press
8ea SA KB Scap Retractions
8ea SA KB Row
5ea Reverse Lunge w/ Leg Raise
10 Miniband Pronations
10 Miniband Supinations`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '4 x MAX', trackWeight: true },
          { letter: 'B2', name: 'Prone Plate Press', scheme: '4 x MAX', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: 'MAX, 10, 10', trackWeight: false },
          { letter: 'C2', name: 'DB Incline High Row', scheme: '10, MAX, MAX', trackWeight: true },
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

Max Rounds 8min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Open Book', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Clocks', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 12 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3217-3220)
  {
    title: 'SIT + DB Split Squat',
    coachInstructions:
      'B Block: This is a push, prep athletes to get after it. D Block: First working set should be the heaviest, keep weight the same for set 2, drop weight for set 3. WU: Split Squat Squat 1x6ea. Mods: B Block: Set Timer: A=:08, P=:12, C=20, F=1:30. For classes >16 have extra athletes on Bags perform Battle Rope Waves. Athletes will stay at their station for all 20 rounds, then have 90s to rotate to the next.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

8ea Worlds Greatest Stretch
30s ISO Glute Bridge
30s Hollow Hold
6ea Reverse Lunge
5ea SL RDL

Quick Feet Progression: 10s work, 5s rest (Scissors, LT Lead Buzzsaw, RT Lead Buzzsaw, Bunny Hops, Lateral Bunny Hops, In Outs, Scissors)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'SIT',
            scheme: 'For Calories',
            detail: `Assault Bikes
MB Chest Pass into Pillar
Heavy Bag Mash Up

8s Work, 12s Rest, 20 Rounds, 90s Rotate
-Post total Biked calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Active Recovery- 3min',
            scheme: 'For Completion',
            detail: `1:00 Supine Belly Breaths
10 Scap Wall Slides`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Split Squat', scheme: '6, MAX, 10', trackWeight: true },
          { letter: 'D2', name: 'Partner Hamstring Curls', scheme: '4, 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'SL Elevated Bridge', scheme: '2 x 10', trackWeight: true },
          { letter: 'E2', name: 'Renegade Row', scheme: '3 x 6', trackWeight: true },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Seated Goodmorning', scheme: '1 x 10', trackWeight: false },
          { letter: 'F2', name: 'Quadricep Fascial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 13 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3221-3224)
  {
    title: 'Volume + Find 5 Rep Maxes',
    coachInstructions:
      'B Block: Athletes will remain at their station for all 8 Rounds, then have a minute to rotate stations. C Block: Lets find some 5 Rep Maxes we can measure again later. Give athletes 10mins to find their 5 rep maxes in the listed movements. D Block: Get em pumped out. Mods: B Block: Class 8-16 split class into A, B Group- give B group 10s to rotate in and then hit their 15s work from :35-:20. Classes >16 Have extra athletes on Sleds hop on a bike. Set Timer: A-:20, P-:10, C-8, F-1:30. C Block: Encourage athletes to record their weights in TH here to compare later. Have athletes use KB\'s for sing arm rows, to keep DBs available for floor press. 10min cap! D Block: 6min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/ or Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Volume',
            scheme: 'For Meters',
            detail: `Sled Sprint
Rower
Sledgehammer Strikes (alternate sides each round)

20s Work, 10s Rest, 8 Rounds, 90s Rotate
-Post total meters to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'FIND 5 REP MAXES — 10MIN CAP',
        exercises: [
          { letter: 'C1', name: 'SA DB Floor Press', scheme: '1 x 5', trackWeight: true },
          { letter: 'C2', name: 'SL KB Hula', scheme: '1 x 5', trackWeight: true },
          { letter: 'C3', name: 'SA DB Row', scheme: '1 x 5', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Crowd Pleaser Pt 2',
            scheme: 'For Completion',
            detail: `10 DB Hammer Curls
MAX Band OH Tricep Extensions
MAX Suitcase Crunches

3 Rounds (6min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 6:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 14 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3225-3227)
  {
    title: 'SA Landmine OH Press Volume + HIIT',
    coachInstructions:
      'Mods: B Block: Have athletes focus on core tension and getting full overhead range of motion. Lots of volume with 6 sets, so keep weight moderate. D Block: ALL OUT 30s. Mods: C Block: Set Timer: A=:30, P=:15, C=20, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - VT Press',
            scheme: 'For Completion',
            detail: `Equipment: Mini Band, Big Band, light set of Dumbbells

2:00 Banded Shoulder Mobility
20s TA Activation
10 Leg Lifts
5ea Plank Shoulder Taps
5ea Kneeling Thoracic Rotation
10 Mini Band Front Lift
10 Mini Band OH Press
5 HK DB OH Press
5 Front Raises
5 Cuban Press`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA Landmine Overhead Press', scheme: '6 x 6', trackWeight: true },
          { letter: 'B2', name: 'HK ISO Pallof Press', scheme: '4 x 20 s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Incline Bench Reverse Flyes', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SA Band Pull Aparts', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'HIIT- WG',
            scheme: 'For Calories',
            detail: `Groups of 4

Assault Bike

30s Work, 2:30 Rest, 5 Rounds
-Post total calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 15 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3228-3231)
  {
    title: 'Squat Volume + Cook The Geese',
    coachInstructions:
      'B & C Block: Athletes will ONLY PERFORM ONE, either Back Squat or Goblet Squat and Core. Lots of volume with 6 sets, so keep weight moderate a weight they could do for 12 reps. Squats- Athletes need to rest 2:00 Between Sets to ensure adequate recovery. WU: none. If athletes finish before :30 after then they will perform the D Block. For athletes who finish after :30, prescribe active recovery (rockbacks & walking Mobility). D Block: ATHLETES WILL ONLY PERFORM D BLOCK IF THEY FINISH SQUATS EARLY (Before :30 after). Keep them moving here. E Block: encourage athletes to add weight to their calf raises for the lower volume. Max rounds in 8min.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Squat

5ea HK Hip Flexor Stretch
10 ea Static Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Goblet Squat`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '6 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '6 x 8', trackWeight: true },
          { letter: 'C2', name: 'ISO Birddog', scheme: '3 x 30 s', trackWeight: false },
        ],
      },
      {
        header: 'ONLY IF FINISHING EARLY ON SQUATS',
        exercises: [
          { letter: 'D1', name: 'SL GHR Curls', scheme: '3 x 6', trackWeight: false },
          { letter: 'D2', name: 'Wall Pillar', scheme: '3 x 20 s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Cook The Geese',
            scheme: 'Max Rounds 8 min',
            detail: `MAX Banded 1 1/4 Squats (bodyweight)
20 Frog Pumps
10ea 3-Way Deficit Calf Raises (add weight)

Max Rounds 8min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Seated Goodmorning', scheme: '1 x 15', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 16 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3232-3233)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will choose one Swoll Saturday or Aerobic Capacity. A & B Block: Athlete\'s can choose Upper or Lower Body focus based on what they missed during the week.',
    sections: [
      {
        header: 'UPPER FOCUS',
        exercises: [
          { letter: 'A1', name: 'Bench Press', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'A2', name: 'Band Pull Aparts', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'LOWER FOCUS',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'B2', name: 'Monster Holds', scheme: '3 x 30 s', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Lateral Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Ring Row', scheme: '3 x MAX', trackWeight: false },
          { letter: 'C3', name: 'Bench Adduction', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'D1', name: 'Hammer Curl', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'D2', name: 'Hammer Tricep Kickbacks', scheme: '2 x MAX @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `MAX Assault Bike 10:00
5:00 rotate
MAX yards Sled or MAX Distance Run 10:00`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── May 18 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3234-3237)
  {
    title: 'HBBS + Happy Little Intervals',
    coachInstructions:
      'B Block: Athlete may perform HBBS or Goblet squats w/ Deadbugs. Ensure athletes are starting using a weight they could do for 12-15 reps, then have them work up in weight. 60s Rest between sets. WU-2x6. C&D Block: Split the class into 2 groups, one group will start on "Station 1" the other will start on "Station 2", they will have 5min to complete MAX Rounds at each station then have 90s to rotate stations. Goal: 3-4 rnds. E Block: For Classes larger than 12- have extra athletes alternate between Jab Sprints and Battle Rope Waves. Athletes will stay at their station for all 4 Rounds before rotating. Mods: C&D Block: Set Timer: A-5:00, P-1:30, C-2, F-N/A. E Block: Set Time: A-:15, P-:15, C-4, F-:45.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for walks, 5-10lb weight for Steering Wheel Squats

20s TA Activation
5 Squat Rock backs
5ea Adductor Rock backs
5ea CL Dead bugs
5 4-Way Dead bugs
5ea World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 Banded Good mornings
5 Banded Squats
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'Banded 1¼ Squat', scheme: '1 x 6', trackWeight: false },
          { letter: 'C2', name: 'Band Lateral Walks', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: 'HK Suitcase Hold', scheme: '1 x 20 s', trackWeight: true },
          { letter: 'D2', name: 'Leg Lifts', scheme: '1 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Happy Little Intervals',
            scheme: 'For Calories',
            detail: `Jab Sprints
Assault Bike
MB Chest Pass Rotation

15s Work, 15s Rest, 4 Rounds, 45s Rotation
-Post total Assault Bike cals to Leaderboard`,
            tag: 'For Calories',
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
  // ── May 19 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3238-3240)
  {
    title: 'Pull + Hinge + Full-CC',
    coachInstructions:
      'B Block: Build up weight as they go. WU-1x6ea SA DB Row. C Block: Kneeling Knee Progression-Athletes may use Ring assisted or Band assisted variation. WU- 1x8ea SL RDL. D Block: Athletes will have 60s at each station to complete their work and move to the next station. Mods: D Block: Set Timer: A-1:00, P-0:00, C-15, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Prep',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband, KB for Pull through

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5ea Reverse Lunge w/ Leg Raise
10 Ring Rows
8 Good Mornings`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'DB Floor Press/Flies', scheme: '4 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL RDL', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Kneeling Knee Extension Progression', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full-CC',
            scheme: 'For Completion',
            detail: `40yd Sled Sprint
MAX Push Ups
8ea SS Goblet Squats
40yd Farmer Carry
Rest

3 Rounds
Athletes have 60s to complete the station and get to the next
Set Timer: A=1:00, P=0:00, C=15, F=N/A`,
            tag: 'For Completion',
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
  // ── May 20 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3241-3243)
  {
    title: 'Aerobic Capacity + Full Body CC',
    coachInstructions:
      'B & C Block: Athletes will ONLY PERFORM EITHER B or C Block. Get B Block group started while having C Block group warms up. Both groups will finish on the same timer. C Block: WU- 1x8 DB Hex Press, 1x5ea Walking Lunge, 1x8 Ring Face Pulls. Mods: Set Timer: A-3:00, P-1:00, C-6.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment: Mat

2:00 Bike/Jump Rope/or 7/11 Run
then Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Meters',
            detail: `Assault Bike
Rower
Mixed Carry (alternate every 20yds)

3:00 Work, 1:00 Rotate, 2 Rounds
-Post Total Meters Rowed to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Full Body CC',
            scheme: 'Max Rounds 20 min',
            detail: `12 DB Hex Press
12 Ring Face Pulls
10ea 30-Degree Walking Lunge
25ea Heel Touches

Max Rounds in 20min
-Post Rounds completed to Leaderboard`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Crumper',
            scheme: 'For Time',
            detail: `10 Reverse Crunches
30s Hollow Hold
10ea KB Teapots

3 RFT 6min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Coach Discretion Cool-Down', scheme: 'For Completion', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 21 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3244-3246)
  {
    title: 'Hinge + Push + Full Body CC',
    coachInstructions:
      'B Block: Encourage athletes to start light and focus on tempo/Range of Motion. 60s Rest between Rounds. WU- 1x8 BB Hip Thrust. C Block: Keep athletes moving here, quick block. WU- 1x8 Ring Rows, 1x6ea SA DB FP. D Block: MAX Rounds in 12min. Athletes can change the focus of this block from more cardio (by keeping weights lighter and moving quickly-4/5 Rounds) to Strength (going heavier and getting less rounds- 3/4 Rounds). goal: 3-5 Rounds. Mods: C Block: Ensure athletes are maintaining a Neutral Wrist on Ring Rows. Encourage athletes to challenge themselves on Ring Rows by increasing their angle.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev Lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'DB Quadruped Hip Extension', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Floor Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Ring Row', scheme: '3 x 8', trackWeight: false },
          { letter: 'C3', name: '6 Inch Holds', scheme: '3 x 20 s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full Body CC',
            scheme: 'Max Rounds 12 min',
            detail: `20yd Explosive Sled Chest Press
10 GHR Curls
20yd ea Suitcase Carry
10ea HK SA Band Lat Pull

MAX Rounds 12min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 22 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3247-3250)
  {
    title: 'DB Incline Bench + Two-Station Volume',
    coachInstructions:
      'B Block: WU-1x10 DB Incline Bench. C&D Block: EVERYONE will start on Station 1, complete their 3 rounds and then have 90s to Rotate to Station 2. Group people using similar weights on the same bench (ex: This bench is for 30-45lbs). WU- Incline Row 1x10. Mods: B Block: Athletes may progress to BB Incline Bench Press as needed. C&D Block: For classes larger than 18, Split the group and have some start at station 2- in this case the benches will be occupied and we will perform Supermans on the floor. Set Timer: A-:30, P-:15, C-9, F-1:30. E Block: Move Rowers to the front of the gym, for quick rotation time. For Classes Larger than 18 athletes can alternate between Bike and Rower. Set Timer: A-:30, P-:15, C-9, F-1:30.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility',
            scheme: 'For Completion',
            detail: `Equipment: DB for SA Row, Band for Pull Aparts

30s OH Ring OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through
10 Goodmornings
10 Squats
8ea SA Scap Retractions
8ea SA Row

2 Rounds
10 Push Ups
10 Band Pull Aparts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Suitcase Crunch', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          {
            letter: 'C',
            name: 'Station 1',
            scheme: 'For Completion',
            detail: `DB Incline Row
Miniband External Rotations
Rest

30s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          {
            letter: 'D',
            name: 'Station 2',
            scheme: 'For Completion',
            detail: `Bench ISO Superman
Hollow Hold
Rest

30s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Row N Throw',
            scheme: 'For Completion',
            detail: `Rower
MB Chest Pass into Pillar
Rest

30s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 23 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3251-3253)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Deadbugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Barbell Floor Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Elevated Bridges', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Ring Face Pulls', scheme: '3 x 8', trackWeight: false },
          { letter: 'D2', name: 'Band Lateral Walks', scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'DB V Raise', scheme: '3 x 12', trackWeight: true },
          { letter: 'D4', name: 'V-Ups', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'E1', name: 'Hammer Curl', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'E2', name: 'Hammer Tricep Kickbacks', scheme: '2 x MAX @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Rower
Assault Bike

2:00 Work, 1:00 Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 25 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3254-3257)
  {
    title: 'HBBS + Go, Go, Go Bike Sprints',
    coachInstructions:
      'B Block: Athlete may perform HBBS or Goblet squats w/ 20s ea Side pillar. Ensure athletes are starting using a weight they could do for 12-15 reps, then have them work up in weight. Drop weight for final burnout set. 60s Rest between sets. WU- HBBS 2x6. C&D Block: Split the class into 2 groups, one group will start on "Station 1" the other will start on "Station 2", they will have 5min to complete MAX Rounds at each station then have 90s to rotate stations (Goal 3 rnds). E Block: Athletes will stay on their bike for 3 rounds of 10s W, 10s R, then will have 10s to switch who is on the bike. Once everyone has completed their 3 Rounds, repeat once more. Mods: C&D Block: Set Timer: A-5:00, P-1:30, C-2, F-N/A. E Block: (9min to complete) Set Timer: A-:10, P-:10, C-3, F-:10.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband for walks, 5-10lb weight for Steering Wheel Squats

20s TA Activation
5 Squat Rock backs
5ea Adductor Rock backs
5ea CL Dead bugs
5 4-Way Dead bugs
5ea World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 Banded Good mornings
5 Banded Squats
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '8, 8, 12', trackWeight: true },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'SL Hip Thrust', scheme: '1 x 8', trackWeight: true },
          { letter: 'C2', name: 'Banded Forward And Reverse Walks', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: '4 Way Dead Bug', scheme: '1 x 10', trackWeight: false },
          { letter: 'D2', name: 'Pallof Press', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Go, Go, Go - Assault Bike Sprints',
            scheme: 'For Calories',
            detail: `Assault Bike Sprints
Up to 4 people per Bike

10s Work, 10s Rest, 3 Rounds, 10s for the next person to hop on

2 Rounds (~9min)
-Post total Calories to Leaderboard`,
            tag: 'For Calories',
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
  // ── May 26 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3258-3260)
  {
    title: 'Pull + Push + Full-CC',
    coachInstructions:
      'B Block: Drop weight for Final set (use as burnout). Even if athletes are doing pushups from the knees I want to challenge them to add some weight, unless they have pre-existing shoulder issues. Ensure hand/wrist/elbow positioning is locked in. WU-1x6ea SA DB Row, 1x8 Push Ups. C Block: Keep athletes moving here, quick block. WU- 1x5ea Step Up, 1x5ea SL RDL. D Block: Have athletes keep it light and quick on this block. 4 RFT- 15min cap. Mods: B Block: Push Up Progression- Barbell, Knees, Toes, Weighted.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottman Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '6, 6, 12', trackWeight: true },
          { letter: 'B2', name: 'Weighted Push Ups', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Step Up', scheme: '2 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '2 x 8', trackWeight: true },
          { letter: 'C3', name: 'Monster Holds', scheme: '2 x 20 s', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full-CC',
            scheme: 'For Time',
            detail: `20yd Explosive Sled Chest Press
10ea SL Elevated Bridge
40yd MB Squat to Chest Pass (intermittent weather- 20 MB Chest Pass in to Pillar)
12 Ring Row

4 RFT - 15min cap`,
            tag: 'For Time',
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
  // ── May 27 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3261-3264)
  {
    title: 'Aerobic Capacity / HIIT + Core Ladder',
    coachInstructions:
      'B & C Block: Athletes will ONLY PERFORM EITHER B or C Block. Set Timer for HIIT Group, Aerobic Capacity Group will Rotate at the same time as HIIT Group. Mods: Set Up Notes: Rowers to the front of the gym; Assault Bike off the edge of the carpet; Speed Ladders outside; 4 Ropes on Main floor. Set Timer: A-:20, P-:10, C-8, F-1:00. E Block: 20-30-40, 40-30-20. Up and back Down the Ladder For Time.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment: Mat

2:00 Bike/Jump Rope/or 7/11 Run
then Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Calories',
            detail: `Rower
Suitcase Carry (switch every 20yds)
Speed Ladder (Coaches choice, give 4-5 different options)
MB Squat to Chest Pass (intermittent weather- Chest pass into pillar)

4:00 Work, 1:00 Rotate, 1 Round
-Post Assault Bike calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'HIIT',
            scheme: 'For Yards',
            detail: `Assault Bike
Sled Push
Rope Slams
Jab Sprints

20s Work, 10s Rest, 8 Rounds, 1:00 Rotate
-Post Sled distance to Leaderboard`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Ladder 2.0',
            scheme: 'For Time',
            detail: `20 V-Ups (or Leg Lifts)
30 Suitcase Crunches
40 Reverse Crunches

Up and back Down the Ladder For Time (8min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Coach Discretion Cool-Down', scheme: 'For Completion', trackWeight: false },
          { letter: 'F', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 28 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3265-3267)
  {
    title: 'BB Hip Thrust + Full Body CC',
    coachInstructions:
      'B Block: Encourage athletes to start light and focus on tempo/Range of Motion. 60s Rest between rounds. WU- 1x8 BB Hip Thrust. C Block: Have athletes limit ROM on KB Teapots to about 3" or just above the knee. Keep athletes moving here, quick block. D Block: 30s Work, 15s Rotate, 3 Rounds. Mods: C Block: Ensure athletes are maintaining a Neutral Wrist on High Rows. D Block: Front Rack Carry- Keep weight light enough they can make it 40yds in the 30s. Set Timer: A-:30, P-:15, C-12, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev Lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Band Lateral Walks', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Incline High Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'DB Cluster Floor Press', scheme: '3 x 5', trackWeight: true },
          { letter: 'C3', name: 'Teapots', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full Body CC',
            scheme: 'For Completion',
            detail: `Floor Pull Overs
GHR Curls
Rower
KB Front Rack Carry

30s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 29 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3268-3271)
  {
    title: 'DB Incline Bench + Upper/Core + Team Sleds',
    coachInstructions:
      'B Block: Athletes should aim for no more than 12 reps on their MAX set. WU-1x10 DB Incline Bench. C Block: Rows- pick a challenging weight you could do 10 reps with. EVERYONE will start on Station 1 and then have 90s to Rotate to Station 2. D Block: Up to 5 people per sled. Teams get to choose from the following weights: 15lbs, 25lbs, 45lbs, or 90lbs. 6min MAX Yards. -Have athletes record their Teams total Yards in the NE Corner of the gym in Chalk. Mods: B Block: Athletes may progress to BB Incline Bench Press as needed. C Block: For classes larger than 18, Split the group and have some start at station 2- in this case the benches will be occupied and we will perform ISO Supermans on the floor. Set Timer: A-:30, P-:15, C-9, F-1:30.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility',
            scheme: 'For Completion',
            detail: `Equipment: DB for SA Row, Band for Pull Aparts

30s OH Ring OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through
10 Goodmornings
10 Squats
8ea SA Scap Retractions
8ea SA Row

2 Rounds
10 Push Ups
10 Band Pull Aparts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'B2', name: 'Dragonflies', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Upper/Core',
            scheme: 'For Weight',
            detail: `Station 1: 8 DB Incline Row, 12 Band Pull Aparts, Rest
30s Work, 15s Rotate, 3 Rounds

90s to switch Stations

Station 2: Pillar, ISO Bench Supermans, Plank w/ Pull Through
30s Work, 15s Rotate, 3 Rounds
-Post DB Incline Row weight to Leaderboard`,
            tag: 'For Weight',
            trackWeight: true,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Team Sleds',
            scheme: 'For Yards',
            detail: `Up to 5 people per Sled
Teams can choose from following weights: 15lbs, 25lbs, 45lbs, or 90lbs

6min MAX Yards Sled Sprint
-Have teams record total Yards in NE Corner in Chalk`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── May 30 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3272-3274)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Deadbugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Staggered Stance Hex Bar Deadlift', scheme: '3 x 6', trackWeight: true },
          { letter: 'B2', name: 'SL Hip Thrust', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Cluster DB Bench Press', scheme: '3 x 5', trackWeight: true },
          { letter: 'C2', name: 'Chin Ups', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Ring Row', scheme: '3 x 8', trackWeight: false },
          { letter: 'D2', name: 'Monster Holds', scheme: '3 x 20 s', trackWeight: true },
          { letter: 'D3', name: 'Partial DB Lateral Raise', scheme: '3 x 12', trackWeight: true },
          { letter: 'D4', name: 'Russian Twist', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'E1', name: 'SA Supinated Bicep Curl', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'E2', name: 'Band Tricep Pushdown', scheme: '2 x MAX @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Sled
Rower

4:00 Work, 2:00 Rotate, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
]

const JUNE: ProgramDay[] = [
  // ── Jun 1 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3275-3278)
  {
    title: 'HBBS + Bob and Weave',
    coachInstructions:
      'B Block: Athlete may perform HBBS or Goblet squats w/ 20s ISO Pallof Press ea side. Ensure athletes are starting using a weight they could do for 12-15 reps, then have them work up in weight. Drop 10lbs for the Second MAX set- technical Failure is failure -then have them add the weight back on for the final set. MAX Reps should be no less than 8 reps and no more than 15. 60s Rest between sets. WU-2x6. C Block: WU- 1x8ea SL HT. Mods: D Block: (10min to complete) Classes Larger than 12 have extra athletes on Bags perform MB Chest pass into Pillar. Classes Larger than 18 Extra athletes on Rowers can use Bikes as well and Extra athletes on Bags will perform MB Chest Pass into Pillar. Set Time: A-:45, P-:15, C-2, F-1:00.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for walks, 5-10lb weight for Steering Wheel Squats

20s TA Activation
5 Squat Rock backs
5ea Adductor Rock backs
5ea CL Dead bugs
5 4-Way Dead bugs
5ea World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 Banded Good mornings
5 Banded Squats
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '8, MAX, 8', trackWeight: true },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'SL Hip Thrust', scheme: '1 x 12', trackWeight: true },
          { letter: 'C2', name: 'Miniband Side Lying Hip Abductions', scheme: '1 x 10', trackWeight: false },
          { letter: 'C3', name: 'GHR Rollout', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Bob And Weave',
            scheme: 'For Meters',
            detail: `Heavy Bag Mash Up (>12 give MB Chest Pass into Pillar option)
Duck Unders
Rower (>18 athletes can use Bike or Rower)

45s Work, 15s Rest, 2 Rounds, 1:00 Rotate (~10min)`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 2 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3279-3281)
  {
    title: 'Pull + Hinge + Full-CC',
    coachInstructions:
      'B Block: Have athletes pick a weight they can get between 8-15 reps with. TECHNICAL FAILURE IS FAILURE. MAX Reps should be no less than 8 reps and no more than 15. 60s Rest between sets. WU-1x6ea SA LM Row. C Block: Keep them moving here, quick block. WU- 1x5ea Lateral SS, 1x5ea SL RDL. D Block: Keep it light and keep moving. 4 RFT- 15min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottman Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA Landmine Row', scheme: '10, 10, MAX', trackWeight: true },
          { letter: 'B2', name: 'DB Floor Fly', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Lateral Split Squat', scheme: '2 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '2 x 6', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full-CC',
            scheme: 'For Time',
            detail: `20yd Sled Pull
6ea Renegade Row w/Push up
10ea Stationary Bear Crawl (or 40yd Bear Crawl)
10ea SL Elevated Bridge

4 RFT - 15min cap`,
            tag: 'For Time',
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
  // ── Jun 3 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3282-3284)
  {
    title: 'Aerobic Capacity + Full Body CC',
    coachInstructions:
      'B & C Block: Athletes will ONLY PERFORM EITHER B or C Block. Get B Block group started while having C Block group warms up. Both groups will finish on the same timer. C Block: WU- 1x8 DB Hex Press, 1x5ea Walking Lunge, 1x8 Ring Face Pulls. Mods: B Block: Set Timer: A-1:00, P-:30, C-12.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment: Mat

2:00 Bike/Jump Rope/or 7/11 Run
then Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Meters',
            detail: `Assault Bike
Rower
Sled Sprint

1:00 Work, 30s Rotate, 4 Rounds
-Post Total Meters Rowed to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Full Body CC',
            scheme: 'Max Rounds 18 min',
            detail: `10 Push Ups
12 Straight Arm Lat Pull
10ea Split Squats
40yd Farmer Carry

Max Rounds in 18min
-Post Rounds completed to Leaderboard`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Debilitator',
            scheme: 'For Completion',
            detail: `10ea Banded Mountain Climbers
12ea DB Pass Under
10ea side Pallof Press
5 Hanging K2C (progress to Toes to Bar)

3 RFT (8min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Coach Discretion Cool-Down', scheme: 'For Completion', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 4 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3285-3287)
  {
    title: 'BB Hip Thrust + Pull + Full Body CC',
    coachInstructions:
      'B Block: Encourage athletes to start light and focus on tempo/Range of Motion. TECHNICAL FAILURE IS FAILURE- have athletes keep weight the same for set 1 and 2 and then drop weight for final set, if set 2 was less than 12. 60s Rest between Sets. WU- 1x8 BB Hip Thrust. C Block: WU- 1x8 SA Rows, 1x6 DB Hex Press. D Block: Goal Rounds: 2-3. MAX Rounds in 10min. Mods: C Block: Ensure athletes are maintaining a Neutral Wrist on Rows.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev Lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '10, MAX, 12', trackWeight: true },
          { letter: 'B2', name: 'Wall Tib Raise', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA KB Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'DB Hex Press', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full Body CC',
            scheme: 'Max Rounds 10 min',
            detail: `8 Bench Pull Overs
6ea SL GHR Curls
12/10/8/ or 6cal Assault Bike (~30s)
6ea Step Up

MAX Rounds 10min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 5 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3288-3291)
  {
    title: 'DB Incline Bench + MB Toss Relay',
    coachInstructions:
      'B Block: Athletes should choose a weight that they can perform between 8-15 reps. Athletes should get no more than 10 reps on final set. WU-1x10 DB Incline Bench. D Block: Up to 4 people per team. Mods: B Block: Athletes may progress to BB Incline Bench Press as needed. C Block: Have athletes limit ROM on KB Teapots to about 3" or just above the knee. D Block: If workout is running too long, cut to 2 Rounds. Teams of 4 Race. First person will perform there 40yd Chest Press Throw, and then proceed to their 15 Suitcase Crunches while the next member begins their Chest Press Throw, other to members of the team are resting. Every member of the team will complete this 3 times through. Every team besides the winners owe 20 Push Ups.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility',
            scheme: 'For Completion',
            detail: `Equipment: KB for SA Row & Pull Through, Band for Pull Aparts

30s OH Ring OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through
10 Goodmornings
10 Squats
8ea SA Scap Retractions
8ea SA Row

2 Rounds
10 Push Ups
10 Band Pull Aparts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '4 x MAX', trackWeight: true },
          { letter: 'B2', name: 'Hollow Rolls', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'HK SA Band Row', scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'Banded Wall Slides', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Teapots', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'MB Toss Relay',
            scheme: 'For Yards',
            detail: `Teams of 4 - group teams based on weight of ball (30lb, 20lb, 15lb, or 10lb)

40yd MB Squat to Chest Press Throw
15 Suitcase Crunches

3 Rounds (Every team besides the winners owe 20 Push Ups)`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 6 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3292-3294)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Deadbugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '4 x 6', trackWeight: true },
          { letter: 'B2', name: 'DB Incline Row', scheme: '3 x MAX', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Split Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'GHR Curls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Staggered Stance Goblet Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Band Pull Aparts', scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'Eccentric Hamstring', scheme: '3 x 6', trackWeight: false },
          { letter: 'D4', name: 'Cuban Press', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'E1', name: 'Eccentric Hammer Curl', scheme: '2 x 8', trackWeight: true },
          { letter: 'E2', name: 'Ring Tricep Extension', scheme: '2 x 12 @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `40yd ea Front Rack Carry
30/20/or 10cal Assault bike (~2:00)

3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 8 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3295-3297)
  {
    title: 'CG Bench Press + Bag, Ball, Bike & Bermuda Triangle',
    coachInstructions:
      'B Block: Have athletes start with a weight they can do for 12 reps and add weight as reps go down. WU- 2x5 CG Bench Press, 1x8 BPA. C Block: Encourage athletes to challenge their SL Squat by going to a lower box than usual or add weight. WU- 1x8ea SL LM HT, 1x5ea SL Squat. D Block: Keep it Quick. 10s Work, 10s Rest, 3 Rounds, 45s to Rotate Stations. Mods: C Block: Athletes can sub Rollouts for Ring Fallouts. D Block: Keep them moving quick here. Set Timer: A-:10, P-:10, C-3, F-:45.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - HZ Press',
            scheme: 'For Completion',
            detail: `Equipment: Miniband, Dumbbell for lateral raise

10yd A Skips
10yd Lunge w Twist
5 Ipsilateral Deadbugs
5 4-Way Deadbugs
5ea Plank Shoulder Tap
20s ea Side Pillar
10 Mini Band Front Lift
10 Mini Band Chest Press
10yd or 6rep Inchworm
10 DB Front Raise
10 DB Floor Fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Close Grip Bench Press', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'B2', name: 'Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Squat To Box', scheme: '3 x 6', trackWeight: false },
          { letter: 'C2', name: 'SL LM Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'GHR Rollout', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Bag, Ball, Bike & Bermuda Triangle',
            scheme: 'For Completion',
            detail: `Heavy Bag Mash Up
MB Chest Pass into Pillar
Assault Bike
Core Triangle (Rnd 1: Mountain Climbers, Rnd 2: Suitcase Crunches, Rnd 3: Ab Bikes)

10s W, 10s R, 3 Rounds, 45s Rotate`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jun 9 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3298-3300)
  {
    title: 'Eccentric Hamstring + KB Sumo + Partner Core',
    coachInstructions:
      'B Block: Eccentric Hamstrings- Encourage athletes to challenge their time under tension, shoot for 4s descent. KB Sumo DL- Keep weight Light and focus on controlled hip drive. 60s Rest between Sets. WU- 1x8 KB Sumo DL. C Block: Lateral Box Step down- athletes with pre-existing knee issues may want to start with Plate step downs. Have athletes progress Pillar to Pillar Body Saw as needed. WU- 1x5ea Step down. D Block: One partner will complete their Pallofs and the other partner will be in a Monster hold for as long as it takes them to finish. Partners can both take a quick breather while Pallof switches sides. 4 RFT 8min cap. Mods: D Block: Set Timer: A-:20, P-:10, C-8, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev Lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Eccentric Hamstring', scheme: '4 x 5', trackWeight: false },
          { letter: 'B2', name: 'KB Sumo Deadlift', scheme: '4 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Lateral Box Step Down', scheme: '3 x 6', trackWeight: true },
          { letter: 'C2', name: 'Deficit Calf Raise', scheme: '3 x 15', trackWeight: false },
          { letter: 'C3', name: 'Pillar', scheme: '3 x 30 s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Partner Core',
            scheme: 'For Time',
            detail: `8ea ISO Pallof Split Squat
Monster Hold

4 RFT (8min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 10 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3301-3303)
  {
    title: 'Hybrid Athlete + Show Stopper',
    coachInstructions:
      'A Block: Have athletes aim for no more than 2 minutes a station. B Block: Zott\'s Curls- MAX reps should be no more than 15 reps and no less than 8. Ring Tricep Extensions- can be modified to Banded SA Kickbacks for athletes with pre-existing elbow issues. Mods: B Block: Athletes should choose their Bike calories based on their MAX Rpms: 30cal= 110+ rpms, 25cal= 90-110 rpms, 20cal= 80-90 rpms, 15cal= <80 rpms. Load the Sleds with the following weights: 15lbs, 25lbs, 45lbs, or 90lbs.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment: Mat

2:00 Bike, Rower, 7-11 Run, or Coach led Quick Feet

5ea Worlds Greatest Stretch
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
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Hybrid Athlete',
            scheme: 'Max Rounds 25 min',
            detail: `30/25/20/ or 15cal Assault Bike
6ea Renegade Row w/ Pushup (or 6ea SA Rows + 6 push ups)
500/400/ or 300m Row
20 KB Deadlifts
60yd Sled Push

MAX Rounds in 25min`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Show Stopper',
            scheme: 'For Time',
            detail: `MAX Zott's Curls (8-15 reps)
12 Ring Tricep Extensions
15ea SL Deficit Calf Raises
15 Wall Tib Raises

3 RFT 8min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'D', name: 'Coaches Discretion Cool-Down', scheme: 'For Completion', trackWeight: false },
          { letter: 'E1', name: 'Adductor Rockback', scheme: '1 x 10', trackWeight: false },
          { letter: 'E2', name: 'HK Dynamic Hip Flexor Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Door Overhead Stretch', scheme: '1 x 1:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 11 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3304-3307)
  {
    title: 'Pull + Two-Station + Shoulder Holder',
    coachInstructions:
      'B Block: ATHLETES WILL ONLY PERFORM ONE- Either Alternating Incline Row OR Chin Ups. Have athletes start with a weight they can get between 8-12 reps with. TECHNICAL FAILURE IS FAILURE. MAX Reps should be no less than 8 reps and no more than 15. 60s Rest between sets. WU- 1x8ea Alt Incline Row or 1x3 Ring Floor Chin Ups. C&D Block: Split the class into 2 groups, one group will start on "Station 1" the other will start on "Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations (Goal 3 rnds). Keep them moving here, quick block. E Block: Keep it Light and Tight. Mods: B Block: ATHLETES ONLY PERFORM ONE either incline Row or Chin Ups. If athletes can perform more than 8 body weight chin ups, suggest they add weight via weight belt or Med Ball. C&D Block: Set Timer: A-7:00, P-1:30, C-2, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottman Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Alternating Incline Row', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: '8, 8, MAX', trackWeight: false },
          { letter: 'B3', name: 'Leg Lifts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '1 x 8', trackWeight: false },
          { letter: 'C2', name: 'Roller Wall Slides', scheme: '1 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: 'Incline Bench Reverse Flyes', scheme: '1 x 10', trackWeight: true },
          { letter: 'D2', name: 'Hollow Rock', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Shoulder Holder',
            scheme: 'For Time',
            detail: `12ea side SA Band Internal Rotations
15s ISO Miniband External Rotation
12 Prone Plate Press

3 RFT`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 12 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3308-3310)
  {
    title: 'DB FFE Split Squat + Z-Press + Ocean Traverse',
    coachInstructions:
      'B Block: Athletes should aim for 6-10 reps on their MAX set, drop 5-10lbs for their final set of 12. WU-1x6ea FFE SS. C Block: WU-1x8 DB Z-Press, 1x5ea SL GHR Curl. D Block: 15s Work, 15s switch rower, 3 Rounds. Mods: B Block: Athletes with pre-existing knee issues may perform step up or Split squats in place of FFE SS. C Block: Foam Roller Figure 8\'s- Athletes can use a Roller or progress to a light Dumbbell (5-10lbs). D Block: Set Timer: A-:15, P-:15, C-12, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5ea HK Hip Flexor Stretch
5ea Plank w/ Shoulder tap
5ea CL Deadbugs
20s ISO Glute Bridge
3ea Birddogs w/ Ankle Circles
2x5 Push Ups
20s ea ISO Airplane
5ea Lateral Lunge
5ea SL RDL
10ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB FFE Split Squat', scheme: '12, MAX, 12', trackWeight: true },
          { letter: 'B2', name: 'SA KB Row', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Z-Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'SL GHR Curls', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Foam Roller Figure 8s', scheme: '3 x 8', trackWeight: false },
          { letter: 'C4', name: 'Bench Adduction', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Ocean Traverse',
            scheme: 'For Meters',
            detail: `4 Person Teams

Rower

15s W, 15s switch, 3 Rounds

For groups less than 4, have them rotate as if they have a 4th, so there may be no one going for some intervals.
-Post Teams total Meters to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jun 13 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3311-3313)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Deadbugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'FFE Reverse Lunge', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'GHR Curls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Slight Decline DB Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'DB Bent Over Row', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL Elevated Bridge', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Bent Over DB Y\'s', scheme: '3 x 10', trackWeight: true },
          { letter: 'D3', name: 'SL RDL', scheme: '3 x 8', trackWeight: true },
          { letter: 'D4', name: 'MA Lateral Raises', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Core Simmer',
            scheme: 'For Completion',
            detail: `MAX Hollow Hold
MAX Pillar

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `200yd Sled
2000/1500/ or 1000m Row`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 15 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3314-3316)
  {
    title: 'Close Grip Bench + SL Squat + Sisyphus Sleds',
    coachInstructions:
      'B Block: Have athletes start with a weight they can do for 10 reps, work up in weight and then drop 10lbs for MAX Set. Technical Failure is FAILURE. WU- 2x5 CG Bench Press, 1x8 Reverse Fly. C Block: If athletes can perform more than 12 reps, progress with a Med Ball between the knees. Progress SL Squat by lowering box or adding weight. WU- 1x8ea SL LM HT, 1x5ea SL Squat. D Block: Keep it Quick, athletes should try to make the full 20yds in 10s. Set up sleds with the following weights (15lbs, 25lbs, 45lbs, 90lbs)- can adjust weights if not needed in smaller classes. Mods: C Block: Athletes can sub Hanging K2C for Lying Reverse Crunches. D Block: Group one will go on Rounds 1, 5, 9, 13, 17. Set Timer: A-:10, P-:10, C-20, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - HZ Press',
            scheme: 'For Completion',
            detail: `Equipment: Miniband, Dumbbell for lateral raise

10yd A Skips
10yd Lunge w Twist
5 Ipsilateral Deadbugs
5 4-Way Deadbugs
5ea Plank Shoulder Tap
20s ea Side Pillar
10 Mini Band Front Lift
10 Mini Band Chest Press
10yd or 6rep Inchworm
10 DB Front Raise
10 DB Floor Fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Close Grip Bench Press', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'B2', name: 'Reverse Fly', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Squat To Box', scheme: '3 x 6', trackWeight: false },
          { letter: 'C2', name: 'SL LM Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Hanging Knees To Chest', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Sisyphus',
            scheme: 'For Completion',
            detail: `4 People per sled (more than 16, have extras hop on the bike)

20yd Sled Sprints

10s W, 10s switch, 5 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jun 16 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3317-3319)
  {
    title: 'Eccentric Hamstring + KB Sumo + Tabata Core',
    coachInstructions:
      'B Block: Eccentric Hamstrings- Encourage athletes to challenge their time under tension, shoot for a 4s descent. KB Sumo DL- Keep weight Light and focus on controlled hip drive. 60s Rest between Sets. WU- 1x8 KB Sumo DL. C Block: Lateral Box Step down- athletes with pre-existing knee issues may want to start with Plate step downs. WU- 1x5ea Step down. D Block: Athletes uncomfortable in Bear Crawl Position may sub them for Tibata Pillar. 20s Work, 10s Rest, 8 Rounds. Mods: D Block: Set Timer: A-:20, P-:10, C-8, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev Lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Eccentric Hamstring', scheme: '3 x 8', trackWeight: false },
          { letter: 'B2', name: 'KB Sumo Deadlift', scheme: '3 x 15', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Lateral Box Step Down', scheme: '4 x 8', trackWeight: true },
          { letter: 'C2', name: 'Banded Ankle Dorsiflexion', scheme: '4 x 15', trackWeight: false },
          { letter: 'C3', name: 'Hollow Holds', scheme: '4 x 30 s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Tabata Core',
            scheme: 'For Completion',
            detail: `Banded Stationary Bear Crawl (or Pillar)

20s W, 10s R, 8 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 17 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3320-3322)
  {
    title: 'Viking Shuffle + Blackjack',
    coachInstructions:
      'B Block: Have athletes aim for around 30s a station. 4 RFT 20min cap. Mods: B Block: Athletes can progress Rower to 20yd Sled Rope Pull for a harder push. Athletes can sub Bear Crawls for 8ea Bird dogs. Load the Sleds with the following weights 15lbs, 25lbs, 45lbs, or 90lbs.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment: Mat

2:00 Bike, Rower, 7-11 Run, or Coach led Quick Feet

5ea Worlds Greatest Stretch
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
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Viking Shuffle',
            scheme: 'For Time',
            detail: `6ea SA Ring Row (Give option to progress to 20yd Sled Rope Pull)
20yd Bear Crawl (or 8ea Bird dogs)
6ea Goblet Walking Lunge (or Bodyweight)
200/150/ or 100m Row
5ea Kneeling T-Spine Rotations

4 RFT 20min Cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Blackjack',
            scheme: 'For Completion',
            detail: `1 Bicep 21's
21 Band Tricep Pushdowns
21ea Side Heel Touches`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'D', name: 'Coaches Discretion Cool-Down', scheme: 'For Completion', trackWeight: false },
          { letter: 'E1', name: 'Adductor Rockback', scheme: '1 x 10', trackWeight: false },
          { letter: 'E2', name: 'HK Dynamic Hip Flexor Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Door Overhead Stretch', scheme: '1 x 1:00', trackWeight: false },
          { letter: 'E4', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 18 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3323-3326)
  {
    title: 'Pull + Two-Station + Shoulder Holder',
    coachInstructions:
      'B Block: ATHLETES WILL ONLY PERFORM ONE- Either Incline Row OR Chin Ups. Have athletes start with a weight they can get between 8-12 reps with. TECHNICAL FAILURE IS FAILURE. MAX Reps should be no less than 6 reps and no more than 15. 60s Rest between sets. WU- 1x8ea Incline Row or 1x3 Ring Floor Chin Ups. C&D Block: Split the class into 2 groups, one group will start on "Station 1" the other will start on "Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations (Goal 3 rnds). Keep them moving here, quick block. E Block: Keep it Light and Tight. Mods: B Block: ATHLETES ONLY PERFORM ONE either DB Incline Row OR Chin Ups. If athletes can perform more than 6 body weight chins ups, suggest they add weight via weight belt or Med Ball. C&D Block: Athlete can progress push ups by adding band or weight. Set Timer: A-7:00, P-1:30, C-2, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottman Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Row', scheme: '10, MAX, 10', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: 'MAX, 6, 6', trackWeight: false },
          { letter: 'B3', name: 'Seated Cone Leg Lifts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '1 x 8', trackWeight: false },
          { letter: 'C2', name: 'Quadruped Banded Shoulder Clocks', scheme: '1 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: 'Bent Over Band Pull Apart', scheme: '1 x 12', trackWeight: false },
          { letter: 'D2', name: 'Banded SL Reverse Crunch', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Shoulder Holder',
            scheme: 'For Completion',
            detail: `12ea SA Band External Rotation
12 DB Floor Fly
10 Prone Plate Press

2-3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 19 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3327-3329)
  {
    title: 'DB FFE Split Squat + Pick Your Poison',
    coachInstructions:
      'B Block: Athletes start with a weight they could do for 10 reps and then work up in weight. WU-1x6ea FFE SS, 1x8ea SA KB Row. C Block: HK SA OH Press- keep it light and tight. WU- 1x8 HK SA OH Press, 1x5ea SL GHR Curl. D Block: Athletes will ONLY PERFORM ONE either Ropes and Bags OR Bikes and Rowers. 15s Work, 15s to rotate Stations, 5 Rounds. Mods: B Block: Athletes with pre-existing knee issues may perform Step Up or Split squats in place of FFE SS. D Block: If more than 8 people want to do each station have extra athletes on bags perform MB Chest Pass into Pillar. Set Timer: A-:15, P-:15, C-10, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5ea HK Hip Flexor Stretch
5ea Plank w/ Shoulder tap
5ea CL Deadbugs
20s ISO Glute Bridge
3ea Birddogs w/ Ankle Circles
2x5 Push Ups
20s ea ISO Airplane
5ea Lateral Lunge
5ea SL RDL
10ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB FFE Split Squat', scheme: '4 x 6', trackWeight: true },
          { letter: 'B2', name: 'SA KB Row', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL GHR Curls', scheme: '3 x 10', trackWeight: false },
          { letter: 'C2', name: 'HK SA OH Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'SL Alternating V Ups', scheme: '3 x 10', trackWeight: false },
          { letter: 'C4', name: 'Bench Adduction', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Pick Your Poison',
            scheme: 'For Meters',
            detail: `Battle Rope Squat w/ Waves and Jab Sprints
or
Bikes and Rowers

15s W, 15s rotate, 5 Rounds`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Box Adductor Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 20 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3330-3332)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Deadbugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'High Bar Back Squat', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Band Lateral Walks', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Slight Decline DB Bench Press', scheme: '10, 8, 6, MAX', trackWeight: true },
          { letter: 'C2', name: 'SA DB Row', scheme: '12, 10, 8, MAX', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Reverse Lunge', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Reverse Fly', scheme: '3 x 12', trackWeight: true },
          { letter: 'D3', name: 'Banded 1¼ Squat', scheme: '3 x 8', trackWeight: false },
          { letter: 'D4', name: 'Ring Row', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Abs Of Steel',
            scheme: 'For Completion',
            detail: `MAX Suitcase Crunches
MAX Heel Touches
MAX 6in Hold

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `8:00 Assault Bike
8:00 Rower

1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 22 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3333-3335)
  {
    title: 'HZ Press + CG Bench + Boikes',
    coachInstructions:
      'B Block: Start with weight for 10 reps, work up. WU- 2x5 CG Bench Press, 1x8 DB Y. C Block: WU- 1x8ea SL LM HT, 1x5ea Step Up. D Block: Step Ups- Focus on Balance and control on the way down. Athletes can sub V-Ups for Leg Lifts. D Block: Group one will go on Rounds 1, 5, 9, 13, 17. Set Timer: A=:10, P=:10, C=20, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - HZ Press',
            scheme: 'For Completion',
            detail: `Equipment: Miniband, Dumbbell for lateral raise

10yd A Skips
10yd Lunge w Twist
5 Ipsilateral Deadbugs
5 4-Way Deadbugs
5ea Plank Shoulder Tap
20s ea Side Pillar
10 Mini Band Front Lift
10 Mini Band Chest Press
10yd or 6rep Inchworm
10 DB Front Raise
10 DB Floor Fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Close Grip Bench Press', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Bent Over DB Y\'s', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Step Up With Knee Raise', scheme: '3 x 6', trackWeight: true },
          { letter: 'C2', name: 'SL LM Hip Thrust', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'V-Ups', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Boikes',
            scheme: 'For Completion',
            detail: `4 People per Bike

Assault Bike

10s W, 10s switch, 5 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'LAX Ball Pec/Anterior Delt', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 23 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3336-3338)
  {
    title: 'Hinge + Calves + Core Hardest Yet',
    coachInstructions:
      'B Block: KB Sumo DL- Keep weight Light and focus on controlled hip drive. 60s Rest between Sets. WU-1x3 Partner Hamstring Curls, 1x8 KB Sumo DL. C Block: KB Suitcase DL- Ensure athletes are choosing a weight their core can handle for all 16 reps (8ea side). WU- 1x5ea Step down.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev Lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Partner Hamstring Curls', scheme: '3 x MAX', trackWeight: false },
          { letter: 'B2', name: 'KB Sumo Deadlift', scheme: '3 x 20', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB Suitcase Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Weighted 2 Foot Deficit Calf Raise', scheme: '3 x MAX', trackWeight: true },
          { letter: 'C3', name: 'Wall Tib Raise', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Hardest Yet',
            scheme: 'For Completion',
            detail: `15ea Core Scissors
15ea Russian Twist
10 Suitcase Crunch or V-Ups
12ea Heel Touches

3 RFT 9min Cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 24 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3339-3342)
  {
    title: 'Keep Er Movin + Arms Or Glutes',
    coachInstructions:
      'B Block: Athletes will choose ONE OF THE FOUR cardio stations. Groups of 3, One person working at all times. MAX Rounds in 15min. C Block: 15s Work, 15s to rotate, 3 Rounds. D Block: Athletes WILL ONLY PERFORM ONE wither Arm Work and calfs or Glute Work and calfs. Mods: Groups of 3 will PICK ONE of the 4 cardio stations, One group member must be working at all times. There goal is as a team to acquire MAX Rounds of their chosen station in 15min. MAX Rounds in 15min. C Block: Set Timer: A=:15, P=:15, C=12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment: Mat

2:00 Bike, Rower, 7-11 Run, or Coach led Quick Feet

5ea Worlds Greatest Stretch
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
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Keep Er Movin',
            scheme: 'Max Rounds 15 min',
            detail: `Groups of 3

12/10/ or 8cal Assault Bike
or
200/150/ or 100m Rower
or
20yd Sled Push
or
20yd ea side Carries (SA KB Front Rack Carry, Suitcase Carry or Mixed Carry- Choose One)

Groups pick ONE station; one group member working at all times.

MAX Rounds in 15min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Core Stability',
            scheme: 'For Completion',
            detail: `Pillar
Hollow Hold
ISO Pallof Press RT
ISO Pallof Press LT

15s W, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms Or Glutes',
            scheme: 'For Completion',
            detail: `Option 1 ARM FARM + Calves:
10 DB Hammer Curls
10 DB Neutral Grip Skull Crushers
12 KB Deficit Calf Raises
3 RDS

Option 2 Booty Blaster + Calves:
12 Frog Pumps
10ea Banded Lateral Walks
12 KB Deficit Calf Raises
3 RDS`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Coaches Discretion Cool-Down', scheme: 'For Completion', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 25 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3343-3346)
  {
    title: 'Pull + Two-Station + Fortified Shoulders',
    coachInstructions:
      'B Block: ATHLETES WILL ONLY PERFORM ONE- Either Alternating Incline Row OR Chin Ups. Start with weight for 8-12 reps. TECHNICAL FAILURE IS FAILURE. Chin Ups- If athletes can complete more than 5 body-weight Chin ups, encourage them to add weight with either the weight belt or MB between the knees. 60s Rest between sets. WU- 1x8ea Incline Row or 1x3 Ring Floor Chin Ups. C&D Block: Split into 2 groups, 7min MAX Rounds at each station, 90s to rotate (Goal 3 rnds). E Block: Keep it Light and Tight. Mods: B Block: If athletes can perform more than 5 body weight chin ups, suggest add weight via belt or Med Ball. C&D Block: Athlete can sub hanging leg raises for Leg Lifts. Set Timer: A=7:00, P=1:30, C=2, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottman Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Alternating Incline Row', scheme: '4 x 5', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: '4 x 5', trackWeight: false },
          { letter: 'B3', name: 'Toe Touches', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'SA DB Floor Press', scheme: '1 x 10', trackWeight: true },
          { letter: 'C2', name: 'Meadows Spider Walk', scheme: '1 x 6', trackWeight: true },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: 'Banded Kelso Row', scheme: '1 x 12', trackWeight: false },
          { letter: 'D2', name: 'Hanging Leg Raise', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Fortified Shoulders',
            scheme: 'For Completion',
            detail: `10ea DB External Rotations
8 DB Internal Rotations
10 DB Floor Fly
10 Ring Facepull

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 26 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3347-3350)
  {
    title: 'Bulgarian Split Squat + Your Poison',
    coachInstructions:
      'B Block: Athletes should aim for 6-10 reps on their first MAX set, drop 5-10lbs for their final MAX set aiming for 10-12 reps. WU-1x8ea Bulgarian SS, 1x6ea SA LM Row. C Block: Arnold Press & HK MB Chops- Keep it light and tight. WU- 1x8 Arnold Press, 1x5ea SL GHR Curl. D Block: Athletes will ONLY PERFORM ONE either Bags and Ropes or Bikes and Rowers. Have athletes choose whichever station they did not complete last week. 15s Work, 10s to switch stations, 6 Rounds. Mods: B Block: Athletes with pre-existing knee issues may perform step up or Split squats in place of Bulgarian SS. C Block: Athletes who struggle to maintain a neutral spine may perform Arnold Press seated. D Block: If more than 8 people want to do each station have extra athletes on bags perform MB Chest Pass into Pillar. Set Timer: A=:15, P=:10, C=12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5ea HK Hip Flexor Stretch
5ea Plank w/ Shoulder tap
5ea CL Deadbugs
20s ISO Glute Bridge
3ea Birddogs w/ Ankle Circles
2x5 Push Ups
20s ea ISO Airplane
5ea Lateral Lunge
5ea SL RDL
10ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bulgarian Split Squat', scheme: '2 x MAX', trackWeight: true },
          { letter: 'B2', name: 'SA Landmine Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'DB Standing Arnold Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'HK MB Chops', scheme: '3 x 10', trackWeight: false },
          { letter: 'C4', name: 'Adductor Variations', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Your Poison Has Been Picked',
            scheme: 'For Meters',
            detail: `Have athletes perform whichever station they did not do last week

Battle Rope Squat w/ Waves and Jab Sprints
or
Bikes and Rowers

15s W, 10s rotate, 6 Rounds`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Box Adductor Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Hip Flexor Stretch W/ Streamline', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 27 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3351-3353)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Deadbugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Barbell Floor Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Elevated Bridges', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Ring Face Pulls', scheme: '3 x 8', trackWeight: false },
          { letter: 'D2', name: 'Band Lateral Walks', scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'DB V Raise', scheme: '3 x 12', trackWeight: true },
          { letter: 'D4', name: 'V-Ups', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'E1', name: 'Hammer Curl', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'E2', name: 'Hammer Tricep Kickbacks', scheme: '2 x MAX @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Rower
Assault Bike

2:00 Work, 1:00 Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 29 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3357,3359,3360 — mapped from Jun 30 '25 Mon)
  {
    title: 'Blood Pumpin\' + Exp Sled CP',
    coachInstructions:
      'Points of Performance. Athletes will choose from ONE of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Athletes should keep the same weight from their second working set of 10 to their MAX set, aiming for 8-12 reps. Reverse Flyes- have athletes keep weight light and focus on stability. Warm Ups- DB Incline Bench 1x8, DB Reverse Lunge 1x8ea. D Block: Exp Sled CP- Athletes should choose a weight they can travel 10yds with 4 pushes. Side Pillars are 1 side per round. Mods: D Block: Set Timer: A=:40, P=:20, C=16, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Assault Bike 1:00, Speed Ladders 1:00 (2-Foot Runs x2, Ladder Buzzsaw x2, Icky Shuffle x2)
OR
7/11 Run

RPE of 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Push (upper) Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5yd Inchworm
10yd Bear Crawl (or 5ea Birddogs)
20s Hollow Hold
20ea Side Pillar
5ea Dynamic HK Hip Flexor Stretch
10 Bridges
2x5 Push Ups
10 Goodmornings
5ea Reverse Lunges w/ Raise`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PUSH- 15MIN',
        exercises: [
          { letter: 'C1', name: 'DB Incline Bench Press', scheme: '10, 10, MAX', trackWeight: true },
          { letter: 'C2', name: 'DB Reverse Lunge', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Bent Over Band Pull Apart', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'All In One- 16min',
            scheme: 'For Completion',
            detail: `Explosive Sled Chest Press
Band Lateral Walks
Assault Bike
Side Pillar

40s W, 20s Rotate, 4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'EXTRA CREDIT',
        exercises: [
          { letter: 'E', name: 'Hollow Holds', scheme: '2 x MAX s', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jun 30 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3375-3377 — mapped from Jul 1 '25 Tue)
  {
    title: 'Blood Pumpin\' + Core Lift Hinge',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Have athletes focus on constant core and glute tension. Warm Ups- BB Hip Thrust 1x10. D Block: If Rowers back up, have athletes hop on a Assault Bike for 12/10/8/ or 6cals. Warm Ups- DB Incline Row 1x8, GHR Curls 1x10. E Block: Have athletes keep weights light and focus on stability. Modifications and Notes: D Block: Rower Meters goals based on 2minute sustained 500m Row Pace (250m: <1:50) (200m: 1:50-2:10) (150m: >2:10).',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Rower 1:00, Sled Pull or BW Walking Lunges 1:00
OR
Heavy Bags 1:00, Jump Rope 1:00

RPE 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Pull (lower) Movement Prep- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband

10ea TA Activation Marches
5ea Ipsilateral Deadbugs
5 4-Way Deadbugs
5ea Worlds Greatest Stretch
10 Bridges
10ea Banded Lateral Walks
10 Banded Good Mornings
10 Banded Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT HINGE- 15MIN',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: '4 Way Dead Bug', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'All In One- 15min',
            scheme: 'For Time',
            detail: `12 DB Incline Rows
15 GHR Curls
12 Ring Face Pulls
250/200/ or 150m Row

4 RFT
15min Cap
- Post time complete to leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'SHOULDER STABILITY- 8MIN',
        exercises: [
          { letter: 'E', name: '3 Way Shoulder W/ BPA', scheme: '3 x 12', trackWeight: false },
        ],
      },
    ],
  },
]

const JULY: ProgramDay[] = [
  // ── Jul 1 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3378-3380 — mapped from Jul 2 '25 Wed)
  {
    title: '60-60 + Core',
    coachInstructions:
      'Points of Performance. Athletes will Perform ONLY ONE B or C Block. B Block: Farmer Carry- Have athletes keep weight moderate and move swiftly. For sessions larger than 16 have a different athlete alternate Sled Pushes with Assault Bike and Sledhammer Stikes for Rotational MB Chest Pass into Pillar. Modifications and Notes: B Block: Set Timer: A=1:00, P=1:00, C=12, F=N/A. 24min total. D Block: 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

Heart Rate Circuit: ~40s ea station
-10/15cal Bike (conversational pace)
-30 Jump Ropes or 12ea walking Lunges
-Quick Feet Circuit (coach led)

5ea HK Dynamic Hip Flexor Stretch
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
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: '60-60',
            scheme: 'For Completion',
            detail: `Sled Push (weight for consistent jog)
Farmer Carry
Assault Bike
Sledge Hammer Stikes (Alternating Sides)- may substitute for Rotational MB Chest Pass into wall/pillars

1:00min W, 1:00min Rotate, 3 Rounds
-Post total Sled Yards to leaderboard`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Core',
            scheme: 'For Completion',
            detail: `10 Straight Leg Toe Touches
5ea 10-2 Banded Russian Twists
25ea Flutter Kicks

2-3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 2 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3381-3384 — mapped from Jul 3 '25 Thu)
  {
    title: 'Hex Bar Deadlift + CC Stations + 30-40-50 Core',
    coachInstructions:
      'Points of Performance. B Block: Athletes may perform KB or Hex Bar Deadlift. Ensure athletes use a weight they can keep their core active for all 10 reps. Rest 90s between Sets. Warm Ups- HXB DL 2x8. D&E Block: Split the class into 2 groups, one group will start on "CC Station 1" the other will start on "CC Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations. Ensure athletes can maintain neutral spine on Landmine Incline press, or regress to lighter weight or Half Kneeling position. Warm Ups- Landmine Incline Press 1x6ea, SA DB Row 1x8ea. Modifications and Notes: D&E Block: Set Timer: A=7:00, P=1:30, C=2, F=N/A. F Block: If time is limited, have athletes get as far as they can in remaining time, 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Walking Mobility w/ Shuffle Step 1:00, Coach Led Quick Feet progression 1:00
or
Assault Bike 1:00, Coach Led Quick feet Progression 1:00

RPE 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Push (lower) Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for RDL/DL

20s TA Activation
20ea Side Pillar
5ea Dyanmic HK Hip Flexor Stretch
10 Bridges
10ea Banded Lateral Walks
10 Banded Goodmornings
10 KB Deadlift Complex`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PUSH- 12MIN',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'ISO Birddog', scheme: '2 x 10 s', trackWeight: false },
        ],
      },
      {
        header: 'CC STATION 1- 7MIN',
        exercises: [
          { letter: 'D1', name: 'SA Landmine Incline Press', scheme: '1 x 10', trackWeight: true },
          { letter: 'D2', name: 'SL Elevated Bridge', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        header: 'CC STATION 2- 7MIN',
        exercises: [
          { letter: 'E1', name: 'Push Up', scheme: '1 x 12', trackWeight: false },
          { letter: 'E2', name: 'SA DB Row', scheme: '1 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: '30, 40, 50 Core',
            scheme: 'For Time',
            detail: `30 Leg Lifts (progress to V-Ups)
40 ea Bodyweight Russian Twists
50 ea Heel Touches

Complete in order.`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 3 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3385-3388 — mapped from Jul 4 '25 Fri)
  {
    title: 'Chin Up Progression + All In One',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Chin Up Progression- Band Lat Pulldown, Ring Floor Assist, Band Assist, Partner Assist, Eccentrics, Full chin up. Warm Ups- Chin Ups 1x3, SL RDL 1x8ea. D Block: If Rowers back up, have athletes hop on a Assault Bike for 12/10/8/or 6cals. 3 RFT, 15 minute cap. Modifications and Notes: D Block: Rower Meters goals based on 2minute sustained 500m Row Pace (250m: <1:50) (200m: 1:50-2:10) (150m: >2:10). E Block: 2-3 Round Time dependent.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Rower 1:00, Speed Ladders 1:00
OR
7/11 Run

RPE of 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Pull (upper) Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, DB for SA Rows

5ea Ipsilateral Deadbugs
5 4-Way Deadbugs
10 Bridges
2x5 Push Ups
10 Good Mornings
10 DB Scap Retractions
10 SA DB Rows
1:00 each Banded elbow distraction`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PULL- 15MIN',
        exercises: [
          { letter: 'C1', name: 'Neutral Grip Ring Chin Ups', scheme: '3 x 6', trackWeight: false },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'All In One- 15min',
            scheme: 'For Time',
            detail: `12 Ring Rows
10 Hollow Rocks
250/200/or 150m Row
10ea Pallof Press
20yd Sled Sprint

4 RFT
15min Cap
- Post time complete to leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Arms And Calves- 8min',
            scheme: 'For Completion',
            detail: `12ea SA Supinated Bicep Curl
12 Banded Tricep Push Downs
15 Deficit Calf Raises

2-3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'F2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F3', name: 'Banded Pronation And Supination', scheme: '2 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 4 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3354-3356 — mapped from Jun 28 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes can choose SWOLL SATURDAY or Aerobic Capacity workout.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up F',
            scheme: 'For Completion',
            detail: `Equipment Needed: None

5ea Contralateral Deadbugs
5ea Birddogs
20s ea Side Pillar
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
Quick Feet Progression: 10s work, 5s rest (Scissors, LT Lead Buzzsaw, RT Lead Buzzsaw, Bunny Hops, Lateral Bunny Hops, In Outs, Scissors)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Bench Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'SL Elevated Bridge', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Beach Body Strength!',
            scheme: 'For Completion',
            detail: `12 SA Supinated Bicep Curls
12 SA Hammer Tricep Kickbacks
12 ea 3 Way Deficit Calf Raise

2 Rounds`,
            tag: 'For Completion',
            trackWeight: true,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'Assault Bike', scheme: '2 x 4:00', trackWeight: false },
          { letter: 'E2', name: 'Rowing', scheme: '2 x 4:00', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'RESTORE Long',
            scheme: 'For Completion',
            detail: `10 Cat Camel
5 Birddogs
2 Rounds
Kneeling Hip Flexor Stretch x 5ea
Bridge Complex (10 Bridges, 30s ISO Bridge Hold, 5ea SL Bridge)
Squat Rockbacks x10
Adductor Rockbacks x 5ea
Tempo Squats x 5
Band Distraction Ankle Mob x 15ea
Banded Hip Flexion x10ea
Banded Hip Flexion w/ Internal Rotation x 10ea
Banded Hamstring Flossing x 10ea
Good Mornings x 10
Squats x10
Bar Lat Stretch x 60s ea
Medball Open Book x 5 ea
Medball Clocks x 5 ea
Scap Wall Slides x 10
Forearm Wall Slides x 10
Foam Rolling`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 6 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3393-3396 — mapped from Jul 7 '25 Mon)
  {
    title: 'BB Hip Thrust + SA DB Row All In One',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Start Light add weight as athletes go through the sets. BB Hip Thrusts- Ensure athletes keep constant glute and core tension. Warm Ups- BB Hip Thrust 1x10. D Block: If Rowers back up, have athletes hop on a Assault Bike for 12/10/8/ or 6cals. SA DB Row- Have athletes use a weight they could do 8 Reps with, to maintain form in later rounds. Have athletes aim for 3-5 Rounds. Max Rounds in 15min cap. Warm Ups- SA DB Row 1x8ea, GHR Curls 1x10ea. Modifications and Notes: D Block: Rower Meters goals based on 2minute sustained 500m Row Pace (300m: <1:50) (250m: 1:50-2:10) (200m: >2:10). E Block: 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Rower 1:00, Sled Pull or BW Walking Lunges 1:00
OR
Heavy Bags 1:00, Jump Rope 1:00

RPE 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Pull (lower) Movement Prep- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband

10ea TA Activation Marches
5 High Plank to Pillar (or 20s Pillar)
5ea Worlds Greatest Stretch
10yd Walking Lateral Lunges
10ea Banded Lateral Walks
10 Banded Good Mornings
10 Banded Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT HINGE- 15MIN',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '15, 12, 10', trackWeight: true },
          { letter: 'C2', name: 'HK Suitcase Hold', scheme: '3 x 20 s', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'All In One- 15min',
            scheme: 'For Rounds',
            detail: `5ea SA DB Rows
6ea SL GHR Curls
10ea Pallof Press
300/250/ or 200m Row

MAX Rounds in 15min Cap
- Post time complete to leaderboard`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Shoulder Holder',
            scheme: 'For Completion',
            detail: `12ea side SA Band Internal Rotations
15s ISO Miniband External Rotation
12 Prone Plate Press
10 Ring T's

2 Rounds time permitting 8min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 7 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3397-3400 — mapped from Jul 8 '25 Tue)
  {
    title: 'DB Incline Bench + Sled All In One',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Athletes should keep the same weight from their second working set of 10 to their set of 12. Warm Ups- DB Incline Bench 1x8, DB Reverse Lunge 1x8ea. Bent Over Band PA- Ensure athletes keep resistence light and focus on controlling the eccentric. D Block: Athletes should focus on keeping an upright posture on Sled Pulls. For Classes Larger than 16 alternate one athlete on Sleds to Assault Bike each round. Modifications and Notes: D Block: Set Timer: A=:30, P=:15, C=4, F=:30. E Block: Athletes can sub Stationary Bear for Birddogs. Assign Recovery as Homework.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Assault Bike 1:00, Speed Ladders 1:00 (2-Foot Runs x2, Ladder Buzzsaw x2, Ladder Scissors x2, Icky Shuffle x2)
OR
7/11 Run

RPE of 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Push (upper) Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5yd Inchworm
10yd Bear Crawl (or 5ea Birddogs)
30s Flutter Kicks
5ea Side Pillar Leg Raises
5ea Dyanmic HK Hip Flexor Stretch
10 Bridges
5 Push Ups to Pike Up
10 Goodmornings
5ea Reverse Lunges w/ Raise`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PUSH- 15MIN',
        exercises: [
          { letter: 'C1', name: 'DB Incline Bench Press', scheme: '10, 10, 12', trackWeight: true },
          { letter: 'C2', name: 'DB Reverse Lunge', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'Bent Over Band Pull Apart', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'All In One- 14min',
            scheme: 'For Yards',
            detail: `Sled Push down-Pull back
Battle Rope Slams
MB Chest Pass into Pillar
Banded SL Reverse Crunch

30s W, 15s Rest, 4 Rounds, 30s Rotate
-Post Sled distance to Leaderboard`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Acc + Core- 5min',
            scheme: 'For Completion',
            detail: `15ea Russian Twists
10ea Stationary Bear Crawls

2-3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Homework Recovery',
            scheme: 'For Completion',
            detail: `Assign Athletes the following at home cooldown if class time runs out.

1x10 Good Mornings
1:00ea side Door Overhead Stretch
10min Walk`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 8 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3401-3404 — mapped from Jul 9 '25 Wed)
  {
    title: 'Aerobic Capacity OR HIIT + Glutes Or Arms',
    coachInstructions:
      'Points of Performance. C & D Block: Athletes will Perform ONLY ONE either Aerobic Capacity or HIIT. Set Timer for HIIT Intervals and ensure aerobic capacity athletes know they will stay at their station until the rotation. C Block: Athletes should shoot for the following goals in their 4:00 of work: Assault Bike: 65/55/45/35 or 25 cals. Rower: 1500/1000/800. D Block: Get these athletes rockin, they will be pushing hard for all 20min. Modifications and Notes: B Block: Set Timer: A=:30, P=:15, C=8, F=N/A. C&D Block: For Classes Larger than 16, have one athlete each round on Heavy Bags alternated with Mountain Climbers. Set Timer: A=:20, P=:10, C=8, F=1:00.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

Heart Rate Circuit: ~40s ea station
-10/15cal Bike (conversational pace)
-30 Jump Ropes or 12ea walking Lunges
-Quick Feet Circuit (coach led)

5ea Worlds Greatest Stretch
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
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Core- 7min',
            scheme: 'For Completion',
            detail: `4-Way Deadbugs
Pillar Body Saw
Pike Knee Tuck

30s W, 15s Rotate, 3 Rounds (6min)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Aerobic Capacity- 20min',
            scheme: 'For Calories',
            detail: `Assault Bike
Suitcase Carry (switch every 20yds)
Rower
MB Squat to Chest Pass

4:00 Work, 1:00 Rotate, 1 Round
-Post Assault Bike calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'HIIT Version- 20min',
            scheme: 'For Yards',
            detail: `Assault Bike
Sled Push
Rower
Jab Sprints

20s Work, 10s Rest, 8 Rounds, 1:00 Rotate
-Post Sled distance to Leaderboard`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Glutes Or Arms- 6min',
            scheme: 'For Completion',
            detail: `Glutes
-8ea Banded Bridge Marches
-8ea SL Banded Hip Extensions
-30s 6in Hold

Arms
-10 Supinated Bicep Curls
-10 SA Hammer Tricep Kickbacks
-30s 6in Hold

2-3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 9 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3405-3408 — mapped from Jul 10 '25 Thu)
  {
    title: 'Chin Up Progression + Enermy Crusher Core',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Chin Up Progression- Band Lat Pulldown, Ring Floor Assist, Band Assist, Partner Assist, Eccentrics, Full chin up. Warm Ups- Chin Ups 1x3, SL RDL 1x8ea. D Block: If Rowers back up, have athletes hop on a Assault Bike for 12/10/8/or 6cals. Max Rounds 15 minute cap (Goal of 3-5 Rounds). Modifications and Notes: E Block: Athletes with knee issues can regress Pallof Spit Squat to standard Pallof. Athletes may regress Hanging K2C to Lying Reverse Crunch. Assign Recovery as Homework if class time runs out.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Rower 1:00, Speed Ladders 1:00 (2-Foot Runs x2, Ladder Buzzsaw x2, Ladder Scissors x2, Icky Shuffle x2)
OR
7/11 Run

RPE of 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Pull (upper) Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, DB for SA Rows

5ea Ipsilateral Deadbugs
5 4-Way Deadbugs
10 Bridges
2x5 Push Ups
10 Good Mornings
10 DB Scap Retractions
10 SA DB Rows
1:00 each Banded elbow distraction`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PULL- 15MIN',
        exercises: [
          { letter: 'C1', name: 'Neutral Grip Ring Chin Ups', scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'All In One- 15min',
            scheme: 'For Rounds',
            detail: `10 DB Incline Rows
10ea Hollow Rolls
10/8/ or 6cal Row (30s cap)
12 GHR Curls

MAX Rounds 15min Cap
-Post Rounds complete to leaderboard`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Enermy Crusher Core- 8min',
            scheme: 'For Rounds',
            detail: `20yds ea side Suitcase Carry
10 Hanging K2C (or Lying Reverse Crunch)
6ea ISO Pallof Split Squat
5ea SL Alternating V-Ups

Max Rounds in 8min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Homework Recovery',
            scheme: 'For Completion',
            detail: `10 Arm Cirles forward and backward
10 Wall Slides
5ea Leg walking Hamstring Scoops
10min Walk`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 10 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3409-3412 — mapped from Jul 11 '25 Fri)
  {
    title: 'Hex Bar Deadlift + CC Stations + Arms And Caves',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Rest Pause- Athletes will complete 8 reps, rest 20s then complete the last 4 reps each set. Warm Ups- HXB DL 2x8. D&E Block: Split the class into 2 groups, one group will start on "CC Station 1" the other will start on "CC Station 2", they will have 7min to complete MAX Rounds each station then have 90s to rotate stations. Ensure athletes can maintain neutral spine on HK Landmine Incline press, or regress to lighter weight. Warm Ups- Landmine Incline Press 1x6ea, SA DB Row 1x8ea. F Block: Max Round in 10min cap. Modifications and Notes: D&E Block: Set Timer: A=7:00, P=1:30, C=2, F=N/A. F Block: 2 Rounds- Heavy band=10-20 Reps, Light Band= 30+ Reps.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Walking Mobility w/ Shuffle Step 1:00, Coach Led Quick Feet progression 1:00
or
Assault Bike 1:00, Coach Led Quick feet Progression 1:00

RPE 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Push (lower) Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

20s TA Activation
20ea Side Pillar
5ea Dyanmic HK Hip Flexor Stretch
10 Bridges
10ea Banded Lateral Walks
10 Banded Goodmornings
8 Banded 1 1/4 Squats
10 KB RDL`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PUSH- 12MIN',
        exercises: [
          { letter: 'C', name: 'Hex Bar Deadlift', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'CC STATION 1- MAX ROUNDS 7MIN',
        exercises: [
          { letter: 'D1', name: 'HK SA Landmine Incline Press', scheme: '1 x 10', trackWeight: true },
          { letter: 'D2', name: 'SL Elevated Bridge', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        header: 'CC STATION 2- MAX ROUNDS 7MIN',
        exercises: [
          { letter: 'E1', name: 'Push Up', scheme: '1 x 15', trackWeight: false },
          { letter: 'E2', name: 'Ring Row', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Arms And Caves- 8min',
            scheme: 'For Rounds',
            detail: `Max Banded Hammer Curls
15ea SA Hammer Tricep Kickbacks
12ea Deficit SL Calf Raises

Max Rounds in 8min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Foam Roll T Spine', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'Quadricep Fascial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 11 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3389-3392 — mapped from Jul 5 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will choose Swoll Saturday or Aerobic Capacity.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, DB for SA Rows

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
7 Mini Band OH Press
7 Mini Band Chest Press
7 HK SA DB OH Press
7 DB Scap Retractions
5 Eccentric Pushups
5 Good Mornings
20s ea ISO Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'B2', name: 'Standing Band Reverse Flys', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Row', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'SL Squat To Box', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Accessory',
            scheme: 'For Completion',
            detail: `Option 1 ARM FARM + Calves
10 DB Hammer Curls
10 DB Neutral Grip Skull Crushers
10ea 3-way Deficit Calf Raises
3 RDS

Option 2 Booty Blaster + Calves
12 Banded Frog Pumps
10ea 3-way Deficit Calf Raises

3-4 RDS (Time Dependent)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Assault Bike
Rower

5:00 W, 2:00 Rotate, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'RESTORE Long',
            scheme: 'For Completion',
            detail: `10 Cat Camel
5 Birddogs
2 Rounds
Kneeling Hip Flexor Stretch x 5ea
Bridge Complex (10 Bridges, 30s ISO Bridge Hold, 5ea SL Bridge)
Squat Rockbacks x10
Adductor Rockbacks x 5ea
Tempo Squats x 5
Band Distraction Ankle Mob x 15ea
Banded Hip Flexion x10ea
Banded Hip Flexion w/ Internal Rotation x 10ea
Banded Hamstring Flossing x 10ea
Good Mornings x 10
Squats x10
Bar Lat Stretch x 60s ea
Medball Open Book x 5 ea
Medball Clocks x 5 ea
Scap Wall Slides x 10
Forearm Wall Slides x 10
Foam Rolling`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 13 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3415-3418 — mapped from Jul 14 '25 Mon)
  {
    title: 'DB Incline Bench + Rower/Heavy Bag/Bike',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Athletes should start light and build up weight each set. Atheltes may progress to BB Incline Bench if needed. Warm Ups- DB Incline Bench 1x10, DB Reverse Lunge 1x8ea. Reverse Flyes- Ensure athletes keep weight light and focus on controlling the eccentric. D Block: For Classes Larger than 12 alternate extra athletes on Heavy Bags to Mountain Climbers. Modifications and Notes: D Block: Set Timer: A=:40, P=:20, C=3, F=:45. E Block: 2 Rounds Time permitting. Assign Recovery as Homework/can complete in class if time permits.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Assault Bike 1:00, Speed Ladders 1:00 (2-Foot Runs x2, Ladder Buzzsaw x2, Ladder Scissors x2, Icky Shuffle x2)
OR
7/11 Run

RPE of 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Push (upper) Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, MB or Foam Roller for Open Books

5ea Open Books/Clocks
5ea Kneeling T-Spine Rotations
20s Hollow Hold
20ea Side Pillar
5ea Dyanmic HK Hip Flexor Stretch
10 Bridges
8 Push Up Pike Ups
10 Goodmornings
5ea Reverse Lunges w/ Raise`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PUSH- 15MIN',
        exercises: [
          { letter: 'C1', name: 'DB Incline Bench Press', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'C2', name: 'DB Split Squat', scheme: '3 x 12', trackWeight: true },
          { letter: 'C3', name: 'Reverse Fly', scheme: '3 x 15', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'All In One- 14min',
            scheme: 'For Yards',
            detail: `Rower
Heavy Bag Mash Up
Assault Bike

40s W, 20s Rest, 3 Rounds, 45s Rotate
-Post Sled distance to Leaderboard`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Acc + Core- 5min',
            scheme: 'For Completion',
            detail: `15ea Ab Bikes
20ea Banded Suitcase Marches (10ea leg per side)

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Homework Recovery',
            scheme: 'For Completion',
            detail: `Assign Athletes the following at home cooldown if class time runs out.

1x10ea HK Dynamic Hip Flexor Stretch
1x8ea
10min Walk`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 14 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3419-3422 — mapped from Jul 15 '25 Tue)
  {
    title: 'BB Hip Thrust + CC Stations + Acc Forge',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Have athletes drop weight with each set as volume increases. BB Hip Thrusts- Ensure athletes keep constant glute and core tension. Warm Ups- BB Hip Thrust 1x10. D&E Block: Split the class into 2 groups, one group will start on "CC Station 1" the other will start on "CC Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations. Athletes Should load the sled with a weight they can still maintain a consistent Jog with, make sure athletes stay on their toes/keep calves engaged. Warm Ups- SA DB Row 1x6ea. Modifications and Notes: D&E Block: Set Timer: A=7:00, P=1:30, C=2, F=N/A. F Block: 7min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Sled Pull 1:00 or BW Walking Lunges 1:00
OR
Heavy Bags 1:00, Jump Rope 1:00

RPE 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Pull (lower) Movement Prep- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband

10ea TA Activation Marches
5ea Ipsilateral Deadbugs
5 4-Way Deadbugs
5ea Worlds Greatest Stretch
10 Bridges
10ea Banded Lateral Walks
10 Banded Good Mornings
10 Banded Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT HINGE- 15MIN',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '10, 12, 15', trackWeight: true },
          { letter: 'C2', name: 'Side Pillar', scheme: '3 x 20 s', trackWeight: false },
        ],
      },
      {
        header: 'CC STATION 1- 7MIN',
        exercises: [
          { letter: 'D1', name: 'Heavy Sled Jog', scheme: '1 x 20 yds', trackWeight: true },
          { letter: 'D2', name: 'SL Elevated Bridge', scheme: '1 x 15', trackWeight: false },
        ],
      },
      {
        header: 'CC STATION 2- 7MIN',
        exercises: [
          { letter: 'E1', name: 'SA DB Row', scheme: '1 x 8', trackWeight: true },
          { letter: 'E2', name: 'Flutter Kicks', scheme: '1 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Acc Forge- 6min',
            scheme: 'For Completion',
            detail: `15 Lateral Raises
12 Ring Face Pulls
10ea SL Hip Extension
10ea Banded Lateral

Max Rounds 6min`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'Banded OH Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 15 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3423-3425 — mapped from Jul 16 '25 Wed)
  {
    title: 'Aerobic Capacity + Sore Core + Restore #3',
    coachInstructions:
      'Points of Performance. C Block: Athletes should adjust number each round to maintain their ~2min station. Incliment weather- sub MB Squat to chest pass for MB chest pass into pillar. Each station should take roughly 2min. Modifications and Notes: C Block: 5 Rounds for Time 8min Cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

Heart Rate Circuit: ~40s ea station
-10/15cal Bike (conversational pace)
-30 Jump Ropes or 12ea walking Lunges
-Quick Feet Circuit (coach led)

5ea Worlds Greatest Stretch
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
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity- 25min',
            scheme: 'For Time',
            detail: `40/30/20/or 10cals Assault Bike
50yd MB Squat to Chest Press Throw (Incliment weather- 20 MB chest pass into pillar)
12 4-Way Deadbugs + 20yd Bear Crawl
30s Hollow Hold + 10ea Bodyweight Russian Twists

3 RFT 25min Cap
-Post time completed to Leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Sore Core',
            scheme: 'For Rounds',
            detail: `12ea Figure 8s
10ea Banded Mountain Climbers
15ea Heel Touches

5 RFT 8min cap`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Restore #3',
            scheme: 'For Completion',
            detail: `Downward Dog to Worlds Greatest Stretch alternating sides x5
Adductor Rockbacks
Half Kneeling Hip Flexor Stretch
Upwards Dog to Squat Rockback
Banded PNF Hamstring Stretch
Foam Rolling Hamstrings`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 16 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3426-3428 — mapped from Jul 17 '25 Thu)
  {
    title: 'Hex Bar Deadlift + All In One + Core Crippler',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Rest Pause- Athletes will perform a drop set, taking off weight as the reps increase each set. Warm Ups- HXB DL 2x8. D Block: Ensure athletes can maintain nuetral spine on Landmine OH press, or regress to lighter weight. Warm Ups- Landmine OH Press 1x6ea, SA DB Row 1x8ea. E Block: Max Round in 10min cap. Modifications and Notes: E Block: 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Walking Mobility w/ Shuffle Step 1:00, Coach Led Quick Feet progression 1:00
or
Assault Bike 1:00, Coach Led Quick feet Progression 1:00

RPE 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Push (lower) Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

20s TA Activation
20ea Side Pillar
5ea Dyanmic HK Hip Flexor Stretch
10 Bridges
10ea Banded Lateral Walks
10 Banded Goodmornings
10 KB RDL`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PUSH- 12MIN',
        exercises: [
          { letter: 'C', name: 'Hex Bar Deadlift', scheme: '10, 12, 15', trackWeight: true },
        ],
      },
      {
        header: 'ALL IN ONE- 15MIN',
        exercises: [
          { letter: 'D1', name: 'SA Landmine Overhead Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Hollow Holds', scheme: '3 x 30', trackWeight: false },
          { letter: 'D3', name: 'SA DB Floor Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'D4', name: 'Side Pillar W/ SA Band Row', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Core Crippler- 8min',
            scheme: 'For Time',
            detail: `10ea 10-2 Banded Russian Twists
12ea Seated Cone Leg Lifts
10ea Wall Pillar w/ Reach

3 RFT 8min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 17 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3429-3431 — mapped from Jul 18 '25 Fri)
  {
    title: 'Chin Up Progression + All In One + Arms And Calves',
    coachInstructions:
      'Points of Performance. Athletes will choose from one of the "Blood Pumpin" stations and all athletes will perform movement prep. C Block: Chin Up Progression- Band Lat Pulldown, Ring Floor Assist, Band Assist, Partner Assist, Eccentrics, Full chin up. Warm Ups- Chin Ups 1x3, SL RDL 1x8ea. D Block: SL Hip Thrust- Have athletes switch legs at 20s each round. Modifications and Notes: D Block: Have Athletes write there Total Bike Calories in the NW Corner of the Gym in Chalk. Set Timer: A=:40, P=:20, C=16. E Block: 2 Round. Assign Recovery as Homework if class time runs out.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Blood Pumpin\'- 3min',
            scheme: 'For Completion',
            detail: `Assault Bike 1:00, Speed Ladders 1:00 (2-Foot Runs x2, Ladder Buzzsaw x2, Ladder Scissors x2, Icky Shuffle x2)
OR
7/11 Run

RPE of 6/10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Pull (upper) Movement Prep- 7min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, DB for SA Rows

5ea Ipsilateral Deadbugs
5 4-Way Deadbugs
10 Bridges
2x5 Push Ups
10 Good Mornings
10 DB Scap Retractions
10 SA DB Rows
1:00 each Banded elbow distraction`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT- 15MIN',
        exercises: [
          { letter: 'C1', name: 'Neutral Grip Ring Chin Ups', scheme: '3 x MAX', trackWeight: false },
          { letter: 'C2', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'All In One- 16min',
            scheme: 'For Calories',
            detail: `Assault Bike
15 Ring Rows
Goblet Carry
10ea SL Hip Thrust

40s work, 20s Rotate, 4 Rounds
-Post Bike Calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Arms And Calves- 8min',
            scheme: 'For Completion',
            detail: `10ea SA DB Hammer Curls
12 DB Skull Crushers
12ea 3-Way Deficit Calf Raises

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 18 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3413-3414 — mapped from Jul 12 '25 Sat)
  {
    title: 'Saturday: Assault On Cancer',
    coachInstructions:
      'Saturday Swoll variant: team challenge "Assault On Cancer". Teams of 3-5: Max reps as a team.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Deadbugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Assault On Cancer',
            scheme: 'For Reps',
            detail: `Teams of 3-5: Max reps as a team

Max CAL Assault Bike
12 Ring Face Pulls, 12 Push Ups, 1 point per rep

10ea Ab Bikes, 10 Heel Touches, 10 Wipers, 1 point per rep

Max CAL Rowing
8 ea SA DB Floor Press, 8 KB Incline Rows, 1 point per rep

4:00 Stations, 2:00 Rotate`,
            tag: 'For Reps',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'C', name: 'Power Athlete Cool Down', scheme: '1 x 10:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 20 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3435-3438 — mapped from Jul 21 '25 Mon)
  {
    title: 'High Bar Back Squat + Lower Burner + Cardio+Core',
    coachInstructions:
      'Points of Performance. C Block: Athlete will ONLY PERFORM ONE, either HBBS or Goblet Squats and Bird Dogs. If athletes finish early with their high bar back squats you can have them do Bird Dogs as well. Ensure athletes choose a weight that their core can handle for all 3 sets. Athletes will Rest 60s between sets. D Block: Keep Athletes moving through this Block, minimal rest. 8min cap on this block. E Block: Warm Ups- SA DB Floor Press 1x6ea, Ring Rows 1x8. F Block: 6min AMRAP.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Push- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband

5ea TA Activation Marches
5ea Dynamic HK Hip Flexor Stretch
5 Bridges
5ea SL Bridges
10 Reverse Crunches
5 OH Rockbacks
5ea Plank Shoulder taps
8 Push Ups
10 Good Mornings`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Squat Complex- 4min',
            scheme: 'For Completion',
            detail: `8 Banded Goblet Squats
5 Banded 1 1/4 Squats
5ea Banded Lateral Walks

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT SQUAT- 12MIN',
        exercises: [
          { letter: 'C1', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Goblet Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Bird Dog', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        header: 'LOWER BURNER- 6MIN',
        exercises: [
          { letter: 'D1', name: 'DB Split Squat', scheme: '2 x 8', trackWeight: true },
          { letter: 'D2', name: 'SL Hip Thrust', scheme: '2 x 8', trackWeight: true },
        ],
      },
      {
        header: 'ACC UPPER- 10MIN',
        exercises: [
          { letter: 'E1', name: 'SA DB Floor Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'E2', name: 'Ipsilateral Dead Bug', scheme: '3 x 8', trackWeight: false },
          { letter: 'E3', name: 'Ring Row', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Cardio + Core- 6min',
            scheme: 'For Rounds',
            detail: `6ea Pillar w/ Reach
20 Battle Rope Slams
20yd ea side Suitcase Carry

Max Rounds in 6min
-Post rounds complete to leaderboard`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Supine Belly Breaths', scheme: '1 x 1:00', trackWeight: false },
          { letter: 'G2', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 21 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3439-3442 — mapped from Jul 22 '25 Tue)
  {
    title: 'DB Incline Row + Shoulder Burner + Partner Core',
    coachInstructions:
      'Points of Performance. C Block: Have athletes focus on keeping their chest on the bench to maintain a nuetral spine. Add a third round of Banded Wall Slides if athletes are finishing early. 60s Rest between Rounds. Warm Ups- DB Incline Row 1x8. D Block: Keep Athletes moving through this Block, minimal rest. 8min cap on this block. E Block: Have athletes use plate stacks and boxes for Step Ups and Elevated Bridges. Warm Ups- 1x10 Elevated Bridges, 1x6ea Step Up. F Block: One partner will hold side pillar while the other completes their HK ISO Pallof Press and then both will switch sides at the same time. Partner will do the Dorsiflexions together. Modifications and Notes: C Block: Incline Rows- Have athletes focus on keeping their chest on the bench to maintain a nuetral spine.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Pull- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, MB or Foam Roller, DB for SA Row

5ea Open Books/Clocks
10 Leg Lifts
10 Bridges
5ea Adductor Rockbacks
5 Miniband Frontlifts
5 Miniband Chest Press
5 Goodmornings
5 Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Row Complex- 4min',
            scheme: 'For Completion',
            detail: `10 Ring Rows
5ea SA DB Scap Retractions
5ea SA DB Row

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT ROW- 12MIN',
        exercises: [
          { letter: 'C1', name: 'DB Incline Row', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Banded Wall Slides', scheme: '2 x 10', trackWeight: false },
        ],
      },
      {
        header: 'SHOULDER BURNER- 8MIN',
        exercises: [
          { letter: 'D1', name: 'Ring Face Pulls', scheme: '2 x 10', trackWeight: false },
          { letter: 'D2', name: 'DB Floor Fly', scheme: '2 x 8', trackWeight: true },
        ],
      },
      {
        header: 'ACC LOWER- 10MIN',
        exercises: [
          { letter: 'E1', name: 'Elevated Bridges', scheme: '3 x 12', trackWeight: false },
          { letter: 'E2', name: 'Russian Twist', scheme: '3 x 10', trackWeight: false },
          { letter: 'E3', name: 'Step Up', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Partner Core + Tibs- 6min',
            scheme: 'For Completion',
            detail: `10ea HK Pallof Press
Side Pillar
12 Partner Ankle Dorsiflexions

2 Rounds

One partner will hold side pillar while the other completes their HK ISO Pallof Press and then both will switch sides at the same time. Partner will do the Dorsiflexions together.`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Bar Lat Stretch', scheme: '1 x 1:00', trackWeight: false },
          { letter: 'G2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 22 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3443-3444 — mapped from Jul 23 '25 Wed)
  {
    title: '212 Triathlon + Accessory Stability',
    coachInstructions:
      'Points of Performance. B Block: Athletes will spend 5minutes at each station and have 2 minutes to rotate. Have athletes write total Assault Bike calories, Rower meters, and Sled Yards in chalk in the NW Corner. Modifications and Notes: B Block: Set Timer: A=5:00, P=2:00, C=3, F=N/A. -Post Sled Weight to Leaderboard.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up D MB',
            scheme: 'For Completion',
            detail: `Equipment Needed: KB (weight based on SA Row), Foam Roller, 41" Purple Band

5ea Contralateral Deadbugs
5 4 Way Deadbugs
5ea Pillar w/ Leg Lifts
5ea Birddogs
10 Dynamic Bridges
5ea SL Bridge
10 Band Scap Retractions
10 Band Rows
10 Good Mornings
5ea Hip Airplanes
10 KB RDL
3 360 Degree Breaths
10 KB Deadlifts
5ea SL RDL`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: '212 TRIATHLON- 20MIN',
        exercises: [
          { letter: 'B1', name: 'Assault Bike', scheme: '1 x 5:00', trackWeight: false },
          { letter: 'B2', name: 'Rowing', scheme: '1 x 5:00', trackWeight: false },
          { letter: 'B3', name: 'Sled Push', scheme: '1 x 5:00', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Accessory Stability- 8min',
            scheme: 'For Completion',
            detail: `10ea SA Band External Rotations
10ea Miniband Banded Marches
15 Deficit Calf Raises

3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 23 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3445-3448 — mapped from Jul 24 '25 Thu)
  {
    title: 'B Stance SL RDL + All In One + Partner Arms+Core',
    coachInstructions:
      'Points of Performance. C Block: B Stance RDL are a good opportunity for athletes to challenge their weight and stability, ensure athletes are maintaining a nuetral spine throughout full ROM. Warm Ups- SL RDL 1x6ea. D Block: Keep athletes moving, minimal rest. Have athletes get as far as they can in the 15min cap. Warm Ups- SL Squat 1x5ea, HK SA Lat Pull 1x8ea. E Block: Partner 1 will complete as many rounds as possible of 10 curls and 10 kickbacks in 60s while partner 2 holds their pillar. Modifications and Notes: D Block: SL Squat- Athletes can progress this by adding weight or challenging ROM with lower box or Pistol Squats.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Pull- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for RDL

5ea Kneeling T-Spine Rotations
10 Leg Lifts
10 Bridges
5ea Adductor Rockbacks
5 Miniband Frontlifts
5 Miniband Chest Press
5 Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Hinge Complex- 4min',
            scheme: 'For Completion',
            detail: `5 Banded Goodmornings
5 Banded KB RDL
10s Monster Hold

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT LOWER HINGE- 15MIN',
        exercises: [
          { letter: 'C1', name: 'B Stance SL RDL', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Side Pillar', scheme: '3 x 20 s', trackWeight: false },
        ],
      },
      {
        header: 'ALL IN ONE- 15MIN',
        exercises: [
          { letter: 'D1', name: 'SL Squat To Box', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'GHR Curls', scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'DB Hex Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'D4', name: 'HK SA Band Lat Pull', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Partner Arms + Core- 6min',
            scheme: 'For Rounds',
            detail: `10ea SA Altenating Hammer Curls
10 Hammer Tricep Kickbacks
60s Pillar

Max Rounds 6min

Partner 1 will complete as many rounds as possible of 10 curls and 10 kickbacks in 60s while partner 2 holds their pillar`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 24 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3449-3452 — mapped from Jul 25 '25 Fri)
  {
    title: 'BB Floor Press + All In One + Cardio+Core',
    coachInstructions:
      'Points of Performance. C Block: Athletes will spot eachother on BB Floor Press and then do the core work Together. Warm Ups- Floor Press 1x8. D Block: Keep athletes moving, minimal rest. Have athletes get as far as they can in the 15min cap. SS Goblet Squat- Ensure athletes choose a weight they can maintain a nuetral spine through all 16 reps (8ea side). Warm Ups- HK OH Press 1x5ea, SS Goblet Squat 1x5ea. E Block: Athletes will stay at their station for 4 rounds then have 40s to rotate to the next. For classes Larger than 12 have remaining athletes alternate on Sled Pushes. Modifications and Notes: C Block: Floor Press- Ensure Athletes are focucing on Scap retraction throughout their set. D Block: SA OH Press- for athletes who struggle with overhead ROM, prescribe Landmine OH Press. E Block: Set Timer: A=:20, P=:20, C=4, F=:40.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Push- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, Big Band for Pull Aparts

5ea TA Activation Marches
5ea T-Spine Rotations
5ea Dynamic HK Hip Flexor Stretch
5 Bridges
5ea SL Bridges
10 Reverse Crunches
5 OH Rockbacks
5ea Plank Shoulder taps
10 Good Mornings`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Press Complex- 4min',
            scheme: 'For Completion',
            detail: `8 Band Pull Aparts
8 Miniband External Rotations
5 Push Ups

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PRESS- 12MIN',
        exercises: [
          { letter: 'C1', name: 'Barbell Floor Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Banded SL Reverse Crunch', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ALL IN ONE- 15MIN',
        exercises: [
          { letter: 'D1', name: 'HK SA OH Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'SA DB Row', scheme: '3 x 12', trackWeight: true },
          { letter: 'D3', name: 'Staggered Stance Goblet Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'D4', name: 'SL Bridge', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Cardio + Core- 6min',
            scheme: 'For Completion',
            detail: `Assault Bike
HK Suitcase Hold (LT 2 Rounds, RT 2 Rounds)

20s W, 20s R, 4 Rounds, 40s Rotate`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F1', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Squat Rock Back', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 25 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3432-3434 — mapped from Jul 19 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will choose Swoll Saturday or Aerobic Capacity.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, DB for SA Rows

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
7 Mini Band OH Press
7 Mini Band Chest Press
7 HK SA DB OH Press
7 DB Scap Retractions
5 Eccentric Pushups
5 Good Mornings
20s ea ISO Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'Band Pull Aparts', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'SA DB Row', scheme: '3 x 12', trackWeight: true },
          { letter: 'C3', name: 'SL Squat To Box', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Accessory',
            scheme: 'For Completion',
            detail: `Option 1 ARM FARM + Calves
10 DB Hammer Curls
10 DB Neutral Grip Skull Crushers
10ea 3-way Deficit Calf Raises
3 RDS

Option 2 Booty Blaster + Calves
12 Banded Frog Pumps
10ea 3-way Deficit Calf Raises

3-4 RDS (Time Dependent)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Assault Bike
Rower

5:00 W, 2:00 Rotate, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'RESTORE Long',
            scheme: 'For Completion',
            detail: `10 Cat Camel
5 Birddogs
2 Rounds
Kneeling Hip Flexor Stretch x 5ea
Bridge Complex (10 Bridges, 30s ISO Bridge Hold, 5ea SL Bridge)
Squat Rockbacks x10
Adductor Rockbacks x 5ea
Tempo Squats x5
Band Distraction Ankle Mob x 15ea
Banded Hip Flexion x10ea
Banded Hip Flexion w/ Internal Rotation x 10ea
Banded Hamstring Flossing x 10ea
Good Mornings x 10
Squats x10
Bar Lat Stretch x 60s ea
Medball Open Book x 5 ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 27 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3456-3459 — mapped from Jul 28 '25 Mon)
  {
    title: 'DB Incline Row + Renegade Row + Partner Core+Calves',
    coachInstructions:
      'Points of Performance. C Block: Have athletes try to keep the same weight from set 2 to set 3. Add a third round of Banded Shoulder Clocks if athletes are finishing early. Warm Ups- DB Incline Row 1x8. D Block: Ring Fallouts- ensure athletes are maintaining a nuetral spine throughout the movement. Athletes with pre-existing shoulder issues may sub Renegade Rows for 8ea side SA DB Rows and 8 Push Ups. E Block: Partners must complete 50ea side per person Heel Touches throughout this block, only one partner can do Heel Touches at a time and the other must Hollow Hold until they decide to switch. Athletes can switch back and forth whenever they decide. Modifications and Notes: C Block: Incline Rows- Have athletes focus on keeping their chest on the bench to maintain a nuetral spine.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Pull- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, MB or Foam Roller, DB for SA Row

5ea Open Books/Clocks
10 Leg Lifts
10 Bridges
5ea Adductor Rockbacks
5 Miniband Frontlifts
5 Miniband Chest Press
5 Goodmornings
5 Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Row Complex- 4min',
            scheme: 'For Completion',
            detail: `10 Ring Rows
5ea SA DB Scap Retractions
5ea SA DB Row

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT ROW- 12MIN',
        exercises: [
          { letter: 'C1', name: 'DB Incline Row', scheme: '10, 10, 12', trackWeight: true },
          { letter: 'C2', name: 'Quadruped Banded Shoulder Clocks', scheme: '3 x 5', trackWeight: false },
        ],
      },
      {
        header: 'ALL IN ONE- 15MIN',
        exercises: [
          { letter: 'D1', name: 'Renegade Row W/ Push Up', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Step Up', scheme: '3 x 10', trackWeight: true },
          { letter: 'D3', name: 'SL Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'D4', name: 'Ring Fallouts', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Partner Core + Calves- 6min',
            scheme: 'For Completion',
            detail: `Numbers are to be completed as a team

100ea side Heel Touches TOTAL
Hollow Hold
80 KB Deficit Calf Rasies TOTAL

1 Round

Partners must complete 50ea side per person Heel Touches throughout this block, only one partner can do Heel Touches at a time and the other must Hollow Hold until they decide to switch. Athletes can switch back and forth whenever they decide.`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Foam Roll Lats', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 28 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3460-3462 — mapped from Jul 29 '25 Tue)
  {
    title: 'High Bar Back Squat + All In One + Cardio+Core',
    coachInstructions:
      'Points of Performance. C Block: Athlete will ONLY PERFORM ONE, either HBBS or Goblet Squats and Deadbugs. If athletes finish early with their high bar back squats you can have them do Deadbugs as well. Ensure athletes choose a weight that their core can handle for all 4 sets. Athletes will Rest 60s between sets. D Block: Have athletes keep weights moderate. Keep Athletes moving through this Block, minimal rest. Warm Ups- SA DB Floor Press 1x6ea, SA DB Row 1x6ea. E Block: 3 RFT 6min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Push- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband

5ea TA Activation Marches
5ea Dynamic HK Hip Flexor Stretch
5 Bridges
5ea SL Bridges
10 Reverse Crunches
5 OH Rockbacks
5ea Plank Shoulder taps
8 Push Ups
10 Good Mornings`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Squat Complex- 4min',
            scheme: 'For Completion',
            detail: `8 Banded Goblet Squats
5 Banded 1 1/4 Squats
5ea Banded Lateral Walks

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT SQUAT- 15MIN',
        exercises: [
          { letter: 'C1', name: 'High Bar Back Squat', scheme: '4 x 8', trackWeight: true },
          { letter: 'C2', name: 'Goblet Squat', scheme: '4 x 8', trackWeight: true },
          { letter: 'C3', name: 'Contralateral Dead Bugs', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ALL IN ONE- 15MIN',
        exercises: [
          { letter: 'D1', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'SL Elevated Bridge', scheme: '3 x 8', trackWeight: false },
          { letter: 'D3', name: 'SA DB Floor Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'D4', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Cardio + Core- 6min',
            scheme: 'For Time',
            detail: `15/12/or 10cal Assault Bike
20s ISO Bench Supermans
8ea Plank w/ Shoulder Taps

3 RFT in 6min cap
-Post time complete to Leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 29 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3463-3465 — mapped from Jul 30 '25 Wed)
  {
    title: 'No Bikes No Sleds No Problem + ARMS',
    coachInstructions:
      'Points of Performance. B Block: Duck unders- Add weight if necessary. Grocery Buzzsaw- Athletes switch hands each round. Lead with foot on the side the weight is on, can Substitute with Suitcase Marches. Mountain Climber can be progressed to Bench Burpees/Murpees/Athletic Burpees. Speed Ladders- Athletes choice, give a few options during demonstration. Walk- Outside for rest- Don\'t start athletes at this station. Modifications and Notes: B Block: Set Timer: A=:40, P=:20, C=20, F=N/A. C Block: Set Timer: A=:30, P=:15, C=3, F=N/A. Recovery: Coach discretion.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

Heart Rate Circuit: ~40s ea station
-10/15cal Bike (conversational pace)
-30 Jump Ropes or 12ea walking Lunges
-Quick Feet Circuit (coach led)

5ea Worlds Greatest Stretch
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
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'No Bikes, No Sleds, No Row, No Problem',
            scheme: 'For Completion',
            detail: `Duck Unders
Dynamic KB Step Ups (switch lead foot each round)
Mountain Climbers (Progress to Athletic Burpee/Murpee)
Speed Ladder (Athletes choice or LT Buzzsaw, RT Buzzsaw, Icky Shuffle, In and Outs)
Walk

40s W, 20s Rotate, 4 Rounds (20min)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'ARMS',
            scheme: 'For Completion',
            detail: `SA Banded Tricep Kickback RT
SA Banded Tricep Kickback LT
DB Hammer Curl

30s W, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Restore',
            scheme: 'For Completion',
            detail: `Coaches Choice Cool Down`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Jul 30 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3466-3470 — mapped from Jul 31 '25 Thu)
  {
    title: 'Floor Press + Battle Rope Mania',
    coachInstructions:
      'Points of Performance. C Block: Athletes will spot eachother on BB Floor Press and then do the core work Together. Warm Ups- Floor Press 1x8. D Block: Keep athletes moving, minimal rest. Have athletes get as far as they can in the 6min cap. E Block: SS Goblet Squat- Ensure athletes choose a weight they can maintain a nuetral spine through all 16 reps (8ea side). Warm Ups- HK OH Press 1x5ea, SS Goblet Squat 1x5ea. Modifications and Notes: C Block: Floor Press-Ensure Athletes are focucing on Scap retraction throughout their set. D Block: SA OH Press- for athletes who strug with overhead ROM, prescribe Landmine OH Press. F Block: Have teams of 3 take turns alternating between Battle Rope Slams and Battle Rope Waves. One teammate will be on the Rope, one teammate will be in a Hollow Hold and one teammate will rest at a time. Teams of 2 will not have a mandatory Hollow Hold Station.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Push- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, Big Band for Pull Aparts

5ea TA Activation Marches
5ea T-Spine Rotations
5ea Dynamic HK Hip Flexor Stretch
5 Bridges
5ea SL Bridges
10 Reverse Crunches
5 OH Rockbacks
5ea Plank Shoulder taps
10 Good Mornings`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Press Complex- 4min',
            scheme: 'For Completion',
            detail: `8 Band Pull Aparts
8 Miniband External Rotations
5 Push Ups

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PRESS- 12MIN',
        exercises: [
          { letter: 'C1', name: 'Barbell Floor Press', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'C2', name: 'Reverse Crunch', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'SHOULDER BURNER- 6MIN',
        exercises: [
          { letter: 'D1', name: 'HK SA OH Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'Ring Face Pulls', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'LOWER ACC- 10MIN',
        exercises: [
          { letter: 'E1', name: 'Staggered Stance Goblet Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'E2', name: 'Core Scissors', scheme: '3 x 10', trackWeight: false },
          { letter: 'E3', name: 'SL Bridge', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Partner Cardio + Core- 6min',
            scheme: 'For Time',
            detail: `Battle Rope Mania
Teams of 3 must complete the following in 6 minutes

200 Battle Rope Slams & 300 total battle Rope Waves
Rest/Hollow Hold

Have teams of 3 take turns alternating between Battle Rope Slams and Battle Rope Waves. One teammate will be on the Rope, one teammate will be in a Hollow Hold and one teammate will rest at a time. Teams of 2 will not have a mandatory Hollow Hold Station`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'G1', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'Squat Rock Back', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Jul 31 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3471-3474 — mapped from Aug 1 '25 Fri)
  {
    title: 'B Stance SL RDL + Arms Or Glutes',
    coachInstructions:
      'Points of Performance. C Block: B Stance RDL are a good opportunity for athletes to challenge their weight and stability, ensure athletes are maintaing a nuetral spine throughout full ROM. Warm Ups- SL RDL 1x6ea. D Block: Have athletes get as far as they can in the 8min cap. For classes larger than 12, add a pillar station. Warm Ups- SL Squat 1x5ea. E Block: Have athletes keep moving through this block with minimal rest. Modifications and Notes: D Block: SL Squat- Athletes can progress this by adding weight or challenging ROM with lower box or Pistol Squats. E Block: For Athletes with Pre-existing back issues Dragonflies can be modified to Lying reverse crunches.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Pull- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for RDL

5ea Open Books/Clocks
10 Leg Lifts
10 Bridges
5ea Adductor Rockbacks
5 Miniband Frontlifts
5 Miniband Chest Press
5 Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Hinge Complex- 4min',
            scheme: 'For Completion',
            detail: `5 Banded Goodmornings
5 Banded KB RDL
10s Monster Hold

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT LOWER HINGE- 12MIN',
        exercises: [
          { letter: 'C1', name: 'B Stance SL RDL', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Side Pillar', scheme: '3 x 20s', trackWeight: false },
        ],
      },
      {
        header: 'ACC LOWER- 8MIN',
        exercises: [
          { letter: 'D1', name: 'SL Squat To Box', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'GHR Curls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ACC UPPER- 8MIN',
        exercises: [
          { letter: 'E1', name: 'Incline Bench Reverse Flyes', scheme: '3 x 12', trackWeight: true },
          { letter: 'E2', name: 'Dragonflies', scheme: '3 x 8', trackWeight: false },
          { letter: 'E3', name: 'DB Hex Press', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Arms Or Glutes + Core- 6min',
            scheme: 'For Rounds',
            detail: `10ea SA Supinated Bicep Curls
12 SA Banded Tricep Kickback
6ea SL Alternating V Ups
or
5 Banded 1¼ Squats
8 Banded Bridge w/ Pulse
6ea SL Alternating V Ups

Max Rounds 6min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
]

const AUGUST: ProgramDay[] = [
  // ── Aug 1 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3475-3477 — mapped from Aug 2 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions: 'Athletes will choose Swoll Saturday or Aerobic Capacity.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, DB for SA Rows

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
7 Mini Band OH Press
7 Mini Band Chest Press
7 HK SA DB OH Press
7 DB Scap Retractions
5 Eccentric Pushups
5 Good Mornings
20s ea ISO Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Cluster Incline DB Bench Press', scheme: '3 x 6', trackWeight: true },
          { letter: 'B2', name: 'SA Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB Sumo Deadlift', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Ring Row', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'SL Hip Thrust', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Accessory',
            scheme: 'For Completion',
            detail: `Option 1 ARM FARM + Calves

12 Banded Hammer Curls
10 Banded Tricep Pushdowns
10ea 3-way Deficit Calf Raises
3 RDS

Option 2 Booty Blaster + Calves

12ea Banded Lateral Walks
10 Banded Bridges
10ea 3-way Deficit Calf Raises

3-4 RDS (Time Dependent)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Assault Bike
Rower

5:00 W, 2:00 Rotate, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'RESTORE Long',
            scheme: 'For Completion',
            detail: `10 Cat Camel
5 Birddogs
2 Rounds
Kneeling Hip Flexor Stretch x 5ea
Bridge Complex (10 Bridges, 30s ISO Bridge Hold, 5ea SL Bridge)
Squat Rockbacks x10
Adductor Rockbacks x 5ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Aug 3 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3478-3481 — mapped from Aug 4 '25 Mon)
  {
    title: 'HBBS or Goblet + Arms Or Glutes',
    coachInstructions:
      'Points of Performance. C Block: Athlete will ONLY PERFORM ONE, either HBBS or Goblet Squats and Deadbugs. If athletes finish early with their high bar back squats you can have them do Deadbugs as well. Rest Pause- Athletes will complete 6 reps, rest 20s then complete the last 4 reps each set. Ensure athletes choose a weight that their core can handle for all 3 sets. Athletes will Rest 60s between sets. D Block: Have athletes keep weights LIGHT. For athletes with pre-existing knee issues, modify to standard split squats. Keep Athletes moving through this Block, minimal rest. E Block: Warm Ups-SA DB Row 1x6ea, DB Z-Press 1x8. F Block: Max Rounds 6min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Push- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband

5ea TA Activation Marches
5ea Dynamic HK Hip Flexor Stretch
5 Bridges
5ea SL Bridges
10 Reverse Crunches
5 OH Rockbacks
5ea Plank Shoulder taps
8 Push Ups
10 Good Mornings`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Squat Complex- 4min',
            scheme: 'For Completion',
            detail: `8 Banded Goblet Squats
5 Banded 1 1/4 Squats
5ea Banded Lateral Walks

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT SQUAT- 15MIN',
        exercises: [
          { letter: 'C1', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Goblet Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: '4 Way Dead Bug', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        header: 'LOWER BURNER- 6MIN',
        exercises: [
          { letter: 'D1', name: 'Bulgarian Split Squat', scheme: '2 x 6', trackWeight: true },
          { letter: 'D2', name: 'SL Hip Thrust', scheme: '2 x 6', trackWeight: true },
        ],
      },
      {
        header: 'ACC UPPER- 8MIN',
        exercises: [
          { letter: 'E1', name: 'DB Z-Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'E2', name: 'Side Pillar W/ Leg Raises', scheme: '3 x 6', trackWeight: false },
          { letter: 'E3', name: 'SA DB Row', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Arms Or Glutes + Core- 6min',
            scheme: 'For Rounds',
            detail: `10ea SA Supinated Bicep Curls
12 SA Banded Tricep Kickback
6ea SL Alternating V Ups
or
5 Banded 1¼ Squats
8 Banded Bridge w/ Pulse
6ea SL Alternating V Ups

Max Rounds 6min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'LAX Ball Pec/Anterior Delt', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 4 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3482-3485 — mapped from Aug 5 '25 Tue)
  {
    title: 'SA Landmine Row + Partner Cardio',
    coachInstructions:
      'C Block: Warm Ups- SA Landmine Row 1x8ea. D Block: KB Suitcase DL- Ensure athletes keep weight light enough to keep core control over all 16 reps. GHR Rollouts can be subed for Ring Fallouts or Hollow Holds. Warm Ups-KB Suitcase DL 1x6ea. E Block: Teams can split up calories however they see fit. One partner must be at each station at all times. For teams less than 3, have them hold the pillar and rest until a counterpart from another team is finished with their turn on the Assault Bike. Modifications and Notes: C Block: Landmine Rows Rows-Have athletes focus on maintaining a nuetral spine.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Pull- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, MB or Foam Roller, DB for SA Row

5ea Open Books/Clocks
10 Leg Lifts
10 Bridges
5ea Adductor Rockbacks
5 Miniband Frontlifts
5 Miniband Chest Press
5 Goodmornings
5 Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Row Complex- 4min',
            scheme: 'For Completion',
            detail: `10 Ring Rows
5ea SA DB Scap Retractions
5ea SA DB Row

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT ROW- 12MIN',
        exercises: [
          { letter: 'C1', name: 'SA Landmine Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Pause Push Up', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'ALLINONE- 15MIN',
        exercises: [
          { letter: 'D1', name: 'KB Suitcase Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Meadows Spider Walk', scheme: '3 x 8', trackWeight: false },
          { letter: 'D3', name: 'SL Elevated Bridge', scheme: '3 x 6', trackWeight: false },
          { letter: 'D4', name: 'GHR Rollout', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Partner Cardio + Core - 6min',
            scheme: 'For Completion',
            detail: `3 Person Teams

200 or 150cal Assault Bike
Pillar
Rest

Teams can split up calories however they see fit. One partner must be at each station at all times. For teams less than 3, have them hold the pillar and rest until a counterpart from another team is finished with their turn on the Assault Bike`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Kneeling Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 5 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3486-3489 — mapped from Aug 6 '25 Wed)
  {
    title: 'Fireman Sprint Ladder + Aerobic Capacity',
    coachInstructions:
      'B&C Block: Athletes will ONLY PERFORM ONE either A or B Block. B Block: Run the Timer for the Reverse Tabata Bikes and Rowers, all athletes will rotate together. For Classes Larger than 16 members athletes can team up on the Sled Ladder with a partner who uses similar weight. C Block: Athletes will complete the prescribed number of calories/meters then have 2min to rotate to their next station. Cap them at 8:00 per station. Use Assault Bike and Row tier list at front desk to prescibe calories and meters. Modifications and Notes: NO MORE THAN 6 Per Station. B Block: For Classes Larger than 16, members can team up on the Sled Ladder with a partner who uses similar weight. Set Timer: A=:10, P=:20, C=8, F=N/A. D Block: Set Timer: A=:30, P=:15, C=3, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

Heart Rate Circuit: ~40s ea station
-10/15cal Bike (conversational pace)
-30 Jump Ropes or 12ea walking Lunges
-Quick Feet Circuit (coach led)

5ea Worlds Greatest Stretch
5 Pike Knee Tuck
10ea Pillar With Leg Lift
10 Glute Bridges
10 Squat Rockbacks
2x5 Push Ups
5 Good Mornings
5 SL RDLS
10 Jump Squats or 5 Air Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Fireman - Sprint Ladder Carry',
            scheme: 'For Time',
            detail: `Assault Bike - 10s W, 20s R, 8 Rounds
Sled Ladder- add a plate every 20yds up to 4, then remove every 20yds
Rower- 10s W, 20s R, 8 Rounds
SA KB Front Rack Carry- switch every 20yds

4:00 W, 1:30 R, 1 Round
Set Timer: A=:10, P=:20, C=8, F=1:30

-Post Row meters to Leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Aerobic Capacity',
            scheme: 'For Time',
            detail: `2000/1600/or 1200 meter Row
2:00 Rest
160/130/100/or 70cal Assault Bike

-Post time completed to Leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'ARMSSS',
            scheme: 'For Completion',
            detail: `SA Hammer Tricep Kickback RT
SA Hammer Tricep Kickback LT
DB Alternating Hammer Curl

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
            name: 'Coach\'s Cool Down',
            scheme: 'For Completion',
            detail: `Coaches Discretion

8-10 Cool Down Flow Progression`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Aug 6 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3490-3492 — mapped from Aug 7 '25 Thu)
  {
    title: 'B Stance SL RDL + Cardio + Core',
    coachInstructions:
      'Points of Performance. C Block: Landmine RDL are a good opportunity for athletes to challenge their weight and stability, ensure athletes are maintaing a nuetral spine throughout full ROM. Warm Ups- SL RDL 1x6ea. D Block: Warm Ups- SL Squat 1x5ea, Hex Press 1x8. E Block: Athletes will stay at their station for 3 rounds then have 40s to rotate to the next. For classes Larger than 12 have extra athletes perform Jab Sprints in place of Rope Slams. Modifications and Notes: D Block: SL Squat- Athletes can progress this by adding weight or challenging ROM with lower box or Pistol Squats. F Block: Set Timer: A=:20, P=:20, C=4, F=:40.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Pull- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for RDL

5ea Open Books/Clocks
10 Leg Lifts
10 Bridges
5ea Adductor Rockbacks
5 Miniband Frontlifts
5 Miniband Chest Press
5 Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Hinge Complex- 4min',
            scheme: 'For Completion',
            detail: `5 Banded Goodmornings
5 Banded KB RDL
10s Monster Hold

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT LOWER HINGE- 12MIN',
        exercises: [
          { letter: 'C1', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Pillar To Plank', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'ALLINONE- 15MIN',
        exercises: [
          { letter: 'D1', name: 'SL Squat To Box', scheme: '3 x 6', trackWeight: true },
          { letter: 'D2', name: 'SL GHR Curls', scheme: '3 x 6', trackWeight: false },
          { letter: 'D3', name: 'Standing Band Reverse Flys', scheme: '3 x 10', trackWeight: false },
          { letter: 'D4', name: 'DB Hex Press', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Cardio + Core - 6min',
            scheme: 'For Rounds',
            detail: `Rope Slams
Farmer Carry

30s W, 15s R, 3 Rounds, 40s Rotate`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Aug 7 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3493-3496 — mapped from Aug 8 '25 Fri)
  {
    title: 'BB Floor Press + Partner Cardio',
    coachInstructions:
      'Points of Performance. C Block: Rest Pause- Athletes will complete 6 reps, rest 20s then complete the last 4 reps each set. Athletes will spot eachother on BB Floor Press and then do the row work Together. Warm Ups- Floor Press 1x8, DB Row 1x10. D Block: Keep athletes moving, minimal rest. Have athletes get as far as they can in the 6min cap. SS Goblet Squat- Ensure athletes choose a weight they can maintain a nuetral spine through all 16 reps (8ea side). Warm Ups- SS KB DL 1x5ea. Modifications and Notes: C Block: Floor Press-Ensure Athletes are focucing on Scap retraction throughout their set. E Block: Teams of 2 or 3. As a team they must complete the following Ladders, athletes can alternate/rest as much as they see fit.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Movement Prep Push- 6min',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, Big Band for Pull Aparts

5ea TA Activation Marches
5ea T-Spine Rotations
5ea Dynamic HK Hip Flexor Stretch
5 Bridges
5ea SL Bridges
10 Reverse Crunches
5 OH Rockbacks
5ea Plank Shoulder taps
10 Good Mornings`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Press Complex- 4min',
            scheme: 'For Completion',
            detail: `8 Band Pull Aparts
8 Miniband External Rotations
5 Push Ups

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'CORE LIFT PRESS- 12MIN',
        exercises: [
          { letter: 'C1', name: 'Barbell Floor Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'DB Bent Over Row', scheme: '3 x 15', trackWeight: true },
        ],
      },
      {
        header: 'ALLINONE- 15MIN',
        exercises: [
          { letter: 'D1', name: 'Push Up', scheme: '3 x 10', trackWeight: false },
          { letter: 'D2', name: 'Staggered Stance KB Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'Wall Pillar With Reach', scheme: '3 x 6', trackWeight: false },
          { letter: 'D4', name: 'SL Bridge', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Partner Cardio - 6min',
            scheme: 'For Time',
            detail: `Teams of 2 or 3
As a team they must complete the following Ladders, athletes can alternate/rest as much as they see fit

30/20/10 cal Assault Bike
400/300/200m Row
or
15/10/5 cal Assault Bike
200/150/100m Row

6min cap

-Post time complete to Leaderboard`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F1', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Squat Rock Back', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 8 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3497-3499 — mapped from Aug 9 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions: 'Athletes will choose Swoll Saturday or Aerobic Capacity.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5ea HK Hip Flexor Stretch
20s ea Static Worlds Greatest Stretch
5ea CL Deadbugs
30s ISO Glute Bridge
3ea Birddogs w/ Ankle Circles
20s ea ISO Airplane
10 YD Walking Lunges
5ea Lateral Lunge
5ea SL RDL
10ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Lateral Box Step Down', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Bent Over Band Pull Apart', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Prone SL Band Hamstring Curls', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arm Farm Or Glutes + Core',
            scheme: 'For Completion',
            detail: `Arms

1x Bicep 21s
15 Banded Tricep Push Down
20s Wall Pillar

or

Glutes

15 KB Sumo Deadlifts
10 Bridges
20s Wall Pillar

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `200yds each side Suitcase Carry (10x Down and Back total)
2000/1500/or 1000m Row
40/30/or 20cal Assault Bike

1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'RESTORE Long',
            scheme: 'For Completion',
            detail: `10 Cat Camel
5 Birddogs
2 Rounds
Kneeling Hip Flexor Stretch x 5ea
Bridge Complex (10 Bridges, 30s ISO Bridge Hold, 5ea SL Bridge)
Squat Rockbacks x10
Adductor Rockbacks x 5ea
Tempo Squats x5
Band Distraction Ankle Mob x 15ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Aug 10 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3500-3503 — mapped from Aug 11 '25 Mon)
  {
    title: 'HBBS + Happy Little Intervals',
    coachInstructions:
      'Points of Performance. B Block: Athlete may perform HBBS or Goblet squats w/ Deadbugs. Ensure athletes are starting using a weight they could do for 12-15 reps, then have them work up in weight. 60s Rest between sets. WU-2x6. C&D Block: Split the class into 2 groups, one group will start on "Station 1" the other will start on "Station 2", they will have 5min to complete MAX Rounds at each station then have 90s to rotate stations. Goal: 3-4 rnds. E Block: For Classes larger than 12- have extra athletes alternate between Jab Sprints and Battle Rope Waves. Athletes will stay at their station for all 3 Rounds before rotating. Modifications and Notes: C&D Block: Set Timer: A=5:00, P=1:30, C=2, F=N/A. E Block: Set Time: A=:15, P=:15, C=3, F=:45.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for walks, 5-10lb weight for Steering Wheel Squats

20s TA Activation
5 Squat Rock backs
5ea Adductor Rock backs
5ea CL Dead bugs
5 4-Way Dead bugs
5ea World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 Banded Good mornings
5 Banded Squats
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'Banded 1 1/4 Squat', scheme: '1 x 6', trackWeight: false },
          { letter: 'C2', name: 'Band Lateral Walks', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: 'HK Suitcase Hold', scheme: '1 x 20s', trackWeight: true },
          { letter: 'D2', name: 'Leg Lifts', scheme: '1 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Happy Little Intervals',
            scheme: 'For Calories',
            detail: `Jab Sprints
Assault Bike
MB Chest Pass Rotation

15s Work, 15s Rest, 3 Rounds, 45s Rotation
-Post total Assault Bike cals to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 11 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3504-3506 — mapped from Aug 12 '25 Tue)
  {
    title: 'SA DB Row + Floor Press/Flies + Full-CC',
    coachInstructions:
      'Points of Performance. B Block: Build up weight as they go. WU-1x6ea SA DB Row. C Block: Kneeling Knee Progression-Athletes may use Ring assisted or Band assisted variation. WU- 1x8ea SL RDL. D Block: Athletes will have 60s at each station to complete their work and move to the next station. Modifications and Notes: If Workout is running way too long, cut D Block to 2 Rounds. D Block: Set Timer: A=1:00, P=0:00, C=15, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5ea Reverse Lunge w/ Leg Raise

2 Rounds
10 Ring Rows
8 Zottman Curls
8 Good Mornings`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'DB Floor Press/Flies', scheme: '4 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL RDL', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Kneeling Knee Extension Progression', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full-CC',
            scheme: 'For Completion',
            detail: `40yd Sled Sprint
MAX Push Ups
8ea SS Goblet Squats
40yd Farmer Carry
Rest

3 Rounds
Athletes have 60s to complete the station and get to the next
Set Timer: A=1:00, P=0:00, C=15, F=N/A`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 12 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3507-3509 — mapped from Aug 13 '25 Wed)
  {
    title: 'Aerobic Capacity + Full Body CC + Core Crumper',
    coachInstructions:
      'Points of Performance. B & C Block: Athletes will ONLY PERFORM EITHER B or C Block. Get B Block group started while having C Block group warms up. Both groups will finish on the same timer. C Block: WU- 1x8 DB Hex Press, 1x5ea Walking Lunge, 1x8 Ring Face Pulls. Modifications and Notes: Set Timer: A=3:00, P=1:00, C=6.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/or 7/11 Run
then
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Meters',
            detail: `Assault Bike
Rower
Mixed Carry

3:00 Work, 1:00 Rotate, 2 Rounds
-Post Total Meters Rowed to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Full Body CC',
            scheme: 'For Rounds',
            detail: `12 DB Hex Press
12 Ring Face Pulls
10ea 30-Degree Walking Lunge
25ea Heel Touches

Max Rounds in 20min
-Post Rounds completed to Leaderboard`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Crumper',
            scheme: 'For Completion',
            detail: `10 Suitcase Crunches
30s Hollow Hold
10ea KB Teapots

3 RFT 6min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coach Discretion Cool-Down',
            scheme: 'For Completion',
            detail: `You may use the Cool-down below or tackle any limitations you saw during the session`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Aug 13 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3510-3512 — mapped from Aug 14 '25 Thu)
  {
    title: 'BB Hip Thrust + Full Body CC',
    coachInstructions:
      'Points of Performance. B Block: Encourage athletes to start light and focus on tempo/Range of Motion. 60s Rest between Rounds. WU- 1x8 BB Hip Thrust. C Block: Keep athletes moving here, quick block. WU- 1x8 Ring Rows, 1x6ea SA DB FP. D Block: MAX Rounds in 12min. Athletes can change the focus of this block from more cardio (by keeping weights lighter and moving quickly-4/5 Rounds) to Strength (going heavier and getting less rounds- 3/4 Rounds). Goal: 3-5 Rounds. Modifications and Notes: C Block: Ensure athletes are maintaining a Neutral Wrist on Ring Rows. Encourage athletes to challenge themselves on Ring Rows by increasing their angle.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'DB Quadruped Hip Extension', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Floor Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Ring Row', scheme: '3 x 8', trackWeight: false },
          { letter: 'C3', name: '6 Inch Holds', scheme: '3 x 20s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full Body CC',
            scheme: 'For Rounds',
            detail: `20yd Explosive Sled Chest Press
10 GHR Curls
20yd ea Suitcase Carry
10ea HK SA Band Lat Pull

MAX Rounds 12min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 14 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3513-3516 — mapped from Aug 15 '25 Fri)
  {
    title: 'DB Incline Bench + Upper/Core + Row N Throw',
    coachInstructions:
      'Points of Performance. B Block: WU-1x10 DB Incline Bench. C Block: EVERYONE will start on Station 1 and then have 90s to Rotate to Station 2. Group people using similar weights on the same bench (ex: This bench is for 30-45lbs). WU- Incline Row 1x10. D Block: Modifications and Notes: B Block: Athletes may progress to BB Incline Bench Press as needed. C Block: For classes larger than 18, Split the group and have some start at station 2- in this case the benches will be occupied and we will perform Supermans on the floor. Set Timer: A=:30, P=:15, C=9, F=1:30. D Block: For Classes Larger than 18 athletes can alternate between Bike and Rower. Set Timer: A=:30, P=:15, C=9, F=1:30.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility',
            scheme: 'For Completion',
            detail: `Equipment needed: DB for SA Row, Band for Pull Aparts

30s OH Ring OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through
10 Goodmornings
10 Squats
8ea SA Scap Retractions
8ea SA Row

2 Rounds
10 Push Ups
10 Band Pull Aparts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Suitcase Crunch', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Upper/Core',
            scheme: 'For Weight',
            detail: `-Station 1
DB Incline Row
Miniband External Rotations
Rest

30s Work, 15s Rotate, 3 Rounds

90s to switch Stations

-Station 2
ISO Bench Supermans
Hollow Hold
Rest

30s Work, 15s Rotate, 3 Rounds
-Post DB Incline Row weight to Leaderboard`,
            tag: 'For Weight',
            trackWeight: true,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Row N Throw',
            scheme: 'For Completion',
            detail: `Rower
MB Chest Pass into Pillar
Rest

30s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 15 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3517-3518 — mapped from Aug 16 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Barbell Floor Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'A2', name: 'Chin Ups', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'Elevated Bridges', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Ring Face Pulls', scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'Band Lateral Walks', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'DB V Raise', scheme: '3 x 12', trackWeight: true },
          { letter: 'C4', name: 'V-Ups', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'D1', name: 'Hammer Curl', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'D2', name: 'Hammer Tricep Kickbacks', scheme: '2 x MAX @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Rower
Assault Bike

2:00 Work, 1:00 Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 17 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3519-3522 — mapped from Aug 18 '25 Mon)
  {
    title: 'HBBS + Stations + Go, Go, Go Assault Bike',
    coachInstructions:
      'Points of Performance. B Block: Athlete may perform HBBS or Goblet squats w/ 20s ea Side pillar. Ensure athletes are starting using a weight they could do for 12-15 reps, then have them work up in weight. Drop weight for final burnout set. 60s Rest between sets. WU-2x6. C&D Block: Split the class into 2 groups, one group will start on "Station 1" the other will start on "Station 2", they will have 5min to complete MAX Rounds at each station then have 90s to switch to Station (Goal 3 rnds). E Block: Athletes will stay on their bike for 3 rounds of 10s W, 10s R, then will have 10s to switch who is on the bike. Once everyone has completed their 3 Rounds repeat once more. Modifications and Notes: C&D Block: Set Timer: A=5:00, P=1:30, C=2, F=N/A. E Block: (9min to complete). Set Time: A=:10, P=:10, C=3, F=:10.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for walks, 5-10lb weight for Steering Wheel Squats

20s TA Activation
5 Squat Rock backs
5ea Adductor Rock backs
5ea CL Dead bugs
5 4-Way Dead bugs
5ea World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 Banded Good mornings
5 Banded Squats
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '8, 8, 12', trackWeight: true },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'SL Hip Thrust', scheme: '1 x 8', trackWeight: true },
          { letter: 'C2', name: 'Banded Forward And Reverse Walks', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STATION 2',
        exercises: [
          { letter: 'D1', name: '4 Way Dead Bug', scheme: '1 x 10', trackWeight: false },
          { letter: 'D2', name: 'Pallof Press', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Go, Go, Go - Assault Bike Sprints',
            scheme: 'For Calories',
            detail: `Assault Bike Sprints

Up to 4 people per Bike

10s Work, 10s Rest, 3 Rounds, 10s for the next person to hop on

2 Rounds (~9min)
-Post total Calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 18 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3523-3525 — mapped from Aug 19 '25 Tue)
  {
    title: 'SA DB Row + Weighted Push Ups + Full-CC',
    coachInstructions:
      'Points of Performance. B Block: Drop weight for Final set (use as burnout). Even if athletes are doing pushups from the knees I want to challenge them to add some weight, unless they have pre-existing shoulder issues. Ensure hand/wrist/elbow positioning is locked in. WU-1x6ea SA DB Row, 1x8 Push Ups. C Block: Keep athletes moving here, quick block. WU- 1x5ea Step Up, 1x5ea SL RDL. D Block: Have athletes keep it light and quick on this block. 4 RFT- 15min cap. Modifications and Notes: B Block: Push Up Progression- Barbell, Knees, Toes, Weighted.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '6, 6, 12', trackWeight: true },
          { letter: 'B2', name: 'Weighted Push Ups', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Step Up', scheme: '2 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '2 x 8', trackWeight: true },
          { letter: 'C3', name: 'Monster Holds', scheme: '2 x 20s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full-CC',
            scheme: 'For Time',
            detail: `20yd Explosive Sled Chest Press
10ea SL Elevated Bridge
40yd MB Squat to Chest Pass (intermittent weather- 20 MB Chest Pass in to Pillar)
12 Ring Row

4 RFT - 15min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 19 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3526-3528 — mapped from Aug 20 '25 Wed)
  {
    title: 'Aerobic Capacity + HIIT + Core Ladder',
    coachInstructions:
      'Points of Performance. B & C Block: Athletes will ONLY PERFORM EITHER B or C Block. Set Timer for HIIT Group, Aerobic Capacity Group will Rotate at the same time as HIIT Group. Modifications and Notes: Set Up Notes: Rowers to the front of the gym; Assault Bike off the edge of the carpet; Speed Ladders outside; 4 Ropes on Main floor. Set Timer: A=:20, P=:10, C=8, F=1:00. E Block: 20-30-40, 40-30-20. Up and back Down the Ladder For Time.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/or 7/11 Run
then
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Calories',
            detail: `Rower
Suitcase Carry (switch every 20yds)
Speed Ladder (Coaches choice, give 4-5 different options)
MB Squat to Chest Pass (intermittent weather- Chest pass into pillar)

4:00 Work, 1:00 Rotate, 1 Round
-Post Assault Bike calories to Leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'HIIT',
            scheme: 'For Completion',
            detail: `Assault Bike
Sled Push
Rope Slams
Jab Sprints

20s Work, 10s Rest, 8 Rounds, 1:00 Rotate
-Post Sled distance to Leaderboard`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Ladder 2.0',
            scheme: 'For Time',
            detail: `20 V-Ups (or Leg Lifts)
30 Suitcase Crunches
40 Reverse Crunches

Up and back Down the Ladder For Time (8min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coach Discretion Cool-Down',
            scheme: 'For Completion',
            detail: `You may use the Cool-down below or tackle any limitations you saw during the session`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Aug 20 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3529-3531 — mapped from Aug 21 '25 Thu)
  {
    title: 'BB Hip Thrust + Full Body CC',
    coachInstructions:
      'Points of Performance. B Block: Encourage athletes to start light and focus on tempo/Range of Motion. 60s Rest between rounds. WU- 1x8 BB Hip Thrust. C Block: Have athletes limit ROM on KB Teapots to about 3" or just above the knee. Keep athletes moving here, quick block. D Block: 30s Work, 15s Rotate, 3 Rounds. Modifications and Notes: C Block: Ensure athletes are maintaining a Neutral Wrist on High Rows. D Block: Front Rack Carry- Keep weight light enough they can make it 40yds in the 30s. Set Timer: A=:30, P=:15, C=12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Band Lateral Walks', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Incline High Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'DB Cluster Floor Press', scheme: '3 x 5', trackWeight: true },
          { letter: 'C3', name: 'Teapots', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full Body CC',
            scheme: 'For Completion',
            detail: `Floor Pull Overs
GHR Curls
Rower
KB Front Rack Carry

30s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 21 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3532-3535 — mapped from Aug 22 '25 Fri)
  {
    title: 'DB Incline Bench + Upper/Core + Team Sleds',
    coachInstructions:
      'Points of Performance. B Block: Athletes should aim for no more than 12 reps on their MAX set. WU-1x10 DB Incline Bench. C Block: Rows- pick a challenging weight you could do 10 reps with. EVERYONE will start on Station 1 and then have 90s to Rotate to Station 2. D Block: Up to 5 people per sled. Teams get to choose from the following weights: 15lbs, 25lbs, 45lbs, or 90lbs. 6min MAX Yards. -Have athletes record their Teams total Yards in the NE Corner of the gym in Chalk. Modifications and Notes: B Block: Athletes may progress to BB Incline Bench Press as needed. C Block: For classes larger than 18, Split the group and have some start at station 2- in this case the benches will be occupied and we will perform ISO Supermans on the floor. Set Timer: A=:30, P=:15, C=9, F=1:30.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility',
            scheme: 'For Completion',
            detail: `Equipment needed: DB for SA Row, Band for Pull Aparts

30s OH Ring OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through
10 Goodmornings
10 Squats
8ea SA Scap Retractions
8ea SA Row

2 Rounds
10 Push Ups
10 Band Pull Aparts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'B2', name: 'Dragonflies', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Upper/Core',
            scheme: 'For Weight',
            detail: `-Station 1
8 DB Incline Row
12 Band Pull Aparts
Rest

30s Work, 15s Rotate, 3 Rounds

90s to switch Stations

-Station 2
Pillar
ISO Bench Supermans
Plank w/ Pull Through

30s Work, 15s Rotate, 3 Rounds
-Post DB Incline Row weight to Leaderboard`,
            tag: 'For Weight',
            trackWeight: true,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Team Sleds',
            scheme: 'For Yards',
            detail: `Up to 5 people per Sled
Teams can to choose from the following weights: 15lbs, 25lbs, 45lbs, or 90lbs

6min MAX Yards Sled Sprint

-Have athletes record their Teams total Yards in the NE Corner of the gym in Chalk`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 22 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3536-3537 — mapped from Aug 23 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Staggered Stance Hex Bar Deadlift', scheme: '3 x 6', trackWeight: true },
          { letter: 'A2', name: 'SL Hip Thrust', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Cluster DB Bench Press', scheme: '3 x 5', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Ring Row', scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'Monster Holds', scheme: '3 x 20s', trackWeight: false },
          { letter: 'C3', name: 'Partial DB Lateral Raise', scheme: '3 x 12', trackWeight: true },
          { letter: 'C4', name: 'Russian Twist', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'D1', name: 'SA Supinated Bicep Curl', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'D2', name: 'Band Tricep Pushdown', scheme: '2 x MAX @ MAX lb', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Sled
Rower

4:00 Work, 2:00 Rotate, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 24 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3538-3541 — mapped from Aug 25 '25 Mon)
  {
    title: 'HBBS + Stations + Bob And Weave',
    coachInstructions:
      'Points of Performance. B Block: Athlete may perform HBBS or Goblet squats w/ 20s ISO Pallof Press ea side. Ensure athletes are starting using a weight they could do for 12-15 reps, then have them work up in weight. Drop 10lbs for the Second MAX set- technical Failure is failure -then have them add the weight back on for the final set. MAX Reps should be no less than 8 reps and no more than 15. 60s Rest between sets. WU-2x6. C Block: WU- 1x8ea SL HT. Modifications and Notes: D Block: (10min to complete). Classes Larger than 12 have extra athletes on Bags perform MB Chest pass into Pillar. Classes Larger than 18 Extra athletes on Rowers can use Bikes as well and Extra athletes on Bags will perform MB Chest Pass into Pillar. Set Time: A=:45, P=:15, C=2, F=1:00.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for walks, 5-10lb weight for Steering Wheel Squats

20s TA Activation
5 Squat Rock backs
5ea Adductor Rock backs
5ea CL Dead bugs
5 4-Way Dead bugs
5ea World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 Banded Good mornings
5 Banded Squats
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '8, MAX, 8', trackWeight: true },
        ],
      },
      {
        header: 'STATION 1',
        exercises: [
          { letter: 'C1', name: 'SL Hip Thrust', scheme: '1 x 12', trackWeight: true },
          { letter: 'C2', name: 'Miniband Side Lying Hip Abductions', scheme: '1 x 10', trackWeight: false },
          { letter: 'C3', name: 'GHR Rollout', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Bob And Weave',
            scheme: 'For Meters',
            detail: `Heavy Bag Mash Up (>12 give MB Chest Pass into Pillar option)
Duck Unders
Rower (>18 athletes can use Bike or Rower)

45s Work, 15s Rest, 2 Rounds, 1:00 Rotate (~10min)`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 25 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3542-3544 — mapped from Aug 26 '25 Tue)
  {
    title: 'SA Landmine Row + Lateral Split Squat + Full-CC',
    coachInstructions:
      'Points of Performance. B Block: Have athletes pick a weight they can get between 8-15 reps with TECHNICAL FAILURE IS FAILURE. MAX Reps should be no less than 8 reps and no more than 15. 60s Rest between sets. WU-1x6ea SA LM Row. C Block: Keep them moving here, quick block. WU- 1x5ea Lateral SS, 1x5ea SL RDL. D Block: Keep it light and keep moving. 3 RFT- 10min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA Landmine Row', scheme: '10, 10, MAX', trackWeight: true },
          { letter: 'B2', name: 'DB Floor Fly', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Lateral Split Squat', scheme: '2 x 8', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '2 x 6', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full-CC',
            scheme: 'For Time',
            detail: `20yd Sled Pull
6ea Renegade Row w/Push up
10ea Stationary Bear Crawl (or 40yd Bear Crawl)
10ea SL Elevated Bridge

3 RFT - 10min cap`,
            tag: 'For Time',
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
  // ── Aug 26 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3545-3547 — mapped from Aug 27 '25 Wed)
  {
    title: 'Aerobic Capacity + Full Body CC + Core Debilitator',
    coachInstructions:
      'Points of Performance. B & C Block: Athletes will ONLY PERFORM EITHER B or C Block. Get B Block group started while having C Block group warms up. Both groups will finish on the same timer. C Block: WU- 1x8 DB Hex Press, 1x5ea Walking Lunge, 1x8 Ring Face Pulls. Modifications and Notes: B Block: Set Timer: A=1:00, P=:30, C=12.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/or 7/11 Run
then
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Meters',
            detail: `Assault Bike
Rower
Sled Sprint

1:00 Work, 30s Rotate, 4 Rounds
-Post Total Meters Rowed to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Full Body CC',
            scheme: 'For Rounds',
            detail: `10 Push Ups
12 Straight Arm Lat Pull
10ea Split Squats
40yd Farmer Carry

Max Rounds in 18min
-Post Rounds completed to Leaderboard`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Debilitator',
            scheme: 'For Completion',
            detail: `10ea Banded Mountain Climbers
12ea DB Pass Under
10ea side Pallof Press
5 Hanging K2C (progress to Toes to Bar)

3 RFT (8min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coach Discretion Cool-Down',
            scheme: 'For Completion',
            detail: `You may use the Cool-down below or tackle any limitations you saw during the session`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Aug 27 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3548-3550 — mapped from Aug 28 '25 Thu)
  {
    title: 'BB Hip Thrust + Full Body CC',
    coachInstructions:
      'Points of Performance. B Block: Encourage athletes to start light and focus on tempo/Range of Motion TECHNICAL FAILURE IS FAILURE- have athletes keep weight the same for set 1 and 2 and then drop weight for final set, if set 2 was less than 12. 60s Rest between Sets. WU- 1x8 BB Hip Thrust. C Block: WU- 1x8 SA Rows, 1x6 DB Hex Press. D Block: Goal Rounds: 2-3. MAX Rounds in 10min. Modifications and Notes: C Block: Ensure athletes are maintaining a Neutral Wrist on Rows.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '10, MAX, 12', trackWeight: true },
          { letter: 'B2', name: 'Wall Tib Raise', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'DB Hex Press', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Full Body CC',
            scheme: 'For Completion',
            detail: `8 Bench Pull Overs
6ea SL GHR Curls
12/10/8/ or 6cal Assault Bike (~30s)
6ea Step Up

MAX Rounds 10min`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 28 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3551-3554 — mapped from Aug 29 '25 Fri)
  {
    title: 'DB Incline Bench + MB Toss Relay',
    coachInstructions:
      'Points of Performance. B Block: Athletes should choose a weight that they can perform between 8-15 reps. Athletes should get no more than 10 reps on final set. WU-1x10 DB Incline Bench. D Block: Up to 4 people per team. Teams of 4 Race. First person will perform there 40yd Chest Press Throw, and then proceed to their 15 Suitcase Crunches while the next member begins their Chest Press Throw, and then proceed to their 15 Suitcase Crunches while the next member of the team are resting. Every member of the team will complete this 3 times through. Every team besides the winners owe 20 Push Ups. Modifications and Notes: B Block: Athletes may progress to BB Incline Bench Press as needed. C Block: Have athletes limit ROM on KB Teapots to about 3" or just above the knee. D Block: If workout is running too long, cut to 2 Rounds.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility',
            scheme: 'For Completion',
            detail: `Equipment needed: KB for SA Row & Pull Through, Band for Pull Aparts

30s OH Ring OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through
10 Goodmornings
10 Squats
8ea SA Scap Retractions
8ea SA Row

2 Rounds
10 Push Ups
10 Band Pull Aparts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '4 x MAX', trackWeight: true },
          { letter: 'B2', name: 'Hollow Rolls', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'HK SA Band Row', scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'Banded Wall Slides', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Teapots', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'MB Toss Relay',
            scheme: 'For Yards',
            detail: `Teams of 4 - group teams based on the weight of ball they would like to use (30lb, 20lb, 15lb, or 10lb)

40yd MB Squat to Chest Press Throw
15 Suitcase Crunches

3 Rounds (Every team besides the winners owe 20 Push Ups)`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 29 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3555-3557 — mapped from Aug 30 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Dedabugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '4 x 6', trackWeight: true },
          { letter: 'B2', name: 'DB Incline Row', scheme: '3 x MAX', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Split Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'GHR Curls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Staggered Stance Goblet Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Band Pull Aparts', scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'Eccentric Hamstring', scheme: '3 x 6', trackWeight: false },
          { letter: 'D4', name: 'Cuban Press', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'E1', name: 'Eccentric Hammer Curl', scheme: '2 x 8', trackWeight: true },
          { letter: 'E2', name: 'Ring Tricep Extension', scheme: '2 x 12 @ MAX lb', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `40yd ea Front Rack Carry
30/20/or 10cal Assault bike (~2:00)

3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Aug 31 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3558-3560 — mapped from Sept 1 '25 Mon)
  {
    title: 'CG Bench + SL Squat + Bag, Ball, Bike & Bermuda',
    coachInstructions:
      'Points of Performance. B Block: Have athletes start with a weight they can do for 12 reps and add weight as reps go down. WU- 2x5 CG Bench Press, 1x8 BPA. C Block: Encourage athletes to challenge their SL Squat by going to a lower box than usual or add weight. WU- 1x8ea SL LM HT, 1x5ea SL Squat. D Block: Keep it Quick. 10s Work, 10s Rest, 3 Rounds, 45s to Rotate Stations. Modifications and Notes: C Block: Athletes can sub Rollouts for Ring Fallouts. D Block: Keep them moving quick here. Set Timer: A=:10, P=:10, C=3, F=:45.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - HZ Press',
            scheme: 'For Completion',
            detail: `Equipment: Miniband, Dumbbell for lateral raise

10yd A Skips
10yd Lunge w Twist
5 Ipsilateral Deadbugs
5 4-Way Deadbugs
5ea Plank Shoulder Tap
20s ea Side Pillar
10 Mini Band Front Lift
10 Mini Band Chest Press
10yd or 6rep Inchworm
10 DB Front Raise
10 DB Floor Fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Close Grip Bench Press', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'B2', name: 'Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Squat To Box', scheme: '3 x 6', trackWeight: true },
          { letter: 'C2', name: 'SL LM Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'GHR Rollout', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Bag, Ball, Bike & Bermuda Triangle',
            scheme: 'For Completion',
            detail: `Heavy Bag Mash Up
MB Chest Pass into Pillar
Assault Bike
Core Triangle (Rnd 1: Mountain Climbers, Rnd 2: Suitcase Crunches, Rnd 3: Ab Bikes)

10s W, 10s R, 3 Rounds, 45s Rotate`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'LAX Ball Pec/Anterior Delt', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
]

const SEPTEMBER: ProgramDay[] = [
  // ── Sept 1 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3561-3563 — mapped from Sept 2 '25 Tue)
  {
    title: 'Eccentric Hamstring + Lateral Box Step Down + Partner Core',
    coachInstructions:
      'Points of Performance. B Block: Eccentric Hamstrings- Encourage athletes to challenge their time under tension, shoot for a 4s descent. KB Sumo DL- Keep weight Light and focus on controlled hip drive. 60s Rest between Sets. WU- 1x8 KB Sumo DL. C Block: Lateral Box Step down- athletes with pre-existing knee issues may want to start with Plate step downs. Have athletes progress Pillar to Pillar Body Saw as needed. WU- 1x5ea Step down. D Block: One partner will complete their Pallofs and the other partner will be in a Monster hold for as long as it takes them to finish. Partners can both take a quick breather while Pallof switches sides. 4 RFT 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Eccentric Hamstring', scheme: '4 x 5', trackWeight: false },
          { letter: 'B2', name: 'KB Sumo Deadlift', scheme: '4 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Lateral Box Step Down', scheme: '3 x 6', trackWeight: true },
          { letter: 'C2', name: 'Deficit Calf Raise', scheme: '3 x 15', trackWeight: false },
          { letter: 'C3', name: 'Pillar', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Partner Core',
            scheme: 'For Time',
            detail: `8ea ISO Pallof Split Squat
Monster Hold

4 RFT (8min cap)

One partner will complete their Pallofs and the other partner will be in a Monster hold for as long as it takes them to finish. Partners can both take a quick breather while Pallof switches sides`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Sept 2 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3564-3566 — mapped from Sept 3 '25 Wed)
  {
    title: 'Hybrid Athlete + Show Stopper',
    coachInstructions:
      'Points of Performance. A Block: Have athletes aim for no more than 2 minutes a station. B Block: Zott\'s Curls- MAX reps should be no more than 15 reps and no less than 8 Ring Tricep Extensions- can be modified to Banded SA Kickbacks for athletes with pre-existing elbow issues. Modifications and Notes: B Block: Athletes should choose their Bike calories based on their MAX Rpms: 30cal= 110+ rpms, 25cal= 90-110 rpms, 20cal= 80-90 rpms, 15cal= <80 rpms. Load the Sleds with the following weights: 15lbs, 25lbs, 45lbs, or 90lbs.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

2:00 Bike, Rower, 7-11 Run, or Coach led Quick Feet

5ea Worlds Greatest Stretch
5 Pike Knee Tuck
10ea Pillar With Leg Lift
10 Glute Bridges
10 Squat Rockbacks
2x5 Push Ups
5 Good Mornings
5 SL RDLS
10 Jump Squats or 5 Air Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Hybrid Athlete',
            scheme: 'For Rounds',
            detail: `30/25/20/or 15cal Assault Bike
6ea Renegade Row w/ Pushup (or 6ea SA Rows + 6 push ups)
500/400/or 300m Row
20 KB Deadlifts
60yd Sled Push

MAX Rounds in 25min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Show Stopper',
            scheme: 'For Completion',
            detail: `MAX Zott's Curls (8-15 reps)
12 Ring Tricep Extensions
15ea SL Deficit Calf Raises
15 Wall Tib Raises

3 RFT 8min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Coaches Discretion Cool-Down',
            scheme: 'For Completion',
            detail: `You may use the Cool-down below or tackle any limitations you saw during the session`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Adductor Rockback', scheme: '1 x 10', trackWeight: false },
          { letter: 'E2', name: 'HK Dynamic Hip Flexor Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Door Overhead Stretch', scheme: '1 x 1:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 3 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3567-3570 — mapped from Sept 4 '25 Thu)
  {
    title: 'DB Alternating Incline Row + Chin Ups + Shoulder Holder',
    coachInstructions:
      'Points of Performance. B Block: ATHLETES WILL ONLY PERFORM ONE- Either Alternating Incline Row OR Chin Ups. Have athletes start with a weight they can get between 8-12 reps with TECHNICAL FAILURE IS FAILURE. MAX Reps should be no less than 8 reps and no more than 15. 60s Rest between sets. WU- 1x8ea Alt Incline Row or 1x3 Ring Floor Chin Ups. C&D Block: Split the class into 2 groups, one group will start on "Station 1" the other will start on "Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations (Goal 3 rnds). Keep them moving here, quick block. E Block: Keep it Light and Tight. Modifications and Notes: B Block: ATHLETES ONLY PERFORM ONE either incline Row or Chin Ups. If athletes can perform more than 8 body weight chins ups, suggest they add weight via weight belt or Med Ball. C&D Block: Set Timer: A=7:00, P=1:30, C=2, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Alternating Incline Row', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: '8, 8, MAX', trackWeight: false },
          { letter: 'B3', name: 'Leg Lifts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '1 x 8', trackWeight: false },
          { letter: 'C2', name: 'Roller Wall Slides', scheme: '1 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Incline Bench Reverse Flyes', scheme: '1 x 10', trackWeight: true },
          { letter: 'D2', name: 'Hollow Rock', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Shoulder Holder',
            scheme: 'For Time',
            detail: `12ea side SA Band Internal Rotations
15s ISO Miniband External Rotation
12 Prone Plate Press

3 RFT`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 4 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3571-3573 — mapped from Sept 5 '25 Fri)
  {
    title: 'DB FFE Split Squat + Ocean Traverse',
    coachInstructions:
      'Points of Performance. B Block: Athletes should aim for 6-10 reps on their MAX set, drop 5-10lbs for their final set of 12. WU-1x6ea FFE SS. C Block: WU-1x8 DB Z-Press, 1x5ea SL GHR Curl. D Block: 15s Work, 15s to switch rower, 3 Rounds. Modifications and Notes: B Block: Athletes with pre-existing knee issues may perform step up or Split squats in place of FFE SS. C Block: Foam Roller Figure 8\'s- Athletes can use a Roller or progress to a light Dumbbell (5-10lbs). D Block: Set Timer: A=:15, P=:15, C=12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5ea HK Hip Flexor Stretch
5ea Plank w/ Shoulder tap
5ea CL Deadbugs
20s ISO Glute Bridge
3ea Birddogs w/ Ankle Circles
2x5 Push Ups
20s ea ISO Airplane
5ea Lateral Lunge
5ea SL RDL
10ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB FFE Split Squat', scheme: '12, MAX, 12', trackWeight: true },
          { letter: 'B2', name: 'SA KB Row', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Z-Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'SL GHR Curls', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Foam Roller Figure 8s', scheme: '3 x 8', trackWeight: false },
          { letter: 'C4', name: 'Bench Adduction', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Ocean Traverse',
            scheme: 'For Meters',
            detail: `4 Person Teams

Rower

15s W, 15s switch, 3 Rounds

For groups less than 4, have them rotate as if they have a 4th, so there may be no one going for some intervals.
-Post Teams total Meters to Leaderboard`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Box Adductor Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 5 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3574-3576 — mapped from Sept 6 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Dedabugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'FFE Reverse Lunge', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'GHR Curls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Slight Decline DB Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'DB Bent Over Row', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL Elevated Bridge', scheme: '3 x 8', trackWeight: false },
          { letter: 'D2', name: 'Bent Over DB Y\'s', scheme: '3 x 10', trackWeight: true },
          { letter: 'D3', name: 'SL RDL', scheme: '3 x 8', trackWeight: true },
          { letter: 'D4', name: 'MA Lateral Raises', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Core Simmer',
            scheme: 'For Completion',
            detail: `MAX Hollow Hold
MAX Pillar

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `200yd Sled
2000/1500/or 1000m Row`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 7 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3577-3579 — mapped from Sept 8 '25 Mon)
  {
    title: 'CG Bench + SL Squat + Sisyphus Sled',
    coachInstructions:
      'Points of Performance. B Block: Have athletes start with a weight they can do for 10 reps, work up in weight and then drop 10lbs for MAX Set Technical Failure is Failure. WU- 2x5 CG Bench Press, 1x8 Reverse Fly. C Block: If athletes can perform more than 12 reps, progress with a Med Ball between the knees. Progress SL Squat by lowering box or adding weight. WU- 1x8ea SL LM HT, 1x5ea SL Squat. D Block: Keep it Quick, athletes should try to make the full 20yds in 10s. Set up sleds with the following weights (15lbs, 25lbs, 45lbs, 90lbs)- can adjust weights if not needed in smaller classes. Modifications and Notes: C Block: Athletes can sub Hanging K2C for Reverse Crunches. D Block: Group one will go on Rounds 1, 5, 9, 13, 17. Set Timer: A=:10, P=:10, C=20, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - HZ Press',
            scheme: 'For Completion',
            detail: `Equipment: Miniband, Dumbbell for lateral raise

10yd A Skips
10yd Lunge w Twist
5 Ipsilateral Deadbugs
5 4-Way Deadbugs
5ea Plank Shoulder Tap
20s ea Side Pillar
10 Mini Band Front Lift
10 Mini Band Chest Press
10yd or 6rep Inchworm
10 DB Front Raise
10 DB Floor Fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Close Grip Bench Press', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'B2', name: 'Reverse Fly', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Squat To Box', scheme: '3 x 6', trackWeight: true },
          { letter: 'C2', name: 'SL LM Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Hanging Knees To Chest', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Sisyphus',
            scheme: 'For Completion',
            detail: `4 People per sled (more than 16, have extras hop on the bike)

20yd Sled Sprints

10s W, 10s switch, 5 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'LAX Ball Pec/Anterior Delt', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 8 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3580-3582 — mapped from Sept 9 '25 Tue)
  {
    title: 'Eccentric Hamstring + Lateral Box Step Down + Tabata Core',
    coachInstructions:
      'Points of Performance. B Block: Eccentric Hamstrings- Encourage athletes to challenge their time under tension, shoot for a 4s descent. KB Sumo DL- Keep weight Light and focus on controlled hip drive. 60s Rest between Sets. WU- 1x8 KB Sumo DL. C Block: Lateral Box Step down- athletes with pre-existing knee issues may want to start with Plate step downs. WU- 1x5ea Step down. D Block: Athletes uncomfortable in Bear Crawl Position may sub them for Tibata Pillar. 20s Work, 10s Rest, 8 Rounds. Modifications and Notes: D Block: Set Timer: A=:20, P=:10, C=8, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Eccentric Hamstring', scheme: '3 x 8', trackWeight: false },
          { letter: 'B2', name: 'KB Sumo Deadlift', scheme: '3 x 15', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Lateral Box Step Down', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Banded Ankle Dorsiflexion', scheme: '3 x 15', trackWeight: false },
          { letter: 'C3', name: 'Hollow Holds', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Tabata Core',
            scheme: 'For Completion',
            detail: `Banded Stationary Bear Crawl (or Pillar)

20s W, 10s R, 8 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 9 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3583-3585 — mapped from Sept 10 '25 Wed)
  {
    title: 'Viking Shuffle + Blackjack',
    coachInstructions:
      'Points of Performance. B Block: Have athletes aim for around 30s a station. 4 RFT 20min cap. Modifications and Notes: B Block: Athletes can progress Rower to 20yd Sled Rope Pull for a harder push. Athletes can sub Bear Crawls for 8ea Bird dogs. Load the Sleds with the following weights 15lbs, 25lbs, 45lbs, or 90lbs.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

2:00 Bike, Rower, 7-11 Run, or Coach led Quick Feet

5ea Worlds Greatest Stretch
5 Pike Knee Tuck
10ea Pillar With Leg Lift
10 Glute Bridges
10 Squat Rockbacks
2x5 Push Ups
5 Good Mornings
5 SL RDLS
10 Jump Squats or 5 Air Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Viking Shuffle',
            scheme: 'For Time',
            detail: `6ea SA Ring Row (Give option to progress to 20yd Sled Rope Pull)
20yd Bear Crawl (or 8ea Bird dogs)
6ea Goblet Walking Lunge (or Bodyweight)
200/150/ or 100m Row
5ea Kneeling T-Spine Rotations

4 RFT 20min Cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Blackjack',
            scheme: 'For Completion',
            detail: `1 Bicep 21's
21 Band Tricep Pushdowns
21ea Side Heel Touches`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Coaches Discretion Cool-Down',
            scheme: 'For Completion',
            detail: `You may use the Cool-down below or tackle any limitations you saw during the session`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Adductor Rockback', scheme: '1 x 10', trackWeight: false },
          { letter: 'E2', name: 'HK Dynamic Hip Flexor Stretch', scheme: '1 x 10', trackWeight: false },
          { letter: 'E3', name: 'Door Overhead Stretch', scheme: '1 x 1:00', trackWeight: false },
          { letter: 'E4', name: 'Kneeling Lat Stretch', scheme: '1 x 10', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 10 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3586-3589 — mapped from Sept 11 '25 Thu)
  {
    title: 'DB Incline Row + Chin Ups + Shoulder Holder',
    coachInstructions:
      'Points of Performance. B Block: ATHLETES WILL ONLY PERFORM ONE- Either Incline Row OR Chin Ups. Have athletes start with a weight they can get between 8-12 reps with TECHNICAL FAILURE IS FAILURE. MAX Reps should be no less than 6 reps and no more than 15. 60s Rest between sets. WU- 1x8ea Incline Row or 1x3 Ring Floor Chin Ups. C&D Block: Split the class into 2 groups, one group will start on "Station 1" the other will start on "Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations (Goal 3 rnds). Keep them moving here, quick block. E Block: Keep it Light and Tight. Modifications and Notes: B Block: ATHLETES ONLY PERFORM ONE either DB Incline Row OR Chin Ups. If athletes can perform more than 6 body weight chins ups, suggest they add weight via weight belt or Med Ball. C&D Block: Athlete can progress push ups by adding band or weight. Set Timer: A=7:00, P=1:30, C=2, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Row', scheme: '10, MAX, 10', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: 'MAX, 6, 6', trackWeight: false },
          { letter: 'B3', name: 'Seated Cone Leg Lifts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '1 x 8', trackWeight: false },
          { letter: 'C2', name: 'Quadruped Banded Shoulder Clocks', scheme: '1 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Bent Over Band Pull Apart', scheme: '1 x 12', trackWeight: false },
          { letter: 'D2', name: 'Banded SL Reverse Crunch', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Shoulder Holder',
            scheme: 'For Completion',
            detail: `12ea SA Band External Rotation
12 DB Floor Fly
10 Prone Plate Press

2-3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 11 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3590-3592 — mapped from Sept 12 '25 Fri)
  {
    title: 'DB FFE Split Squat + Pick Your Poison',
    coachInstructions:
      'Points of Performance. B Block: Athletes start with a weight they could do for 10 reps and then work up in weight. WU-1x6ea FFE SS, 1x8ea SA KB Row. C Block: HK SA OH Press- keep it light and tight. WU- 1x8 HK SA OH Press, 1x5ea SL GHR Curl. D Block: Athletes will ONLY PERFORM ONE either Ropes and Bags OR Bikes and Rowers. 15s Work, 15s to rotate Stations, 5 Rounds. Modifications and Notes: B Block: Athletes with pre-existing knee issues may perform Step Up or Split squats in place of FFE SS. D Block: If more than 8 people want to do each station have extra athletes on bags perform MB Chest Pass into Pillar. Set Timer: A=:15, P=:15, C=10, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5ea HK Hip Flexor Stretch
5ea Plank w/ Shoulder tap
5ea CL Deadbugs
20s ISO Glute Bridge
3ea Birddogs w/ Ankle Circles
2x5 Push Ups
20s ea ISO Airplane
5ea Lateral Lunge
5ea SL RDL
10ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB FFE Split Squat', scheme: '4 x 6', trackWeight: true },
          { letter: 'B2', name: 'SA KB Row', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL GHR Curls', scheme: '3 x 10', trackWeight: false },
          { letter: 'C2', name: 'HK SA OH Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'SL Alternating V Ups', scheme: '3 x 10', trackWeight: false },
          { letter: 'C4', name: 'Bench Adduction', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Pick Your Poison',
            scheme: 'For Meters',
            detail: `Battle Rope Squat w/ Waves and Jab Sprints

or

Bikes and Rowers

15s W, 15s rotate, 5 Rounds`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Box Adductor Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 12 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3593-3595 — mapped from Sept 13 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Dedabugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'High Bar Back Squat', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Band Lateral Walks', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Slight Decline DB Bench Press', scheme: '10, 8, 6, MAX', trackWeight: true },
          { letter: 'C2', name: 'SA DB Row', scheme: '12, 10, 8, MAX', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Reverse Lunge', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'Reverse Fly', scheme: '3 x 12', trackWeight: true },
          { letter: 'D3', name: 'Banded 1¼ Squat', scheme: '3 x 8', trackWeight: false },
          { letter: 'D4', name: 'Ring Row', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Abs Of Steel',
            scheme: 'For Completion',
            detail: `MAX Suitcase Crunches
MAX Heel Touches
MAX 6in Hold

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `8:00 Assault Bike
8:00 Rower

1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 14 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3596-3598 — mapped from Sept 15 '25 Mon)
  {
    title: 'CG Bench + Step Up + Boikes',
    coachInstructions:
      'Points of Performance. B Block: Have athletes start with a weight they can do for 10 reps, work up in weight. WU- 2x5 CG Bench Press, 1x8 DB Y. C Block: If athletes can perform more than 12 reps, progress with a Med Ball between the knees. WU- 1x8ea SL LM HT, 1x5ea SL Squat. Modifications and Notes: C Block: Step Ups- Focus on Balance and control on the way down. Athletes can sub V-Ups for Leg Lifts. D Block: Group one will go on Rounds 1, 5, 9, 13, 17. Set Timer: A=:10, P=:10, C=20, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - HZ Press',
            scheme: 'For Completion',
            detail: `Equipment: Miniband, Dumbbell for lateral raise

10yd A Skips
10yd Lunge w Twist
5 Ipsilateral Deadbugs
5 4-Way Deadbugs
5ea Plank Shoulder Tap
20s ea Side Pillar
10 Mini Band Front Lift
10 Mini Band Chest Press
10yd or 6rep Inchworm
10 DB Front Raise
10 DB Floor Fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Close Grip Bench Press', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Bent Over DB Y\'s', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Step Up With Knee Raise', scheme: '3 x 6', trackWeight: true },
          { letter: 'C2', name: 'SL LM Hip Thrust', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'V-Ups', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Boikes',
            scheme: 'For Completion',
            detail: `4 People per Bike

Assault Bike

10s W, 10s switch, 5 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'LAX Ball Pec/Anterior Delt', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 15 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3599-3601 — mapped from Sept 16 '25 Tue)
  {
    title: 'Hinge + Calves + Core Hardest Yet',
    coachInstructions:
      'Points of Performance. B Block: KB Sumo DL- Keep weight Light and focus on controlled hip drive. 60s Rest between Sets. WU-1x3 Partner Hamstring Curls, 1x8 KB Sumo DL. C Block: KB Suitcase DL- Ensure athletes are choosing a weight their core can handle for all 16 reps (8ea side). WU- 1x5ea Step down.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband for Fwd/Rev Walks, KB for Goblet Rev lunge

5ea HK Hip Flexor Stretch
10 ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
5ea Lateral Lunge
10ea Banded Forward & Reverse Walks
10ea Goblet Reverse Lunges`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Partner Hamstring Curls', scheme: '3 x MAX', trackWeight: false },
          { letter: 'B2', name: 'KB Sumo Deadlift', scheme: '3 x 20', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB Suitcase Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Weighted 2 Foot Deficit Calf Raise', scheme: '3 x MAX', trackWeight: true },
          { letter: 'C3', name: 'Wall Tib Raise', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Hardest Yet',
            scheme: 'For Completion',
            detail: `15ea Core Scissors
15ea Russian Twist
10 Suitcase Crunch or V-Ups
12ea Heel Touches

3 RFT 9min Cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 16 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3602-3605 — mapped from Sept 17 '25 Wed)
  {
    title: 'Keep Er Movin + Arms Or Glutes',
    coachInstructions:
      'B Block: Athletes will choose ONE OF THE FOUR cardio stations. Groups of 3, One person working at all times. MAX Rounds in 15min. C Block: 15s Work, 15s to rotate, 3 Rounds. D Block: Athletes WILL ONLY PERFORM ONE wither Arm Work and calfs or Glute Work and calfs. Mods: Groups of 3 will PICK ONE of the 4 cardio stations, One group member must be working at all times. There goal is as a team to acquire MAX Rounds of their chosen station in 15min. MAX Rounds in 15min. C Block: Set Timer: A=:15, P=:15, C=12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

2:00 Bike, Rower, 7-11 Run, or Coach led Quick Feet

5ea Worlds Greatest Stretch
5 Pike Knee Tuck
10ea Pillar With Leg Lift
10 Glute Bridges
10 Squat Rockbacks
2x5 Push Ups
5 Good Mornings
5 SL RDLS
10 Jump Squats or 5 Air Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Keep Er Movin',
            scheme: 'Max Rounds 15 min',
            detail: `Groups of 3

12/10/ or 8cal Assault Bike
or
200/150/ or 100m Rower
or
20yd Sled Push
or
20yd ea side Carries (SA KB Front Rack Carry, Suitcase Carry or Mixed Carry- Choose One)

Groups pick ONE station; one group member working at all times.

MAX Rounds in 15min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Core Stability',
            scheme: 'For Completion',
            detail: `Pillar
Hollow Hold
ISO Pallof Press RT
ISO Pallof Press LT

15s W, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms Or Glutes',
            scheme: 'For Completion',
            detail: `Option 1 ARM FARM + Calves

10 DB Hammer Curls
10 DB Neutral Grip Skull Crushers
12 KB Deficit Calf Raises
3 RDS

Option 2 Booty Blaster + Calves

12 Frog Pumps
10ea Banded Lateral Walks
12 KB Deficit Calf Raises
3 RDS`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Coaches Discretion Cool-Down',
            scheme: 'For Completion',
            detail: `You may use the Cool-down below or tackle any limitations you saw during the session`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Sept 17 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3606-3609 — mapped from Sept 18 '25 Thu)
  {
    title: 'DB Alternating Incline Row + Chin Ups + Fortified Shoulders',
    coachInstructions:
      'Points of Performance. B Block: ATHLETES WILL ONLY PERFORM ONE- Either Alternating Incline Row OR Chin Ups. Have athletes start with a weight they can get between 8-12 reps with, then work up TECHNICAL FAILURE IS FAILURE. Chin Ups- If athletes can complete more than 5 body-weight Chin ups, encourage them to add weight with either the weight belt or MB between the knees. 60s Rest between sets. WU- 1x8ea Incline Row or 1x3 Ring Floor Chin Ups. C&D Block: Split the class into 2 groups, one group will start on "Station 1" the other will start on "Station 2", they will have 7min to complete MAX Rounds at each station then have 90s to rotate stations (3 rnds). Keep them moving here, quick block. E Block: Keep it Light and Tight. Modifications and Notes: B Block: ATHLETES ONLY PERFORM ONE either DB Incline Row OR Chin Ups. If athletes can perform more than 5 body weight chins ups, suggest they add weight via weight belt or Med Ball. C&D Block: Athlete can sub hanging leg raises for Leg Lifts. Set Timer: A=7:00, P=1:30, C=2, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Miniband, KB for Pull through and Rows

30s Pillar
5ea Plank w/shoulder taps
5ea DB Pull Through
10 Miniband front lifts
10 Miniband Chest Press
5 Good Mornings
5ea Scap Retractions
5ea SA Rows
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Alternating Incline Row', scheme: '4 x 5', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: '4 x 5', trackWeight: false },
          { letter: 'B3', name: 'Toe Touches', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Floor Press', scheme: '1 x 10', trackWeight: true },
          { letter: 'C2', name: 'Meadows Spider Walk', scheme: '1 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Banded Kelso Row', scheme: '1 x 12', trackWeight: false },
          { letter: 'D2', name: 'Hanging Leg Raise', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Fortified Shoulders',
            scheme: 'For Completion',
            detail: `10ea DB External Rotations
8 DB Internal Rotations
10 DB Floor Fly
10 Ring Face Pulls

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Band Shoulder Mobility', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 18 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3610-3613 — mapped from Sept 19 '25 Fri)
  {
    title: 'Bulgarian Split Squat + Your Poison Has Been Picked',
    coachInstructions:
      'Points of Performance. B Block: Athletes should aim for 6-10 reps on their first MAX set, drop 5-10lbs for their final MAX set aiming for 10-12 reps. WU-1x8ea Bulgarian SS, 1x6ea SA LM Row. C Block: Arnold Press & HK MB Chops- Keep it light and tight. WU- 1x8 Arnold Press, 1x5ea SL GHR Curl. D Block: Athletes will ONLY PERFORM ONE either Bags and Ropes or Bikes and Rowers. Have athletes choose whichever station they did not complete last week. 15s Work, 10s to switch stations, 6 Rounds. Modifications and Notes: B Block: Athletes with pre-existing knee issues may perform step up or Split squats in place of Bulgarian SS. C Block: Athletes who struggle to maintain a neutral spine may perform Arnold Press seated. D Block: If more than 8 people want to do each station have extra athletes on bags perform MB Chest Pass into Pillar. Set Timer: A=:15, P=:10, C=12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5ea HK Hip Flexor Stretch
5ea Plank w/ Shoulder tap
5ea CL Deadbugs
20s ISO Glute Bridge
3ea Birddogs w/ Ankle Circles
2x5 Push Ups
20s ea ISO Airplane
5ea Lateral Lunge
5ea SL RDL
10ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bulgarian Split Squat', scheme: '2 x MAX', trackWeight: true },
          { letter: 'B2', name: 'SA Landmine Row', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'B Stance SL RDL', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'DB Standing Arnold Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'HK MB Chops', scheme: '3 x 10', trackWeight: false },
          { letter: 'C4', name: 'Adductor Variations', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Your Poison Has Been Picked',
            scheme: 'For Meters',
            detail: `Have athletes perform whichever station they did not do last week

Battle Rope Squat w/ Waves and Jab Sprints

or

Bikes and Rowers

15s W, 10s rotate, 6 Rounds`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Box Adductor Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Hip Flexor Stretch W/ Streamline', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 19 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3614-3616 — mapped from Sept 20 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes will Choose either Swoll Saturday or Aerobic Capacity. Athletes will start on either B Block or C Block, then perform the D and E Block Together.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
5ea Contralateral Dedabugs
10 Floor Slides
10 Bridges + 5ea SL Bridge
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Barbell Floor Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Chin Ups', scheme: '3 x MAX', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Hex Bar Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Elevated Bridges', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Ring Face Pulls', scheme: '3 x 8', trackWeight: false },
          { letter: 'D2', name: 'Band Lateral Walks', scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'DB V Raise', scheme: '3 x 12', trackWeight: true },
          { letter: 'D4', name: 'V-Ups', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        header: 'DOUBLE MAX ARM FARM',
        exercises: [
          { letter: 'E1', name: 'Hammer Curl', scheme: '2 x MAX @ MAX lb', trackWeight: true },
          { letter: 'E2', name: 'Hammer Tricep Kickbacks', scheme: '2 x MAX @ MAX lb', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Rower
Assault Bike

2:00 Work, 1:00 Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'G', name: 'Restore #2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 21 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3617-3619 — mapped from Sept 22 '25 Mon)
  {
    title: 'DB Reverse Lunge + SL Elevated Bridge + Bikes And Ropes',
    coachInstructions:
      'Points of Performance. B Block: Athletes should focus on finding stability with a moderate weight. Warm Ups: DB Reverse Lunge- 1x8ea, SL Elevated Bridge- 1x8ea. C Block: Have athletes who struggle with lateral flexion, elevated KB on box or plate. Warm Ups: KB Suitcase DL-1x8ea. Modifications and Notes: B Block: Athletes with preexisting knee issues may perform Split squats or Body Weight Reverse Lunges. D Block: Set Timer: A=:20, P=1:00, C=6, F: N/A. For Classes larger than 12, split class into A and B Group. A Group starts each station at A=0:00 and B Group will start at P=00:20.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

2:00 Speed Ladder

20s ea Static Worlds Greatest Stretch
5ea CL Deadbugs
5 4-way Deadbugs
5ea HK Hip Flexor Stretch
10 Glute Bridge + 10s ISO Hold
3ea Birddogs w/ Ankle Circles
20s ea ISO Airplane
10 YD Walking Lunges
5ea Lateral Lunge
5ea SL RDL
5ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Reverse Lunge', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'SL Elevated Bridge', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB Suitcase Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Pillar', scheme: '3 x 30', trackWeight: false },
          { letter: 'C3', name: 'Deficit Calf Raise', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Bikes And Ropes',
            scheme: 'For Completion',
            detail: `Assault Bikes
Battle Rope Slams

20s W, 60s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 22 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3620-3622 — mapped from Sept 23 '25 Tue)
  {
    title: 'SA DB Row + Push Up + ALF/AF/AE',
    coachInstructions:
      'Points of Performance. B Block: Warm ups: SA DB Row-1x8ea, HK SA Lat Pull-1x10ea. C Block: Atheltes can go slightly heavier on MA Lateral Raises but have athletes focus on constant tension through each rep. Athletes can progress Push Ups to Banded or weighted variations. Modifications and Notes: C Block: For those with shoulder issues they may perform Barbell Elevated Push Ups. D Block: Set Timer: A=20, P=:15, C=12, F=N/A. Athletes with Shoulder or Wrist issue may perform Bird Dogs in place of Bear Crawls.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Miniband, KB, Light DB for Zott's Curls

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull through
5 Good Mornings
10 Miniband Front Lifts
10 Miniband Chest Press
5 Hanging Scap Retractions OR Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
5 Zott's Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'HK SA Band Lat Pull', scheme: '3 x 10', trackWeight: false },
          { letter: 'B3', name: 'Mini Band External Rotation', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '3 x 12', trackWeight: false },
          { letter: 'C2', name: 'MA Lateral Raises', scheme: '3 x 12', trackWeight: true },
          { letter: 'C3', name: 'SA Band Pull Aparts', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'ALF/AF/AE',
            scheme: 'For Time',
            detail: `Side Pillar LT
Side Pillar RT
ISO Bench Superman
Stationary Bear Crawl

20s Work, 15s Rotate, 3 Rounds
Set Timer: A=20, P=:15, C=12, F=N/A`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Kneeling Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 23 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3623-3625 — mapped from Sept 24 '25 Wed)
  {
    title: 'Conditioning Stations + Kneehab',
    coachInstructions:
      'Points of Performace. B Block: Farmer Carry-Have athletes keep weight moderate and move swiftly. For sessions larger than 16 have a different athlete alternate Sled Pushes with Assault Bike and Sledhammer Stikes for Rotational MB Chest Pass into Pillar. Modifications and Notes: B Block: Set Timer: A=1:00, P=1:00, C=12, F=N/A. 24min total. C Block: For athletes with existing knee issues, have them skip Kneeling knee Extensions and do an extra round of the other 2 movements.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

2 Minutes on: Bike/Rower/Jump Rope
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `Sled Push (weight for consistent jog)
Farmer Carry
Rower
Sledge Hammer Stikes (Alternating Sides)- may substitute for Ratational MB Chest Pass into wall/pillars

1:00min W, 1:00min Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Kneehab',
            scheme: 'For Completion',
            detail: `12 Wall Tib Raises (add weight as needed)
12ea side Banded TKE
10 Kneeling Knee Extension Progression

2-3 Rounds time permitting`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Restore #2', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 24 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3626-3628 — mapped from Sept 25 '25 Thu)
  {
    title: 'HBBS or Goblet + RFD Step Up + Sore Core',
    coachInstructions:
      'Points of Performance. B Block: Athletes will ONLY PERFORM ONE, either HBBS or Goblet Squat Giant set. Have athletes rest 60s between sets. Warm Up: HHBS-2x8. C Block: Warm Ups: SL Hip Thrust-1x8ea, GHR Curls-1x8. Modifications and Notes: C Block: Have athletes aim for about 3 Rounds.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Squat Day Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Band for banded squats

Walking Mobility
20s TA Activation
5ea CL Deadbugs
5 4-Way Deadbugs
20s ea Side Pillar
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea HK Hip Flexor Stretch
10 Bridges w/ 1s Pause
10 Banded Goodmornings
5 Banded Tempo Squats
5 Banded 1 1/4 Squats

Goblet Squat 1x10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'High Bar Back Squat', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'RFD Step Up', scheme: '3 x 6', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'RFD Step Up', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'Pillar', scheme: '2 x 20s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'GHR Curls', scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'Banded Hip Adduction', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Sore Core',
            scheme: 'For Rounds',
            detail: `12ea Figure 8s
10ea Banded Mountain Climbers
15ea Heel Touches

Max Rounds 8min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Foam Roll Hamstrings', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 25 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3629-3631 — mapped from Sept 26 '25 Fri)
  {
    title: 'Bench Press + Compound Conditioner',
    coachInstructions:
      'Points of Performance. B Block: Athletes will spot one another on BB Bench Press, then complete the other 2 movements together. Have athletes going heavier on bench skip hollow hold station. Warm Ups: BB Bench Press- 1x10. C Block: Athletes will perform each prescribed movement for 4 rounds. 15min cap. D Block: Have athletes keep weight light and focus on shoulder stability.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: 1 Light dumbbell (5-15lbs), 1 dumbbell for OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
7 HK SA DB OH Press
7 DB Scap Retraction
5 Eccentric Pushups
5 Ring Chin Ups
5 Good Mornings
20s ea ISO Airplanes
Quick feet progression`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'SA Roller Wall Slides', scheme: '2 x 10', trackWeight: false },
          { letter: 'B3', name: 'Hollow Holds', scheme: '2 x 30s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Compound Conditioner',
            scheme: 'For Time',
            detail: `10 Floor Pullovers
20yd Explosive Sled Chest Press
12 Ring Rows
20yd ea side Front Rack Carry
10/8/ or 6 Cals Assault Bike (15s)

4 RFT (15min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Bulletproof Shoulders', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Triceps Fascial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 26 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3632-3634 — mapped from Sept 27 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes can Choose either Swoll Saturday or Aerobic Capacity. Points of Performance. B Block: Athletes will CHOOSE ONLY ONE, BB Bench Press or DB Hex Press. Athletes also have the option of GHR Rollouts OR Ring Fallouts. Warm up- 2x5 BB Bench, 2x5 DB Hex Press. 60s rest between Rollouts and next set of Press. C Block: Warm Ups- 1x5ea DB SS 1x8 DB Incline Row.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, 2 Light Dumbbells for Lateral Raise

10 Cat Camels
5ea Bird Dogs w/ Ankle Circles
5ea Pillar Reach
5ea Plank Shoulder Taps
5ea stationary Bear Crawl
2x5 Pushup
10 arm cirlces forward and backward
7 Standing DB OH Press
7 DB Lateral Raise
7 Double arm floor fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'DB Hex Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B3', name: 'GHR Rollout', scheme: '3 x 10', trackWeight: false },
          { letter: 'B4', name: 'Ring Fallouts', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'DB Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Ring Face Pulls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Bicep 21s', scheme: '2 x 21', trackWeight: true },
          { letter: 'D2', name: 'Band Tricep Kickbacks', scheme: '2 x 16', trackWeight: false },
          { letter: 'D3', name: 'DB Single Leg Deficit Calf Raise', scheme: '2 x 12', trackWeight: true },
        ],
      },
      {
        header: 'CONDITIONING',
        exercises: [
          { letter: 'E1', name: 'Rower', scheme: '2 x 1500 m', trackWeight: false },
          { letter: 'E2', name: 'Assault Bike', scheme: '2 x 6:00', trackWeight: false },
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
  // ── Sept 28 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3635-3637 — mapped from Sept 29 '25 Mon)
  {
    title: 'DB Split Squat + BB Hip Thrust + Push, Pass, Jab',
    coachInstructions:
      'Points of Performance. Keep warm up quick as A block takes some time. B Block: Athletes will push the weight today to focus strength in these two movement patterns. 60s rest between sets. Warm Ups: DB Split Squat- 1x8ea, BB Hip Thrust- 1x8. C Block: SL RDL-Have athletes use a moderate weight and finding stability for 1s pause at the top of each rep. Warm Ups: SL RDL-1x8ea. Modifications and Notes: B Block: Athletes with preexisting knee issues may perform Split squats or Body Weight Reverse Lunges. C Block: Have athletes that struggle with balance perform ring assissted or supported SL RDL. D Block: Set Timer: A=0:10, P=0:20, C=3, F=1:00. Sled Sprints- have athletes choose a weight they can complete 20yd with in the 10s. For Classes larger than 12, split class into A and B Group. A Group starts at 0 and B Group starts as soon as A group Finishes.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: mat

Quick feet progression
5ea Worlds Greatest Stretch
5ea CL Deadbugs
5ea HK Hip Flexor Stretch
10 Glute Bridge + 10s ISO Hold
3ea Birddogs w/ Ankle Circles
10 YD Walking Lunges
5ea Lateral Lunge
5ea SL RDL
5ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'BB Hip Thrust', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL RDL', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: '4 Way Dead Bug', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Banded Ankle Dorsiflexion', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Push, Pass, Jab',
            scheme: 'For Yards',
            detail: `Sled Sprint - add total yards to leaderboard
MB Chest Pass into pillar
Jab Sprints

10s W, 20s Rest, 4 Rounds, 60s Rotate`,
            tag: 'For Yards',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Sept 29 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3638-3640 — mapped from Sept 30 '25 Tue)
  {
    title: 'DB Incline Row + MA Lateral Raises + ALF/AF/AE',
    coachInstructions:
      'Points of Performance. B Block: Warm Ups: Incline row-1x8, Lat Pull-1x8ea. C Block: Atheltes can go slightly heavier on MA Lateral Raises but have athletes shoot for 3s eccentrics. Athletes can progress Push Ups to Banded or weighted variations. Modifications and Notes: C Block: For those with shoulder issues they may perform Barbell Elevated Push Ups. D Block: Athletes with Shoulder or Wrist issue may perform Bird Dogs in place of Bear Crawls for 3x10ea side.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Miniband, KB, light set of dumbbells for Zot curls

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull through
5 Good Mornings
10 Miniband Front Lifts
10 Miniband Chest Press
5 Hanging Scap Retractions OR Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Row', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Banded Wall Slides', scheme: '3 x 12', trackWeight: false },
          { letter: 'B3', name: 'HK SA Band Lat Pull', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '3 x 12', trackWeight: false },
          { letter: 'C2', name: 'Eccentric MA Lateral Raise', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'ALF/AF/AE',
            scheme: 'For Time',
            detail: `20s ea HK Suitcase Hold
20s ISO Bench Superman
20yd Bear Crawl

4 RFT`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Forearm Fascial Release', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Band Overhead Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Sept 30 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3641-3642 — mapped from Oct 1 '25 Wed)
  {
    title: 'Conditioning + Bulletproof Elbows',
    coachInstructions:
      'Points of Performace. B Block: Athletes with EITHER choose 7-11 run or 60yd ea side Suitcase Carry. 20min cap. C Block: Have athletes keeps weights light to focus on stability and tension.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

2 Minutes on: Bike/Rower/Jump Rope
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Conditioning',
            scheme: 'For Completion',
            detail: `40/30/ or 20 cals Assault Bike (Roughly 3 minutes)
7-11 Run or 60yd ea side Suitcase Carry
600m/500m/ or 400m Rower (Roughly 3min)

2 Rounds, 20min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Bulletproof Elbows',
            scheme: 'For Weight',
            detail: `Light set of DB's or Plates (5#-15#)

15 Zott's Curls
15 Lying Tricep Extension with Twist
15 Wrist Extension
15 Wrist Flexion

2 Rounds`,
            tag: 'For Weight',
            trackWeight: true,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'RESTORE Long',
            scheme: 'For Completion',
            detail: `10 Cat Camel
5 Birddogs
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
]

const OCTOBER: ProgramDay[] = [
  // ── Oct 1 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3643-3645 — mapped from Oct 2 '25 Thu)
  {
    title: 'Staggered Stance Goblet Squat + ISO SL Hip Thrust + Total Coretality',
    coachInstructions:
      'Points of Performance. B Block: Have the athletes choose a weight they could do for 20 reps on SS Goblet Squat Focus on core activation and stability throughout the movement. Warm Up: SS Goblet Squat-1x10ea. C Block: have athletes hold for 1x10s a side on ISO SL Hip Thrust, have athletes keep weights light and focus on stability at the top of the movement. Warm Ups: ISO SL Hip Thrust-1x8ea (normal tempo), GHR Curls-1x8. Modifications and Notes: C Block: 8min cap on core block.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Squat Day Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Band for banded squats

Walking Mobility
20s TA Activation
5ea CL Deadbugs
5 4-Way Deadbugs
20s ea Side Pillar
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea HK Hip Flexor Stretch
10 Bridges w/ 1s Pause
10 Banded Goodmornings
5 Banded Tempo Squats
5 Banded 1 1/4 Squats

Goblet Squat 1x10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Staggered Stance Goblet Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'RFD Step Up', scheme: '3 x 6', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'ISO SL Hip Thrust', scheme: '3 x 10s', trackWeight: true },
          { letter: 'C2', name: 'GHR Curls', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Med Ball Squeeze', scheme: '3 x 20s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Total Coretality',
            scheme: 'For Completion',
            detail: `10ea Core Scissors
5ea ISO Pallof Press Split Squat
20s 6in Hold

Max Rounds in 8min (3-4)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Quadricep Fascial Release', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Mobility Squat Holds', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 2 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3646-3648 — mapped from Oct 3 '25 Fri)
  {
    title: 'Ecc Slight Incline SA DB Bench Press + Compound Conditioner + Shoulder Cooker',
    coachInstructions:
      'Points of Performance. B Block: 3s eccentric. Warm Ups: Sl SA DB Bench Press- 1x10ea normal tempo. C Block: Have athletes complete as many rounds as possible in 15min Heavy Sled Push- Ensure athletes choose a weight in which they can keep a stiff ankle and maintain a slow jog Sled weights -25#,45#, 90#, 135# (if needed leave one sled unweighted). D Block: Athletes should keep weight/resistence light to focus on shoulder stability. Modifications and Notes: C Block: Athletes that struggle to maintain nuetral spine should perform Arnold Presses seated on a bench or box.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: 1 dumbbell for OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
7 HK SA DB OH Press
7 DB Scap Retraction
5 Eccentric Pushups
5 Ring Chin Ups
8 Good Mornings
20s ea ISO Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Ecc Slight Incline SA DB Bench Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Scap Wall Slides', scheme: '2 x 12', trackWeight: false },
          { letter: 'B3', name: 'Pillar', scheme: '2 x 30s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Compound Conditioner',
            scheme: 'For Rounds',
            detail: `8 Floor Pullovers
40yd MB Squat to Chest Press Throw
12ea SA DB Row
15 Reverse Crunches
20yd Heavy Sled Push

-Post total rounds to leaderboard
15min AMRAP`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Shoulder Cooker',
            scheme: 'For Completion',
            detail: `12 DB Arnold Press
10 Plate Shoulder V-Raise
12ea SA Band Pull Aparts

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'LAX Ball Pec/Anterior Delt', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Banded OH Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 3 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3649-3651 — mapped from Oct 4 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes can Choose either Swoll Saturday or Aerobic Capacity. Points of Performance. B Block: Warm Ups: Hex Bar Deadlift 1x10. C Block: Warm Ups: GHR Curls-1x10, DB Incline Row 1x10.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, 2 Light Dumbbells for Lateral Raise

10 Cat Camels
5ea Bird Dogs w/ Ankle Circles
5ea Pillar Reach
5ea Plank Shoulder Taps
5ea stationary Bear Crawl
2x5 Pushup
10 arm cirlces forward and backward
7 Standing DB OH Press
7 DB Lateral Raise
7 Double arm floor fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'Hex Bar Deadlift', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'GHR Curls', scheme: '3 x 10', trackWeight: false },
          { letter: 'C2', name: 'DB Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Ring Face Pulls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Hammer Curls', scheme: '2 x MAX', trackWeight: true },
          { letter: 'D2', name: 'Neutral Grip DB Skull Crushers', scheme: '2 x 15', trackWeight: true },
          { letter: 'D3', name: 'Deficit Calf Raise', scheme: '2 x 12', trackWeight: false },
        ],
      },
      {
        header: 'CONDITIONING',
        exercises: [
          { letter: 'E1', name: 'Rower', scheme: '2 x 1500 m', trackWeight: false },
          { letter: 'E2', name: 'Assault Bike', scheme: '2 x 6:00', trackWeight: false },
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
  // ── Oct 5 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3652-3654 — mapped from Oct 6 '25 Mon)
  {
    title: 'DB Reverse Lunge + SL Elevated Bridge + Row Sprints',
    coachInstructions:
      'Points of Performance. B Block: Athletes should focus on finding stability with a moderate weight. Warm Ups: DB Reverse Lunge- 1x8ea, SL Elevated Bridge- 1x8ea. C Block: Have athletes that struggle with thoracic flexion, elevate KB on box or plate. Warm Ups: KB Suitcase DL-1x8ea. Modifications and Notes: B Block: Athletes with preexisting knee issues may perform Split squats or Body Weight Reverse Lunges. D Block: Groups of 3- set timer for A=:20, P=:20, C=12, F=N/A. If more than 18 athletes, groups of 4 and set timer for A=:20, P=:15, C=16, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

2:00 Speed Ladder

5ea HK Hip Flexor Stretch
20s ea Static Worlds Greatest Stretch
5ea CL Deadbugs
5 Way Deadbug
10 Glute Bridge + 10s ISO Hold
3ea Birddogs w/ Ankle Circles
20s ea ISO Airplane
10 YD Walking Lunges
5ea Lateral Lunge
5ea SL RDL
5ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Reverse Lunge', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'SL Elevated Bridge', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB Suitcase Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Ipsilateral Dead Bug', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'DB Single Leg Deficit Calf Raise', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Row Sprints',
            scheme: 'For Completion',
            detail: `Rower

20s sprint, 1:20 recovery, 4 rounds
Groups of 3- set timer for A=:20, P=:20, C=12, F=N/A
If more than 18 athletes, groups of 4 and set timer for A=:20, P=:15, C=16, F=N/A`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Lunge Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 6 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3655-3657 — mapped from Oct 7 '25 Tue)
  {
    title: 'SA DB Row + SA DB Floor Press + ALF/AF/AE',
    coachInstructions:
      'Points of Performance. B Block: Have athletes keep same row weight from set 2 to set 3. On Cuban Press have athletes keep weight light and focus on stability. Warm Ups: SA DB Row-1x8ea, Cuban Press-1x8. C Block: On ISO Alt Lateral Raises have athletes focus on constant tension through each rep. Warm Ups: SA DB Floor Press- 1x8ea, Ring Face Pulls-1x10. Modifications and Notes: D Block: Athletes with Shoulder or Wrist issue may perform Bird Dogs in place of Bear Crawls for 3x10ea side.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Miniband, KB, light db for Zotts curls

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull through
10 Push ups
10 Good Mornings
10 Miniband Front Lifts
10 Miniband OH Press
10 Miniband Chest Press
5 Hanging Scap Retractions OR 10 Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'B2', name: 'Cuban Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'B3', name: 'Straight Arm Pulldown', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Floor Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Alternating ISO DB Lateral Raise', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'Ring Face Pulls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'ALF/AF/AE',
            scheme: 'For Time',
            detail: `30s ea side Side Pillar
30s ISO Bench Superman
10ea way Lateral Bear Crawl OR 2 Steps LT/2 Steps RT x 5

3 RFT (~8min)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Foam Roll Lats', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 7 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3658-3659 — mapped from Oct 8 '25 Wed)
  {
    title: 'Push Or Be Pushed + Kneehab 2',
    coachInstructions:
      'Points of Performance. B Block: For sessions larger than 12 have one athlete at sled station alternate and complete 20 total Duck Unders if Sleds back up. Max Rounds in 20min cap, have athletes aim for 3-4 rounds. C Block: Have athletes keeps weights/resistence light to focus on stability and tension. Have athletes with preexisting knees issues perform Squat Rockbacks.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

2 Minutes on: Bike/Rower/Jump Rope
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Push Or Be Pushed',
            scheme: 'For Rounds',
            detail: `80yd Sled Push (consistent jog weight)
40yd ea side Suitcase Carry
30/24/ or 18 cal Bike (~2min)
20 4-Way Deadbugs

Max Rounds in 20min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Kneehab 2',
            scheme: 'For Completion',
            detail: `10ea side Prone SL Band Hamstring Curls
10ea Lateral Box Step Down
10ea BW Deep Lunges or Squat Rockback

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Oct 8 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3660-3662 — mapped from Oct 9 '25 Thu)
  {
    title: 'HBBS + Goblet Squat + Core Cramper',
    coachInstructions:
      'Points of Performance. B Block: Athletes will ONLY PERFORM ONE, either HBBS or Goblet Squat Giant set. Have athletes drop weight (~10%) for final set of 12, treat as a burn out set. Progress RFD Step Up to Agility Scissor Jumps. Warm Up: HBBS-2x8. C Block: Warm Ups: SL hip Thrust- 1x8ea. Modifications and Notes: C Block: 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Squat Day Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Band for banded squats

Walking Mobility
20s TA Activation
5ea CL Deadbugs
5 4-Way Deadbugs
20s ea Side Pillar
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea HK Hip Flexor Stretch
10 Bridges w/ 1s Pause
10 Banded Goodmornings
5 Banded Tempo Squats
5 Banded 1 1/4 Squats

Goblet Squat 1x10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'High Bar Back Squat', scheme: '8, 8, 12', trackWeight: true },
          { letter: 'B2', name: 'RFD Step Up', scheme: '3 x 6', trackWeight: true },
          { letter: 'B3', name: 'Agility Scissor Jump Progression', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '8, 8, 12', trackWeight: true },
          { letter: 'C2', name: 'RFD Step Up', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'Wall Pillar', scheme: '2 x 20s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SL Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'SL GHR Curls', scheme: '3 x 10', trackWeight: false },
          { letter: 'D3', name: 'Med Ball Squeeze Pike-Up', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Core Cramper',
            scheme: 'For Completion',
            detail: `12 Leg Lifts or V-Ups as progression
8ea side Foam Roller Figure 8s
12 Reverse Crunches or 12 Hanging Knees to Chest

3 RFT (8min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Oct 9 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3663-3665 — mapped from Oct 10 '25 Fri)
  {
    title: 'Bench Press + Compound Conditioner + Taserproof Shoulders',
    coachInstructions:
      'Points of Performance. (No additional points beyond block movements.)',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: 1 Light dumbbell (5-15lbs), 1 dumbbell for OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
7 DB External Rotations
7 HK SA DB OH Press
7 DB Scap Retraction
5 Eccentric Pushups
5 Ring Chin Ups
5 Good Mornings
20s ea ISO Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Forearm Wall Slide With Liftoff', scheme: '2 x 12', trackWeight: false },
          { letter: 'B3', name: 'Hollow Rock', scheme: '2 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Compound Conditioner',
            scheme: 'For Time',
            detail: `10 Bench Pullover
10/8/ or 6 cal Bike
8ea SA Ring Row or 12 standard Ring Row
10ea HK Medball Chops
150m/100m or 50m Row (30s)

3 RFT (15min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Taserproof Shoulders', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Triceps Fascial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 10 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3666-3668 — mapped from Oct 11 '25 Sat)
  {
    title: 'Saturday Swoll or Aerobic',
    coachInstructions:
      'Athletes can Choose either Swoll Saturday or Aerobic Capacity. Points of Performance. B Block: Warm Ups: DB Incline Bench 1x10. C Block: Warm Ups: SA DB Row- 1x10ea, SL GHR Curl-1x8ea. Aerobic Capacity (E Block): 5min at each station with 3min rest between ea station.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, 2 Light Dumbbells for Lateral Raise

10 Cat Camels
5ea Bird Dogs w/ Ankle Circles
5ea Pillar Reach
5ea Plank Shoulder Taps
5ea stationary Bear Crawl
2x5 Pushup
10 arm cirlces forward and backward
7 Standing DB OH Press
7 DB Lateral Raise
7 Double arm floor fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'Hollow Holds', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA DB Row W ISO Hold', scheme: '3 x 7', trackWeight: true },
          { letter: 'C2', name: 'Bent Over Band Pull Apart', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'SL GHR Curls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SA Supinated Bicep Curl', scheme: '2 x 8', trackWeight: true },
          { letter: 'D2', name: 'SA Hammer Tricep Kickback', scheme: '2 x 12', trackWeight: true },
          { letter: 'D3', name: '3 Way Deficit Calf Raise', scheme: '2 x 12', trackWeight: false },
        ],
      },
      {
        header: 'CONDITIONING',
        exercises: [
          { letter: 'E1', name: 'Sled Sprint', scheme: '1 x 5:00', trackWeight: false },
          { letter: 'E2', name: 'Assault Bike', scheme: '1 x 5:00', trackWeight: false },
          { letter: 'E3', name: 'Suitcase Carry', scheme: '1 x 5:00', trackWeight: false },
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
  // ── Oct 12 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3669-3671 — mapped from Oct 13 '25 Mon)
  {
    title: 'BB Hip Thrust + DB FFE Split Squat + Bike Bash',
    coachInstructions:
      'Points of Performance. B Block: Athletes with knee pain may perform Standard Split Squats for same rep count. Warm Ups: FFE Split Squats- 1x8ea, BB Hip Thrust- 1x10. C Block: Warm ups: SL Elevated Bridge-1x6ea. Modifications and Notes: B Block: Athletes with preexisting knee issues may perform Split squats or Body Weight Reverse Lunges. D Block: Groups of 3- set timer for A=:10, P=:10, C=12, F=N/A. For sessions larger than 18; Extra groups will perform Sled Sprints for the same intervals.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

5ea HK Hip Flexor Stretch
20s ea Static Worlds Greatest Stretch
5ea CL Deadbugs
5 Way Deadbug
10 Glute Bridge + 10s ISO Hold
3ea Birddogs w/ Ankle Circles
20s ea ISO Airplane
10 YD Walking Lunges
5ea Lateral Lunge
5ea SL RDL
5ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'BB Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'DB FFE Split Squat', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Elevated Bridge', scheme: '3 x 12', trackWeight: false },
          { letter: 'C2', name: 'KB Supported Deadbug Hands', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Wall Tib Raise', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Bike Bash',
            scheme: 'For Completion',
            detail: `Assault Bike

10s sprint, 50 rest, 4 rounds
Groups of 3- set timer for A=:10, P=:10, C=12, F=N/A

For sessions larger than 18; Extra groups will perform Sled Sprints for the same intervals`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Spinal Wave', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 13 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3672-3674 — mapped from Oct 14 '25 Tue)
  {
    title: 'NG Ring Chin Ups + SA Landmine Row + ALF/AF/AE',
    coachInstructions:
      'Points of Performance. B Block: Athletes will perform ONLY ONE either Straight arm Pull Down Giant Set or Neutral Grip Ring Chin Ups. Warm Ups: NG Ring Chin Up-1x3. Athletes may also perform normal chin-ups, eccentric chin ups or partner assisted chin ups. 60s Rest between Rounds. C Block: 2s pause on pause push up. Warm Ups: SA Landmine Row-1x8ea, Push Up- 1x8. Modifications and Notes: D Block: Set Timer: A=:20, P=:15, C=12, F=N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Miniband, KB

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull through
10 Push ups
10 Good Mornings
10 Miniband Front Lifts
10 Miniband OH Press
10 Miniband Chest Press
5 Hanging Scap Retractions OR 10 Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Neutral Grip Ring Chin Ups', scheme: '6, 6, MAX', trackWeight: false },
          { letter: 'B2', name: 'Heel Touches', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Straight Arm Pulldown', scheme: '3 x 12', trackWeight: false },
          { letter: 'C2', name: 'Heel Touches', scheme: '3 x 12', trackWeight: false },
          { letter: 'C3', name: 'Miniband OH Press', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SA Landmine Row', scheme: '4 x 10', trackWeight: true },
          { letter: 'D2', name: 'Pause Push Ups', scheme: '4 x 10', trackWeight: false },
          { letter: 'D3', name: 'Meadows Spider Walk', scheme: '4 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'ALF/AF/AE',
            scheme: 'For Time',
            detail: `HK ISO Pallof Press RT
HK ISO Pallof Press LT
ISO Bench Superman
Wall Pillar

20s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Oct 14 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3675-3676 — mapped from Oct 15 '25 Wed)
  {
    title: 'Row, Pop, Wiggle + Shoulder Holder',
    coachInstructions:
      'Points of Performance. B Block: Ensure athletes maintain strong posture in later rounds on Rower. C Block: Have athletes keeps weights light to focus on stability and tension. Modifications and Notes: B Block: Set Timer: A=:50, P=:60, C=16, F=N/A. For sessions larger than 12, split groups into A and B Group and have B Group work while A group Rests.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

2 Minutes on: Bike/Rower/Jump Rope
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Row, Pop, Wiggle',
            scheme: 'For Completion',
            detail: `Rower
Cross Body Punches (Alternate sides each round)
Battle Rope Mash Up
Sled Push/Pull

50s Work, 60s Rotate, 4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Shoulder Holder',
            scheme: 'For Completion',
            detail: `12ea side SA Band Internal Rotations
15s ISO Miniband External Rotation
12 Prone Plate Press

2-3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Oct 15 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3677-3680 — mapped from Oct 16 '25 Thu)
  {
    title: 'Hex Bar Deadlift + Lateral Step Up + Core Hardest Yet',
    coachInstructions:
      'Points of Performance. B Block: Athletes will ONLY PERFORM ONE, either HB DL or KB DL Giant set. Progress RFD Lateral Step Up to Agility Side Shuffle Progression. Warm Up: HB DL or KB DL-2x8. Rest 60s between sets. D Block: Ensure athletes find stability at the top of each rep trying to remain on a single leg. Warm Ups: Stability Step Up-1x8ea. Modifications and Notes: C Block: 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Squat Day Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Band for banded squats

Walking Mobility
20s TA Activation
5ea CL Deadbugs
5 4-Way Deadbugs
20s ea Side Pillar
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea HK Hip Flexor Stretch
10 Bridges w/ 1s Pause
10 Banded Goodmornings
5 Banded Tempo Squats
5 Banded 1 1/4 Squats

Goblet Squat 1x10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Lateral Step Up', scheme: '3 x 6', trackWeight: true },
          { letter: 'B3', name: 'Agility Side Shuffle Progression', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB Deadlift', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Lateral Step Up', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'ISO Birddog', scheme: '2 x 20s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Eccentric Hamstring', scheme: '3 x 6', trackWeight: false },
          { letter: 'D2', name: 'Step Up With Knee Raise', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'SL Band Hip Abduction', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Core Hardest Yet',
            scheme: 'For Completion',
            detail: `15ea Core Scissors
10ea Pallof Press
12 Leg Lifts
12ea Heel Touches

3 RFT 9min Cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Quadricep Fascial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 16 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3681-3683 — mapped from Oct 17 '25 Fri)
  {
    title: 'DB Incline Bench Press + Compound Conditioner + DeFranco Shoulder Shocker',
    coachInstructions:
      'Points of Performance. B Block: Athletes will spot one another on Incline DB Bench Press, then complete the other 2 movements together. Warm Ups: Incline DB Bench Press- 1x10. C Block: On SA Ring Row, athletes should focus on core activation and not allowing hips to shift. Warm Up: HK SA OH Press 1x8ea. Xmin Cap. D Block: Have athletes keep weights light and focus on shoulder stability.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: 1 Light dumbbell (5-15lbs), 1 dumbbell for OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
7 DB External Rotations
7 HK SA DB OH Press
7 DB Scap Retraction
5 Eccentric Pushups
5 Ring Chin Ups
5 Good Mornings
20s ea ISO Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Ring Scap Retractions', scheme: '3 x 15', trackWeight: false },
          { letter: 'B3', name: 'Hollow Holds', scheme: '3 x 30s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Compound Conditioner',
            scheme: 'For Time',
            detail: `8ea HK SA OH Press
20yd Sled Pull
8ea SA Ring Row or 12 standard Ring Row
40yd ea KB Power Walk (keep weight light)
15ea Banded Lateral Walks

3 RFT (15min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'DeFranco Shoulder Shocker 1.0', scheme: '2 x 10', trackWeight: true },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Foam Roll T Spine', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Quadruped Wrist Mobility', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 17 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3684-3686 — mapped from Oct 18 '25 Sat)
  {
    title: 'Bench Press / DB Hex Press + Bulgarian Split Squat + Rower/Assault Bike',
    coachInstructions:
      'Athletes can Choose either Swoll Saturday or Aerobic Capacity. Points of Performance. B Block: Athletes will CHOOSE ONLY ONE, BB Bench Press or DB Hex Press. Athletes also have the option of GHR Rollouts OR Ring Fallouts. Warm Up- 2x5 BB Bench, 2x5 DB Hex Press. 60s rest between Rollouts and next set of Press. C Block: Warm Ups- 1x5ea DB SS 1x8 DB Incline Row.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, 2 Light Dumbbells for Lateral Raise

10 Cat Camels
5ea Bird Dogs w/ Ankle Circles
5ea Pillar Reach
5ea Plank Shoulder Taps
5ea stationary Bear Crawl
2x5 Pushup
10 arm circles forward and backward
7 Standing DB OH Press
7 DB Lateral Raise
7 Double arm floor fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'DB Hex Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B3', name: 'GHR Rollout', scheme: '3 x 10', trackWeight: false },
          { letter: 'B4', name: 'Ring Fallouts', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Bulgarian Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'DB Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Ring Face Pulls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Ring Bicep Curls', scheme: '2 x MAX', trackWeight: false },
          { letter: 'D2', name: 'Band Tricep Pushdown', scheme: '2 x 16', trackWeight: false },
          { letter: 'D3', name: 'DB Single Leg Deficit Calf Raise', scheme: '2 x 12', trackWeight: true },
        ],
      },
      {
        header: 'CONDITIONING',
        exercises: [
          { letter: 'E1', name: 'Rower', scheme: '2 x 1500m', trackWeight: false },
          { letter: 'E2', name: 'Assault Bike', scheme: '2 x 6:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 19 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3687-3689 — mapped from Oct 20 '25 Mon)
  {
    title: 'DB Lateral Lunge + SL Elevated Bridge + Trio Row Ladder',
    coachInstructions:
      'Points of Performance. B Block: Athletes with knee pain may perform Standard Split Squats for same rep count. Warm Ups: Lateral Lunge 1x8ea, SL RDL- 1x8ea. C Block: Warm ups: SL Elevated Bridge- 1x6ea. Modifications and Notes B Block: Athletes with preexisting knee issues may perform Lateral Split squats or Lateral Step Ups. D Block: Groups of 3 will compete for the fastest time. Each teammate will perform each meter count.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

2:00 Speed Ladder

5ea HK Hip Flexor Stretch
20s ea Static Worlds Greatest Stretch
5ea CL Deadbugs
5 Way Deadbug
10 Glute Bridge + 10s ISO Hold
3ea Birddogs w/ Ankle Circles
20s ea ISO Airplane
10 YD Walking Lunges
5ea Lateral Lunge
5ea SL RDL
5ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Lateral Lunge', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'SL RDL', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Elevated Bridge', scheme: '3 x 10', trackWeight: false },
          { letter: 'C2', name: '4 Way Dead Bug', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'SL Calf Raise ISO Hold', scheme: '3 x 15s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Trio Row Ladder',
            scheme: 'For Completion',
            detail: `Groups of 3 will compete for the fastest time
each teammate will perform each meter count up and down the ladder

200/150/100m - 100/150/200m
Or
150/100/50m - 50/100/150m

10min cap

Classes Larger than 18 extra groups complete Bike Ladder
20/15/10 cals- 10/15/20 cals`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Oct 20 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3690-3692 — mapped from Oct 21 '25 Tue)
  {
    title: 'Neutral Grip Ring Chin Ups + SA Landmine Row + ALF/AF/AE',
    coachInstructions:
      'Points of Performance. B Block: Athletes will perform ONLY ONE either Straight arm Pull Down Giant Set or Neutral Grip Ring Chin Ups. Warm Ups: NG Ring Chin Up-1x3. Athletes may also perform normal chin-ups, eccentric chin ups or partner assisted chin ups. Have athletes take 60s Rest between sets. C Block: Warm Ups: SA Landmine Row-1x8ea, SA DB Floor Press- 1x8ea. Modifications and Notes D Block: Set Timer: A-:20, P-:15, C-12, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Miniband, KB

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull through
10 Push ups
10 Good Mornings
10 Miniband Front Lifts
10 Miniband OH Press
10 Miniband Chest Press
5 Hanging Scap Retractions OR 10 Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Neutral Grip Ring Chin Ups', scheme: '5, 5, MAX', trackWeight: false },
          { letter: 'B2', name: 'SL Alternating V Ups', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Straight Arm Pulldown', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'SL Alternating V Ups', scheme: '3 x 6', trackWeight: false },
          { letter: 'C3', name: 'SA Roller Wall Slides', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SA Landmine Row', scheme: '4 x 8', trackWeight: true },
          { letter: 'D2', name: 'SA DB Floor Press', scheme: '4 x 8', trackWeight: true },
          { letter: 'D3', name: 'Incline Bench Reverse Flyes', scheme: '4 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'ALF/AF/AE',
            scheme: 'For Time',
            detail: `ISO Pallof Split Squat RT
ISO Palld Split Squat LT
ISO Bench Superman
Wall Pillar w/ Reach

20s Work, 15s Rotate, 3 Rounds`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Oct 21 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3693-3695 — mapped from Oct 22 '25 Wed)
  {
    title: 'Hurry Hurry + Hiphab + Power Athlete Cool Down 2',
    coachInstructions:
      'Points of Performace. B Block: Have athletes with preexisting shoulder or wrist issues replace bear crawls with 2x40s Pillar with a 20s rest between rounds. If athletes finish before the 2min timer, they may choose to rest or push through for extra reps. C Block: Have athletes keeps weights/resistence light to focus on stability and tension. Modifications and Notes B Block: Set Timer: A-2:00, P-2:00, C-5, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

2 Minutes on: Bike/Rower/Jump Rope
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Hurry Hurry',
            scheme: 'For Completion',
            detail: `40/35/30/or 25cal Assault Bike
80yd Farmer Carry
40yd Bear Crawl (down and back on carpet twice)
Speed Ladder Mash Up (Buzzsaw RT, Buzzsaw LT, Lateral 2 Foot Runs RT, Lateral 2 Foot Runs RT- Repeat)
600/500/or 400m Row

2:00min cap at each station, 2:00 to Rotate, 1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Hiphab',
            scheme: 'For Completion',
            detail: `10ea Banded Open/Closers
20yd Banded Forward and Reverse Walks
10 Banded Bridge w/ Pulse
8ea Adductor Plate lifts

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Power Athlete Cool Down 2', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 22 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3696-3699 — mapped from Oct 23 '25 Thu)
  {
    title: 'Staggered Stance Hex Bar Deadlift + Eccentric Hamstring + Core Final Boss',
    coachInstructions:
      'Points of Performance. B Block: Athletes will ONLY PERFORM ONE, either SS HB DL or SS KB DL Giant set. Progress RFD Lateral Step Up to Agility Skater Slides. Warm Up: SS HB DL or SS KB DL-1x8ea. Rest 60s between sets. D Block: Warm Ups: Strength Step Up-1x8ea. E Block: Ensure athletes limit the ROM on KB Teapots as they will only allow the weight to drop ~3in. Modifications and Notes C Block: 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Squat Day Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Band for banded squats

Walking Mobility
20s TA Activation
5ea CL Deadbugs
5 4-Way Deadbugs
20s ea Side Pillar
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea HK Hip Flexor Stretch
10 Bridges w/ 1s Pause
10 Banded Goodmornings
5 Banded Tempo Squats
5 Banded 1 1/4 Squats

Goblet Squat 1x10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Staggered Stance Hex Bar Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Lateral Step Up', scheme: '3 x 6', trackWeight: true },
          { letter: 'B3', name: 'Agility Skater Slides Progression', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Staggered Stance KB Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Lateral Step Up', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'Hollow Holds', scheme: '2 x 30s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Eccentric Hamstring', scheme: '3 x 7', trackWeight: false },
          { letter: 'D2', name: 'Step Up', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'Seated Hip Abduction', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Core Final Boss',
            scheme: 'For Completion',
            detail: `20s 6 inch Hold
10 Suitcase Crunches (progress to V Ups)
8ea KB Teapots
10 Hanging K2C

3 RFT (8min cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Quadricep Fascial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 23 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3700-3702 — mapped from Oct 24 '25 Fri)
  {
    title: 'Close Grip Bench Press + Compound Conditioner + 3 Way Shoulder W/ BPA',
    coachInstructions:
      'Points of Performance. B Block: Athletes will spot one another on Close Grip Bench Press, then complete the other 2 movements together. Warm Ups: Close Grip Bench Press- 1x10. C Block: Warm Up: HK SA OH Press 1x8ea. Xmin Cap. D Block: Athletes will grab a set of weights in the following order- Front Raises (moderate weight), Lateral Raise (light weight), and a band for Band pull Aparts.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: 1 Light dumbbell (5-15lbs), 1 dumbbell for OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
7 DB External Rotations
7 HK SA DB OH Press
7 DB Scap Retraction
5 Eccentric Pushups
5 Ring Chin Ups
5 Good Mornings
20s ea ISO Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Close Grip Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'Quadruped Banded Shoulder Clocks', scheme: '3 x 6', trackWeight: false },
          { letter: 'B3', name: 'Heel Touches', scheme: '2 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Compound Conditioner',
            scheme: 'For Time',
            detail: `10ea HK SA OH Press
12/10/ or 8cal Assault Bike
10 Ring T's
20yd ea Mixed Carry

4 RFT (15min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: '3 Way Shoulder W/ BPA', scheme: '2 x 10', trackWeight: true },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Kneeling Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 24 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3703-3705 — mapped from Oct 25 '25 Sat)
  {
    title: 'High Bar Back Squat + SL Hip Thrust + Sled Sprint/Rower',
    coachInstructions:
      'Athletes can Choose either Swoll Saturday or Aerobic Capacity. Points of Performance. B Block: Warm Ups: HBBS 1x10. C Block: Warm Ups: SL Hip Thrust-1x10, DB Incline Row 1x10.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, 2 Light Dumbbells for Lateral Raise

10 Cat Camels
5ea Bird Dogs w/ Ankle Circles
5ea Pillar Reach
5ea Plank Shoulder Taps
5ea stationary Bear Crawl
2x5 Pushup
10 arm circles forward and backward
7 Standing DB OH Press
7 DB Lateral Raise
7 Double arm floor fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Hip Thrust', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'DB Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Seated Banded Low Row', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'SA Supinated Bicep Curl', scheme: '2 x 15', trackWeight: true },
          { letter: 'D2', name: 'Band Tricep Pushdown', scheme: '2 x 15', trackWeight: false },
          { letter: 'D3', name: '3 Way Deficit Calf Raise', scheme: '2 x 12', trackWeight: true },
        ],
      },
      {
        header: 'CONDITIONING',
        exercises: [
          { letter: 'E1', name: 'Sled Sprint', scheme: '2 x 5:00', trackWeight: false },
          { letter: 'E2', name: 'Rower', scheme: '2 x 5:00', trackWeight: false },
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
  // ── Oct 26 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3706-3709 — mapped from Oct 27 '25 Mon)
  {
    title: 'Bulgarian Split Squat + SL Elevated Bridge + Partner Slam And Carry',
    coachInstructions:
      'Points of Performance. B Block: Athletes with knee pain may perform Standard Split Squats for same rep count. Have athletes use boxes or saety arms to elevate foot on Bulgarian SS. Warm Ups: Bulgarian SS 1x6ea, BB Hip Thrust- 1x8ea. C Block: Warm ups: SL Elevated Bridge-1x6ea. D Block: 12 or less athletes Partner Work-share Battle Rope and Farmer Carry weights. 20 Battle Rope Slams. 20yd ea side Suitcase Carry- post # to LB. 5 Rounds for Time. 8min cap. 13 or more athletes Sessions larger than 12 - teams of 4 add 10ea side Pillar w/ Reach Station and 3 or 5 cal Assault Bike station. 3 RFT. 8min cap. Modifications and Notes D Block: Sessions larger than 12 - teams of 4 add 10ea side Pillar w/ Reach Station and 3 or 5 cal Assault Bike station. 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

2:00 Speed Ladder

5ea HK Hip Flexor Stretch
20s ea Static Worlds Greatest Stretch
5ea CL Deadbugs
5 Way Deadbug
10 Glute Bridge + 10s ISO Hold
3ea Birddogs w/ Ankle Circles
20s ea ISO Airplane
10 YD Walking Lunges
5ea Lateral Lunge
5ea SL RDL
5ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bulgarian Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'BB Hip Thrust', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Elevated Bridge', scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'Pillar W/ Leg Lifts', scheme: '3 x 8', trackWeight: false },
          { letter: 'C3', name: 'Partner Resisted Ankle Dorsiflexion', scheme: '3 x 12s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Partner Slam And Carry',
            scheme: 'For Time',
            detail: `Partner Work-share Battle Rope and Farmer Carry weights
20 Battle Rope Slams
20yd ea side Suitcase Carry-post # to LB
5 Rounds for Time
8min cap

13 or more athletes
Sessions larger than 12 - teams of 4 add 10ea side Pillar w/ Reach Station and 3 or 5 cal Assault Bike station
3 RFT
8min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Squat Rock Back', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 27 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3710-3713 — mapped from Oct 28 '25 Tue)
  {
    title: 'Neutral Grip Ring Chin Ups + DB Bent Over Row + ALF/AF/AE',
    coachInstructions:
      'Points of Performance. B Block: Athletes will perform ONLY ONE either Straight arm Pull Down Giant Set or Neutral Grip Ring Chin Ups. 10 Leg Lifts each side. Warm Ups: NG Ring Chin Up-1x5. 60s Rest. C Block: Start athletes mostly upright on DB Bent Over Rows with a weight they could do for 15 reps, and emphasize core engagement throughout the entire movement. Warm Ups: DB Bent Over Row-1x8, Push Up- 1x8. Modifications and Notes D Block: Set Timer: A-:20, P-:15, C-12, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Miniband, KB

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea Plank w/ KB Pull through
5 Good Mornings
10 Miniband Front Lifts
10 Miniband Chest Press
5 Hanging Scap Retractions OR Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Neutral Grip Ring Chin Ups', scheme: '2 x MAX', trackWeight: false },
          { letter: 'B2', name: 'Seated Cone Leg Lifts', scheme: '3 x 10', trackWeight: false },
          { letter: 'B3', name: 'Banded Wall Slides', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Straight Arm Pulldown', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'Seated Cone Leg Lifts', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Banded Wall Slides', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Bent Over Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'Push Up', scheme: '10, 10, MAX', trackWeight: false },
          { letter: 'D3', name: 'Band Pull Aparts', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'ALF/AF/AE',
            scheme: 'For Time',
            detail: `ISO Vertical Pallof Press RT
ISO Vertical Pallof Press LT
ISO Bench Superman
Pillar Body Saw

20s Work, 15s Rotate, 3-4 Rounds`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'Ring/Box Assist Dead Hang', scheme: '1 x 1:00', trackWeight: false },
          { letter: 'F2', name: 'Shoulder Myofascial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 28 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3714-3715 — mapped from Oct 29 '25 Wed)
  {
    title: 'Row, Throw N Woah + Fortified Shoulders + Power Athlete Cool Down',
    coachInstructions:
      'Points of Performance. C Block: Have athletes keeps weights/resistence light to focus on stability and tension. Modifications and Notes B Block: Set Timer: A-1:30, P-:30, C-9, F: N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

2 Minutes on: Bike/Rower/Jump Rope
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
20s ea Side Pillar
10 Good Mornings
20s ea ISO Airplanes
10 Squats
5ea Reverse Lunge w/ Raise
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Row, Throw N Woah',
            scheme: 'For Completion',
            detail: `Rower
MB Squat to Chest Pass
10 Deadbugs, 20yd Sled Sprint, & 10/8/6cal Assault Bike

90s Work, 30s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Fortified Shoulders',
            scheme: 'For Completion',
            detail: `10ea DB External Rotations
10 DB Internal Rotations
10 DB Floor Fly
10ea SA Banded Row

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Power Athlete Cool Down', scheme: '1 x 8:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 29 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3716-3719 — mapped from Oct 30 '25 Thu)
  {
    title: 'Hex Bar Deadlift + Partner Hamstring Curls + Core Debilitator',
    coachInstructions:
      'Points of Performance. B Block: Athletes will ONLY PERFORM ONE, either HB DL or KB DL Giant set Agility Skater Slide Progression low impact option- RFD Lateral Step Up. Have athletes drop weight (~20%) for the final set of 12 and treat it as a burn out set. Warm Up: HB DL or KB DL-1x8ea. Rest 60s between sets. D Block: Warm Ups: Stability Step Up-1x8ea. E Block: 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Squat Day Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Band for banded squats

Walking Mobility
20s TA Activation
5ea CL Deadbugs
5 4-Way Deadbugs
20s ea Side Pillar
5 Squat Rockbacks
5ea Adductor Rockbacks
5ea HK Hip Flexor Stretch
10 Bridges w/ 1s Pause
10 Banded Goodmornings
5 Banded Tempo Squats
5 Banded 1 1/4 Squats

Goblet Squat 1x10`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '6, 6, 12', trackWeight: true },
          { letter: 'B2', name: 'Agility Skater Slides Progression', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB Deadlift', scheme: '6, 6, 12', trackWeight: true },
          { letter: 'C2', name: 'Lateral Step Up', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'Banded SL Reverse Crunch', scheme: '2 x 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Partner Hamstring Curls', scheme: '3 x 6', trackWeight: false },
          { letter: 'D2', name: 'Step Up With Knee Raise', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'Monster Holds', scheme: '3 x 20s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Core Debilitator',
            scheme: 'For Completion',
            detail: `10ea Banded Mountain Climbers
12ea Heel Touches
6ea side Standing to Kneeling ISO Pallof Press
8 Hanging K2C (progress to Toes to Bar)

3 RFT`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F1', name: 'PNF Hamstring Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'F2', name: 'Quadricep Fascial Release', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 30 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3720-3722 — mapped from Oct 31 '25 Fri)
  {
    title: 'DB Incline Bench Press + Compound Conditioner + 3 Way Shoulder Complex',
    coachInstructions:
      'Points of Performance. B Block: Athletes will spot one another on Incline DB Bench Press, then complete the other 2 movements together. Warm Ups: Incline DB Bench Press- 1x10. C Block: have athletes keep weight light on DB Z-Press and focus on core stability. Warm Up: DB Z-Press 1x8. Xmin Cap. D Block: Athletes should keep weight light and focus on stability. Have athletes with preexisting back issues preform Bent Over Band Pull Aparts in place of reverse flys. Modifcations and Notes C Block: 15min Cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: 1 Light dumbbell (5-15lbs), 1 dumbbell for OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
7 DB External Rotations
7 HK SA DB OH Press
7 DB Scap Retraction
5 Eccentric Pushups
5 Ring Chin Ups
5 Good Mornings
20s ea ISO Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Mini Band Chest Press', scheme: '3 x 10', trackWeight: false },
          { letter: 'B3', name: 'Flutter Kicks', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Compound Conditioner',
            scheme: 'For Time',
            detail: `12 DB Z-Press
40yd Sled Sprint
12 Seated Banded Low Rows
20yd ea SA Front Rack Carry

4 RFT (15min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: '3 Way Shoulder Complex', scheme: '2 x 12', trackWeight: true },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Static Calf And Ankle Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Oct 31 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3723-3724 — mapped from Nov 1 '25 Sat)
  {
    title: 'High Bar Back Squat + DB Bench Press + Bicep 21s',
    coachInstructions:
      'Athletes can Choose either Swoll Saturday or Aerobic Capacity. Points of Performance. B Block: Warm Ups: HBBS 1x10. C Block: Warm Ups: DB Bench Press-1x10, SA DB Row 1x10ea.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, 2 Light Dumbbells for Lateral Raise

10 Cat Camels
5ea Bird Dogs w/ Ankle Circles
5ea Pillar Reach
5ea Plank Shoulder Taps
5ea stationary Bear Crawl
2x5 Pushup
10 arm circles forward and backward
7 Standing DB OH Press
7 DB Lateral Raise
7 Double arm floor fly`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Bench Press', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'SL RDL', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'SA DB Row', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Bicep 21s', scheme: '2 x 21', trackWeight: true },
          { letter: 'D2', name: 'SA Band OH Tricep Extension', scheme: '2 x 12', trackWeight: false },
          { letter: 'D3', name: '3 Way Deficit Calf Raise', scheme: '2 x 12', trackWeight: true },
        ],
      },
    ],
  },
]

const NOVEMBER: ProgramDay[] = [
  // ── Nov 2 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3725-3727 — mapped from Nov 3 '25 Mon)
  {
    title: 'Cluster Incline DB Bench Press + SA Landmine Row + Shoulder Cooker',
    coachInstructions:
      'Points of Performance. B Block: Meadows spider walk-5 times up and down. Warm ups: Cluster Press 1x3. C Block: Athlete\'s get to choose their approach today, they will have 12min to get as many sets of each movement as they would like depending on their goals. If athletes want to focus on STRENGTH: 2-4 heavier sets. If athletes want to focus on CAPACITY/Endurance: 3-5 lighter sets. Warm ups: Landmine Row 1x8ea, HK SA Lat Pull 1x10ea. D Block: Have athletes keep weights light and focus on shoulder stability. Modifications and Notes B Block: Athletes with shoulder issues may perform DB Hex Press or Push Ups 3x10. C Block: Ensure athletes are keeping a strong hinge posture on SA Landmine Rows. Athletes with pre-existing back issues can sub SA Landmine Rows for box Supported SA DB Row. D Block: 8min Cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, Miniband, Light Dumbbell for HK OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
10 Mini Band OH Press
10 Mini Band Chest Press
7 HK SA DB OH Press
7 DB Scap Retractions
5 Eccentric Pushups
5 Good Mornings
5ea Hip Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Cluster Incline DB Bench Press', scheme: '3, 4, 5', trackWeight: true },
          { letter: 'B2', name: 'Meadows Spider Walk', scheme: '3 x 5', trackWeight: false },
        ],
      },
      {
        header: '12MIN- STRENGTH OR CAPACITY ATHLETE CHOICE',
        exercises: [
          { letter: 'C1', name: 'SA Landmine Row', scheme: '1 x 10', trackWeight: true },
          { letter: 'C2', name: 'HK SA Band Lat Pull', scheme: '1 x 8', trackWeight: false },
          { letter: 'C3', name: 'Hollow Holds', scheme: '1 x 30s', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Shoulder Cooker',
            scheme: 'For Completion',
            detail: `12 DB Arnold Press
10 Plate Shoulder V-Raise
12ea SA Band Pull Aparts

4 Rounds (8min Cap)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 3 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3728-3730 — mapped from Nov 4 '25 Tue)
  {
    title: 'SL RDL + BB Hip Thrust + Core Chiseler',
    coachInstructions:
      'Points of Performance. B Block: On Suticase KB DL ensure athletes use a weight they can maintain for all 16 total reps. Warm Up: SL RDL 1x8ea, KB Suitcase DL 1x6ea. C Block: Keep athletes moving through this block as the Hip Thrust tend to take some time for weight adjustments. Warm Ups: Hip Thrust 1x10, Step Up 1x8ea. D Block: Athletes will have 8 min to complete 3 Rounds of the core finisher. Modifications and Notes B Block: For athletes that struggle to maintain neutral spin on Suitcase DL, have them elevate their weight on a box or plate. D Block: Athletes may progress Leg Lifts to V Ups. 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Hinge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Large Band-banded rows,

Walking Mobility
30s Pillar
20s ea ISO Birddogs
30s TA Activation
5ea Worlds Greatest Stretch
10 Glute Bridges
5 360 Breath Good Mornings
10 ea Banded Kelso Shrugs
10 ea Banded Rows
5ea Walking SL RDLs`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SL RDL', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'KB Suitcase Deadlift', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Step Up', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Wall Tib Raise', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Chiseler',
            scheme: 'For Time',
            detail: `10 ea (5ea leg) side Suitcase Carry Marches
12 Reverse Crunches
12ea Heel Touches
10 Leg Lifts (progress to V-Ups)

3 RFT (8min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Foam Roll Hamstrings', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'HK 3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Nov 4 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3731-3732 — mapped from Nov 5 '25 Wed)
  {
    title: 'H.O.P.! (House Of Pain Workout)',
    coachInstructions:
      'Points of Performance. B Block: This is the "House Of Pain Workout" - Some of the H.O.P. stations may seem like an impossible task to complete- treat these stations as a max distance/ max rounds in 4 minutes. No Warm Up Sets as these were addressed in the General Warm Up with Floor Presses, Push Ups, SA Rows and Rowing Prep (Deadlifts and Seated Band Rows). Total Block Time is 28 minutes once you start the timer. Modifications and Notes D Block: Set Timer for A-4:00, P-2:00, C-5, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up',
            scheme: 'For Completion',
            detail: `Equipment Needed:

Walking Mobility
5ea Birddog
30s Pillar
5ea Plank with Shoulder Tap
20s ea Side Pillar
7ea DB Floor Press
7 Push Ups
15 DB Deadlifts
15 Seated Band Rows
7ea SA DB Row
5ea Reverse Lunges w/ Raise
10 ea Quick Feet Scissors
10 Quick Feet In-Outs`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'H.O.P.!',
            scheme: 'For Completion',
            detail: `250 Yard Sled Push (45#/25#)
12 Ring Rows, 12 Push Ups, 4 Rounds
200/150 Flutter Kicks, 10 Squats every time feet drop to ground
1100/950 m Row (1:49 pace to complete 1100, 2:06 pace to complete 950)
10 Hex Press/10 SA DB Row, each arm, 4 Rounds (Have coach prescribe -40#/20#)
4:00 Stations, 2:00 Rotate`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 5 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3733-3735 — mapped from Nov 6 '25 Thu)
  {
    title: 'SA DB Row + Push Up + Arms + Core',
    coachInstructions:
      'Points of Performance. B Block: Warm up: SA DB Row 1x6ea, Face Pulls 1x8. C Block: Warm up: Push Up 1x5, Reverse Flyes 1x10. D Block: 3-4 Rounds time permitting. Modifications and Notes D Block: Set Timer: A-:20, P-:15, C-16, F: N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for marches and pull thoughs

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea KB Pull Through
10 Good Mornings
8 Bent Over Banded Pull-Aparts
5 Hanging Scap Retractions OR Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '4 x 10', trackWeight: true },
          { letter: 'B2', name: 'Ring Face Pulls', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'Incline Bench Reverse Flyes', scheme: '3 x 12', trackWeight: true },
          { letter: 'C3', name: 'Ring Row', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms + Core',
            scheme: 'For Completion',
            detail: `Alternating Hammer Curls
Ring Tricep Extensions
Flutter Kicks
Hollow Hold

20s W, 15s Rotate, 3-4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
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
  // ── Nov 6 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3736-3738 — mapped from Nov 7 '25 Fri)
  {
    title: 'Hex Bar Deadlift + SL Squat To Box + ISO Core',
    coachInstructions:
      "Points of Performance. B Block: Athlete's get to choose their approach today, they will have 15min to get as many sets of 8 Hex Bar Deadlifts & GHR Curls as they would like depending on their goals. If athletes want to focus on STRENGTH: 2-4 heavier sets. If athletes want to focus on CAPACITY/Endurance: 3-5 lighter sets. Warm up: HXB DL 1x8. C Block: Warm ups: SL Squat 1x5ea. Modifications and Notes C Block: Athletes can progress SL Squat to Box by lowering box, adding weight, or progressing to Ring assisted Pistol Squat for a focus on ROM. Frog pumps can be progressed by adding weight or a band above the knees. D Block: Set Timer: A-:20, P-:15, C-16, F-N/A.",
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, light weight for steering wheel squats

20s TA Activation
5 Squat Rockbacks
5ea Adductor Rockbacks
10 Leg Lifts
3ea Birddogs w/ Ankle Circles
20s ea Pulsing World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 360 Breathes
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: '15MIN- CAPACITY OR STRENGTH ATHLETE CHOICE',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '1 x 8', trackWeight: true },
          { letter: 'B2', name: 'GHR Curls', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Squat To Box', scheme: '3 x 8', trackWeight: false },
          { letter: 'C2', name: 'Banded Bridge March', scheme: '3 x 8', trackWeight: false },
          { letter: 'C3', name: 'Suitcase Crunch', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'ISO Core',
            scheme: 'For Completion',
            detail: `HK ISO Pallof Press LT
HK ISO Pallof Press RT
ISO Bench Superman
Pillar

20s W, 15s Rotate, 4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Nov 7 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3739-3740 — mapped from Nov 8 '25 Sat)
  {
    title: 'Bench Press + DB Incline Row + Rower And Sled',
    coachInstructions:
      'Swoll Saturday or Aerobic Capacity. Athletes will choose wither Swoll Saturday strength work or Aerobic Capacity.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'Bench Press', scheme: '8, 10, 12', trackWeight: true },
          { letter: 'A2', name: 'Standing Band Reverse Flys', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'Staggered Stance Goblet Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'B3', name: 'SL GHR Curls', scheme: '3 x 6', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Arms And Calves',
            scheme: 'For Completion',
            detail: `12 BB Bicep Curls
12 Banded Tricep Pushdowns
12ea 3-way Deficit Calf Raises

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Rower And Sled',
            scheme: 'For Meters',
            detail: `3:00 Max distance Sled Push
2:00 Rotate
3:00 Max meter Row
2:00 Rotate

2 Rounds`,
            tag: 'For Meters',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 9 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3741-3743 — mapped from Nov 10 '25 Mon)
  {
    title: 'SL RDL + BB Hip Thrust + Core Forger',
    coachInstructions:
      'Points of Performance. B Block: On Suticase KB DL ensure athletes use a weight they can maintain for all 16 total reps. Warm Up: SL RDL 1x8ea, KB Suitcase DL 1x6ea. C Block: Keep athletes moving through this block as the Hip Thrust tend to take some time for weight adjustments. Warm Ups: Hip Thrust 1x10, Step Up 1x8ea. D Block: Athletes will have 8 min to complete 3 Rounds of the core finisher. Modifications and Notes B Block: For athletes that struggle to maintain neutral spin on Suitcase DL, have them elevate their weight on a box or plate. D Block: 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Hinge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Large Band-banded rows,

Walking Mobility
30s Pillar
20s ea ISO Birddogs
30s TA Activation
5ea Worlds Greatest Stretch
10 Glute Bridges
5 360 Breath Good Mornings
10 ea Banded Kelso Shrugs
10 ea Banded Rows
5ea Walking SL RDLs`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SL RDL', scheme: '3 x 6', trackWeight: true },
          { letter: 'B2', name: 'KB Suitcase Deadlift', scheme: '3 x 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'BB Hip Thrust', scheme: '3 x 15', trackWeight: true },
          { letter: 'C2', name: 'Step Up', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'Deficit SL Calf Raise', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Forger',
            scheme: 'For Time',
            detail: `5ea Standing to Kneeling ISO Pallof press
6ea Pillar w/ Reach
8ea MB Scoop Rotation
8 Dragonflies

3 RFT (8min cap)`,
            tag: 'For Time',
            trackWeight: false,
          },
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
  // ── Nov 10 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3744-3746 — mapped from Nov 11 '25 Tue)
  {
    title: 'Cluster Incline DB Bench Press + SA Landmine Row + Shoulder-Smith',
    coachInstructions:
      "Points of Performance. B Block: Athlete's get to choose their approach today, they will have 15min to get as many sets of Cluster Press and Band Pull-Aparts as they would like depending on their goals. If athletes want to focus on STRENGTH: 2-4 heavier sets. If athletes want to focus on CAPACITY/Endurance: 3-5 lighter sets. Warm ups: Cluster Press 1x3. C Block: Ensure athletes are keeping a strong hinge posture on SA Landmine Rows. Warm ups: Landmine Row 1x8ea, HK SA Lat Pull 1x10ea. D Block: Have athletes keep weights light and focus on shoulder stability. Modifications and Notes B Block: Athletes with shoulder issues may perform DB Hex Press or Push Ups for 3x10. C Block: Athletes with pre-existing back issues can sub SA Landmine Rows for box Supported SA DB Row. D Block: 8min Cap.",
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, Miniband, Light Dumbbell for HK OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
10 Mini Band OH Press
10 Mini Band Chest Press
7 HK SA DB OH Press
7 DB Scap Retractions
5 Eccentric Pushups
5 Good Mornings
5ea Hip Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: '15MIN STRENGTH OR CAPACITY ATHLETE CHOICE',
        exercises: [
          { letter: 'B1', name: 'Cluster Incline DB Bench Press', scheme: '1 x 3', trackWeight: true },
          { letter: 'B2', name: 'SA Band Pull Aparts', scheme: '1 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SA Landmine Row', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'HK SA Band Lat Pull', scheme: '3 x 10', trackWeight: false },
          { letter: 'C3', name: 'Hollow Rock', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Shoulder-Smith',
            scheme: 'For Completion',
            detail: `12 Band Pull Aparts
20yds ea Bottoms Up KB Carry
6 Eccentric MA Lateral Raises

Max Rounds in 8min`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 11 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3747-3750 — mapped from Nov 12 '25 Wed)
  {
    title: 'Sled Sprint + Ring Row + Renegade Row + KB Deadlift',
    coachInstructions:
      "Points of Performance. B Block- E Block: 5 mins to finish each ladder. 10 points for each finished ladder. Teams of 3 at different stations. See Modifications and Notes if there are more than 16 athletes. B Block- Have athletes start a little lighter than they think if they've never done this workout before. Add one plate per 20yds then subtract after 5 down and backs (100yds) 200yds total. (Start with a plate, End with an empty sled). 5, 10, 15, 25, 45 Lbs (the plate that is added). C Block- Ring Rows- Progress athletes who are able to pull ups instead of ring rows. Push Ups- Progress to weighted, sub bar or bench elevated. D Block- Renegade Rows- sub SA DB Row for athletes with wrist issues. Reps are for EACH Side. V-Ups- sub Reverse Crunches or Suitcase Crunches as necessary. E Block- Use DB's for Farmer Carry since KB's will be used for Deadlifts and DB's will be used for Renegade Rows. F Block 6:00 Cap. 10 points under 3min, 8 points under 4min, 6 points under 4.5, 2 points under 5min, 1 point for finishing. If you can't make a team of 3, make a team of 4 OR if they are super heavy hitters, go with a team of 2. Modifications and Notes: B-E Blocks: Set Timer: A-5:00, P-2:30, C-4, F-N/A. B Block- If more than 16 athletes, sleds will be limiting factor, so have the extra athlete perform the following row meters for time: Fastest Rowers- 1300 meters (1:45 pace), Fast Rowers- 1200 meters (2:05 pace), Good Rowers- 1100 meters (2:16 pace), Moderate Rowers- 1000 meters (2:30 pace).",
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up TB',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mini Band

5 Squat Rockbacks
5ea Adductor Rockbacks
5ea Birddogs
5ea Contralateral Deadbugs
10 Floor Slides
10 Bridges
10 Good Mornings
10 Squats
5ea Reverse Lunge w/ Raise
10 Mini Band Chest Press
Groups: 10ea Banded Lateral Walks, 10 Ring Rows, 5 Push Ups, 1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'Sled Sprint', scheme: '10 x 20 yds', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Ring Row', scheme: '12, 9, 6, 3', trackWeight: false },
          { letter: 'C2', name: 'Pull Ups', scheme: '12, 9, 6, 3', trackWeight: false },
          { letter: 'C3', name: 'Push Up', scheme: '24, 18, 12, 6', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'Renegade Row', scheme: '5, 10, 15', trackWeight: true },
          { letter: 'D2', name: 'V-Ups', scheme: '10, 15, 20', trackWeight: false },
          { letter: 'D3', name: 'Reverse Crunch', scheme: '10, 15, 20', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'KB Deadlift', scheme: '12, 16, 20', trackWeight: true },
          { letter: 'E2', name: 'Farmer Carry', scheme: '3 x 40 yds', trackWeight: true },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'F', name: 'Supine Belly Breaths', scheme: '1 x 60', trackWeight: false },
        ],
      },
    ],
  },
  // ── Nov 12 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3751-3753 — mapped from Nov 13 '25 Thu)
  {
    title: 'Hex Bar Deadlift + SL Squat To Box + ISO Core',
    coachInstructions:
      "Points of Performance. B Block: Ensure athletes understand today is more volume focused and to keep weight more moderate for the higher rep count. Warm up: HXB DL 2x8, 1x6. C Block: Athletes get to choose their approach today, they will have 12min to get as many sets of each movement as they would like depending on their goals. If athletes want to focus on STRENGTH: 2-4 heavier sets. If athletes want to focus on CAPACITY/Endurance: 3-5 lighter sets. Warm ups: SL Squat 1x5ea. Modifications and Notes C Block: Athletes can progress SL Squat to Box by lowering box, adding weight, or progressing to Ring assisted Pistol Squat for a focus on ROM. Frog pumps can be progressed by adding weight or a band above the knees. D Block: Set Timer: A-:30, P-:15, C-12, F-N/A.",
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, light weight for steering wheel squats

20s TA Activation
5 Squat Rockbacks
5ea Adductor Rockbacks
10 Leg Lifts
3ea Birddogs w/ Ankle Circles
20s ea Pulsing World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 360 Breathes
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '12, 10, 8', trackWeight: true },
          { letter: 'B2', name: 'GHR Curls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Squat To Box', scheme: '1 x 6', trackWeight: true },
          { letter: 'C2', name: 'Frog Pumps', scheme: '1 x 20', trackWeight: false },
          { letter: 'C3', name: 'Core Scissors', scheme: '1 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'ISO Core',
            scheme: 'For Completion',
            detail: `HK Pallof Press LT
HK Pallof Press RT
ISO Bench Superman
Pillar w/ Leg lifts

30s W, 15s Rotate, 3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 13 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3754-3755 — mapped from Nov 14 '25 Fri)
  {
    title: 'SA DB Row + Push Up + Arms + Core',
    coachInstructions:
      'Points of Performance. B Block: Warm up: SA DB Row 1x6ea, Face Pulls 1x8. C Block: Warm up: Push Up 1x5, Reverse Flyes 1x10. D Block: 3-4 Rounds time permitting. Modifications and Notes D Block: Set Timer: A-:20, P-:15, C-16, F: N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for marches and pull thoughs

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea KB Pull Through
10 Good Mornings
8 Bent Over Banded Pull-Aparts
5 Hanging Scap Retractions OR Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
8 Zottman Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'SA DB Row', scheme: '4 x 10', trackWeight: true },
          { letter: 'B2', name: 'Ring Face Pulls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '3 x 10', trackWeight: false },
          { letter: 'C2', name: 'Mini Band External Rotation', scheme: '3 x 15', trackWeight: false },
          { letter: 'C3', name: 'HK SA Band Row', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms + Core',
            scheme: 'For Completion',
            detail: `Zotts Curls
Battle Rope Waves
Suitcase Carry Marches LT
Suitcase Carry Marches RT

20s W, 15s Rotate, 3-4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 14 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3756-3757 — mapped from Nov 15 '25 Sat)
  {
    title: 'High Bar Back Squat + DB Incline Bench Press + Carry And Bike',
    coachInstructions:
      'Swoll Saturday or Aerobic Capacity. Athletes will choose wither Swoll Saturday strength work or Aerobic Capacity.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A1', name: 'High Bar Back Squat', scheme: '8, 10, 12', trackWeight: true },
          { letter: 'A2', name: 'RFD Step Up', scheme: '3 x 6', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Incline Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'B Stance SL RDL', scheme: '3 x 12', trackWeight: true },
          { letter: 'B3', name: 'Seated Banded Low Row', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Arms And Tibs',
            scheme: 'For Completion',
            detail: `12 Pronated Bicep Curls
12ea SA Hammer Tricep Kickback
15 Banded Ankle Dorsiflexion

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Carry And Bike',
            scheme: 'For Rounds',
            detail: `240yd Farmer Carry (6x down and back)
20/15/or 10 cal Bike

Max Rounds in 15min`,
            tag: 'For Rounds',
            trackWeight: true,
          },
        ],
      },
    ],
  },
  // ── Nov 16 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3758-3760 — mapped from Nov 17 '25 Mon)
  {
    title: 'Cluster Incline DB Bench Press + Ring Row + 3 Way Shoulder',
    coachInstructions:
      'Points of Performance. B Block: Have athletes Keep the same weight from set 1 for set 2, drop 5lbs for set 3. Warm ups: Cluster Press 1x3. C Block: Ensure athletes are keeping a strong hinge posture on SA Landmine Rows. Warm ups: Ring Row 1x8, Straight Arm Lat Pull 1x10ea. D Block: Have athletes keep weights light and focus on shoulder stability. Modifications and Notes B Block: Athletes with shoulder issues may perform DB Hex Press. D Block: 8min Cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Press',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, Miniband, Light Dumbbell for HK OH Press

30s Pillar
5ea Plank Shoulder Taps
20s ea Side Pillar
10YD Inchworms
10 Mini Band OH Press
10 Mini Band Chest Press
7 HK SA DB OH Press
7 DB Scap Retractions
5 Eccentric Pushups
5 Good Mornings
5ea Hip Airplanes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Cluster Incline DB Bench Press', scheme: '3, MAX, 5', trackWeight: true },
          { letter: 'B2', name: 'SA Band External Rotation', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Ring Row', scheme: '3 x MAX', trackWeight: false },
          { letter: 'C2', name: 'Straight Arm Pulldown', scheme: '3 x 8', trackWeight: false },
          { letter: 'C3', name: 'Wall Pillar', scheme: '3 x 30 s', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: '3 Way Shoulder W/ BPA', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'Bar Lat Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Door Overhead Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Nov 17 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3761-3763 — mapped from Nov 18 '25 Tue)
  {
    title: 'B Stance SL RDL + SL LM Hip Thrust + Core Cramper',
    coachInstructions:
      'Points of Performance. B Block: B Stance RDL- Have athletes Keep the same weight from set 1 for set 2, drop 5lbs for set 3. On Suitcase KB DL ensure athletes use a weight they can maintain for all 16 total reps. Warm up: SL RDL 1x8ea, KB Suitcase DL 1x6ea. C Block: Keep athletes moving through this block as the Hip Thrust tend to take some time for weight adjustments. Warm Ups: Hip Thrust 1x10, Step Up 1x8ea. D Block: Athletes will have 8 min to complete 3 Rounds of the core finisher. Modifications and Notes B Block: For athletes that struggle to maintain neutral spin on Suitcase DL, have them elevate their weight on a box or plate. D Block: Athletes may progress Leg Lifts to V Ups. 8min cap.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Hinge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Large Band- banded rows,

Walking Mobility
30s Pillar
20s ea ISO Birddogs
30s TA Activation
5ea Worlds Greatest Stretch
10 Glute Bridges
5 360 Breath Good Mornings
10 ea Banded Kelso Shrugs
10 ea Banded Rows
5ea Walking SL RDLs`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'B Stance SL RDL', scheme: '8, MAX, 10', trackWeight: true },
          { letter: 'B2', name: 'KB Suitcase Deadlift', scheme: '3 x 6', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL LM Hip Thrust', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'SL Squat To Box', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'Banded Ankle Dorsiflexion', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core Cramper',
            scheme: 'For Completion',
            detail: `12 Leg Lifts or V-Ups as progression
16 Total Roller Figures 8s
12 Reverse Crunches or 12 Hanging Knees to Chest
3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'Foam Roll Hamstrings', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'HK 3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Nov 18 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3764-3766 — mapped from Nov 19 '25 Wed)
  {
    title: 'CONDO + Movin And Groovin + Shoulders/Glutes/Arms + Core',
    coachInstructions:
      'B Block: Ensure Athletes maintain neutral spine on Rower as they get into later rounds. C Block: Athletes can choose from any of the 3 Giant Sets. Modifications and Notes B Block: Set Timer: A-:40, P-:40, C-16, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - CONDO',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat

Heart Rate Circuit: ~40s ea station
-10/15cal Bike (conversational pace)
-30 Jump Ropes or 12ea walking Lunges (low impact)
-Quick Feet Circuit (coach led)

5ea Worlds Greatest Stretch
5 Pike Knee Tuck
10ea Pillar With Leg Lift
10 Glute Bridges
10 Squat Rockbacks
2x5 Push Ups
5 Good Mornings
5 SL RDLS
10 Jump Squats or 5 Air Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Movin And Groovin',
            scheme: 'For Calories',
            detail: `Assault Bike
Rower
MB Squat to Chest Pass Throw
Sled Sprint
Rest

60s W, 45s Rotate, 3 Rounds
-Post Bike calories to leaderboard`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Shoulders, Glutes, Or Arms + Core',
            scheme: 'For Completion',
            detail: `Shoulders
-10 Lateral Raises
-10 Band Pull Aparts
-15s 6in Hold

Glutes
-8ea Banded Bridge Marches
-8ea SL Banded Hip Extensions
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
            name: 'RESTORE Long',
            scheme: 'For Completion',
            detail: `10 Cat Camel
5 Birddogs
2 Rounds
Kneeling Hip Flexor Stretch x 5ea
Bridge Complex (10 Bridges, 30s ISO Bridge hold, 5ea SL Bridge)
Squat Rockbacks x10
Adductor Rockbacks x 5ea
Tempo Squats x5
Band Distraction Ankle Mob x 15ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 19 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3767-3769 — mapped from Nov 20 '25 Thu)
  {
    title: 'DB Bent Over Row + Push Up + Arms + Core',
    coachInstructions:
      'Points of Performance. B Block: Warm up: Bent Over DB Row 1x6ea, SA Pull Aparts 1x8ea. C Block: Warm up: Push Up 1x5, Reverse Flyes 1x10. D Block: 3-4 Rounds time permitting. Modifications and Notes D Block: Set Timer: A-:20, P-:15, C-16, F: N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Pull',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for marches and pull thoughs

10ea Suitcase Carry Marches
5ea IL Deadbugs
5 4-Way Deadbugs
5ea KB Pull Through
10 Good Mornings
8 Bent Over Banded Pull-Aparts
5 Hanging Scap Retractions OR Banded Scap Retraction
5ea Reverse Lunge w/ Leg Raise
8 Zottmon Curls`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'DB Bent Over Row', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'SA Band Pull Aparts', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'Push Up', scheme: '3 x 10', trackWeight: false },
          { letter: 'C2', name: 'Incline Bench Reverse Flyes', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'HK SA Band Row', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms + Core',
            scheme: 'For Time',
            detail: `10 Supinated Bicep Curls
12ea SA Banded Tricep Kickback
12 Leg Lifts

4 RFT`,
            tag: 'For Time',
            trackWeight: false,
          },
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
  // ── Nov 20 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3770-3772 — mapped from Nov 21 '25 Fri)
  {
    title: 'Hex Bar Deadlift + SL Elevated Bridge + Core',
    coachInstructions:
      'Points of Performance. B Block: Ensure athletes understand today is more volume focused and to keep weight more moderate for the higher rep count. DL- Have athletes drop 10lbs for their Final Set. Warm up: HXB DL 2x8, GHR Curl 1x6. C Block: Warm ups: SL Elevated bridge 1x8ea.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Squat/Hex Bar',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, light weight for steering wheel squats

20s TA Activation
5 Squat Rockbacks
5ea Adductor Rockbacks
10 Leg Lifts
3ea Birddogs w/ Ankle Circles
20s ea Pulsing World's Greatest Stretch
10 Glute Bridges
5ea Hip Airplanes
5 360 Breathes
10ea Banded Lateral Walks
10 Steering Wheel Squats (10lb max)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '10, 10, 15', trackWeight: true },
          { letter: 'B2', name: 'GHR Curls', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'SL Elevated Bridge', scheme: '3 x 10', trackWeight: false },
          { letter: 'C2', name: 'Banded 1 1/4 Squat', scheme: '3 x 6', trackWeight: true },
          { letter: 'C3', name: 'Suitcase Crunch', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Core',
            scheme: 'For Completion',
            detail: `12ea HK Pallof Press LT
30s ISO Bench Superman
8ea Pillar w/ Reach

4 Rounds 8min cap`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E1', name: 'Foam Roll Quads', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Nov 21 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3773-3775 — mapped from Nov 22 '25 Sat)
  {
    title: 'Give It Back + Arms And Calves',
    coachInstructions:
      'Distances and Reps are team totals. Stagger teams so there are teams starting at each station. Modifications and Notes B Block: Set Timer: A-6:00, P-2:00, C-3.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/or Rower
or
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Give It Back',
            scheme: 'For Completion',
            detail: `Teams of 3
6:00 cap on each station

Station 1
300yd Sled Push (5x down & back per athlete)
1500/1200/or 900m Row (500/400/or 300m per athlete)

2:00 Rotate

Station 2
120 Push Ups (40 per athlete)
120 DB Incline Rows (40 per athlete)

2:00 Rotate

Station 3
90 KB Deadlifts (30 per athlete)
270yd Farmer Carry (90yds per athlete)

1 Round
6:00 Work, 2:00 Rotate, 1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Arms And Calves',
            scheme: 'For Completion',
            detail: `1x Bicep 21s
12 Banded Tricep Pushdowns
12ea 3-way Deficit Calf Raises

2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Nov 23 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3776-3779 — mapped from Nov 24 '25 Mon)
  {
    title: 'DB Split Squat + Capacity CC + Team Bike Sprints',
    coachInstructions:
      "Points of Performance. Workout Framing: Goal today is to use high reps, short rest times, and moderate weight to induce fatigue; encourage the athlete to challenge themselves with intensity but also encourage them to keep moving and keep heart rates up. B Block: Rest 30 seconds between sets. Warm Up: Split squats-1x5ea. C Block: Barbell Bridge: If class is 12 people or less use 4 barbells; greater than 12 use 6 barbells with the following weights inside the rack: 65#, 75#, 95#, 135#- add lower weight barbells as needed- Progress to Barbell Elevated Bridge w/ box. Warm Up: Ring Row-1x5, Barbell Bridge-1x6. D Block: Groups of 4 will compete with themselves to get as many calories a group as possible. Group calorie goals: 100/150/or 200+. Modifications and Notes B Block: Athletes with preexisting knee issues may perform Step Ups. Encourage athletes to keep sets to about 3 minutes. If athletes finish early have them work on wrist mobility. C Block: Set up Notes: Set up Barbells on safety arms w/ prescribed weights inside the rack; can use back racks as needed. Bear crawl- athletes with wrist issues may perform bird-dogs x10ea. D Block: Athletes will work for 10s and then have 10s to rotate to the next teammate; complete 5 Rounds per athlete. Set Timer: A-:10, P-:10, C-20, F-N/A. Have each group write total Calories in NW Corner of gym in chalk.",
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility #2',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for Goblet Rev lunge

(Split class into 2 Stations)

Station 1-Hip Release
10ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
1 Round

Station 2- Glute/core Activation
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
2 Rounds

(Everyone Together)
5 Push Ups
5ea Lateral Lunge
5ea Goblet Reverse Lunges
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UNILATERAL LOWER',
        exercises: [
          { letter: 'B1', name: 'DB Split Squat', scheme: '3 x 10', trackWeight: true },
          { letter: 'B2', name: 'Dragonflies', scheme: '3 x 8', trackWeight: false },
          { letter: 'B3', name: 'Meadows Spider Walk', scheme: '3 x 8', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Time',
            detail: `10 Ring Rows
10 BB Bridge- Progress to Elevated BB Bridge
10ea Banded Stationary Bear Crawl
20yds ea Suitcase Carry

4 RFT 12min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Team Bike Sprints',
            scheme: 'For Calories',
            detail: `Assault Bike
(Groups of 4)

10s Work, 10s switch, 5 Rounds

-Have each group write total Calories in NW Corner of gym in chalk`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 24 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3780-3782 — mapped from Nov 25 '25 Tue)
  {
    title: 'Weighted Push Ups + Capacity CC + Arms',
    coachInstructions:
      'Points of Performance. Workout Framing: Building total body aerobic capacity as well using weighted push ups to challenge the athletes core strength. B Block: Athletes will perform weighted push ups on toes or knees; partner will help load and unload the weight Adjust weight to hit 8-12 rep max on 3rd set of push ups. Warm-up: Push up-1x6, reverse flyes-1x8. C Block: Keep athletes heart rates up by encouraging constant movement or increasing intensity of lifts (i.e. tempo, resistance). Warm-up: Hex or KB deadlift-1x5, banded pull down-1x5ea. Modification and Notes B Block: Set up notes: Groups of 2 or 3; one bench per group; groups of 3 exercise order: Push ups → reverse fly → split squats. Athletes with wrist issues can try dumbbells for their push ups or elevate their hands on the barbells. C Block: Set up notes: Move bikes in front of heavy bags; perform deadlifts on carpet, SA band lat pull down inside the cage, pallof press outside the cage, dynamic step ups in front of db/kb racks, & pillar w/reach in front of the room. D Block: Set Timer: A-:30, P-:15, C-8, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Shoulder Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Full Size band, KB for deadlifts

1:00 Band Shoulder Mobility
8 OH Rockbacks
5ea Kneeling lat Stretch
5ea Birddogs
30s Pillar
10 Goodmornings
5ea SL RDL
10 Squats
10 KB Deadlifts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UPPER PUSH',
        exercises: [
          { letter: 'B1', name: 'Weighted Push Ups', scheme: '8, 8, MAX', trackWeight: true },
          { letter: 'B2', name: 'Incline Bench Reverse Flyes', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Time',
            detail: `15 KB Deadlift or Hex Bar Deadlift
10ea HK SA Banded Lat Pull Down
10ea Pallof Press
8ea Dynamic KB Step Up
8ea Pillar w/ Reach

3 RFT 15 minute AMRAP`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms',
            scheme: 'For Completion',
            detail: `Alternating DB Hammer Curl
Banded Triceps Push-down

30s W, 15s Rotate, 4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 25 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3783-3785 — mapped from Nov 26 '25 Wed)
  {
    title: 'Aerobic Capacity + Bulletproof Body',
    coachInstructions:
      'Points of Performance. Workout Framing: Goal to is to stay between zone 2 and zone 3 cardio; if athletes are beat up from the week encourage them to stay in zone 2 to promote recovery; athletes who are ready to go can push themselves to zone 3. Modification and notes B Block: Set up notes: Rowers on the rug; bikes just off the rugs; side pillars in front of cages; v-ups performed in front of room. Set Time A-4:00min, P-:90s, C-4. C Block.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body #2',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

(Everyone together)
2:00 Bike/Jump Rope/or Rower
or
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap

(Split class into 2 stations)
Station 1
8 Push Ups
10 Bridges
2 Rounds

Station 2
10 Ring Rows
5ea Split Squats
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Row 1200/1000/800/700/600 meters
Bike 70/60/50/40/30 calories
MAX Rounds- 10ea Side pillar w/ SA band row , 5ea SL RDL
MAX Rounds- 10 MB Chest Pass, 10 V-ups

4 min W, 90 sec Rotate, 1 rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Bulletproof Body',
            scheme: 'For Completion',
            detail: `DB Floor Flyes x8
Prone Plate press x10
Adductor Variation x10ea
Wall tib raises x15

3 rounds 10 min CAP`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'D', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Nov 26 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3786-3789 — mapped from Nov 27 '25 Thu)
  {
    title: 'BB Hip Thrust + KB RDL + EDT Goblet Squat/Arnold Press + Shoulder Finisher',
    coachInstructions:
      'Points of Performance. Workout Framing: Building work capacity of the posterior chain muscle group & shoulders. B Block: Athletes will ONLY PERFORM ONE either BB hip thrust OR the KB RDL & lateral band walk superset. Athletes 2nd set of 10 should be an RPE 9-10. Drop weight weight about 10lbs for 3rd set of BB hip thrust & KB RDL. Warm up BB HT-1x8; KB RDL-1x8. C Block: Split class into 2 groups; group A performs goblet squats & HK2C while group B performs Arnold press & GHR curls; perform as many rounds as possible in 7 minutes and have 90s to rotate. Warm up: have the whole class perform the warm up together; goblet squat-1x5, Arnold press-1x5. F Block. Modification and Notes C Block: Athletes can modify GHR curls using Ecc. tempo or swap out for elevated bridges; athletes can sub out hanging knees to chest for hand supported reverse crunches. Set Timer A-7:00, P-1:30, C-2, F- N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Squat Mobility',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, Miniband for Monster Hold, DB for Goblet Squat and Floor Press

15s ea Pigeon Stretch
20s TA Activation
5ea HK Hip Flexor Stretch
8 4-Way DeadBugs
8ea SL Bridges
10 Bridges
8ea SA DB Floor press
10 Goodmornings
20s Monster Hold
12 Goblet Squats (Band optional)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'BILATERAL HINGE',
        exercises: [
          { letter: 'B', name: 'BB Hip Thrust', scheme: '10, 10, 15', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'KB RDL', scheme: '10, 10, 15', trackWeight: true },
          { letter: 'C2', name: 'Band Lateral Walks', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'D1', name: 'Goblet Squat', scheme: '1 x 10', trackWeight: true },
          { letter: 'D2', name: 'Hanging K2c', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'E1', name: 'DB Standing Arnold Press', scheme: '1 x 7', trackWeight: true },
          { letter: 'E2', name: 'GHR Curls', scheme: '1 x 7', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Shoulder Finisher',
            scheme: 'For Completion',
            detail: `12ea SA Band Abducted External Rotation
10ea 3-Way Shoulder Complex

2 rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'G1', name: "World's Greatest Stretch", scheme: '1 x 2:00', trackWeight: false },
          { letter: 'G2', name: 'Banded Chest Opener', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Nov 27 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3790-3794 — mapped from Nov 28 '25 Fri)
  {
    title: 'Chin Ups / DB Incline Row + KB Sumo Deadlift + Sleds Or Core',
    coachInstructions:
      'Points of Performance. Workout Framing: Training & assessing the ability of the upper body pulling muscles to repeat maximal effort as well as auxiliary training to improve total body work capacity. B Block: Athlete will ONLY PERFORM ONE either Chin ups OR DB Incline Row both with core superset. Chin ups: Set 1 have have athletes try to find their 8 rep MAX in the chin ups; encourage athletes who can perform 8-10 reps of bodyweight chin ups to add at least 5-10 pounds of weight for their next set; sets 2&3 adjust to maintain 6 reps. DB incline row: Set 1&2 have athletes try to find 8 rep MAX; set 3 push athletes to maintain same weight and reps from set 2. Warm up: Chin ups-1x5; DB incline row-1x5. C Block- Sumo deadlift: Encourage athletes to keep upright torso and drive knees out. Hex press: encourage athletes to take each set close to failure. Warm up: Sumo deadlift-1x5; hex press-1x5. D Block: Athletes pick either sleds OR core for their finisher. Modifications and Notes B Block: Encourage athletes who are close to performing 6 reps to use partner assist; athletes can also perform eccentric chin ups or floor assisted-3x5. Encourage Athletes with elbow issues to perform Incline Rows instead of Chin Ups. C Block: Athletes can progress to barbell sumo deadlifts. Block D Set Timer: A-6:00, P-N/A, F-N/A, C-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility #2',
            scheme: 'For Completion',
            detail: `Equipment needed: DB for SA Row, Band for Pull Aparts

(Everyone together)
30s OH Ring OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through

(Split class into 2 Stations)
Station 1
5 Good mornings
5ea Lateral Split Squat
2 Rounds

Station 2
6ea SA Row
10 Push Ups
10 Band Pull Aparts
1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UPPER PULL',
        exercises: [
          { letter: 'B1', name: 'Chin Ups', scheme: 'MAX, 6, 6', trackWeight: true },
          { letter: 'B2', name: 'DB Incline Row', scheme: '3 x MAX', trackWeight: true },
          { letter: 'B3', name: 'Hollow Rock', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'TOTAL BODY STRENGTH',
        exercises: [
          { letter: 'C1', name: 'KB Sumo Deadlift', scheme: '4 x 8', trackWeight: true },
          { letter: 'C2', name: 'DB Hex Press', scheme: '4 x 15', trackWeight: true },
          { letter: 'C3', name: 'Ring Face Pulls', scheme: '4 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Sleds Or Core',
            scheme: 'For Completion',
            detail: `Teams of 2-4

Teammates will take turns pushing the sled in 20 yard intervals trying to accumulate as many yards as possible

Sled sprints x 20 yards
Goals 560/480 yards
6 minutes
Rx weight: 135#/115#/90#
Write down total yards x weight used (if any) in NW corner of gym

or

Core Ladder
10 Wipers
20 V-Ups
30 Heel Touches
40 Toe Touches
50 Flutter Kicks
For Time`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 28 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3795-3797 — mapped from Nov 29 '25 Sat)
  {
    title: 'High Bar Back Squat + Bench Press + Arms Or Core + Aerobic Capacity',
    coachInstructions:
      'Athletes will either perform either Strength or Aerobic Capacity then can come together for Arms or Core. Athletes ONLY PERFORM ONE Back Squat or Bench Press.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: '212 Warm Up',
            scheme: 'For Completion',
            detail: `Walking Mobility
World greatest stretch x20s
Pigeon hold x20s
Pillar x20s
Plank w/ Tap x20s
ISO Floor Superman 1x20s
Push-ups x5
Bridge x10
Good Mornings x10
Squats x5
Lunges x 5ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '8, 8, MAX', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C', name: 'Bench Press', scheme: '8, 8, MAX', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Incline Row', scheme: '3 x 8', trackWeight: true },
          { letter: 'D2', name: 'DB Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'Partner Hamstring Curls', scheme: '3 x 5', trackWeight: false },
          { letter: 'D4', name: 'Ring Face Pulls', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Arms Or Core',
            scheme: 'For Completion',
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
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Bike 150/125/100/75 cals
2 min rest
Rower 2,000/1,500/1,000 meters

10 minute time cap on each exercise`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Nov 30 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3798-3801 — mapped from Dec 1 '25 Mon)
  {
    title: 'DB Split Squat + Capacity CC + Team Bikes',
    coachInstructions:
      "Points of Performance. Workout Framing: Goal today is to use high reps, short rest times, and moderate weight to induce fatigue; encourage the athlete to challenge themselves with intensity but also encourage them to keep moving and keep heart rates up. B Block: Rest 30 seconds between sets. SSQ Rx weight: increase weight from last week or keep weight the same. Warm Up: Split squats-1x5ea. C Block: Barbell Bridge: If class is 12 people or less use 4 barbells; greater than 12 use 6 barbells with the following weights inside the rack: 65#, 75#, 95#, 135#- add lower weight barbells as needed- Progress to Barbell Elevated Bridge w/ box. Warm Up: Gorilla row-1x4ea, Barbell Bridge-1x6. D Block. Modifications and Notes: B Block: Athletes with preexisting knee issues may perform Step Ups. Encourage athletes to keep sets to about 3 minutes. If athletes finish early have them work on wrist mobility. C Block: Set up Notes: Set up Barbells on safety arms w/ prescribed weights inside the rack; can use back racks as needed. Bear crawl- athletes with wrist issues may perform bird-dogs x10ea. D Block: Athletes will work for 10s and then hop off the bike and immediately hold an assisted deep squat for 20s; each athlete will perform 4 rounds. Set Timer: A-:10, P-:10, C-16, F-N/A. Have each group write total Calories in NW Corner of gym in chalk.",
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Warm Up - Lunge',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for Rows

5ea HK Hip Flexor Stretch
20s ea Static Worlds Greatest Stretch
5ea CL Deadbugs
15s ISO Glute Bridge
8ea SA Scap Retractions
8ea SA Row
8 Push Ups
5ea Lateral Lunge
5ea SL RDL
10ea Bodyweight Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UNILATERAL LOWER',
        exercises: [
          { letter: 'B1', name: 'DB Split Squat', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Pillar Body Saw', scheme: '3 x 10', trackWeight: false },
          { letter: 'B3', name: 'Band Front Lift', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Time',
            detail: `8ea Gorilla Rows
12 BB Bridge- Progress to Elevated BB Bridge
10ea Banded Lateral Bear Crawls
20yds ea Suitcase Carry

3 RFT 12min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Team Bikes',
            scheme: 'For Calories',
            detail: `Assault Bike
(Groups of 4)

10s Work, 10s Rotate, 20s deep squat hold
4 Rounds

-Have each group write total Calories in NW Corner of gym in chalk`,
            tag: 'For Calories',
            trackWeight: false,
          },
        ],
      },
    ],
  },
]

const DECEMBER: ProgramDay[] = [
  // ── Dec 1 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3802-3805 — mapped from Dec 2 '25 Tue)
  {
    title: 'Weighted Push Ups + Capacity CC + Johnson\'s Arm Routine',
    coachInstructions:
      'Points of Performance. Workout Framing: Building total body aerobic capacity as well using weighted push ups to challenge the athletes core strength. B Block: Athletes will perform weighted push ups on toes or knees; partner will help load and unload the weight; set 1 of push ups should be moderately challenging; adjust weight for set 2 to hit a 8-12 rep max; use same weight for set 3 and perform drop set by taking weight off athlete. Warm-up: Push up-1x6, DB high row-1x8. C Block: Keep athletes heart rates up by encouraging constant movement or increasing intensity of lifts (i.e. tempo, resistance). Warm-up: Hex or KB deadlift-1x5, banded pull down-1x5ea. Modification and Notes B Block: Set up notes: Groups of 2 or 3; one bench per group; groups of 3 exercise order: Push ups → reverse fly → spotter. Athletes with wrist issues can try holding dumbbells for the their push ups or elevate their hands on the barbells. C Block: Set up notes: Move bikes in front of heavy bags; perform deadlifts on carpet, SA band lat pull down inside the cage, pallof press outside the cage, dynamic step ups in front of db/kb racks, & pillar w/reach in front of the room. D Block: Set Timer: A-:30, P-:15, C-8, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Shoulder Mobility #2',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Full Size band

(Split Class into 2 Stations)

Station 1
1:00 Band Shoulder Mobility

Station 2
10 Push Ups
5ea Kneeling lat Stretch
2 Rounds

(All together)
5ea Birddogs
8 OH Rockbacks
30s Pillar
5ea Staggered Stance Good Mornings
5ea SL RDL
5 Squats
2x5 KB Deadlifts`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Weighted Push Ups', scheme: '8, MAX, MAX', trackWeight: true },
          { letter: 'B2', name: 'DB Incline High Row', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Rounds',
            detail: `15 KB Deadlift or Hex Bar Deadlift
10 Floor Pullover
10ea Half Kneeling Pallof Press
8ea Crossover Step Up
8ea Pillar w/ Reach

MAX Rounds in 15min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: "Johnson's Arm Routine",
            scheme: 'For Completion',
            detail: `Plate Curls
DB Skull Crushers

30s W, 15s Rotate`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 1:00', trackWeight: false },
          { letter: 'E2', name: 'Posterior Hip Stretch', scheme: '1 x 1:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 2 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3806-3808 — mapped from Dec 3 '25 Wed)
  {
    title: 'Aerobic Capacity + Bullet Proof Body',
    coachInstructions:
      'Points of Performance. Workout Framing: If athletes are beat up from the week encourage them to stay in zone 2 to promote recovery; athletes who are ready to go can push themselves to zone 3 and zone 4. Modification and notes: B Block Set up notes: Rowers on the rug; bikes just off the rugs; abs in front of room; perform squats in front of DB/KB racks. Set Time A-2:00min, P-:60s, C-4, F-:90s. C Block.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/
or
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Row 600/500/400/350/300 meters
Bike 35/30/25/15 calories
MAX Rounds- 30ea Jab Sprints, 10 Air Squats
MAX Rounds- Toe touches x 20, leg lifts x 5, core scissors x 10ea
2 min W, 60 sec Rotate, 2 rounds
90 sec rest/round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Bullet Proof Body',
            scheme: 'For Completion',
            detail: `8 Kneeling Knee Extensions
12ea Banded Fire Hydrants
8 DB Floor Fly
10e SL Deficit Calf Raises

2-3 rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 3 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3809-3812 — mapped from Dec 4 '25 Thu)
  {
    title: 'BB Hip Thrust + KB RDL + EDT SA KB Front Squat/HK SA OH Press + Shoulder Finisher',
    coachInstructions:
      'Points of Performance. Workout Framing: Improve total body aerobic capacity as well as local work capacity for the posterior chain and shoulders. B Block: Athletes will perform BB hip thrust OR the KB RDL & FWD/BWD band walk superset. Athletes 2nd set of 10 should be an RPE 9-10. Drop weight weight about 10% for 3rd set of BB hip thrust & KB RDL. Warm up BB HT-1x8; KB RDL-1x8. C Block: Split class into 2 groups; group A performs front rack squats & bench reverse crunches while group B performs HK SA DB OH press & Ecc. hamstring curl; perform as many rounds as possible in 7 minutes. Warm up: have the whole class perform the warm up together; front rack sq-1x3ea, HK SA OH press-1x5e. Modification and Notes C Block: Athletes can modify Ecc. Hammy for Ecc. GHR curls-1x5; athletes with limited shoulder mobility can perform LM press. Set Timer A-:7:00, P-1:30, C-2, F- N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU-Squat Mobility #2',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, DB for Goblet Squat and Floor Press

(Everyone together)
15s ea Pigeon Stretch
20s TA Activation
5ea HK Hip Flexor Stretch

(Split class into 2 stations)
Station 1
5 4-Way DeadBugs
5ea SL Bridges
8ea SA DB Floor press w/ ISO Bridge

Station 2
10 Ring Rows
5 Good Mornings
12 Goblet Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'BILATERAL HINGE',
        exercises: [
          { letter: 'B', name: 'BB Hip Thrust', scheme: '10, 10, 15', trackWeight: true },
        ],
      },
      {
        header: 'BILATERAL HINGE',
        exercises: [
          { letter: 'C1', name: 'KB RDL', scheme: '10, 10, 15', trackWeight: true },
          { letter: 'C2', name: 'Banded Forward And Reverse Walks', scheme: '3 x 20', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'D1', name: 'SA KB Front Squat', scheme: '1 x 5', trackWeight: true },
          { letter: 'D2', name: 'Incline Bench Reverse Crunch', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'E1', name: 'HK SA OH Press', scheme: '1 x 7', trackWeight: true },
          { letter: 'E2', name: 'Eccentric Hamstring', scheme: '1 x 5', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Shoulder Finisher',
            scheme: 'For Completion',
            detail: `10 DB Lateral Raises
10 KB Front Raises
10ea SA Band Pull Aparts

2-3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'G1', name: "World's Greatest Stretch", scheme: '1 x 1:00', trackWeight: false },
          { letter: 'G2', name: 'Banded Chest Opener', scheme: '1 x 1:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 4 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3813-3817 — mapped from Dec 5 '25 Fri)
  {
    title: 'Chin Ups / DB Incline Row + KB Sumo Deadlift + Team Medley Or Core',
    coachInstructions:
      'Points of Performance. Workout Framing: Improve athletes ability to perform more work per set in the chin up or DB row exercises. Block B: Athlete will ONLY PERFORM ONE either Chin ups OR DB Incline Row both with core superset. Chin Ups: athletes should aim for 8 reps in their 1st set using the same intensity (i.e. band or weight) as last week; 2nd & 3rd set athletes try to maintain same intensity as set 1 and perform at least 6 reps per set. Incline DB Row: 1st set athlete should aim for 10 rep MAX; Set 2&3 have the athletes keep the same weight from set 1 and push them to get at least 8 reps. Warm up: Chin ups-1x3; DB incline row-1x5. C Block: Keep athletes very tall on the Y raises to ensure good mechanics. Warm up: Sumo Deadlift-1x5; SA Alt Bench Press-1x5e. Modifications and Notes B Block: Encourage athletes who are close to performing 6 reps to use partner assist; athletes can also perform floor assisted chin ups 3x6; athlete w/elbow issues can perform straight arm banded pulldowns 3x8. C Block: Athletes can progress to use barbells instead of KB\'s for sumo deadlift. D Block: Each team gets 1 bike, 1 rower, and 1 set of ropes to share; each member of the team is working at the same time but on different exercises; goal is to have athletes finish each exercise 3-4x. Set Timer: A-8:00, P-N/A, F-N/A, C-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility',
            scheme: 'For Completion',
            detail: `Equipment needed: DB for SA Row, Band for Pull Aparts

30s OH Ring OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through
2x5 Push Ups
10 Goodmornings
10 Squats
8ea SA DB Floor Press
8ea SA Row`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UPPER PULL',
        exercises: [
          { letter: 'B1', name: 'Chin Ups', scheme: 'MAX, 6, 6', trackWeight: true },
          { letter: 'B2', name: 'DB Incline Row', scheme: 'MAX, 8, 8', trackWeight: true },
          { letter: 'B3', name: 'GHR Rollout', scheme: '3 x 8', trackWeight: false },
          { letter: 'B4', name: 'Banded Wall Slides', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'TOTAL BODY STRENGTH',
        exercises: [
          { letter: 'C1', name: 'KB Sumo Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'DB Alternating Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Ring Y Raises', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Team Medley Or Core',
            scheme: 'For Time',
            detail: `Teams of 4

Assault 10/7/or 5cals
Rower 15/10/or 5cals
Ropes 50/40/or 30 slams
Rest

4 RFT

8 Minute CAP

OR

10 Suitcase Crunches
20ea Heel Touches
40yd ea Suitcase Carry

Max Rounds 8min`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Biceps Fascial Release', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: '3 Way Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 5 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3818-3819 — mapped from Dec 6 '25 Sat)
  {
    title: 'Bench Press + High Bar Back Squat + Arms Or Core',
    coachInstructions: 'Athletes ONLY PERFORM ONE Back Squat or Bench Press.',
    sections: [
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'A', name: 'Bench Press', scheme: '12, 10, 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '12, 10, 8', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C1', name: 'DB Bent Over Row', scheme: '3 x 12', trackWeight: true },
          { letter: 'C2', name: 'Staggered Stance Goblet Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C3', name: 'Partner Hamstring Curls', scheme: '3 x 8', trackWeight: false },
          { letter: 'C4', name: 'Incline Bench Reverse Flyes', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms Or Core',
            scheme: 'For Completion',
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
  // ── Dec 7 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3820-3822 — mapped from Dec 8 '25 Mon)
  {
    title: 'Bulgarian Split Squat + Capacity CC + Sled Relay',
    coachInstructions:
      'Points of Performance. Workout Framing: Work capacity. B Block: BSS Rx weight: 10-25% bodyweight per arm. Warm up: BSS-1x4. C Block: Encourage constant movement and high intensity. Warm up: Ring Row-1x5; SL GHR-1x3ea. Modifications and Notes: B Block: Use low boxes (1/2 tibia height) for athletes w/back issues. C Block: Athletes can modify Pillar KB Slide Out to Pillar Reach. Set up notes: Move bikes in front of heavy bags to allow more room on carpet for Pillar KB Slide Outs. D Block: Athletes will push the sled 20 yards and hand off to the next teammate in line; if more than 16 athletes, teams of 5 work great as well. Set Timer: A-6:00, P-:N/A, C-1, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, KB for Goblet Rev lunge

(Split Class into 2 Stations)

Station 1-Hip Release
10ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
1 Round

Station 2- Glute/core Activation
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
2 Rounds

(Everyone Together)
5 Push Ups
5ea Lateral Lunge
5ea Goblet Reverse Lunges
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UNILATERAL LOWER',
        exercises: [
          { letter: 'B1', name: 'Bulgarian Split Squat', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'Dragonflies', scheme: '3 x 8', trackWeight: false },
          { letter: 'B3', name: 'Prone Plate Press', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Time',
            detail: `10 Ring Rows
8ea SL GHR Curls
10ea Pillar KB Slide Out
20 yds SA Front Rack Carry

3 RFT 12min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Sled Relay',
            scheme: 'For Completion',
            detail: `Team of 4
MAX Sled yards
5 minutes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Dec 8 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3823-3825 — mapped from Dec 9 '25 Tue)
  {
    title: 'Barbell Floor Press + Capacity CC + Arnold Arms',
    coachInstructions:
      'Points of Performance. Workout Framing: Pressing strength; Work capacity. B Block: Ensure athletes have spotter for BB Floor Press. BB floor press: 1st set 10 reps moderately difficult; 2nd set MAX reps (12-15 rep range) with same weight; 3rd set MAX reps with same weight. Warm up: Floor Press-1x8, DB Reverse Fly-1x6. C Block: Keep athletes moving and keep heart rates up. Warm up: Crossover Step Up-1x3ea; Bench Pullovers-1x3. D Block: Cue full elbow extension on Incline bench Curls. Modifications and Notes: B Block: Athletes w/shoulder issues can perform DB Floor Bench Press or Push Ups instead of BB Floor Press. Groups of 2 or 3; Group of 3 exercise order: Floor Press→Reverse Fly→Spotter. D Block: Adjust time CAP based on time remaining.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Shoulder Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Full Size band

1:00 Band Shoulder Mobility
8 OH Rockbacks
5ea Kneeling lat Stretch
5ea Birddogs
30s Pillar
2x5 Push Ups
10 Goodmornings
5ea SL RDL
10 Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Barbell Floor Press', scheme: '10, MAX, MAX', trackWeight: true },
          { letter: 'B2', name: 'Incline Bench Reverse Flyes', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Rounds',
            detail: `15 MB Squat to Throw
10 Bench Pull Overs
10ea Banded Russian Twists
8ea Crossover Step Up
8ea Plank Pull Through

MAX Rounds in 15 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arnold Arms',
            scheme: 'For Completion',
            detail: `10 Incline Bench DB Curl
MAX Banded Triceps Press down

3-4 Rounds
6 Min CAP`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Dec 9 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3826-3828 — mapped from Dec 10 '25 Wed)
  {
    title: 'Aerobic Capacity + Bullet Proof Body',
    coachInstructions:
      'Points of Performance. Workout Framing: If athletes are beat up from the week encourage them to stay in zone 2 to promote recovery; athletes who are ready to go can push themselves to zone 3 and zone 4. Modification and notes.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body #2',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

(Everyone together)
2:00 Bike/Jump Rope/or Rower
or
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap

(Split class into 2 stations)
Station 1
8 Push Ups
10 Bridges
2 Rounds

Station 2
10 Ring Rows
5ea Split Squats
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Row 300/250/200/175/150 meters
Bike 18/15/12/7 calories
MAX Rounds- 5ea MB Rotational Throw
MAX Rounds- 5ea Mountain Climbers, 5 Push Ups, 5 Squat or Squat Jumps
1 min W, 1 min Rotate, 3 rounds
90 sec rest/round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Bullet Proof Body',
            scheme: 'For Completion',
            detail: `8 DB Floor Fly
15ea Single Leg Glute Bridge
15 Banded Ankle Dorflexion
10 Scap Wall Slides

2-3 rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 10 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3829-3832 — mapped from Dec 11 '25 Thu)
  {
    title: 'Hex Bar Deadlift + EDT LM Goblet Squat/Seated DB OH Press + 3 Way Shoulder',
    coachInstructions:
      'Points of Performance. Workout Framing: Work capacity; Strengthening posterior chain. B Block: Athletes will choose ONE either Hex Bar Deadlifts OR KB Deficit Deadlifts w/glute superset. Warm up: Hex Bar DL-1x10; KB Deficit DL-1x10. C Block: Split class into 2 groups; Group 1 performs LM Goblet SQ&HK2C superset while Group 2 performs the DB Seated OH Press&SL Elevated Bridge superset; MAX rounds in 7 minutes. Warm up: DB OH Press-1x4, LM Goblet Sq-1x5. D Block: Cue athletes to stabilize & encourage big ROM. Modification and Notes: B Block: Athletes with limited ROM can perform traditional KB Deadlifts. C Block: Athletes can modify HK2C by performing Hand Supported Reverse Crunches; Athletes with limited shoulder ROM can perform SA DB OH Press. Set Timer: A-7:00, P-:90, C-N/A, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Squat Mobility',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, Miniband for Monster Hold, DB for Goblet Squat and Floor Press

15s ea Pigeon Stretch
20s TA Activation
5ea HK Hip Flexor Stretch
8 4-Way DeadBugs
8ea SL Bridges
10 Bridges
8ea SA DB Floor press
10 Banded Goodmornings
20s Monster Hold
12 Goblet Squats (Band optional)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'BILATERAL HINGE',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '3 x 12', trackWeight: true },
          { letter: 'B2', name: 'KB Deficit Deadlift', scheme: '3 x 12', trackWeight: true },
          { letter: 'B3', name: 'Banded Hip Extension (SL)', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'C1', name: 'LM Goblet Squat', scheme: '1 x 10', trackWeight: true },
          { letter: 'C2', name: 'Hanging K2c', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'D1', name: 'Seated DB OH Press', scheme: '1 x 7', trackWeight: true },
          { letter: 'D2', name: 'SL Elevated Bridge', scheme: '1 x 7', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E', name: '3 Way Shoulder W/ BPA', scheme: '2 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F1', name: "World's Greatest Stretch", scheme: '1 x 1:00', trackWeight: false },
          { letter: 'F2', name: 'Banded Chest Opener', scheme: '1 x 1:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 11 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3833-3836 — mapped from Dec 12 '25 Fri)
  {
    title: 'Eccentric Chin Ups / SA DB Row + LM Sumo Deadlift + Team Chipper Or Core',
    coachInstructions:
      "Points of Performance. Workout Framing: Building strength in upper pulling muscles; total body work capacity. B Block: Athlete will ONLY PERFORM ONE either Eccentric Chin ups OR SA DB Row both with core superset; Ecc. Chin Ups: Athletes should lower down for 3-5 seconds per rep; GHR Rollout: Have athletes perform these with eccentric tempo of 3-5 seconds. Warm up: Chin ups-1x3; OR SA DB Row-1x4ea; GHR Rollout-1x2. C Block: Warm up: LM Sumo Deadlift -1x5; DB Floor Press-1x4ea. Modifications and Notes B Block: Athletes with elbow issues can perform Eccentric Straight Arm Banded Pulldowns-3x5. Athletes can modify GHR Rollouts Ring Fall Outs. C Block: Athletes can progress to use barbells instead of landmine for sumo deadlift. Ensure athletes keep core braced on Face Pulls. D Block: Each team gets 1 bike, 1 rower, and 1 set of ropes to share; groups of 4 have one athlete resting while the others work; Set Timer: A-8:00, P-N/A, F-N/A, C-N/A.",
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility #2',
            scheme: 'For Completion',
            detail: `Equipment needed: DB for SA Row, Band for Pull Aparts

(Everyone together)
30s OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through

(Split class into 2 Stations)
Station 1
5 Good mornings
5ea Lateral Split Squat
2 Rounds

Station 2
6ea SA Row
10 Push Ups
10 Band Pull Aparts
1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UPPER PULL',
        exercises: [
          { letter: 'B1', name: 'Chin Ups', scheme: '3 x 5', trackWeight: true },
          { letter: 'B2', name: 'SA DB Row', scheme: '3 x 12', trackWeight: true },
          { letter: 'B3', name: 'GHR Rollout', scheme: '3 x 5', trackWeight: false },
          { letter: 'B4', name: 'Adductor Variations', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'TOTAL BODY STRENGTH',
        exercises: [
          { letter: 'C1', name: 'LM Sumo Deadlift', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'SA DB Floor Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: 'Ring Face Pulls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Team Chipper Or Core',
            scheme: 'For Time',
            detail: `Teams of 4

Assault 120/90/or 60cals
Rower 180/120/or 60cals
Ropes 600/480/or 360 slams
Rest

8 Minute CAP

OR

10 Suitcase Crunches
20 Heel Touches
40yd ea Suitcase Carry

MAX Rounds 8min`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 1:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 12 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3837-3839 — mapped from Dec 13 '25 Sat)
  {
    title: 'High Bar Back Squat + Close Grip Bench Press + Shoulders + Aerobic Capacity',
    coachInstructions:
      'Athletes will either perform either Strength or Aerobic Capacity then can come together for Arms or Core. Athletes ONLY PERFORM ONE Back Squat or Bench Press.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: '212 Warm Up',
            scheme: 'For Completion',
            detail: `Walking Mobility
World greatest stretch x20s
Pigeon hold x20s
Pillar x20s
Plank w/ Tap x20s
ISO Floor Superman 1x20s
Push-ups x5
Bridge x10
Good Mornings x10
Squats x5
Lunges x 5ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C', name: 'Close Grip Bench Press', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'Step Up', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'Partner Hamstring Curls', scheme: '3 x 5', trackWeight: false },
          { letter: 'D4', name: 'Ring Y Raises', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Shoulders',
            scheme: 'For Completion',
            detail: `10ea Shoulder Shocker

3 rounds

or

10ea Banded Fire Hydrants
10 ea Forward Backward Walks
3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Bike 150/125/100/75 cals
2 min rest
Rower 2,000/1,500/1,000 meters

10 minute time cap on each exercise`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Dec 14 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3840-3843 — mapped from Dec 15 '25 Mon)
  {
    title: 'Bulgarian Split Squat + Capacity CC + Sled Relay',
    coachInstructions:
      'Points of Performance. Workout Framing: Work capacity. B Block: BSS Rx weight: 10-25% bodyweight per arm; use the same or slightly heavier weight than last week. Warm up: BSS-1x4. C Block: Encourage constant movement and high intensity. Warm up: Gorilla Rows-1x4ea; SL HT-1x5ea. Modifications and Notes: B Block: Use low boxes (1/2 tibia height) for athletes w/back issues. C Block: Athletes can sub Bird Dogs in for Banded Bear Crawls. Set up notes: Move bikes in front of heavy bags to allow more room for workout; in case of inclement weather Goblet Carry can be performed on carpet. D Block: Athletes will push the sled 20 yards and hand off to the next teammate in line; If more than 16 athletes, teams of 5 work great as well. Set Timer: A-5:00, P-:N/A, C-1, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Full size band

(Split Class into 2 Stations)

Station 1-Hip Release
10ea Worlds Greatest Stretch
15s ea Posterior Hip Stretch
1 Round

Station 2- Glute/core Activation
5ea SL Bridges
5 Bridges
8 4-Way Deadbugs
2 Rounds

(Everyone Together)
10 Pull Aparts
5 Push Ups
5ea Lateral Lunge
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UNILATERAL LOWER',
        exercises: [
          { letter: 'B1', name: 'Bulgarian Split Squat', scheme: '4 x 8', trackWeight: true },
          { letter: 'B2', name: 'Pillar Body Saw', scheme: '3 x 8', trackWeight: false },
          { letter: 'B3', name: 'Forearm Wall Slide With Liftoff', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Time',
            detail: `8ea Gorilla Rows
10ea SL Hip Thrusts
10ea Banded Bear Crawl
40 yd Goblet Carry

3 RFT 12min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Sled Relay',
            scheme: 'For Completion',
            detail: `Team of 4
MAX Sled yards
5 minutes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'MINDFULNESS 5MIN FILLER',
        exercises: [
          { letter: 'E', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 15 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3844-3846 — mapped from Dec 16 '25 Tue)
  {
    title: 'Barbell Floor Press + Capacity CC + Gymnast Arms',
    coachInstructions:
      'Points of Performance. Workout Framing: Pressing strength; Work capacity. B Block: Ensure athletes have spotter for BB Floor Press. BB Floor press: 1st set 10 rep moderately challenging; 2nd set same weight MAX reps (12-15 rep range); 3rd set MAX reps same weight. Warm up: Floor Press-1x10, DB High Row-1x6. C Block: Keep athletes moving and keep heart rates up. Warm up: Dynamic Step Up-1x3ea; Band Pull Down-1x5. D Block: Cue Core Brace on Ring Biceps Curls. Modifications and Notes: B Block: Athletes w/shoulder issues can perform DB Floor Bench Press or Push Ups instead of BB Floor Press. Groups of 2 or 3; Group of 3 exercise order: Floor Press→Reverse Fly→Spotter. C Block: Athletes can use DB instead of KB if KB limits ROM too much. D Block: Adjust time CAP based on time remaining.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Shoulder Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Full Size band

1:00 Band Shoulder Mobility
8 OH Rockbacks
5ea Kneeling lat Stretch
5ea Birddogs
30s Pillar
2x5 Push Ups
10 Goodmornings
5ea SL RDL
10 Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Barbell Floor Press', scheme: '10, MAX, MAX', trackWeight: true },
          { letter: 'B2', name: 'DB Incline High Row', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Rounds',
            detail: `20 yards Explosive Sled Chest Pass
10 Straight Arm Banded Pull Down
8ea 1/2 Kneeling Tea Pots
8ea Dynamic Step Up
8ea Pillar with Reach

MAX Rounds in 15 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Gymnast Arms',
            scheme: 'For Completion',
            detail: `10 Ring Biceps Curls
10 DB Skull Crushers

3-4 Rounds
6 Min CAP`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Dec 16 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3847-3849 — mapped from Dec 17 '25 Wed)
  {
    title: 'Aerobic Intervals + Bullet Proof Body',
    coachInstructions:
      'Points of Performance. Workout Framing: If athletes are beat up from the week encourage them to stay in zone 2 to promote recovery; athletes who are ready to go can push themselves to zone 3 and zone 4. Modification and notes: Athletes will start working at the top of each minute; whatever time is left in the minute will be their rest time until the next minute starts; each station will last 4 minutes.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body #2',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

(Everyone together)
2:00 Bike/Jump Rope/or Rower
or
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap

(Split class into 2 stations)
Station 1
8 Push Ups
10 Bridges
2 Rounds

Station 2
10 Ring Rows
5ea Split Squats
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Intervals',
            scheme: 'For Completion',
            detail: `EMOM

Row 200/150/100/75 meters
Bike 15/10/8/6/4 calories
Jab Sprints 50ea
Battle Rope Waves 30ea

A-1:00, P-:00, C-4, F-1:30`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Bullet Proof Body',
            scheme: 'For Completion',
            detail: `8 DB Floor Fly
10 Kneeling Knee Extensions
15 Adductor Variations
10 Scap Wall Slides

2-3 rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D', name: 'Power Athlete Cool Down 2', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 17 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3850-3852 — mapped from Dec 18 '25 Thu)
  {
    title: 'Hex Bar Deadlift + EDT Goblet Squat/SA Landmine Press + DeFranco Shoulder Shocker',
    coachInstructions:
      'Points of Performance. Workout Framing: Work capacity; Strengthening posterior chain. B Block: Athletes will choose ONE either Hex Bar Deadlifts OR KB Deficit Deadlifts w/glute superset. Warm up: Hex Bar DL-1x10; KB Deficit DL-1x10. C Block: Split class into 2 groups; Group 1 performs Squat/Incline Bench Reverse Crunch superset while Group 2 performs the LM Press/SL RDL superset; MAX rounds in 7 minutes. Warm up: LM Press-1x4ea, Goblet SQ SQ-1x4, SL RDL-1x4ea. Modification and Notes: B Block: Athletes with limited ROM can perform traditional KB Deadlifts. C Block: Set Timer: A-7:00, P-:90, C-N/A, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Squat Mobility',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, Miniband for Monster Hold, DB for Goblet Squat and Floor Press

15s ea Pigeon Stretch
20s TA Activation
5ea HK Hip Flexor Stretch
8 4-Way DeadBugs
8ea SL Bridges
10 Bridges
8ea SA DB Floor press
10 Banded Goodmornings
20s Monster Hold
12 Goblet Squats (Band optional)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'BILATERAL HINGE',
        exercises: [
          { letter: 'B1', name: 'Hex Bar Deadlift', scheme: '3 x 15', trackWeight: true },
          { letter: 'B2', name: 'KB Deficit Deadlift', scheme: '3 x 15', trackWeight: true },
          { letter: 'B3', name: 'Banded Fire Hydrant', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'C1', name: 'Goblet Squat', scheme: '1 x 5', trackWeight: true },
          { letter: 'C2', name: 'Incline Bench Reverse Crunch', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'D1', name: 'SA Landmine Press', scheme: '1 x 7', trackWeight: true },
          { letter: 'D2', name: 'SL RDL', scheme: '1 x 5', trackWeight: true },
        ],
      },
      {
        header: 'CONDITIONING',
        exercises: [
          { letter: 'E', name: 'DeFranco Shoulder Shocker 1.0', scheme: '2 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F1', name: "World's Greatest Stretch", scheme: '1 x 1:00', trackWeight: false },
          { letter: 'F2', name: 'Banded Chest Opener', scheme: '1 x 1:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 18 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3853-3856 — mapped from Dec 19 '25 Fri)
  {
    title: 'Eccentric Chin Ups / SA DB Row + LM Sumo Deadlift + Team Chipper Or Core',
    coachInstructions:
      "Points of Performance. Workout Framing: Building strength in upper pulling muscles; total body work capacity. B Block: Athlete will ONLY PERFORM ONE either Eccentric Chin ups OR SA DB Row both with core superset; Ecc. Chin Ups: Athletes should lower down for 3-5 seconds per rep; GHR Rollout: Have athletes perform these with eccentric tempo of 3-5 seconds. Warm up: Chin ups-1x3; OR SA DB Row-1x4ea; GHR Rollout-1x2. C Block: Warm up: LM Sumo Deadlift -1x5; Slight Decline DB Bench-1x4. Modifications and Notes: B Block: Athletes with elbow issues can perform Eccentric Straight Arm Banded Pulldowns-3x5. Athletes can modify GHR Rollouts Ring Fall Outs. C Block: Athletes can progress to use barbells instead of landmine for sumo deadlift. Ensure athletes keep core braced on Y Raises. D Block: Each team gets 1 bike, 1 rower tro share; groups of 4 have one athlete resting while the others work; Set Timer: A-8:00, P-N/A, F-N/A, C-N/A.",
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility #2',
            scheme: 'For Completion',
            detail: `Equipment needed: DB for SA Row, Band for Pull Aparts

(Everyone together)
30s OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through

(Split class into 2 Stations)
Station 1
5 Good mornings
5ea Lateral Split Squat
2 Rounds

Station 2
5 Push Ups
10 Band Pull Aparts
2 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UPPER PULL',
        exercises: [
          { letter: 'B1', name: 'Chin Ups', scheme: '3 x 5', trackWeight: true },
          { letter: 'B2', name: 'SA DB Row', scheme: '3 x 12', trackWeight: true },
          { letter: 'B3', name: 'GHR Rollout', scheme: '3 x 5', trackWeight: false },
        ],
      },
      {
        header: 'TOTAL BODY STRENGTH',
        exercises: [
          { letter: 'C1', name: 'LM Sumo Deadlift', scheme: '3 x 10', trackWeight: true },
          { letter: 'C2', name: 'Slight Decline DB Bench Press', scheme: '3 x 10', trackWeight: true },
          { letter: 'C3', name: "Ring T's", scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Team Chipper Or Core',
            scheme: 'For Time',
            detail: `Teams of 4

Assault 3/2.5/2 miles
Rower 2,000/1,500, 1,000 m
Farmer Carry 400 yards
Rest

8 Minute CAP

OR

10 Suitcase Crunches
20 Heel Touches
40yd ea Suitcase Carry

MAX Rounds 8min`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Dec 19 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3857-3859 — mapped from Dec 20 '25 Sat)
  {
    title: 'High Bar Back Squat + Close Grip Bench Press + Glutes/Arm/Shoulders + Aerobic Capacity',
    coachInstructions:
      'Athletes will either perform either Strength or Aerobic Capacity then can come together for Arms or Core. Athletes ONLY PERFORM ONE Back Squat or Bench Press. B Block: Warm Up-1x8, DB Incline Bench Press-1x8. C Block. Modification and Notes: Aerobic Capacity-Have athletes try to beat 10 min score from last week.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: '212 Warm Up',
            scheme: 'For Completion',
            detail: `Walking Mobility
World greatest stretch x20s
Pigeon hold x20s
Pillar x20s
Plank w/ Tap x20s
ISO Floor Superman 1x20s
Push-ups x5
Bridge x10
Good Mornings x10
Squats x5
Lunges x 5ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C', name: 'Close Grip Bench Press', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: 'DB Incline Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'DB FFE Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'Partner Hamstring Curls', scheme: '3 x 5', trackWeight: false },
          { letter: 'D4', name: 'Pallof Press', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'E',
            name: 'Glutes, Arm, Or Shoulders',
            scheme: 'For Completion',
            detail: `10 DB Front Raises
10 DB Lateral Raises
10 DB Reverse Fly
3 rounds

or

15ea Single Leg Glute Bridge
20 Banded Bridge w/Pulse
3 Rounds

or

15 DB Biceps Curls
20 Banded Triceps Press Down
3 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Bike 150/125/100/75 cals
2 min rest
Rower 2,000/1,500/1,000 meters

10 minute time cap on each exercise.`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Dec 21 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3860-3862 — mapped from Dec 22 '25 Mon)
  {
    title: 'SL Squat To Box + Capacity CC + Team Bikes',
    coachInstructions:
      'Points of Performance. Workout Framing: SL stability and strength as well as total body work capacity. B Block: Warm Up: SL SQ to Box-1x3ea. C Block: Warm Up: SA LM Row-1x4ea, GHR Curls-1x4. D Block: Athletes may switch riders whenever they want. Modifications and Notes: B Block: Instead of Hanging K2C w/Rockback, athletes can perform either normal Hanging K2C or further modify to hand supported Reverse Crunches on the floor. C Block: Sub Stationary Bear Crawls or Bird Dogs for Lateral Bear Crawl. D Block: Set Timer: A-5:00, P-:N/A, C-1, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, DB for Row and Lunges

20s ea 1/2 Kneeling Quad/HipFlexor Stretch
20s ea Worlds Greatest Stretch
20s ea Posterior Hip Stretch
1 Round

5ea SL Bridges
5 4-Way Deadbugs
5 Push Ups
2 Rounds

5ea BO DB Row
5ea Lateral Lunge
5ea Goblet Reverse Lunges
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UNILATERAL LOWER',
        exercises: [
          { letter: 'B1', name: 'SL Squat To Box', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'Hanging K2C Rockback', scheme: '3 x 8', trackWeight: false },
          { letter: 'B3', name: 'Meadows Spider Walk', scheme: '3 x 5', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Time',
            detail: `8ea SA LM Row
12 GHR Curls
10ea Banded Lateral Bear Crawl
20 yd Suitcase Carry

3 RFT 12min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Team Bikes',
            scheme: 'For Completion',
            detail: `Teams of 4
MAX Bike Cals
5 minutes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Dec 22 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3863-3865 — mapped from Dec 23 '25 Tue)
  {
    title: 'Bench Press + Capacity CC + Arms',
    coachInstructions:
      'Points of Performance. Workout Framing: Pressing strength; Work capacity. B Block: Ensure athletes have spotter for BB Bench Press. BB Bench press: 1st set 10 reps moderately challenging; 2nd set same weight MAX reps (12-15 rep range); 3rd set MAX reps same weight. Warm up: Bench Press. C Block: Keep athletes moving and keep heart rates up. Warm Up: Hex Bar DL/KB DL-1x4, X-Over Step Up-1-3ea. Modifications and Notes: B Block: Athletes w/shoulder issues can perform DB Bench Press or Push Ups instead of BB Bench Press. Groups of 2 or 3; Group of 3 exercise order: Bench Press→Pull Apart→Spotter. D Block: Adjust time CAP based on time remaining.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Shoulder Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Full Size band

1:00 Band Shoulder Mobility
8 OH Rockbacks
5ea Kneeling lat Stretch
5ea Birddogs
30s Pillar
2x5 Push Ups
10 Goodmornings
5ea SL RDL
2x5 KB DL`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '10, MAX, MAX', trackWeight: true },
          { letter: 'B2', name: 'Band Pull Aparts', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Rounds',
            detail: `12 Hex Bar Deadlift or KB Deadlift
10ea SA Banded Lat Pull Down
8ea 1/2 Kneeling MB Chop
8ea Crossover Step Up
8ea Plank KB Pull Through

MAX Rounds in 15 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms',
            scheme: 'For Completion',
            detail: `10 DB Reverse Curls
10ea SA Banded Triceps Kickbacks

3-4 Rounds
6 Min CAP`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 1:00', trackWeight: false },
          { letter: 'E2', name: 'Posterior Hip Stretch', scheme: '1 x 1:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 23 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3866-3868 — mapped from Dec 24 '25 Wed)
  {
    title: 'Aerobic Capacity + Bulletproof Body',
    coachInstructions:
      'Points of Performance. Workout Framing: Goal to is to stay between zone 2 and zone 3 cardio; if athletes are beat up from the week encourage them to stay in zone 2 to promote recovery; athletes who are ready to go can push themselves to zone 3. Modification and notes: B Block: Set up notes: Rowers on the rug; bikes just off the rugs; side pillars in front of cages; v-ups performed in front of room. Set Time A-4:00min, P-:90s, C-4. C Block.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body #2',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

(Everyone together)
2:00 Bike/Jump Rope/or Rower
or
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap

(Split class into 2 stations)
Station 1
8 Push Ups
10 Bridges
2 Rounds

Station 2
10 Ring Rows
5ea Split Squats
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Row 1200/1000/800/700/600 meters
Bike 70/60/50/40/30 calories
MAX Rounds- 10ea Side pillar w/ SA band row , 5ea SL RDL
MAX Rounds- 10 MB Chest Pass, 10 V-ups

4 min W, 90 sec Rotate, 1 rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Bulletproof Body',
            scheme: 'For Completion',
            detail: `DB Floor Flyes x8
Prone Plate press x10
Adductor Variation x10ea
Wall tib raises x15

3 rounds 10 min CAP`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'D', name: 'Power Athlete Cool Down', scheme: '1 x 5:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 24 (Thu) ──────────────────────────────────────────────── (Verified: IMG_3869-3871 — mapped from Dec 25 '25 Thu)
  {
    title: 'BB Hip Thrust + KB RDL + EDT SA KB Front Squat/Seated Arnold Press + Bulletproof Shoulders',
    coachInstructions:
      'Points of Performance. Workout Framing: Work capacity; Strengthening posterior chain. B Block: Athletes will ONLY PERFORM ONE either BB hip thrust OR the KB RDL & lateral band walk superset. Athletes 2nd set of 10 should be an RPE 9-10. Drop weight weight about 10lbs for 3rd set of BB hip thrust & KB RDL. C Block: Split class into 2 groups; Group 1 performs Squat/HK2C superset while Group 2 performs the Hamstring/Arnold Press superset. Warm up: Goblet Sq-1x4, Arnold Press-1x4. Modifications and Notes: B Block. C Block: Set Timer: A-7:00, P-:90, C-N/A, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Squat Mobility',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat, Miniband for Monster Hold, DB for Goblet Squat and Floor Press

15s ea Pigeon Stretch
20s TA Activation
5ea HK Hip Flexor Stretch
8 4-Way DeadBugs
8ea SL Bridges
10 Bridges
8ea SA DB Floor press
10 Banded Goodmornings
20s Monster Hold
12 Goblet Squats (Band optional)`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'BILATERAL HINGE',
        exercises: [
          { letter: 'B', name: 'BB Hip Thrust', scheme: '10, 10, 15', trackWeight: true },
        ],
      },
      {
        header: 'BILATERAL HINGE',
        exercises: [
          { letter: 'C1', name: 'KB RDL', scheme: '10, 10, 15', trackWeight: true },
          { letter: 'C2', name: 'Monster Holds', scheme: '3 x 30 s', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'D1', name: 'SA KB Front Squat', scheme: '1 x 5', trackWeight: true },
          { letter: 'D2', name: 'Dragonflies', scheme: '1 x 8', trackWeight: false },
        ],
      },
      {
        header: 'ESCALATING DENSITY TRAINING',
        exercises: [
          { letter: 'E1', name: 'Seated Arnold Press', scheme: '1 x 10', trackWeight: true },
          { letter: 'E2', name: 'Eccentric Hamstring', scheme: '1 x 5', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'F', name: 'Bulletproof Shoulders', scheme: '2 x 10', trackWeight: true },
        ],
      },
    ],
  },
  // ── Dec 25 (Fri) ──────────────────────────────────────────────── (Verified: IMG_3872-3876 — mapped from Dec 26 '25 Fri)
  {
    title: 'Chin Ups / DB Incline Row + Lateral Split Squat + Mercenary',
    coachInstructions:
      'Points of Performance. Workout Framing: Upper body pulling strength and total body work capacity. B Block: Athlete will ONLY PERFORM ONE either Chin ups OR DB Incline Row both with core superset. Chin ups: 1st set 6 reps moderately difficult; 2nd set have athletes find 6-8 rep MAX; 3rd set repeat with same weight. DB incline row: 1st set 10 reps moderately difficult; 2nd set have athlete finds their 10-15 rep MAX, 3rd set repeat with same weight. Warm up: Chin ups-1x5; DB incline row-1x5. C Block: Warm up: Lateral Lunge-1x3ea; DB hex press-1x5. D Block: Athletes will work on their own to finish the numbers; Athletes can finish each station one at a time or chip away. Modifications and Notes: B Block: Encourage athletes who are close to performing 6 reps to use partner assist; athletes can also perform floor assisted-3x6. Encourage Athletes with elbow issues to perform Incline Rows instead of Chin Ups. Block D Set Timer: A-8:00, P-N/A, F-N/A, C-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Press Mobility #2',
            scheme: 'For Completion',
            detail: `Equipment needed: DB for SA Row, Band for Pull Aparts

30s OH Lat Stretch
10 Scap Wall Slides
5 inch worms
5ea Plank w/ KB pull through

5 Good mornings
5ea Split Squat
2 Rounds

6ea SA Row
10 Push Ups
10 Band Pull Aparts
1 Round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UPPER PULL',
        exercises: [
          { letter: 'B1', name: 'Chin Ups', scheme: '6, MAX, MAX', trackWeight: true },
          { letter: 'B2', name: 'DB Incline Row', scheme: '10, MAX, MAX', trackWeight: true },
          { letter: 'B3', name: 'Hollow Rolls', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'TOTAL BODY STRENGTH',
        exercises: [
          { letter: 'C1', name: 'Lateral Split Squat', scheme: '3 x 8', trackWeight: true },
          { letter: 'C2', name: 'DB Hex Press', scheme: '3 x 15', trackWeight: true },
          { letter: 'C3', name: 'Ring Face Pulls', scheme: '3 x 12', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Mercenary',
            scheme: 'For Time',
            detail: `Teams of 1

Assault .75/.5/.25 miles
Rower 500/ 375/250 meters
Farmer Carry 120 yards
Push Ups 50/40/30

8 Minute CAP

OR

10 Suitcase Crunches
10 Wipers
10 Ab Bike
40yd Farmer Carry

MAX Rounds 8min`,
            tag: 'For Time',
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
  // ── Dec 26 (Sat) ──────────────────────────────────────────────── (Verified: IMG_3877-3879 — mapped from Dec 27 '25 Sat)
  {
    title: 'High Bar Back Squat + Close Grip Bench Press + 2 Arm Landmine Row + Aerobic Capacity',
    coachInstructions:
      'Athletes will either perform either Strength or Aerobic Capacity then can come together for Arms or Core. Athletes ONLY PERFORM ONE Back Squat or Bench Press.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: '212 Warm Up',
            scheme: 'For Completion',
            detail: `Walking Mobility
World greatest stretch x20s
Pigeon hold x20s
Pillar x20s
Plank w/ Tap x20s
ISO Floor Superman 1x20s
Push-ups x5
Bridge x10
Good Mornings x10
Squats x5
Lunges x 5ea`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B', name: 'High Bar Back Squat', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'C', name: 'Close Grip Bench Press', scheme: '3 x 10', trackWeight: true },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'D1', name: '2 Arm Landmine Row', scheme: '3 x 10', trackWeight: true },
          { letter: 'D2', name: 'Step-Ups', scheme: '3 x 8', trackWeight: true },
          { letter: 'D3', name: 'Partner Hamstring Curls', scheme: '3 x 5', trackWeight: false },
          { letter: 'D4', name: 'Ring Y Raises', scheme: '3 x 10', trackWeight: false },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'E', name: '7 Way Hips', scheme: '2 x 10', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'F',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Bike 150/125/100/75 cals
2 min rest
Rower 2,000/1,500/1,000 meters

10 minute time cap on each exercise`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
    ],
  },
  // ── Dec 28 (Mon) ──────────────────────────────────────────────── (Verified: IMG_3880-3882 — mapped from Dec 29 '25 Mon)
  {
    title: 'SL Squat To Box + Capacity CC + Team Bikes',
    coachInstructions:
      'Points of Performance. Workout Framing: SL stability and strength as well as total body work capacity. B Block: Warm Up: SL SQ to Box-1x3ea. C Block: Warm Up: Ring Row-1x4, SL Elevated Bridges-1x4ea. D Block: Athletes may switch riders whenever they want. Modifications and Notes: D Block: Set Timer: A-5:00, P-:N/A, C-1, F-N/A.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Hip Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, DB for Gob Reverse Lunges

20s ea 1/2 Kneeling Quad/HipFlexor Stretch
20s ea Worlds Greatest Stretch
20s ea Posterior Hip Stretch
1 Round

5ea SL Bridges
5 4-Way Deadbugs
5 Push Ups
2 Rounds

5ea BO DB Row
5ea Lateral Lunge
5ea Goblet Reverse Lunges
2 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'UNILATERAL LOWER',
        exercises: [
          { letter: 'B1', name: 'SL Squat To Box', scheme: '3 x 8', trackWeight: true },
          { letter: 'B2', name: 'GHR Rollout', scheme: '3 x 10', trackWeight: false },
          { letter: 'B3', name: 'Band Front Lift', scheme: '3 x 15', trackWeight: false },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Time',
            detail: `12 Ring Row
12ea SL Elevated Bridges
10ea Pillar w/KB Slide Out
40 yd Goblet Carry

3 RFT 12min cap`,
            tag: 'For Time',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Team Bikes',
            scheme: 'For Completion',
            detail: `Teams of 4
MAX Bike Cals
5 minutes`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Wall Stretch', scheme: '1 x 2:00', trackWeight: false },
          { letter: 'E2', name: 'Posterior Hip Stretch', scheme: '1 x 2:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 29 (Tue) ──────────────────────────────────────────────── (Verified: IMG_3883-3885 — mapped from Dec 30 '25 Tue)
  {
    title: 'Bench Press + Capacity CC + Arms',
    coachInstructions:
      'Points of Performance. Workout Framing: Pressing strength; Work capacity. B Block: Ensure athletes have spotter for BB Bench Press. BB Bench press: 1st set 10 reps moderately challenging; 2nd set same weight MAX reps (12-15 rep range); 3rd set MAX reps same weight. Warm up: Floor Press-1x10, DB Reverse-1x6. C Block: Keep athletes moving and keep heart rates up. Warm Up: Bench Pullovers-1x4, Dynamic Step Up-1x3ea. Modifications and Notes: B Block: Athletes w/shoulder issues can perform DB Bench Press or Push Ups instead of BB Bench Press. Groups of 2 or 3; Group of 3 exercise order: Bench Press→Reverse Fly→Spotter. D Block: Adjust time CAP based on time remaining.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'Shoulder Mobility',
            scheme: 'For Completion',
            detail: `Equipment Needed: Mat, Full Size band

1:00 Band Shoulder Mobility
8 OH Rockbacks
5ea Kneeling lat Stretch
5ea Birddogs
30s Pillar
2x5 Push Ups
10 Goodmornings
5ea SL RDL
2x5 KB DL`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'STRENGTH/POWER',
        exercises: [
          { letter: 'B1', name: 'Bench Press', scheme: '10, MAX, MAX', trackWeight: true },
          { letter: 'B2', name: 'Reverse Fly', scheme: '3 x 12', trackWeight: true },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Capacity CC',
            scheme: 'For Rounds',
            detail: `15 MB Squat to Throw
10 Bench Pullovers
10ea Pallof Press
8ea Dynamic Step Up
10 ea Mountain Climbers

MAX Rounds in 15 min`,
            tag: 'For Rounds',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'D',
            name: 'Arms',
            scheme: 'For Completion',
            detail: `DB Biceps Curls
Banded Triceps Pushdown

30sec W, 15s Rotate
4 Rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        header: 'RECOVERY',
        exercises: [
          { letter: 'E1', name: 'Band Shoulder Mobility', scheme: '1 x 1:00', trackWeight: false },
          { letter: 'E2', name: 'Posterior Hip Stretch', scheme: '1 x 1:00', trackWeight: false },
        ],
      },
    ],
  },
  // ── Dec 30 (Wed) ──────────────────────────────────────────────── (Verified: IMG_3886-3887 — mapped from Dec 31 '25 Wed)
  {
    title: 'Aerobic Capacity + Bullet Proof Body',
    coachInstructions:
      'Points of Performance. Workout Framing: If athletes are beat up from the week encourage them to stay in zone 2 to promote recovery; athletes who are ready to go can push themselves to zone 3 and zone 4. Modification and notes: B Block: Set up notes: Rowers on the rug; bikes just off the rugs; abs in front of room; perform squats in front of DB/KB racks. Set Time A-2:00min, P-:60s, C-4, F-:90s. C Block.',
    sections: [
      {
        exercises: [
          {
            letter: 'A',
            name: 'WU- Condo/Full Body',
            scheme: 'For Completion',
            detail: `Equipment needed: Mat

2:00 Bike/Jump Rope/
or
Coach Led Quick Feet Circuit

5ea Kneeling T-Spine Rotation
20s ea Side Pillar
15s ea Pigeon Stretch
5ea Plank w/ Shoulder Tap
8 Push Ups
10 Bridges
10 Goodmornings
5ea Split Squats`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'B',
            name: 'Aerobic Capacity',
            scheme: 'For Completion',
            detail: `Row 600/500/400/350/300 meters
Bike 35/30/25/15 calories
MAX Rounds- 30ea Jab Sprints, 10 Air Squats
MAX Rounds- Toe touches x 20, leg lifts x 5, core scissors x 10ea
2 min W, 60 sec Rotate, 2 rounds
90 sec rest/round`,
            tag: 'For Completion',
            trackWeight: false,
          },
        ],
      },
      {
        exercises: [
          {
            letter: 'C',
            name: 'Bullet Proof Body',
            scheme: 'For Completion',
            detail: `8 Kneeling Knee Extensions
12ea Banded Fire Hydrants
8 DB Floor Fly
10e SL Deficit Calf Raises

2-3 rounds`,
            tag: 'For Completion',
            trackWeight: false,
          },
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
