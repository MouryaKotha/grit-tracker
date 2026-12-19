/**
 * Canonical training vocabulary shared by the database (check constraints),
 * validation schemas, filters and UI labels.
 *
 * This file must stay import-free: it is also loaded by plain Node scripts
 * (scripts/generate-library-sql.ts) through type stripping.
 */

export const MUSCLE_GROUPS = [
  "chest",
  "lats",
  "upper_back",
  "traps",
  "lower_back",
  "front_delts",
  "side_delts",
  "rear_delts",
  "biceps",
  "triceps",
  "forearms",
  "abs",
  "obliques",
  "quads",
  "hamstrings",
  "glutes",
  "adductors",
  "calves",
] as const;
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];

export const MUSCLE_LABELS: Record<MuscleGroup, string> = {
  chest: "Chest",
  lats: "Lats",
  upper_back: "Upper back",
  traps: "Traps",
  lower_back: "Lower back",
  front_delts: "Front delts",
  side_delts: "Side delts",
  rear_delts: "Rear delts",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Forearms",
  abs: "Abs",
  obliques: "Obliques",
  quads: "Quads",
  hamstrings: "Hamstrings",
  glutes: "Glutes",
  adductors: "Adductors",
  calves: "Calves",
};

/** Coarse regions used for filter grouping and onboarding targets. */
export const MUSCLE_REGIONS = {
  chest: ["chest"],
  back: ["lats", "upper_back", "traps", "lower_back"],
  shoulders: ["front_delts", "side_delts", "rear_delts"],
  arms: ["biceps", "triceps", "forearms"],
  core: ["abs", "obliques"],
  legs: ["quads", "hamstrings", "glutes", "adductors", "calves"],
} as const satisfies Record<string, readonly MuscleGroup[]>;
export type MuscleRegion = keyof typeof MUSCLE_REGIONS;
export const MUSCLE_REGION_KEYS = Object.keys(MUSCLE_REGIONS) as MuscleRegion[];
export const MUSCLE_REGION_LABELS: Record<MuscleRegion, string> = {
  chest: "Chest",
  back: "Back",
  shoulders: "Shoulders",
  arms: "Arms",
  core: "Core",
  legs: "Legs",
};

export const EQUIPMENT = [
  "bodyweight",
  "dumbbell",
  "barbell",
  "cable",
  "machine",
  "kettlebell",
  "band",
] as const;
export type Equipment = (typeof EQUIPMENT)[number];
export const EQUIPMENT_LABELS: Record<Equipment, string> = {
  bodyweight: "Bodyweight",
  dumbbell: "Dumbbell",
  barbell: "Barbell",
  cable: "Cable",
  machine: "Machine",
  kettlebell: "Kettlebell",
  band: "Band",
};

/** What a person can have access to. Superset of exercise equipment. */
export const AVAILABLE_EQUIPMENT = [
  "full_gym",
  "dumbbell",
  "barbell",
  "cable",
  "machine",
  "kettlebell",
  "band",
  "bench",
  "pullup_bar",
] as const;
export type AvailableEquipment = (typeof AVAILABLE_EQUIPMENT)[number];
export const AVAILABLE_EQUIPMENT_LABELS: Record<AvailableEquipment, string> = {
  full_gym: "Full commercial gym",
  dumbbell: "Dumbbells",
  barbell: "Barbell and plates",
  cable: "Cable station",
  machine: "Weight machines",
  kettlebell: "Kettlebells",
  band: "Resistance bands",
  bench: "Adjustable bench",
  pullup_bar: "Pull-up bar",
};

export const DIFFICULTIES = ["beginner", "intermediate", "advanced"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];
export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export const MECHANICS = ["compound", "isolation"] as const;
export type Mechanic = (typeof MECHANICS)[number];
export const MECHANIC_LABELS: Record<Mechanic, string> = {
  compound: "Compound",
  isolation: "Isolation",
};

export const FITNESS_GOALS = [
  "build_muscle",
  "get_stronger",
  "lose_fat",
  "general_fitness",
  "athletic_performance",
  "endurance",
] as const;
export type FitnessGoal = (typeof FITNESS_GOALS)[number];
export const FITNESS_GOAL_LABELS: Record<FitnessGoal, string> = {
  build_muscle: "Build muscle",
  get_stronger: "Get stronger",
  lose_fat: "Lose fat",
  general_fitness: "General fitness",
  athletic_performance: "Athletic performance",
  endurance: "Muscular endurance",
};

export const EXPERIENCE_LEVELS = ["beginner", "intermediate", "advanced"] as const;
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];
export const EXPERIENCE_LABELS: Record<ExperienceLevel, string> = {
  beginner: "Under 1 year of consistent lifting",
  intermediate: "1 to 3 years",
  advanced: "More than 3 years",
};

export const TRAINING_STYLES = [
  "strength",
  "hypertrophy",
  "powerbuilding",
  "functional",
  "calisthenics",
  "mixed",
] as const;
export type TrainingStyle = (typeof TRAINING_STYLES)[number];
export const TRAINING_STYLE_LABELS: Record<TrainingStyle, string> = {
  strength: "Strength",
  hypertrophy: "Hypertrophy",
  powerbuilding: "Powerbuilding",
  functional: "Functional",
  calisthenics: "Calisthenics",
  mixed: "A bit of everything",
};

export const ACTIVITY_LEVELS = [
  "sedentary",
  "lightly_active",
  "moderately_active",
  "very_active",
  "extremely_active",
] as const;
export type ActivityLevel = (typeof ACTIVITY_LEVELS)[number];
export const ACTIVITY_LEVEL_LABELS: Record<ActivityLevel, string> = {
  sedentary: "Mostly sitting",
  lightly_active: "On my feet some of the day",
  moderately_active: "Active job or daily walks",
  very_active: "Physical job or daily sport",
  extremely_active: "Hard physical work plus training",
};

export const SESSION_DURATIONS = [30, 45, 60, 75, 90, 120] as const;

export const UNIT_SYSTEMS = ["metric", "imperial"] as const;
export type UnitSystem = (typeof UNIT_SYSTEMS)[number];

/** ISO weekday numbers, Monday = 1 ... Sunday = 7. */
export const WEEKDAYS = [1, 2, 3, 4, 5, 6, 7] as const;
export type Weekday = (typeof WEEKDAYS)[number];
export const WEEKDAY_LABELS: Record<Weekday, string> = {
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
  7: "Sunday",
};
export const WEEKDAY_SHORT: Record<Weekday, string> = {
  1: "Mon",
  2: "Tue",
  3: "Wed",
  4: "Thu",
  5: "Fri",
  6: "Sat",
  7: "Sun",
};

export const PLAN_LEVELS = DIFFICULTIES;
