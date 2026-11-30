const trainingCards = [...document.querySelectorAll(".training-card")];
const planForm = document.querySelector("#plan-form");
const trainingError = document.querySelector("#training-error");
const planResult = document.querySelector("#plan-result");
const resultSummary = document.querySelector("#result-summary");
const programWeeks = document.querySelector("#program-weeks");
const resultNote = document.querySelector("#result-note");
const editPlanButton = document.querySelector("#edit-plan");
const weightPicker = document.querySelector("#weight");

for (let weight = 30; weight <= 250; weight += 1) {
  weightPicker.add(new Option(`${weight} kg`, String(weight)));
}

const recoveryMovements = [
  ["breathing", "2 min, relaxed breathing", "As needed"],
  ["catCow", "1 x 6 slow repetitions", "As needed"],
  ["ankleRock", "1 x 8 per ankle, gentle range", "As needed"],
  ["hipRotation", "1 x 6 per side, gentle range", "As needed"],
  ["openBook", "1 x 6 per side, gentle range", "As needed"],
  ["wallSlide", "1 x 8, easy range", "As needed"],
  ["heelSlide", "1 x 6 per leg, easy range", "As needed"],
];

const recoveryInstruction = "Keep all eight movements gentle and conversational. Do one easy set of each mobility drill, without added load or weekly increases. Shorten or skip anything uncomfortable; this is recovery, not another hard workout.";

