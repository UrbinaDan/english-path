export type ItemMastery = {
  itemId: string;
  meaningMastery: number; // 0-10
  wordRecallMastery: number; // 0-10
  pronunciationMastery: number; // 0-10
  verbFormsMastery?: number; // 0-10 (only for verbs)
};

export type MasteryLabel =
  | "New"
  | "Learning"
  | "Familiar"
  | "Stable"
  | "Fading"
  | "Mastered";

export const MASTERY_THRESHOLDS = {
  STABLE: 5,
  MASTERED: 8,
} as const;

export type AnswerMode = "self_eval" | "multiple_choice" | "typed";

export const MASTERY_SCORE_DELTAS: Record<AnswerMode, { correct: number; incorrect: number }> = {
  self_eval: { correct: 1, incorrect: -1 },
  multiple_choice: { correct: 1, incorrect: -1 },
  typed: { correct: 3, incorrect: -2 },
};

export const SELF_EVAL_NATURAL_BONUS = 2;
