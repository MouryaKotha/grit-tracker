/**
 * Built-in GRIT training plans. Source of truth for the plan seed migration.
 * Users never edit these rows directly: adopting a plan copies the plan, its
 * routines and their exercises into the user's own account.
 *
 * Keep this file import-free so plain Node can load it.
 */

/** [exercise slug, sets, rep min, rep max, rest seconds, notes?] */
export type TemplateEntry = [string, number, number, number, number, string?];

export type TemplateRoutine = {
  key: string;
  name: string;
  description: string;
  exercises: TemplateEntry[];
};

export type TemplatePlan = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  goal: string;
  daysPerWeek: number;
  /** ISO weekday (1 = Monday) to routine key. Missing weekdays are rest days. */
  schedule: Record<number, string>;
};

export const TEMPLATE_ROUTINES: TemplateRoutine[] = [
  // Beginner full body
  {
    key: "fb-a",
    name: "Full Body A",
    description: "Squat, horizontal press and row.",
    exercises: [
      ["goblet-squat", 3, 8, 12, 120],
      ["dumbbell-bench-press", 3, 8, 12, 120],
      ["lat-pulldown", 3, 8, 12, 90],
      ["dumbbell-romanian-deadlift", 3, 8, 12, 90],
      ["lateral-raise", 2, 12, 15, 60],
      ["plank", 3, 30, 45, 45],
    ],
  },
  {
    key: "fb-b",
    name: "Full Body B",
    description: "Hinge, vertical press and vertical pull.",
    exercises: [
      ["leg-press", 3, 10, 12, 120],
      ["seated-dumbbell-shoulder-press", 3, 8, 12, 90],
      ["seated-cable-row", 3, 8, 12, 90],
      ["lying-leg-curl", 3, 10, 15, 60],
      ["dumbbell-curl", 2, 10, 15, 60],
      ["dead-bug", 2, 8, 12, 45],
    ],
  },
  {
    key: "fb-c",
    name: "Full Body C",
    description: "Single leg work, incline press and rows.",
    exercises: [
      ["walking-lunge", 3, 10, 12, 90],
      ["incline-dumbbell-press", 3, 8, 12, 90],
      ["one-arm-dumbbell-row", 3, 8, 12, 60],
      ["glute-bridge", 3, 12, 15, 60],
      ["triceps-pushdown", 2, 10, 15, 60],
      ["standing-calf-raise", 2, 10, 15, 60],
    ],
  },

  // Beginner upper / lower
  {
    key: "bul-upper-a",
    name: "Upper A",
    description: "Horizontal press and pull focus.",
    exercises: [
      ["dumbbell-bench-press", 3, 8, 12, 120],
      ["seated-cable-row", 3, 8, 12, 90],
      ["seated-dumbbell-shoulder-press", 3, 8, 12, 90],
      ["lat-pulldown", 3, 10, 12, 90],
      ["dumbbell-curl", 2, 10, 15, 60],
      ["triceps-pushdown", 2, 10, 15, 60],
    ],
  },
  {
    key: "bul-lower-a",
    name: "Lower A",
    description: "Squat pattern focus.",
    exercises: [
      ["goblet-squat", 3, 8, 12, 120],
      ["dumbbell-romanian-deadlift", 3, 8, 12, 120],
      ["leg-extension", 2, 12, 15, 60],
      ["lying-leg-curl", 2, 12, 15, 60],
      ["standing-calf-raise", 3, 10, 15, 60],
      ["plank", 2, 30, 45, 45],
    ],
  },
  {
    key: "bul-upper-b",
    name: "Upper B",
    description: "Vertical press and pull focus.",
    exercises: [
      ["machine-shoulder-press", 3, 8, 12, 90],
      ["lat-pulldown", 3, 8, 12, 90],
      ["incline-dumbbell-press", 3, 8, 12, 90],
      ["chest-supported-row", 3, 10, 12, 90],
      ["lateral-raise", 2, 12, 20, 60],
      ["hammer-curl", 2, 10, 15, 60],
    ],
  },
  {
    key: "bul-lower-b",
    name: "Lower B",
    description: "Hinge and single leg focus.",
    exercises: [
      ["leg-press", 3, 10, 15, 120],
      ["barbell-hip-thrust", 3, 8, 12, 90],
      ["step-up", 2, 8, 12, 60],
      ["seated-leg-curl", 3, 10, 15, 60],
      ["seated-calf-raise", 3, 12, 20, 45],
      ["dead-bug", 2, 8, 12, 45],
    ],
  },

  // Intermediate upper / lower
  {
    key: "iul-upper-strength",
    name: "Upper Strength",
    description: "Heavy barbell pressing and rowing.",
    exercises: [
      ["barbell-bench-press", 4, 4, 6, 180],
      ["barbell-row", 4, 6, 8, 150],
      ["overhead-press", 3, 5, 8, 150],
      ["pull-up", 3, 6, 10, 120],
      ["close-grip-bench-press", 2, 6, 10, 120],
      ["barbell-curl", 2, 8, 10, 60],
    ],
  },
  {
    key: "iul-lower-strength",
    name: "Lower Strength",
    description: "Heavy squat and hinge.",
    exercises: [
      ["back-squat", 4, 4, 6, 210],
      ["romanian-deadlift", 3, 6, 8, 150],
      ["leg-press", 3, 8, 10, 120],
      ["lying-leg-curl", 3, 8, 12, 90],
      ["standing-calf-raise", 4, 8, 12, 60],
      ["hanging-leg-raise", 3, 8, 12, 60],
    ],
  },
  {
    key: "iul-upper-hypertrophy",
    name: "Upper Hypertrophy",
    description: "Moderate loads, more volume.",
    exercises: [
      ["incline-dumbbell-press", 4, 8, 12, 120],
      ["lat-pulldown", 4, 8, 12, 90],
      ["machine-chest-press", 3, 10, 12, 90],
      ["seated-cable-row", 3, 10, 12, 90],
      ["cable-lateral-raise", 3, 12, 20, 45],
      ["incline-dumbbell-curl", 3, 10, 12, 60],
      ["overhead-cable-triceps-extension", 3, 10, 15, 60],
    ],
  },
  {
    key: "iul-lower-hypertrophy",
    name: "Lower Hypertrophy",
    description: "Single leg work and isolation volume.",
    exercises: [
      ["hack-squat", 4, 8, 12, 150],
      ["bulgarian-split-squat", 3, 8, 12, 90],
      ["barbell-hip-thrust", 3, 8, 12, 90],
      ["leg-extension", 3, 12, 15, 60],
      ["seated-leg-curl", 3, 10, 15, 60],
      ["seated-calf-raise", 4, 12, 20, 45],
    ],
  },

  // Push / pull / legs
  {
    key: "ppl-push-a",
    name: "Push A",
    description: "Chest led push day.",
    exercises: [
      ["barbell-bench-press", 4, 5, 8, 180],
      ["seated-dumbbell-shoulder-press", 3, 8, 12, 120],
      ["incline-dumbbell-press", 3, 8, 12, 90],
      ["lateral-raise", 4, 12, 20, 45],
      ["triceps-pushdown", 3, 10, 15, 60],
      ["overhead-cable-triceps-extension", 2, 10, 15, 60],
    ],
  },
  {
    key: "ppl-pull-a",
    name: "Pull A",
    description: "Vertical pull led back day.",
    exercises: [
      ["pull-up", 4, 6, 10, 150],
      ["barbell-row", 3, 6, 10, 120],
      ["seated-cable-row", 3, 10, 12, 90],
      ["face-pull", 3, 12, 20, 45],
      ["barbell-curl", 3, 8, 12, 60],
      ["hammer-curl", 2, 10, 15, 60],
    ],
  },
  {
    key: "ppl-legs-a",
    name: "Legs A",
    description: "Squat led leg day.",
    exercises: [
      ["back-squat", 4, 5, 8, 210],
      ["romanian-deadlift", 3, 8, 10, 150],
      ["leg-press", 3, 10, 12, 120],
      ["lying-leg-curl", 3, 10, 15, 60],
      ["standing-calf-raise", 4, 10, 15, 60],
      ["cable-crunch", 3, 10, 15, 60],
    ],
  },
  {
    key: "ppl-push-b",
    name: "Push B",
    description: "Shoulder led push day.",
    exercises: [
      ["overhead-press", 4, 5, 8, 180],
      ["incline-barbell-bench-press", 3, 6, 10, 150],
      ["machine-chest-press", 3, 10, 12, 90],
      ["cable-lateral-raise", 4, 12, 20, 45],
      ["cable-crossover", 3, 12, 15, 60],
      ["skull-crusher", 3, 8, 12, 60],
    ],
  },
  {
    key: "ppl-pull-b",
    name: "Pull B",
    description: "Row led back day.",
    exercises: [
      ["conventional-deadlift", 3, 3, 5, 240],
      ["lat-pulldown", 3, 8, 12, 90],
      ["chest-supported-row", 3, 8, 12, 90],
      ["straight-arm-pulldown", 2, 12, 15, 60],
      ["reverse-pec-deck", 3, 12, 20, 45],
      ["incline-dumbbell-curl", 3, 10, 12, 60],
    ],
  },
  {
    key: "ppl-legs-b",
    name: "Legs B",
    description: "Hinge and single leg focused leg day.",
    exercises: [
      ["front-squat", 3, 6, 8, 180],
      ["barbell-hip-thrust", 3, 8, 12, 120],
      ["bulgarian-split-squat", 3, 8, 12, 90],
      ["leg-extension", 3, 12, 15, 60],
      ["seated-leg-curl", 3, 10, 15, 60],
      ["seated-calf-raise", 4, 12, 20, 45],
    ],
  },
  {
    key: "ppl-upper",
    name: "Upper",
    description: "Balanced upper day to round out the week.",
    exercises: [
      ["incline-dumbbell-press", 3, 8, 12, 120],
      ["one-arm-dumbbell-row", 3, 8, 12, 90],
      ["machine-shoulder-press", 3, 10, 12, 90],
      ["lat-pulldown", 3, 10, 12, 90],
      ["lateral-raise", 3, 12, 20, 45],
      ["cable-curl", 2, 10, 15, 60],
      ["triceps-pushdown", 2, 10, 15, 60],
    ],
  },
  {
    key: "ppl-lower",
    name: "Lower",
    description: "Machine and unilateral leg day.",
    exercises: [
      ["hack-squat", 3, 8, 12, 150],
      ["dumbbell-romanian-deadlift", 3, 8, 12, 120],
      ["walking-lunge", 2, 10, 16, 90],
      ["leg-extension", 2, 12, 15, 60],
      ["lying-leg-curl", 2, 12, 15, 60],
      ["standing-calf-raise", 3, 10, 15, 60],
    ],
  },

  // Arnold split
  {
    key: "arnold-chest-back",
    name: "Chest and Back",
    description: "Antagonist pairing of chest and back.",
    exercises: [
      ["barbell-bench-press", 4, 6, 10, 150],
      ["pull-up", 4, 6, 10, 120],
      ["incline-dumbbell-press", 3, 8, 12, 90],
      ["barbell-row", 3, 8, 10, 90],
      ["dumbbell-fly", 3, 10, 15, 60],
      ["straight-arm-pulldown", 3, 12, 15, 60],
      ["hanging-leg-raise", 3, 10, 15, 60],
    ],
  },
  {
    key: "arnold-shoulders-arms",
    name: "Shoulders and Arms",
    description: "Delts, biceps and triceps.",
    exercises: [
      ["overhead-press", 4, 6, 10, 150],
      ["arnold-press", 3, 8, 12, 90],
      ["lateral-raise", 4, 12, 20, 45],
      ["rear-delt-fly", 3, 12, 20, 45],
      ["barbell-curl", 3, 8, 12, 60],
      ["skull-crusher", 3, 8, 12, 60],
      ["incline-dumbbell-curl", 3, 10, 12, 60],
      ["triceps-pushdown", 3, 10, 15, 60],
    ],
  },
  {
    key: "arnold-legs",
    name: "Legs",
    description: "Quads, hamstrings, glutes and calves.",
    exercises: [
      ["back-squat", 4, 6, 10, 180],
      ["romanian-deadlift", 3, 8, 10, 150],
      ["leg-press", 3, 10, 15, 120],
      ["leg-extension", 3, 12, 15, 60],
      ["lying-leg-curl", 3, 10, 15, 60],
      ["standing-calf-raise", 4, 10, 15, 60],
      ["cable-crunch", 3, 10, 15, 60],
    ],
  },

  // Advanced body-part split
  {
    key: "adv-chest",
    name: "Chest",
    description: "High volume chest with a little triceps.",
    exercises: [
      ["incline-barbell-bench-press", 4, 6, 10, 150],
      ["dumbbell-bench-press", 3, 8, 12, 120],
      ["machine-chest-press", 3, 10, 12, 90],
      ["cable-crossover", 3, 12, 15, 60],
      ["pec-deck", 2, 12, 15, 60],
      ["parallel-bar-dip", 2, 8, 12, 90],
    ],
  },
  {
    key: "adv-back",
    name: "Back",
    description: "Width and thickness.",
    exercises: [
      ["conventional-deadlift", 3, 3, 5, 240],
      ["pull-up", 4, 6, 10, 120],
      ["barbell-row", 3, 8, 10, 120],
      ["lat-pulldown", 3, 10, 12, 90],
      ["chest-supported-row", 3, 10, 12, 90],
      ["barbell-shrug", 3, 10, 15, 60],
    ],
  },
  {
    key: "adv-legs",
    name: "Legs",
    description: "Squat, hinge and full isolation coverage.",
    exercises: [
      ["back-squat", 4, 5, 8, 210],
      ["hack-squat", 3, 8, 12, 150],
      ["romanian-deadlift", 3, 8, 10, 150],
      ["leg-extension", 3, 12, 15, 60],
      ["seated-leg-curl", 3, 10, 15, 60],
      ["adductor-machine", 2, 12, 20, 45],
      ["standing-calf-raise", 4, 10, 15, 60],
    ],
  },
  {
    key: "adv-shoulders",
    name: "Shoulders",
    description: "All three heads of the delts plus traps.",
    exercises: [
      ["seated-dumbbell-shoulder-press", 4, 8, 12, 120],
      ["machine-shoulder-press", 3, 10, 12, 90],
      ["lateral-raise", 4, 12, 20, 45],
      ["cable-lateral-raise", 3, 12, 20, 45],
      ["reverse-pec-deck", 3, 12, 20, 45],
      ["face-pull", 3, 15, 20, 45],
    ],
  },
  {
    key: "adv-arms",
    name: "Arms",
    description: "Biceps, triceps and forearms.",
    exercises: [
      ["close-grip-bench-press", 3, 6, 10, 120],
      ["barbell-curl", 3, 8, 12, 60],
      ["skull-crusher", 3, 8, 12, 60],
      ["ez-bar-preacher-curl", 3, 10, 12, 60],
      ["overhead-cable-triceps-extension", 3, 10, 15, 60],
      ["hammer-curl", 3, 10, 15, 60],
      ["dumbbell-wrist-curl", 2, 15, 20, 45],
    ],
  },

  // Advanced upper / lower power and hypertrophy
  {
    key: "aphu-upper-power",
    name: "Upper Power",
    description: "Low rep compound pressing and pulling.",
    exercises: [
      ["barbell-bench-press", 4, 3, 5, 210],
      ["barbell-row", 4, 4, 6, 180],
      ["overhead-press", 3, 4, 6, 180],
      ["pull-up", 3, 5, 8, 150],
      ["close-grip-bench-press", 2, 6, 8, 120],
    ],
  },
  {
    key: "aphu-lower-power",
    name: "Lower Power",
    description: "Low rep squat and deadlift.",
    exercises: [
      ["back-squat", 4, 3, 5, 240],
      ["conventional-deadlift", 3, 3, 5, 240],
      ["leg-press", 3, 8, 10, 150],
      ["lying-leg-curl", 3, 8, 10, 90],
      ["standing-calf-raise", 3, 8, 12, 60],
    ],
  },
  {
    key: "aphu-back-shoulders",
    name: "Back and Shoulders Hypertrophy",
    description: "High volume pulling and delts.",
    exercises: [
      ["lat-pulldown", 4, 8, 12, 90],
      ["chest-supported-row", 4, 8, 12, 90],
      ["one-arm-dumbbell-row", 3, 10, 12, 60],
      ["seated-dumbbell-shoulder-press", 3, 8, 12, 90],
      ["lateral-raise", 4, 12, 20, 45],
      ["reverse-pec-deck", 3, 15, 20, 45],
    ],
  },
  {
    key: "aphu-lower-hypertrophy",
    name: "Lower Hypertrophy",
    description: "Moderate to high rep leg volume.",
    exercises: [
      ["front-squat", 3, 8, 10, 150],
      ["bulgarian-split-squat", 3, 10, 12, 90],
      ["barbell-hip-thrust", 3, 10, 12, 90],
      ["leg-extension", 3, 12, 15, 60],
      ["seated-leg-curl", 3, 12, 15, 60],
      ["seated-calf-raise", 4, 15, 20, 45],
    ],
  },
  {
    key: "aphu-chest-arms",
    name: "Chest and Arms Hypertrophy",
    description: "Chest pump plus direct arm work.",
    exercises: [
      ["incline-dumbbell-press", 4, 8, 12, 90],
      ["machine-chest-press", 3, 10, 12, 90],
      ["cable-crossover", 3, 12, 15, 60],
      ["incline-dumbbell-curl", 3, 10, 12, 60],
      ["triceps-pushdown", 3, 10, 15, 60],
      ["cable-curl", 3, 12, 15, 60],
      ["overhead-cable-triceps-extension", 3, 12, 15, 60],
    ],
  },
];