const trainingPaths = {
  powerlifting: {
    label: "Powerlifting",
    accessoryFocus: "Lift strength + carryover",
    accessoryGuidance: "Accessories support squat position, bench lockout, posterior-chain strength, and bracing. Use the prescribed 1–2 controlled sets without grinding; keep technique-day work light.",
    weeks: {
      2: [["Monday", 0], ["Thursday", 1]],
      3: [["Monday", 0], ["Wednesday", 2], ["Friday", 1]],
      4: [["Monday", 3], ["Tuesday", 4], ["Thursday", 5], ["Friday", 6]],
      5: [["Monday", 3], ["Tuesday", 4], ["Wednesday", 7], ["Thursday", 5], ["Friday", 6]],
      6: [["Monday", 3], ["Tuesday", 4], ["Wednesday", 7], ["Thursday", 5], ["Friday", 6], ["Saturday", 8]],
    },
    sessions: [
      {
        title: "Full-body A · squat focus",
        instruction: "Use manageable working weights. The deadlift is light technique practice, not a second heavy main lift.",
        exercises: [["squat", { sets: 2, reps: 5, progression: "strength" }, "2–3 min"], ["bench", { sets: 2, reps: 5, progression: "strength" }, "2–3 min"], ["deadlift", "1 x 5, light technique work", "2–3 min"], ["row", "2 x 8", "90 sec"]],
        accessories: [["pausedSquat", "1 x 3, light; pause 2 sec at a controlled depth", "2 min"], ["closeGripBench", "2 x 6, moderate", "2 min"], ["singleLegPress", "2 x 6 per leg, controlled", "90 sec"], ["tricepsPushdown", "2 x 8, controlled", "90 sec"]],
      },
      {
        title: "Full-body B · deadlift focus",
        instruction: "Keep squat work lighter than on the squat-focus day. Complete work sets without grinding repetitions.",
        exercises: [["deadlift", { sets: 2, reps: 3, progression: "strength" }, "3 min"], ["bench", { sets: 2, reps: 5, progression: "strength" }, "2–3 min"], ["squat", "2 x 5, light technique work", "2–3 min"], ["deadBug", "2 x 8 per side", "60 sec"]],
        accessories: [["legCurl", "2 x 8, controlled", "90 sec"], ["singleArmRow", "2 x 6 per arm, moderate", "90 sec"], ["singleLegBridge", "1 x 8 per leg", "60 sec"], ["backExtension", "1 x 8 per side if using the bird-dog alternative, no added load", "60 sec"]],
      },
      {
        title: "Light technique + upper back",
        instruction: "This middle session should feel easier than either main day. Prioritize smooth, repeatable movement.",
        exercises: [["squat", "2 x 5, light technique work", "2 min"], ["bench", "2 x 5, light technique work", "2 min"], ["row", "2 x 10, light", "90 sec"], ["plank", "2 x 20 sec", "60 sec"]],
        accessories: [["facePull", "1 x 12, light", "60 sec"], ["singleArmRow", "1 x 8 per arm, light", "60 sec"], ["legCurl", "1 x 10, light", "60 sec"], ["antiRotationHold", "1 x 15 sec per side, light", "60 sec"]],
      },
      {
        title: "Lower A · squat focus",
        exercises: [["squat", { sets: 2, reps: 5, progression: "strength" }, "2–3 min"], ["hinge", "2 x 8, light", "2 min"], ["plank", "2 x 20 sec", "60 sec"]],
        accessories: [["pausedSquat", "1 x 3, light; pause 2 sec at a controlled depth", "2 min"], ["singleLegPress", "2 x 6 per leg, controlled", "90 sec"], ["legCurl", "2 x 8, controlled", "90 sec"], ["backExtension", "1 x 8 per side if using the bird-dog alternative, no added load", "60 sec"], ["antiRotationHold", "1 x 15 sec per side", "60 sec"]],
      },
      {
        title: "Upper A · bench focus",
        exercises: [["bench", { sets: 2, reps: 5, progression: "strength" }, "2–3 min"], ["row", "2 x 8", "90 sec"], ["deadBug", "2 x 8 per side", "60 sec"]],
        accessories: [["closeGripBench", "2 x 6, moderate", "2 min"], ["singleArmRow", "2 x 6 per arm, moderate", "90 sec"], ["tricepsPushdown", "2 x 8, controlled", "90 sec"], ["facePull", "1 x 12, light", "60 sec"], ["suitcaseCarry", "1 x 20 sec per side, controlled", "60 sec"]],
      },
      {
        title: "Lower B · deadlift focus",
        exercises: [["deadlift", { sets: 2, reps: 3, progression: "strength" }, "3 min"], ["squat", "2 x 5, light technique work", "2 min"], ["bridge", "2 x 10", "60 sec"]],
        accessories: [["singleLegHinge", "2 x 6 per leg, moderate", "90 sec"], ["legCurl", "2 x 8, controlled", "90 sec"], ["legPress", "2 x 8, controlled", "90 sec"], ["backExtension", "1 x 8 per side if using the bird-dog alternative, no added load", "60 sec"], ["antiRotationHold", "1 x 15 sec per side", "60 sec"]],
      },
      {
        title: "Upper B · bench technique",
        exercises: [["bench", "2 x 5, lighter than Tuesday", "2 min"], ["press", "2 x 8, light", "90 sec"], ["row", "2 x 10", "90 sec"]],
        accessories: [["singleArmFloorPress", "1 x 8 per arm, light", "90 sec"], ["latPulldown", "2 x 8, controlled", "90 sec"], ["tricepsPushdown", "2 x 8, controlled", "90 sec"], ["facePull", "1 x 12, light", "60 sec"], ["bicepsCurl", "1 x 8 per arm, controlled", "60 sec"]],
      },
      {
        title: "Active recovery",
        instruction: recoveryInstruction,
        exercises: [["walk", "20 min at conversational pace", "As needed"], ...recoveryMovements],
      },
      {
        title: "Gentle movement + mobility",
        instruction: recoveryInstruction,
        exercises: [["walk", "15 min at easy pace", "As needed"], ...recoveryMovements],
      },
    ],
  },
  bodybuilding: {
    label: "Bodybuilding",
    accessoryFocus: "Hypertrophy + muscle balance",
    accessoryGuidance: "Use stable machine, cable, or dumbbell isolation work for muscle growth. Complete controlled 10–15-rep sets with 2–3 reps in reserve; lighter accessory days stay at one easy set.",
    sessions: [
      {
        title: "Full-body muscle A",
        exercises: [["squat", { sets: 3, reps: 8, progression: "muscle" }, "2 min"], ["bench", { sets: 3, reps: 8, progression: "muscle" }, "90 sec"], ["row", { sets: 3, reps: 10, progression: "muscle" }, "90 sec"], ["calfRaise", "2 x 15", "60 sec"]],
        accessories: [["legExtension", "2 x 12, slow lowering", "60 sec"], ["pecDeck", "2 x 12, controlled", "60 sec"], ["lateralRaise", "2 x 12, controlled", "60 sec"], ["bicepsCurl", "2 x 12 per arm", "60 sec"]],
      },
      {
        title: "Full-body muscle B",
        exercises: [["hinge", { sets: 3, reps: 10, progression: "muscle" }, "2 min"], ["press", { sets: 3, reps: 8, progression: "muscle" }, "90 sec"], ["splitSquat", "2 x 10 per leg", "90 sec"], ["row", "2 x 12", "90 sec"]],
        accessories: [["legCurl", "2 x 12, controlled", "60 sec"], ["singleArmCablePress", "2 x 10 per arm", "60 sec"], ["calfPress", "2 x 15, pause briefly at the top", "60 sec"], ["tricepsPushdown", "2 x 12, controlled", "60 sec"]],
      },
      {
        title: "Full-body muscle C",
        exercises: [["squat", { sets: 2, reps: 10, progression: "muscle" }, "90 sec"], ["bench", { sets: 2, reps: 10, progression: "muscle" }, "90 sec"], ["bridge", "3 x 12", "60 sec"], ["row", "2 x 12", "90 sec"]],
        accessories: [["singleLegPress", "2 x 10 per leg", "90 sec"], ["singleArmRow", "2 x 12 per arm", "60 sec"], ["reversePecDeck", "2 x 12, controlled", "60 sec"], ["abCrunch", "2 x 12, controlled", "60 sec"]],
      },
      {
        title: "Light upper-body accessories",
        exercises: [["row", "2 x 12, light", "60 sec"], ["pushUp", "2 x 8, easy variation", "60 sec"], ["deadBug", "2 x 8 per side", "60 sec"]],
        accessories: [["pecDeck", "1 x 12, light", "60 sec"], ["tricepsPushdown", "1 x 12, light", "60 sec"], ["bicepsCurl", "1 x 12 per arm, light", "60 sec"], ["reversePecDeck", "1 x 12, light", "60 sec"], ["singleArmLateralRaise", "1 x 12 per arm, light", "60 sec"]],
      },
      {
        title: "Light lower-body accessories",
        exercises: [["bridge", "2 x 15", "60 sec"], ["calfRaise", "2 x 15", "60 sec"], ["plank", "2 x 20 sec", "60 sec"]],
        accessories: [["legExtension", "1 x 12, light", "60 sec"], ["legCurl", "1 x 12, light", "60 sec"], ["singleLegPress", "1 x 10 per leg, light", "60 sec"], ["hipAbductionMachine", "1 x 15, light; per side for the floor alternative", "60 sec"], ["hipAdduction", "1 x 15, light; per side for the floor alternative", "60 sec"]],
      },
      {
        title: "Recovery + mobility",
        instruction: recoveryInstruction,
        exercises: [["walk", "20 min at easy pace", "As needed"], ...recoveryMovements],
      },
    ],
  },
  crossfit: {
    label: "CrossFit",
    accessoryFocus: "Strength + work capacity",
    accessoryGuidance: "Combine strict pulling, unilateral leg strength, loaded carries, trunk control, and short conditioning efforts. Finish accessory sets separately from the main circuit; keep movement quality ahead of speed.",
    sessions: [
      {
        title: "Squat strength + conditioning",
        exercises: [["squat", { sets: 3, reps: 5, progression: "mixedStrength" }, "2 min"], ["pushUp", "3 x 8", "60 sec"], ["cardio", { intervals: 6, minutes: 1, progression: "mixedCardio", qualifier: "steady effort" }, "1 min easy between efforts"]],
        accessories: [["latPulldown", "2 x 6, strict controlled reps", "90 sec"], ["stepUp", "1 x 8 per leg", "60 sec"], ["carry", "2 x 30 sec, steady pace", "60 sec"], ["hollowHold", "2 x 15 sec", "45 sec"], ["shuttleWalk", "3 x 45 sec, brisk but controlled", "45 sec easy between efforts"]],
      },
      {
        title: "Hinge + mixed circuit",
        instruction: "Complete the deadlift sets first, then 3 controlled rounds of the lunge, row, and cardio. Rest 90 seconds between rounds. Finish with the accessory block once, using the sets shown.",
        exercises: [["deadlift", { sets: 3, reps: 5, progression: "mixedStrength" }, "2–3 min"], ["lunge", "8 per leg per round", "As needed"], ["row", "10 per round", "As needed"], ["cardio", { minutes: 1, progression: "mixedDuration", qualifier: "per round, steady effort" }, "90 sec after each round"]],
        accessories: [["singleLegHinge", "2 x 6 per leg, controlled", "90 sec"], ["suitcaseCarry", "2 x 20 sec per side", "60 sec"], ["shoulderTap", "1 x 6 per side", "45 sec"], ["stepBackBurpee", "1 x 6, smooth pace; no jump", "60 sec"]],
      },
      {
        title: "Press + aerobic base",
        exercises: [["press", { sets: 3, reps: 8, progression: "mixedStrength" }, "90 sec"], ["squat", "2 x 10, light", "90 sec"], ["cardio", { minutes: 15, progression: "mixedAerobic", qualifier: "at conversational pace" }, "As needed"]],
        accessories: [["latPulldown", "2 x 6, strict controlled reps", "90 sec"], ["stepUp", "1 x 8 per leg", "60 sec"], ["carry", "2 x 30 sec, steady pace", "60 sec"], ["hollowHold", "1 x 20 sec", "45 sec"], ["stepBackBurpee", "1 x 6, smooth pace; no jump", "60 sec"]],
      },
      {
        title: "Controlled circuit + carries",
        instruction: "Complete 3 rounds of the squat, push-up, and dead bug without racing the clock. Rest 90 seconds between rounds. Then complete the accessory block once, using the sets shown.",
        exercises: [["airSquat", "10 per round", "As needed"], ["pushUp", "6 per round", "As needed"], ["deadBug", "8 per side per round", "90 sec after each round"]],
        accessories: [["stepUp", "1 x 6 per leg", "60 sec"], ["singleArmRow", "2 x 6 per arm, controlled", "90 sec"], ["suitcaseCarry", "1 x 20 sec per side", "60 sec"], ["hollowHold", "1 x 15 sec", "45 sec"], ["shuttleWalk", "3 x 30 sec, brisk but controlled", "30 sec easy between efforts"]],
      },
      {
        title: "Light skill practice",
        exercises: [["squat", "2 x 5, very light", "90 sec"], ["press", "2 x 5, very light", "90 sec"], ["mobility", "8 min, comfortable range", "As needed"]],
        accessories: [["singleLegHinge", "1 x 6 per leg, very light", "60 sec"], ["latPulldown", "1 x 6, very light", "60 sec"], ["hollowHold", "1 x 15 sec", "45 sec"], ["shoulderTap", "1 x 6 per side", "45 sec"], ["stepUp", "1 x 6 per leg, easy pace", "60 sec"]],
      },
      {
        title: "Easy aerobic recovery",
        instruction: recoveryInstruction,
        exercises: [["cardio", "20 min at easy conversational pace", "As needed"], ...recoveryMovements],
      },
    ],
  },
  hyrox: {
    label: "HYROX",
    accessoryFocus: "Race movement + aerobic fitness",
    accessoryGuidance: "Practice carries, sled patterns, ski conditioning, and repeatable run-to-station movement at controlled effort. Keep station loads light; use the stated commercial-gym or bodyweight alternative if specialist equipment is unavailable.",
    sessions: [
      {
        title: "Run + station foundations",
        instruction: "Complete 3 controlled rounds of the run, lunge, and carry, then complete the accessory block once with the sets shown. This is introductory station preparation, not a race simulation.",
        exercises: [["run", { minutes: 3, progression: "raceRounds", qualifier: "per round, conversational run/walk" }, "Walk as needed"], ["lunge", "8 per leg per round", "60 sec"], ["carry", "30 sec per round", "90 sec after each round"]],
        accessories: [["skiErg", "2 x 45 sec, steady effort", "60 sec easy between efforts"], ["sledPush", "2 x 20 sec, light and controlled", "60 sec"], ["sledDrag", "2 x 20 sec, light and controlled", "60 sec"], ["wallBall", "1 x 8, light technique work", "60 sec"], ["tibialisRaise", "1 x 12", "45 sec"]],
      },
      {
        title: "Strength endurance",
        exercises: [["squat", "3 x 10", "90 sec"], ["hinge", "3 x 10", "90 sec"], ["pushUp", "3 x 8", "60 sec"], ["run", { minutes: 10, progression: "raceAerobic", qualifier: "at easy conversational pace" }, "Walk as needed"]],
        accessories: [["stepUp", "1 x 8 per leg", "60 sec"], ["skiErg", "2 x 45 sec, steady effort", "60 sec easy between efforts"], ["sledPush", "2 x 20 sec, light and controlled", "60 sec"], ["tibialisRaise", "1 x 12", "45 sec"]],
      },
      {
        title: "Run intervals",
        exercises: [["run", { intervals: 6, minutes: 2, progression: "raceIntervals", qualifier: "at controlled effort" }, "2 min walk between efforts"], ["deadBug", "2 x 8 per side", "60 sec"], ["mobility", "5 min", "As needed"]],
        accessories: [["skiErg", "2 x 60 sec, easy steady effort", "60 sec easy between efforts"], ["carry", "2 x 30 sec, controlled", "60 sec"], ["stepBackBurpee", "1 x 6, smooth pace; no jump", "60 sec"], ["calfRaise", "1 x 12", "45 sec"], ["tibialisRaise", "1 x 12", "45 sec"]],
      },
      {
        title: "Light station technique",
        exercises: [["lunge", "2 x 8 per leg", "60 sec"], ["carry", "3 x 30 sec, light", "60 sec"], ["airSquat", "2 x 10", "60 sec"]],
        accessories: [["skiErg", "2 x 30 sec, easy technique pace", "60 sec"], ["sledPush", "1 x 20 sec, very light", "60 sec"], ["sledDrag", "1 x 20 sec, very light", "60 sec"], ["shoulderTap", "1 x 6 per side", "45 sec"], ["tibialisRaise", "1 x 12", "45 sec"]],
      },
      {
        title: "Easy run + movement preparation",
        exercises: [["run", { minutes: 15, progression: "raceAerobic", qualifier: "at conversational pace" }, "Walk as needed"], ["catCow", "1 x 6, gentle range", "As needed"]],
        accessories: [["supportedSplitSquat", "1 x 6 per leg, no added load", "60 sec"], ["tibialisRaise", "1 x 12", "45 sec"], ["unloadedCalfRaise", "1 x 12, no added load", "45 sec"], ["stepUp", "1 x 6 per leg, easy pace", "60 sec"], ["kneeDrive", "1 x 8 per leg, slow and controlled", "45 sec"], ["ankleRock", "1 x 8 per ankle", "As needed"]],
      },
      {
        title: "Active recovery",
        instruction: recoveryInstruction,
        exercises: [["walk", "20 min at easy pace", "As needed"], ...recoveryMovements],
      },
    ],
  },
  general: {
    label: "General fitness",
    accessoryFocus: "Gym basics + machine confidence",
    accessoryGuidance: "With a full gym, learn common pin-loaded machines at light resistance; ask gym staff to show seat, pad, and safety settings. Accessories start at one easy set. Without machines, use the displayed dumbbell or bodyweight foundations.",
    sessions: [
      {
        title: "Full-body gym foundations A",
        exercises: [["legPress", { sets: 2, reps: 8, progression: "confidence" }, "90 sec"], ["machineChestPress", { sets: 2, reps: 6, progression: "confidence" }, "90 sec"], ["seatedRow", "2 x 10, light", "90 sec"], ["walk", { minutes: 10, progression: "beginnerAerobic", qualifier: "at easy conversational pace" }, "As needed"]],
        accessories: [["legCurl", "1 x 10, light", "60 sec"], ["calfPress", "1 x 10, light", "60 sec"], ["bicepsCurl", "1 x 8 per arm, light", "60 sec"], ["abCrunch", "1 x 8, slow and controlled", "60 sec"]],
      },
      {
        title: "Full-body gym foundations B",
        exercises: [["legCurl", { sets: 2, reps: 10, progression: "confidence" }, "60 sec"], ["latPulldown", { sets: 2, reps: 6, progression: "confidence" }, "90 sec"], ["machineShoulderPress", "2 x 6, light", "90 sec"], ["deadBug", "2 x 6 per side", "60 sec"]],
        accessories: [["legExtension", "1 x 8, light", "60 sec"], ["hipAbductionMachine", "1 x 10, light; per side for the floor alternative", "60 sec"], ["singleArmRow", "1 x 8 per arm, light", "60 sec"], ["singleLegPress", "1 x 6 per leg, light", "60 sec"]],
      },
      {
        title: "Easy cardio + gym practice",
        exercises: [["cardio", { minutes: 15, progression: "beginnerAerobic", qualifier: "at conversational pace" }, "As needed"], ["breathing", "2 min, relaxed breathing", "As needed"]],
        accessories: [["legPress", "1 x 8, light technique practice", "60 sec"], ["machineChestPress", "1 x 8, light technique practice", "60 sec"], ["seatedRow", "1 x 8, light technique practice", "60 sec"], ["legCurl", "1 x 8, light technique practice", "60 sec"], ["calfPress", "1 x 8, light", "60 sec"], ["wallSlide", "1 x 6", "As needed"]],
      },
      {
        title: "Light gym technique practice",
        exercises: [["legPress", "1 x 8, light", "60 sec"], ["seatedRow", "1 x 10, light", "60 sec"], ["machineChestPress", "1 x 8, light", "60 sec"]],
        accessories: [["latPulldown", "1 x 8, light", "60 sec"], ["machineShoulderPress", "1 x 6, light", "60 sec"], ["tricepsPushdown", "1 x 8, light", "60 sec"], ["bicepsCurl", "1 x 8 per arm, light", "60 sec"], ["abCrunch", "1 x 8, slow and controlled", "60 sec"]],
      },
      {
        title: "Easy cardio + gym basics",
        exercises: [["cardio", { minutes: 15, progression: "beginnerAerobic", qualifier: "at easy pace" }, "As needed"], ["deadBug", "2 x 6 per side", "60 sec"]],
        accessories: [["legExtension", "1 x 8, light", "60 sec"], ["legCurl", "1 x 8, light", "60 sec"], ["hipAbductionMachine", "1 x 10, light; per side for the floor alternative", "60 sec"], ["pecDeck", "1 x 8, light", "60 sec"], ["calfPress", "1 x 10, light", "60 sec"], ["wallSlide", "1 x 6", "As needed"]],
      },
      {
        title: "Gentle recovery",
        instruction: recoveryInstruction,
        exercises: [["walk", "15 min at easy pace", "As needed"], ...recoveryMovements],
      },
    ],
  },
};

