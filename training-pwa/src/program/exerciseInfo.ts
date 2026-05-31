// Short form cue / description for every exercise (and circuit block) that
// appears in the program. Keyed by name; lookup is punctuation-insensitive.

export type InfoCat =
  | 'push'
  | 'pull'
  | 'squat'
  | 'hinge'
  | 'core'
  | 'carry'
  | 'arms'
  | 'conditioning'
  | 'recovery'
  | 'warmup'

export interface ExerciseInfo {
  description: string
  cat: InfoCat
}

const RAW: Record<string, ExerciseInfo> = {
  // ── Push ──
  'Bench Press': { description: 'Tuck elbows ~45°, bar to mid-chest, drive through your feet.', cat: 'push' },
  'DB Bench Press': { description: 'DBs over chest, lower to a deep stretch, press up and together.', cat: 'push' },
  'DB Incline Bench Press': { description: '30–45° bench, press the DBs up and slightly together.', cat: 'push' },
  'Slight Decline DB Bench Press': { description: 'Slight decline, press DBs over the lower chest.', cat: 'push' },
  'Cluster DB Bench Press': { description: 'Heavy near-max reps with a few seconds rest between each.', cat: 'push' },
  'Cluster Incline DB Bench Press': { description: 'Incline cluster set — short rests between heavy reps.', cat: 'push' },
  'SA DB Bench Press': { description: 'Single-arm press; brace hard and resist the twist.', cat: 'push' },
  'DB Floor Fly': { description: 'Wide arc with soft elbows, stop as elbows touch the floor.', cat: 'push' },
  'Chest Dips': { description: 'Lean forward, lower under control, press to full lockout.', cat: 'push' },
  'Push Up': { description: 'Body in one line, elbows ~45°, chest to the floor.', cat: 'push' },

  // ── Pull ──
  'Pull Ups': { description: 'Overhand grip, chin over the bar, full hang each rep.', cat: 'pull' },
  'Chin Ups': { description: 'Underhand grip, pull chin over bar, control the descent.', cat: 'pull' },
  'Ring Row': { description: 'Body straight, pull chest to the rings, squeeze the blades.', cat: 'pull' },
  'SA Ring Row': { description: 'Single-arm ring row; control the rotation through the torso.', cat: 'pull' },
  'DB Incline Row': { description: 'Chest on an incline bench, row the DBs to your ribs.', cat: 'pull' },
  'DB Alternating Incline Row': { description: 'Chest on incline, row one DB at a time, hips square.', cat: 'pull' },
  'SA DB Row': { description: 'One-arm DB row, drive the elbow back toward the hip.', cat: 'pull' },
  'SA Landmine Row': { description: 'Single-arm row on the landmine bar to the hip.', cat: 'pull' },
  'HK SA Band Row': { description: 'Half-kneeling single-arm band row to the ribs.', cat: 'pull' },
  'HK SA Band Lat Pull': { description: 'Half-kneeling single-arm pull of the band down to the hip.', cat: 'pull' },
  'SA Band Pull Aparts': { description: 'One arm pulls the band across the body, squeeze rear delt.', cat: 'pull' },
  'Band Pull Aparts': { description: 'Straight arms, pull band to the chest, pinch the blades.', cat: 'pull' },
  'DB Scap Retractions': { description: 'Arms straight, pinch the shoulder blades together and hold.', cat: 'pull' },
  'Incline Bench Reverse Flyes': { description: 'Chest on incline, raise DBs wide, squeeze the rear delts.', cat: 'pull' },
  "Bent Over DB Y's": { description: 'Hinge over, raise DBs into a Y with thumbs up.', cat: 'pull' },
  "Ring T's": { description: 'Hang from rings and pull the arms out into a T.', cat: 'pull' },
  'Mini Band External Rotation': { description: 'Elbow pinned to side, rotate the forearm out against the band.', cat: 'pull' },
  'SA DB External Rotation': { description: 'Elbow fixed, rotate the DB outward slowly and control back.', cat: 'pull' },
  'ISO Superman': { description: 'Face down, lift arms and legs and hold tight.', cat: 'pull' },

  // ── Squat ──
  'High Bar Back Squat': { description: 'Bar on traps, upright torso, hips to depth and drive up.', cat: 'squat' },
  'Goblet Squat': { description: 'Hold a DB/KB at the chest, sit between the hips, tall chest.', cat: 'squat' },
  'Staggered Stance Goblet Squat': { description: 'Goblet squat with one foot set slightly back.', cat: 'squat' },
  'SA KB Front Squat': { description: 'KB in a single-side front rack; stay tall and braced.', cat: 'squat' },
  'DB Split Squat': { description: 'Staggered stance, drop straight down, front heel drives up.', cat: 'squat' },
  'Lateral Split Squat': { description: 'Wide stance, sit into one hip, push back to center.', cat: 'squat' },
  'DB Reverse Lunge': { description: 'Step back, knee toward the floor, drive through the front heel.', cat: 'squat' },
  'Banded 1¼ Squat': { description: 'Squat down, rise a quarter, sink again, then stand fully.', cat: 'squat' },
  'SL Squat To Box': { description: 'Single-leg sit to a box, then stand under control.', cat: 'squat' },
  'Roller Wall Squat': { description: 'Pin a roller on the wall behind your back and squat.', cat: 'squat' },

  // ── Hinge ──
  'Hex Bar Deadlift': { description: 'Flat back, push the floor away, lock hips and knees together.', cat: 'hinge' },
  'KB RDL': { description: 'Hinge at the hips, soft knees, keep the KB close to the legs.', cat: 'hinge' },
  'SL RDL': { description: 'Single-leg hinge, hips square, reach toward the floor.', cat: 'hinge' },
  'KB Sumo Deadlift': { description: 'Wide stance, KB between the feet, drive up tall.', cat: 'hinge' },
  'KB Suitcase Deadlift': { description: 'Weight at one side; stand tall and resist the side tilt.', cat: 'hinge' },
  'Eccentric Hamstring': { description: 'Lower slowly under control, resisting the whole stretch.', cat: 'hinge' },
  'Partner Hamstring Curls': { description: 'Partner anchors ankles; lower slowly, pull yourself back up.', cat: 'hinge' },
  'BB Hip Thrust': { description: 'Drive hips to lockout, ribs down, squeeze the glutes hard.', cat: 'hinge' },
  'SL Hip Thrust': { description: 'Single-leg hip thrust to lockout, ribs down.', cat: 'hinge' },
  'SL Elevated Bridge': { description: 'Single-leg glute bridge off a bench, drive the hips up.', cat: 'hinge' },
  'Banded Hip Extension (SL)': { description: 'Single leg, drive the hip to lockout against the band.', cat: 'hinge' },

  // ── Arms ──
  'Hammer Curl': { description: 'Neutral grip, curl without swinging the elbows forward.', cat: 'arms' },
  'Hammer Tricep Kickbacks': { description: 'Hinge over, extend the arm back to lockout, neutral grip.', cat: 'arms' },
  'MA Lateral Raises': { description: 'Raise DBs out to shoulder height, leading with the elbows.', cat: 'arms' },
  'DB V Raise': { description: 'Raise the DBs out at ~45° into a V, then lower slow.', cat: 'arms' },
  'DB Lateral/Front Raise Combo': { description: 'One lateral raise, then one front raise — that is one rep.', cat: 'arms' },

  // ── Core ──
  '6 Inch Holds': { description: 'Lie flat, heels six inches up, press the low back down.', cat: 'core' },
  'Hollow Rock': { description: 'Hold a hollow shape and rock from shoulders to hips.', cat: 'core' },
  'Hanging K2c': { description: 'Hang and draw the knees to the chest, control the lower.', cat: 'core' },
  'Hanging L Sits': { description: 'Hang with legs straight out to an L and hold.', cat: 'core' },
  'Leg Lifts': { description: 'Lying flat, raise straight legs and lower slowly.', cat: 'core' },
  'Seated Cone Leg Lifts': { description: 'Seated, lift straight legs up and over a cone.', cat: 'core' },
  'Suitcase Crunch': { description: 'Crunch up bringing an elbow toward the opposite knee.', cat: 'core' },
  'Banded SL Reverse Crunch': { description: 'Curl the knees to the chest, control the lower-down.', cat: 'core' },
  'Dragonflies': { description: 'Lying, lift the whole body straight, then lower slowly.', cat: 'core' },
  'Monster Holds': { description: 'Hold weight out in front, ribs down, brace the whole time.', cat: 'core' },
  'HK Suitcase Hold': { description: 'Half-kneel holding weight one side; resist the lean.', cat: 'core' },
  'Pillar Body Saw': { description: 'Forearm plank, rock the body forward and back.', cat: 'core' },
  'Pillar To Plank': { description: 'Move from forearm plank to a tall plank and back.', cat: 'core' },
  'Pillar With Reach': { description: 'Plank and reach one arm forward without rotating.', cat: 'core' },

  // ── Carry ──
  'Suitcase Carry': { description: 'Walk tall with weight one side; do not lean toward it.', cat: 'carry' },

  // ── Conditioning / circuit blocks ──
  '201020': { description: 'Core finisher — max rounds in the time cap.', cat: 'conditioning' },
  '4-Pack Bikes': { description: 'Partner bike intervals — four share one bike.', cat: 'conditioning' },
  'Aerobic Capacity': { description: 'Steady work intervals to build the engine.', cat: 'conditioning' },
  Arms: { description: 'Pump finisher for the arms.', cat: 'conditioning' },
  'Arms + Calves': { description: 'Arm and calf burnout circuit.', cat: 'conditioning' },
  'Arms + Core': { description: 'Arm and core finisher.', cat: 'conditioning' },
  'Arms or Core': { description: 'Pick one: arm pump or a core finisher.', cat: 'conditioning' },
  "Bag's Bike's Ball's": { description: 'Conditioning circuit: punches, bike, and med-ball.', cat: 'conditioning' },
  'Bike and Rope': { description: 'Assault bike and battle-rope intervals for calories.', cat: 'conditioning' },
  CC: { description: 'Conditioning circuit — flow through the stations.', cat: 'conditioning' },
  'OTTM CC': { description: 'On-the-minute conditioning circuit across stations.', cat: 'conditioning' },
  'CC — Broken Ladder': { description: 'Ascending-rep conditioning ladder for rounds.', cat: 'conditioning' },
  'CC — 213! Broken Ladder': { description: 'Max-effort broken-ladder conditioning piece.', cat: 'conditioning' },
  'Cardio Haul': { description: 'Long conditioning piece — pace to the time cap.', cat: 'conditioning' },
  'Cardio — 2:00 Terror': { description: 'Every-2-minute cardio intervals — hold the pace.', cat: 'conditioning' },
  'Cardio — 60/40': { description: 'Work/rotate conditioning rounds across stations.', cat: 'conditioning' },
  "Cardio — Triple 2's": { description: 'Two-minute conditioning stations, two rounds.', cat: 'conditioning' },
  Finisher: { description: 'End-of-session burner.', cat: 'conditioning' },
  'Good Lookin Cookin': { description: 'Arm and core finisher for time.', cat: 'conditioning' },
  'Hips N Claves': { description: 'Hip mobility paired with calf-raise penalties.', cat: 'conditioning' },
  'Leg Cramps': { description: 'Lower-body burnout circuit for rounds.', cat: 'conditioning' },
  'Lower Burner': { description: 'Lower-body burnout circuit for rounds.', cat: 'conditioning' },
  "Make'r Tuff": { description: 'Grind-it-out circuit for time.', cat: 'conditioning' },
  'Ocean Traverse — Teams of 3': { description: 'Team rower plus sled pushes for max meters.', cat: 'conditioning' },
  'Push Pedal Punch': { description: 'Sled, bike, and punch intervals for calories.', cat: 'conditioning' },
  'Round Robin Hollow Holds': { description: 'Group hollow holds passing a weight overhead.', cat: 'conditioning' },
  'Share the Burn': { description: 'Partner shoulder burnout — share the weights.', cat: 'conditioning' },
  'Strength CC — 4 For 4': { description: 'Strength circuit, four rounds for time.', cat: 'conditioning' },
  'Strength CC — 4:00 Fun': { description: 'Every-4-minute strength circuit.', cat: 'conditioning' },
  'Strength CC — Big 5er': { description: 'Five-station strength circuit for rounds.', cat: 'conditioning' },
  "Strength CC — Get'er Pumpin": { description: 'Strength circuit — chase rounds in the cap.', cat: 'conditioning' },

  // ── Recovery / mobility / warmup ──
  'General Warm-Up': { description: 'Raise the heart rate and prime the joints for work.', cat: 'warmup' },
  Rest: { description: 'Programmed rest — breathe and reset before the next set.', cat: 'recovery' },
  'Restore 1': { description: 'Restorative mobility flow.', cat: 'recovery' },
  'Restore #2': { description: 'Restorative mobility flow.', cat: 'recovery' },
  'Power Athlete Cool Down': { description: 'Guided cool-down flow.', cat: 'recovery' },
  'Power Athlete Cool Down 2': { description: 'Guided cool-down flow.', cat: 'recovery' },
  'Coaches Discretion Cool Down': { description: 'Coach-led cool-down, or use the provided flow.', cat: 'recovery' },
  'Band Shoulder Mobility': { description: 'Controlled band pass-throughs; keep the ribs down.', cat: 'recovery' },
  'Band Overhead Stretch': { description: 'Tall spine, reach the band overhead, breathe.', cat: 'recovery' },
  'Banded OH Lat Stretch': { description: 'Hang on the band and sink into a lat stretch.', cat: 'recovery' },
  'Banded Chest Opener': { description: 'Open the chest against the band, breathe wide.', cat: 'recovery' },
  '3 Way Hip Stretch': { description: 'Hit the hip from three angles, holding each.', cat: 'recovery' },
  'Posterior Hip Stretch': { description: 'Stretch the back of the hip, breathe into it.', cat: 'recovery' },
  'HK Dynamic Hip Flexor Stretch': { description: 'Half-kneel, tuck the pelvis, shift gently forward.', cat: 'recovery' },
  'Walking Mobility': { description: 'Move through dynamic mobility while walking.', cat: 'recovery' },
  'Walking Mobility With Gates': { description: 'Walking mobility through hip gates.', cat: 'recovery' },
  'Squat Rock Back': { description: 'On all fours, rock the hips back keeping a long spine.', cat: 'recovery' },
  'Wall Stretch': { description: 'Use the wall to deepen the stretch slowly.', cat: 'recovery' },
  'Door Overhead Stretch': { description: 'Use a doorway to open the shoulders overhead.', cat: 'recovery' },
  'Supine Belly Breaths': { description: 'On your back, slow nasal breaths into the belly.', cat: 'recovery' },
  'Foam Roll Lats': { description: 'Roll the lats slowly, pausing on tender spots.', cat: 'recovery' },
  'Foam Roll Quads': { description: 'Roll the quads slowly, breathe through the tension.', cat: 'recovery' },
  'Foam Roll T Spine': { description: 'Roll the upper back, open the chest over the roller.', cat: 'recovery' },
  'Quadricep Fascial Release': { description: 'Pin the quad and apply slow pressure, breathe.', cat: 'recovery' },
  'LAX Ball Glutes': { description: 'Pin a lacrosse ball in the glute and breathe into it.', cat: 'recovery' },
  'LAX Ball Pec/Anterior Delt': { description: 'Pin the ball on the chest/front delt and relax onto it.', cat: 'recovery' },
  'Ring/Box Assist Dead Hang': { description: 'Assisted hang to decompress the shoulders.', cat: 'recovery' },
  'Banded Hip Opener Closer': { description: 'Open and close the knee against the band.', cat: 'recovery' },
  'Band Lateral Walks': { description: 'Athletic stance, push the knees out, small steps.', cat: 'recovery' },
  'Banded Wall Slides': { description: 'Forearms on the wall, slide up keeping contact.', cat: 'recovery' },

  // ── Added with Jan 30–31 + February ──
  'KB Deadlift': { description: 'Hinge and stand tall, KB between the feet, flat back.', cat: 'hinge' },
  'Cuban Press': { description: 'Upright row into external rotation, then press overhead.', cat: 'push' },
  'Ring Face Pulls': { description: 'Pull the rings to your face, elbows high, squeeze rear delts.', cat: 'pull' },
  'ISO Pallof Press Split Squat': { description: 'Hold a Pallof press while sitting into a split squat.', cat: 'core' },
  'DB FFE Split Squat': { description: 'Front-foot-elevated split squat; sink straight down.', cat: 'squat' },
  'SL GHR Curls': { description: 'Single-leg hamstring curl; lower slowly, pull back up.', cat: 'hinge' },
  'SL GHR Curl': { description: 'Single-leg hamstring curl; lower slowly, pull back up.', cat: 'hinge' },
  'SA DB Floor Press': { description: 'Single-arm press off the floor; pause as the elbow lands.', cat: 'push' },
  'Bent Over Band Pull Apart': { description: 'Hinged over, pull the band apart, squeeze the rear delts.', cat: 'pull' },
  'Arms And Calves': { description: 'Arm and calf burnout finisher.', cat: 'conditioning' },
  'DB Bent Over Row': { description: 'Hinge over, row DBs to the ribs, squeeze the blades.', cat: 'pull' },
  'Side Pillar': { description: 'Side plank — stack the hips and hold a straight line.', cat: 'core' },
  'Heel Touches': { description: 'Lying, crunch side to side tapping each heel.', cat: 'core' },
  'Plank W/ Pull Through': { description: 'Plank and drag a weight under you to the far side.', cat: 'core' },
  'Floor Pullovers': { description: 'On the floor, lower a DB overhead and pull it back.', cat: 'push' },
  'Class Vs Class Challenge — Sled FreeForAll': { description: 'Team sled-distance challenge for the time cap.', cat: 'conditioning' },
  'DB Bicep Curls': { description: 'Curl the DBs without swinging; control the lower.', cat: 'arms' },
  'Skull Crushers': { description: 'Lying triceps extension; lower to the forehead, extend.', cat: 'arms' },
  'SL Alternating V Ups': { description: 'V-up reaching to one leg, then the other.', cat: 'core' },
  'LM Goblet Squat': { description: 'Landmine-loaded goblet squat; tall chest, sit deep.', cat: 'squat' },
  Teapots: { description: 'Standing side bend with a weight one side; resist the pull.', cat: 'core' },
  'Dead Hangs': { description: 'Hang from the bar relaxed to decompress the shoulders.', cat: 'recovery' },
  'Step Up': { description: 'Drive through the top foot, stand tall, control down.', cat: 'squat' },
  'Bird Dog': { description: 'On all fours, extend opposite arm and leg, stay square.', cat: 'core' },
  'HK SA Landmine Press': { description: 'Half-kneel, press the landmine bar up single-arm.', cat: 'push' },
  'Pallof Press': { description: 'Press the band straight out and resist the rotation.', cat: 'core' },
  'PNF Hamstring Stretch': { description: 'Contract then relax the hamstring to ease deeper.', cat: 'recovery' },
  'WU — Squat Mobility': { description: 'Prep the hips and ankles for squatting and hinging.', cat: 'warmup' },
  'Cardio — Carry The Boats': { description: 'Farmer carry and rower intervals for meters.', cat: 'conditioning' },
  'Strength CC — 2fer 2': { description: 'Two-station strength circuit, two rounds each.', cat: 'conditioning' },
  'Row, Bag, Bike': { description: 'Rower, heavy-bag, and bike conditioning rounds.', cat: 'conditioning' },

  // ── Added with February weeks 2–3 ──
  'Class Challenge': { description: 'Gym-wide scored challenge — chase the class total.', cat: 'conditioning' },
  'Class Challenge — Farmer Carry': { description: 'Partner farmer-carry distance challenge.', cat: 'conditioning' },
  'Strength Giant Set': { description: 'Back-to-back lifts with no rest between them.', cat: 'conditioning' },
  'Compound Conditioning': { description: 'Mixed-movement conditioning for max rounds.', cat: 'conditioning' },
  'Core Giant Set': { description: 'Back-to-back core holds with minimal rest.', cat: 'core' },
  'THE 212!': { description: 'Signature high-rep conditioning grind for reps.', cat: 'conditioning' },
  '212 Week Team Challenge': { description: 'Team benchmark — split the work, race the clock.', cat: 'conditioning' },
  'Wall Pillar': { description: 'Plank with forearms on a wall; brace and hold.', cat: 'core' },
  'ISO Split Squats': { description: 'Hold the bottom of a split squat under tension.', cat: 'squat' },
  'LAX Ball VMO': { description: 'Pin the ball just above the knee and breathe in.', cat: 'recovery' },
  'Static Calf And Ankle Stretch': { description: 'Hold a calf and ankle stretch, breathe and relax.', cat: 'recovery' },
  'Restore Mobility': { description: "Coach's-discretion restorative mobility flow.", cat: 'recovery' },

  // ── Added with February weeks 3 ──
  'HR Elevator': { description: 'Heart-rate primer — bike/rope and footwork drills.', cat: 'warmup' },
  'HR Elevator — 3 min': { description: 'Heart-rate primer — bike/rope and footwork drills.', cat: 'warmup' },
  'Warm Up — Lunge': { description: 'Lunge-pattern mobility and activation prep.', cat: 'warmup' },
  'Warm Up — Squat/Hex Bar': { description: 'Squat and hinge mobility prep before lifting.', cat: 'warmup' },
  'Strength Prep — 4 min': { description: 'Light primer sets before the main strength work.', cat: 'warmup' },
  'Condo Movement Prep': { description: 'Core and mobility prep for the conditioning piece.', cat: 'warmup' },
  'DB Hex Press': { description: 'Press DBs pressed together over the chest, elbows tucked.', cat: 'push' },
  'Assault Bike': { description: 'Drive arms and legs together; settle into a steady pace.', cat: 'conditioning' },
  'Duck Unders': { description: 'Lateral shuffle ducking under the bar, stay low.', cat: 'conditioning' },
  'SA Landmine Overhead Press': { description: 'Single-arm landmine press overhead; brace the core.', cat: 'push' },
  'Hollow Holds': { description: 'Hold a hollow shape, low back pressed to the floor.', cat: 'core' },
  'Accessory Lower': { description: 'Lower-body accessory burnout for rounds.', cat: 'conditioning' },
  'Bar Lat Stretch': { description: 'Hang/lean on a bar to stretch the lats, breathe.', cat: 'recovery' },
  'DB Quadruped Hip Extension': { description: 'On all fours, drive the heel up keeping hips square.', cat: 'hinge' },
  '2 Rounds Of Tough': { description: 'Bike, carry, and row conditioning — two rounds.', cat: 'conditioning' },
  'Sore Core': { description: 'Core burnout circuit for max rounds.', cat: 'core' },
  'Coaches Cool-Down': { description: 'Coach-led cool-down flow.', cat: 'recovery' },
  'Arms + Shoulders — 6 min': { description: 'Arm and shoulder pump finisher for time.', cat: 'conditioning' },

  // ── Added with February weeks 3–4 ──
  'Partner CC': { description: 'Two-station partner conditioning circuit.', cat: 'conditioning' },
  'Dynamic Push Up Progression': { description: 'Push-ups scaled up in difficulty as able.', cat: 'push' },
  'Shoulder, Glutes Or Arms': { description: 'Pick a focus — shoulder, glute, or arm pump rounds.', cat: 'conditioning' },
  'Prone Plate Press': { description: 'Face-down, press a plate overhead and back.', cat: 'pull' },
  'Adductor Rockback': { description: 'On all fours, rock back into the inner-thigh stretch.', cat: 'recovery' },
  'Kneeling Lat Stretch': { description: 'Kneel and reach long to stretch the lats.', cat: 'recovery' },
  'Row, Duck, Dip Dodge And Dodge': { description: 'Row plus a duck/sled/row giant set for rounds.', cat: 'conditioning' },
  'Bike, Ladder, Boogey': { description: 'Bike plus a ladder/pallof/face-pull giant set.', cat: 'conditioning' },
  'Core Cutter': { description: 'Core triplet for time.', cat: 'core' },
  'Restore #3': { description: 'Flowing restorative mobility sequence.', cat: 'recovery' },
  'Condo Prep — 4 min': { description: 'Pulling and footwork prep for conditioning.', cat: 'warmup' },
  'Warm Up — CONDO': { description: 'Full-body mobility and activation prep.', cat: 'warmup' },
  'Warm Up — Press': { description: 'Shoulder and pressing activation prep.', cat: 'warmup' },
  'HR Elevator — 4 min': { description: 'Heart-rate primer — ladders, bike/rope, footwork.', cat: 'warmup' },
  'Dynamic KB Step Ups': { description: 'Explosive step-up driving the KB and knee up.', cat: 'squat' },
  'SA KB Front Rack Carry': { description: 'Carry a KB in the front rack one side, stay tall.', cat: 'carry' },
  'HK ISO Pallof Press': { description: 'Half-kneel, hold a Pallof press and resist rotation.', cat: 'core' },
  'Good Mornings': { description: 'Hinge with a flat back, hamstrings load, stand tall.', cat: 'hinge' },

  // ── Added with March ──
  'Core Scissors': { description: 'On your back, flutter straight legs in a scissor.', cat: 'core' },
  'GHR Curls': { description: 'Glute-hamstring raise curl; lower slowly with control.', cat: 'hinge' },
  'Zott\'s Curl': { description: 'Light DB curl with external rotation at the bottom.', cat: 'arms' },
  'Hollow Rolls': { description: 'In a hollow hold, rock from shoulders to hips.', cat: 'core' },
  'Foam Roll Hamstrings': { description: 'Roll the hamstrings slowly, pausing on tender spots.', cat: 'recovery' },
  'Wall Pillar With Reach': { description: 'Plank against a wall, reach one arm forward.', cat: 'core' },
  'Glute\'n Shoulder- 6min': { description: 'Finisher with glute and shoulder movements for time.', cat: 'conditioning' },
  'Slight Incline DB Bench Press': { description: 'Slight incline, press DBs over the upper chest.', cat: 'push' },
  'Cubano Press': { description: 'Cuban press; external rotate then press overhead.', cat: 'push' },
  'HK Pallof Press': { description: 'Half-kneeling Pallof press; resist rotation and drive.', cat: 'core' },
  'Mini Band Quadruped Hip Extension': { description: 'On all fours, drive hip back against a band.', cat: 'hinge' },
  'Seated Banded Low Row': { description: 'Seated, row a band down to the hips with control.', cat: 'pull' },

  // ── Added with April ──
  'Volume Sprints': { description: 'Sprint intervals focusing on total volume over time.', cat: 'conditioning' },
  'SIT': { description: 'Strength + Intensity + Time circuit.', cat: 'conditioning' },
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '')

const BY_KEY: Record<string, ExerciseInfo> = Object.fromEntries(
  Object.entries(RAW).map(([name, info]) => [norm(name), info]),
)

export function exerciseInfo(name: string): ExerciseInfo | undefined {
  return BY_KEY[norm(name)]
}

export const ALL_EXERCISE_INFO: { name: string; info: ExerciseInfo }[] = Object.entries(RAW)
  .map(([name, info]) => ({ name, info }))
  .sort((a, b) => a.name.localeCompare(b.name))

export const CAT_LABEL: Record<InfoCat, string> = {
  push: 'Push',
  pull: 'Pull',
  squat: 'Squat',
  hinge: 'Hinge',
  core: 'Core',
  carry: 'Carry',
  arms: 'Arms',
  conditioning: 'Conditioning',
  recovery: 'Recovery',
  warmup: 'Warm-up',
}