export const TEMPLATE_PLANS: TemplatePlan[] = [
  {
    slug: "beginner-full-body-3",
    name: "Beginner Full Body",
    summary: "3 days. Every major muscle group, every session.",
    description:
      "Three full body sessions on non-consecutive days. Each session covers a squat or hinge, a press, a pull and a little isolation work. Add weight or reps when you hit the top of every rep range.",
    level: "beginner",
    goal: "general_fitness",
    daysPerWeek: 3,
    schedule: { 1: "fb-a", 3: "fb-b", 5: "fb-c" },
  },
  {
    slug: "beginner-upper-lower-4",
    name: "Beginner Upper / Lower",
    summary: "4 days. Each muscle trained twice a week with simple, stable lifts.",
    description:
      "Two upper and two lower sessions per week using mostly dumbbells, cables and machines. A good next step after a full body plan, or a starting point if you can already train four days.",
    level: "beginner",
    goal: "build_muscle",
    daysPerWeek: 4,
    schedule: { 1: "bul-upper-a", 2: "bul-lower-a", 4: "bul-upper-b", 5: "bul-lower-b" },
  },
  {
    slug: "intermediate-upper-lower-4",
    name: "Intermediate Upper / Lower",
    summary: "4 days. One heavy and one volume session for each half of the body.",
    description:
      "Strength days built around the barbell bench press, row, squat and Romanian deadlift, paired with hypertrophy days that add volume with dumbbells and machines.",
    level: "intermediate",
    goal: "get_stronger",
    daysPerWeek: 4,
    schedule: {
      1: "iul-upper-strength",
      2: "iul-lower-strength",
      4: "iul-upper-hypertrophy",
      5: "iul-lower-hypertrophy",
    },
  },
  {
    slug: "intermediate-ppl-5",
    name: "Intermediate PPL + Upper / Lower",
    summary: "5 days. Push, pull and legs, then an upper and a lower day.",
    description:
      "A push, pull, legs block early in the week followed by an upper and a lower session, so every muscle group is trained twice without a sixth day in the gym.",
    level: "intermediate",
    goal: "build_muscle",
    daysPerWeek: 5,
    schedule: { 1: "ppl-push-a", 2: "ppl-pull-a", 3: "ppl-legs-a", 5: "ppl-upper", 6: "ppl-lower" },
  },
  {
    slug: "intermediate-ppl-6",
    name: "Intermediate Push / Pull / Legs",
    summary: "6 days. The full rotation twice, with A and B variations.",
    description:
      "Push, pull and legs run twice per week. The A days lead with the bench press, pull-up and squat. The B days lead with the overhead press, deadlift and front squat.",
    level: "intermediate",
    goal: "build_muscle",
    daysPerWeek: 6,
    schedule: {
      1: "ppl-push-a",
      2: "ppl-pull-a",
      3: "ppl-legs-a",
      4: "ppl-push-b",
      5: "ppl-pull-b",
      6: "ppl-legs-b",
    },
  },
  {
    slug: "arnold-split-6",
    name: "Arnold Split",
    summary: "6 days. Chest and back, shoulders and arms, legs. Twice.",
    description:
      "The classic antagonist split. Chest is paired with back, shoulders with arms, and legs get their own day. High volume, best suited to people who recover well and can train six days.",
    level: "advanced",
    goal: "build_muscle",
    daysPerWeek: 6,
    schedule: {
      1: "arnold-chest-back",
      2: "arnold-shoulders-arms",
      3: "arnold-legs",
      4: "arnold-chest-back",
      5: "arnold-shoulders-arms",
      6: "arnold-legs",
    },
  },
  {
    slug: "advanced-body-part-split-5",
    name: "Advanced Body-Part Split",
    summary: "5 days. One muscle group per session at high volume.",
    description:
      "Chest, back, legs, shoulders and arms each get a dedicated session. Swap exercises, adjust sets or move days to suit your weak points. Every routine is fully editable once adopted.",
    level: "advanced",
    goal: "build_muscle",
    daysPerWeek: 5,
    schedule: { 1: "adv-chest", 2: "adv-back", 3: "adv-legs", 4: "adv-shoulders", 5: "adv-arms" },
  },
  {
    slug: "advanced-power-hypertrophy-5",
    name: "Advanced Power and Hypertrophy",
    summary: "5 days. Two heavy days, three volume days.",
    description:
      "Low rep upper and lower power sessions early in the week, then three hypertrophy sessions. Built for lifters who want to push strength and size together.",
    level: "advanced",
    goal: "get_stronger",
    daysPerWeek: 5,
    schedule: {
      1: "aphu-upper-power",
      2: "aphu-lower-power",
      4: "aphu-back-shoulders",
      5: "aphu-lower-hypertrophy",
      6: "aphu-chest-arms",
    },
  },
];