const movements = {
  squat: { barbell: "Barbell back squat (rack and safeties required)", dumbbells: "Dumbbell goblet squat", bodyweight: "Bodyweight squat" },
  bench: { barbell: "Barbell bench press (bench and safeties or spotter required)", dumbbells: "Dumbbell floor press", bodyweight: "Wall push-up" },
  deadlift: { barbell: "Barbell deadlift", dumbbells: "Dumbbell deadlift", bodyweight: "Bodyweight hip hinge" },
  hinge: { barbell: "Barbell Romanian deadlift", dumbbells: "Dumbbell Romanian deadlift", bodyweight: "Bodyweight hip hinge" },
  row: { barbell: "Barbell bent-over row", dumbbells: "Dumbbell bent-over row", bodyweight: "Prone W raise" },
  press: { barbell: "Barbell overhead press", dumbbells: "Dumbbell overhead press", bodyweight: "Unloaded overhead press" },
  splitSquat: { dumbbells: "Dumbbell split squat", bodyweight: "Bodyweight split squat" },
  lunge: { dumbbells: "Dumbbell reverse lunge", bodyweight: "Bodyweight reverse lunge" },
  carry: { dumbbells: "Dumbbell farmer carry", bodyweight: "Standing high-knee march" },
  calfRaise: { dumbbells: "Standing dumbbell calf raise", bodyweight: "Standing calf raise" },
  pushUp: { bodyweight: "Wall push-up (progress to floor push-ups when comfortable)" },
  airSquat: { bodyweight: "Bodyweight squat" },
  plank: { bodyweight: "Knee plank" },
  deadBug: { bodyweight: "Dead bug" },
  bridge: { bodyweight: "Glute bridge" },
  walk: { bodyweight: "Walk" },
  run: { bodyweight: "Easy run or run/walk" },
  cardio: { cardio: "Stationary bike or rower", bodyweight: "Brisk walk or march in place" },
  mobility: { bodyweight: "Gentle ankle circles, hip rotations, and shoulder circles" },
  singleArmRow: { "full-gym": "Single-arm cable row", dumbbells: "Single-arm dumbbell row", bodyweight: "Quadruped single-arm reach" },
  singleArmFloorPress: { dumbbells: "Single-arm dumbbell floor press", bodyweight: "Single-arm wall press (very upright stance)" },
  singleLegHinge: { dumbbells: "Kickstand dumbbell Romanian deadlift", bodyweight: "Kickstand bodyweight hip hinge" },
  singleLegBridge: { bodyweight: "Single-leg glute bridge (use both feet if needed)" },
  hipAbduction: { bodyweight: "Side-lying hip abduction" },
  sidePlank: { bodyweight: "Side plank from knees" },
  birdDog: { bodyweight: "Bird dog (opposite arm and leg reach)" },
  suitcaseMarch: { dumbbells: "Single-arm dumbbell suitcase march", bodyweight: "Standing alternating knee raise" },
  lateralRaise: { "full-gym": "Lateral raise machine", dumbbells: "Dumbbell lateral raise", bodyweight: "Unloaded standing lateral arm raise" },
  bicepsCurl: { "full-gym": "Single-arm cable curl", dumbbells: "Single-arm dumbbell curl", bodyweight: "Single-arm self-resisted biceps curl" },
  tricepsExtension: { dumbbells: "Single-arm dumbbell floor triceps extension", bodyweight: "Single-arm self-resisted triceps extension" },
  breathing: { bodyweight: "Relaxed diaphragmatic breathing" },
  catCow: { bodyweight: "Gentle cat-cow" },
  ankleRock: { bodyweight: "Standing ankle rock (use wall for balance)" },
  hipRotation: { bodyweight: "Seated hip rotation" },
  openBook: { bodyweight: "Side-lying open-book rotation" },
  wallSlide: { bodyweight: "Wall slide" },
  heelSlide: { bodyweight: "Supine alternating heel slide" },
  supportedSplitSquat: { bodyweight: "Bodyweight split squat (use wall for balance)" },
  supportedHinge: { bodyweight: "Kickstand bodyweight hip hinge (use wall for balance)" },
  pausedSquat: { barbell: "Paused barbell squat (rack and safeties required)", dumbbells: "Paused dumbbell goblet squat", bodyweight: "Paused bodyweight squat (use wall for balance)" },
  closeGripBench: { barbell: "Close-grip barbell bench press (bench and safeties or spotter required)", dumbbells: "Neutral-grip dumbbell floor press", bodyweight: "Close-grip wall push-up" },
  legPress: { "full-gym": "Leg press machine", dumbbells: "Dumbbell sumo squat", bodyweight: "Supported narrow-stance squat" },
  singleLegPress: { "full-gym": "Single-leg leg press (light load, comfortable range)", dumbbells: "Supported dumbbell split squat", bodyweight: "Supported shallow split squat" },
  legCurl: { "full-gym": "Seated or lying leg curl machine", bodyweight: "Standing alternating heel curl" },
  legExtension: { "full-gym": "Leg extension machine", bodyweight: "Seated alternating knee extension (sit on floor)" },
  tricepsPushdown: { "full-gym": "Cable triceps pushdown", dumbbells: "Dumbbell floor triceps extension", bodyweight: "Wall triceps extension (upright stance, small range)" },
  backExtension: { "full-gym": "Back extension station (no added load; stop at neutral spine)", bodyweight: "Bird dog (opposite arm and leg reach)" },
  facePull: { "full-gym": "Cable rope face pull", dumbbells: "Light dumbbell rear-delt row", bodyweight: "Prone W-to-Y arm raise" },
  antiRotationHold: { "full-gym": "Cable Pallof hold", dumbbells: "Single-arm dumbbell suitcase hold (stand still)", bodyweight: "Side plank from knees" },
  latPulldown: { "full-gym": "Lat pulldown machine", dumbbells: "Light dumbbell floor pullover", bodyweight: "Prone lat pulldown (unloaded)" },
  pecDeck: { "full-gym": "Pec deck chest fly machine", dumbbells: "Light dumbbell floor fly (comfortable range)", bodyweight: "Self-resisted chest fly (press forearms together each rep)" },
  singleArmCablePress: { "full-gym": "Single-arm cable chest press", dumbbells: "Single-arm dumbbell floor press", bodyweight: "Single-arm wall press (very upright stance)" },
  reversePecDeck: { "full-gym": "Reverse pec deck rear-delt fly", dumbbells: "Dumbbell reverse fly", bodyweight: "Prone reverse fly (unloaded)" },
  singleArmLateralRaise: { "full-gym": "Single-arm cable lateral raise", dumbbells: "Single-arm dumbbell lateral raise", bodyweight: "Single-arm unloaded lateral raise" },
  calfPress: { "full-gym": "Seated calf raise machine", dumbbells: "Seated dumbbell calf raise", bodyweight: "Seated calf raise (press hands lightly onto thighs)" },
  hipAbductionMachine: { "full-gym": "Hip abduction machine", bodyweight: "Side-lying hip abduction" },
  hipAdduction: { "full-gym": "Hip adduction machine", bodyweight: "Side-lying bottom-leg adduction" },
  abCrunch: { "full-gym": "Abdominal crunch machine", bodyweight: "Short-range abdominal curl-up" },
  machineChestPress: { "full-gym": "Seated chest press machine", dumbbells: "Dumbbell floor press", bodyweight: "Wall push-up" },
  seatedRow: { "full-gym": "Seated row machine", dumbbells: "Dumbbell bent-over row", bodyweight: "Prone W raise" },
  machineShoulderPress: { "full-gym": "Seated shoulder press machine", dumbbells: "Dumbbell overhead press", bodyweight: "Unloaded overhead press" },
  stepUp: { "full-gym": "Low box step-up (use a stable low box)", dumbbells: "Dumbbell forward lunge", bodyweight: "Low step-up (stable low step; otherwise alternating forward lunge)" },
  suitcaseCarry: { dumbbells: "Single-arm dumbbell suitcase carry", bodyweight: "Slow single-leg balance march (use wall for support)" },
  hollowHold: { bodyweight: "Tucked hollow hold (bend knees; rest head if needed)" },
  shoulderTap: { bodyweight: "Incline shoulder tap against wall" },
  stepBackBurpee: { bodyweight: "Step-back burpee (no jump; use wall instead of floor if needed)" },
  shuttleWalk: { bodyweight: "Short shuttle walk (clear space; turn slowly)" },
  skiErg: { "full-gym": "SkiErg if available, otherwise stationary bike", cardio: "Stationary bike, steady seated effort", bodyweight: "Standing unloaded ski-pull drill (controlled hinge, soft knees)" },
  sledPush: { "full-gym": "Light sled push if available, otherwise incline treadmill walk", dumbbells: "Light dumbbell front-rack march", bodyweight: "Forward-lean wall march (push into wall)" },
  sledDrag: { "full-gym": "Light backward sled drag in clear space if available, otherwise seated cable row", dumbbells: "Light dumbbell bent-over row", bodyweight: "Standing heel-dig hamstring pull (alternate legs)" },
  wallBall: { "full-gym": "Light wall-ball squat-to-throw if a safe target is available, otherwise bodyweight squat-to-reach", dumbbells: "Light dumbbell squat-to-press", bodyweight: "Bodyweight squat-to-reach (no jump)" },
  tibialisRaise: { bodyweight: "Wall-supported tibialis raise (heels down, lift toes)" },
  unloadedCalfRaise: { bodyweight: "Standing calf raise" },
  kneeDrive: { bodyweight: "Wall-supported knee drive" },
};

const weeklyDays = {
  2: ["Monday", "Thursday"],
  3: ["Monday", "Wednesday", "Friday"],
  4: ["Monday", "Tuesday", "Thursday", "Saturday"],
  5: ["Monday", "Tuesday", "Wednesday", "Friday", "Saturday"],
  6: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};

const sessionOrder = {
  2: [0, 1],
  3: [0, 1, 2],
  4: [0, 3, 1, 2],
  5: [0, 3, 1, 2, 4],
  6: [0, 3, 1, 4, 2, 5],
};

const progressionRules = {
  strength: { field: "reps", increments: [0, 1, 0, 1, 0, 1], resistanceWeeks: [2, 4] },
  muscle: { field: "reps", increments: [0, 1, 2, 0, 1, 2], resistanceWeeks: [3] },
  mixedStrength: { field: "reps", increments: [0, 1, 1, 2, 2, 3] },
  mixedCardio: { field: "intervals", increments: [0, 0, 1, 1, 2, 2] },
  mixedDuration: { field: "minutes", increments: [0, 0, 0.25, 0.25, 0.5, 0.5] },
  mixedAerobic: { field: "minutes", increments: [0, 0, 1, 1, 2, 2] },
  raceRounds: { field: "minutes", increments: [0, 0.25, 0.5, 0.75, 1, 1.25] },
  raceAerobic: { field: "minutes", increments: [0, 1, 2, 3, 4, 5] },
  raceIntervals: { field: "minutes", increments: [0, 0.25, 0.25, 0.5, 0.5, 0.75] },
  confidence: { field: "reps", increments: [0, 0, 1, 1, 2, 2] },
  beginnerAerobic: { field: "minutes", increments: [0, 1, 1, 2, 2, 3] },
};

const programFocus = {
  powerlifting: {
    goal: "Strength",
    weeks: [
      "Establish controlled working weights and record them. Technique comes before load.",
      "Add one rep per set to the main strength lifts, keeping the same resistance.",
      "Return to the baseline reps. Only if week 2 was comfortable, take the smallest available resistance increase.",
      "Build one rep per set again with the same resistance used in week 3.",
      "Return to baseline reps. Only if week 4 was comfortable, take another smallest-available resistance increase.",
      "Consolidate strength with one more rep per set at week 5 resistance. No maximum testing.",
    ],
  },
  bodybuilding: {
    goal: "Muscle growth · lean size",
    weeks: [
      "Find controlled working weights for the main muscle-building movements. Record reps and resistance.",
      "Add one rep to each main working set at the same resistance.",
      "Add a further rep to each main working set, keeping the movement controlled.",
      "Reset main movements to baseline reps. Only if week 3 was comfortable, slightly increase resistance or difficulty.",
      "Add one rep per main set at week 4 resistance.",
      "Add a further rep per main set and review your training log. Muscle growth takes time; lean gains are not guaranteed and also depend on nutrition and recovery.",
    ],
  },
  crossfit: {
    goal: "Strength + fitness",
    weeks: [
      "Establish repeatable strength sets and a sustainable conditioning pace.",
      "Add a rep per main strength set. Keep conditioning unchanged.",
      "Hold strength work steady and add the listed conditioning time or interval.",
      "Add another rep per main strength set. Keep conditioning unchanged.",
      "Hold strength steady and build conditioning again without racing the clock.",
      "Add another rep per main strength set while maintaining week 5 conditioning quality.",
    ],
  },
  hyrox: {
    goal: "Fitness + aerobic endurance",
    weeks: [
      "Establish a conversational run/walk pace and comfortable station work.",
      "Extend the listed runs slightly; keep pace, station work, and recovery unchanged.",
      "Build easy aerobic duration again. Keep interval duration at week 2 levels.",
      "Extend run duration and interval efforts as listed, without increasing speed.",
      "Build easy aerobic duration again; hold interval duration steady.",
      "Extend the listed aerobic work once more. This is fitness preparation, not a race test.",
    ],
  },
  general: {
    goal: "Fitness + confidence",
    weeks: [
      "Learn the movements at your own pace. Record how each session feels; completing a manageable session is a win.",
      "Repeat familiar strength reps and add a little walking time. Notice what feels easier.",
      "Add one rep per listed foundation set; keep aerobic duration steady.",
      "Repeat the strength targets and add a little aerobic time. Keep building a routine you enjoy.",
      "Add another rep per listed foundation set. No need to rush or choose harder variations.",
      "Keep familiar strength work and add a little aerobic time. Review improvements in confidence, consistency, and comfort.",
    ],
  },
};

function prescriptionText(prescription, weekIndex) {
  if (typeof prescription === "string") return prescription;

  const rule = progressionRules[prescription.progression];
  const target = {
    ...prescription,
    [rule.field]: prescription[rule.field] + rule.increments[weekIndex],
  };
  let text = target.reps !== undefined
    ? `${target.sets} sets x ${target.reps} reps`
    : `${target.intervals ? `${target.intervals} x ` : ""}${target.minutes} min`;
  if (target.qualifier) text += ` ${target.qualifier}`;
  if (rule.resistanceWeeks?.includes(weekIndex)) {
    text += "; smallest resistance/difficulty increase only if ready, otherwise repeat the previous week's target";
  }
  return text;
}

function movementName(key, equipment) {
  const movement = movements[key];
  if (equipment.includes("bodyweight")) return movement.bodyweight;
  const fullGym = equipment.includes("full-gym");
  if (fullGym && movement["full-gym"]) return movement["full-gym"];
  for (const kind of ["barbell", "dumbbells", "cardio"]) {
    if (movement[kind] && (fullGym || equipment.includes(kind))) return movement[kind];
  }
  return movement.bodyweight;
}

const equipmentLabels = {
  "full-gym": "full gym",
  barbell: "barbell",
  dumbbells: "dumbbells",
  cardio: "cardio equipment",
  bodyweight: "bodyweight options",
};

let selectedTraining = "";

trainingCards.forEach((card) => {
  card.addEventListener("click", () => {
    selectedTraining = card.dataset.training;
    trainingCards.forEach((option) => {
      option.setAttribute("aria-pressed", String(option === card));
    });
    trainingError.textContent = "";
    planResult.hidden = true;
  });
});

planForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!selectedTraining || !trainingPaths[selectedTraining]) {
    trainingError.textContent = "Choose a training path to build your plan.";
    trainingCards[0].focus();
    return;
  }

  const formData = new FormData(planForm);
  const days = Number(formData.get("days"));
  const weeks = Number(formData.get("weeks"));
  const profile = trainingPaths[selectedTraining];
  const focus = programFocus[selectedTraining];
  const age = formData.get("age");
  const weight = formData.get("weight");
  const selectedEquipment = formData.getAll("equipment");
  const equipment = selectedEquipment.map((item) => equipmentLabels[item]).filter(Boolean);
  const hasBarbell = !selectedEquipment.includes("bodyweight")
    && (selectedEquipment.includes("barbell") || selectedEquipment.includes("full-gym"));
  const equipmentHint = selectedTraining === "powerlifting" && !hasBarbell
    ? "This is a powerlifting-inspired foundation plan: the selected equipment cannot reproduce competition squat, bench, and deadlift. Competition practice needs a barbell, plates, rack, bench, and appropriate safeties."
    : "Only use equipment you can set up safely; substitute bodyweight work if a required rack, bench, or safety setup is unavailable.";

  resultSummary.textContent =
    `${profile.label} · ${weeks} ${weeks === 1 ? "week" : "weeks"} · ${days} days a week · ${focus.goal} · Age ${age} · ${weight} kg.`;
  document.querySelector("#result-title").textContent =
    weeks === 1 ? "Your week" : `Your ${weeks}-week plan`;

  const week = profile.weeks
    ? profile.weeks[days]
    : sessionOrder[days].map((sessionIndex, index) => [weeklyDays[days][index], sessionIndex]);

  programWeeks.replaceChildren();
  for (let weekIndex = 0; weekIndex < weeks; weekIndex += 1) {
    const weekSection = document.createElement("section");
    weekSection.className = "program-week";
    const weekHeading = document.createElement("h3");
    weekHeading.id = `week-${weekIndex + 1}-title`;
    weekHeading.textContent = `Week ${weekIndex + 1} · ${focus.goal}`;
    weekSection.setAttribute("aria-labelledby", weekHeading.id);
    const guidance = document.createElement("p");
    guidance.className = "week-guidance";
    guidance.textContent = `${focus.weeks[weekIndex]} Progress only when the previous target feels controlled and you have recovered; otherwise repeat or reduce it. Each day lists eight exercises, including supporting work or mobility, not eight heavy lifts. ${profile.accessoryGuidance} Accessory targets stay at the listed dose across weeks; only the specified main work progresses. Recovery days remain unloaded and gentle. For unilateral exercises, complete both sides; keep reps equal and start with the less confident side. Use support for balance when needed.`;
    const sessionList = document.createElement("div");
    sessionList.className = "session-list";
    weekSection.append(weekHeading, guidance, sessionList);

    week.forEach(([day, sessionIndex], index) => {
      const session = profile.sessions[sessionIndex];
      const card = document.createElement("article");
      card.className = "session-card";

      const number = document.createElement("span");
      number.className = "session-number";
      number.textContent = `0${index + 1}`;

      const content = document.createElement("div");
      content.className = "session-content";
      const heading = document.createElement("h4");
      heading.textContent = `${day} · ${session.title}`;
      const detail = document.createElement("p");
      detail.textContent = session.instruction
        || "Complete each exercise's sets before moving to the next. Rest between sets as shown.";
      content.append(heading, detail);

      [session.exercises, session.accessories || []].forEach((block, blockIndex) => {
        if (!block.length) return;
        if (blockIndex === 1) {
          const accessoryHeading = document.createElement("h5");
          accessoryHeading.className = "accessory-heading";
          accessoryHeading.textContent = `Accessories + support · ${profile.accessoryFocus}`;
          content.append(accessoryHeading);
        }
        const exercises = document.createElement("ol");
        exercises.className = "exercise-list";
        exercises.start = blockIndex === 0 ? 1 : session.exercises.length + 1;
        block.forEach(([key, prescription, rest]) => {
          const exercise = document.createElement("li");
          const name = document.createElement("strong");
          name.textContent = movementName(key, selectedEquipment);
          const dose = document.createElement("span");
          dose.textContent = `${prescriptionText(prescription, weekIndex)} · Rest: ${rest}`;
          exercise.append(name, dose);
          exercises.append(exercise);
        });
        content.append(exercises);
      });
      card.append(number, content);
      sessionList.append(card);
    });
    programWeeks.append(weekSection);
  }

  const equipmentNote = equipment.length
    ? `Available: ${equipment.join(", ")}.`
    : "No equipment selected.";
  resultNote.textContent = `Before each workout: 5–10 minutes of easy movement, then light practice sets for the main lifts (not counted above). Choose a manageable load or variation and stop with 2–3 good reps left; do not test maximums. Rest on unlisted days. Extra days include lighter practice or recovery, not extra heavy sessions. ${equipmentNote} ${equipmentHint}`;
  if (selectedEquipment.includes("full-gym") && !selectedEquipment.includes("bodyweight")) {
    resultNote.textContent += " Full-gym plans assume common commercial-gym machines. Ask staff about setup; if a machine is unavailable, choose dumbbell or bodyweight equipment and rebuild for alternatives. Specialist HYROX stations include their own alternatives.";
  }

  const powerliftingReference = document.querySelector("#powerlifting-reference");
  powerliftingReference.hidden = selectedTraining !== "powerlifting";
  if (selectedTraining === "powerlifting") {
    resultNote.textContent += " Start with very light practice while learning a lift. Only increase a lift by the smallest available increment after you can repeat all prescribed reps with good control and reps in reserve, and have recovered by the next session. Otherwise repeat or reduce the load; reduce work and consult a qualified coach if fatigue persists. Finish with a few minutes of easy movement. Stop any movement that causes pain.";
    powerliftingReference.textContent = "Reference: Special Olympics Oregon, 8–11 Week Training Plan – Powerlifting (drawing on the 2022 Special Olympics Powerlifting Coaching Guide), PDF pages 16–20, 23–26, 28–31 and 39. This original introductory program applies its principles of technique, recovery and gradual progression; the weekly progression is our own adaptation, not a reproduced source routine or competition peak. Age and body weight do not determine lifting loads.";
    if (days >= 4) {
      powerliftingReference.textContent += " Four lifting days are intended for people already accustomed to regular lifting; if you are new or returning, start with 2–3 days and seek coaching. Additional selected days are recovery sessions, not lifting sessions.";
    }
  }

  planResult.hidden = false;
  planResult.scrollIntoView({ behavior: "smooth", block: "start" });
  editPlanButton.focus({ preventScroll: true });
});

editPlanButton.addEventListener("click", () => {
  planResult.hidden = true;
  document.querySelector("#builder-title").scrollIntoView({ behavior: "smooth", block: "start" });
});
