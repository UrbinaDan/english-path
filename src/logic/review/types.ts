export type ReviewRating = "again" | "good" | "easy";

export type SrsSkill = "meaning" | "wordRecall" | "pronunciation" | "verbForms";

export type SrsRecord = {
  itemId: string;
  skill: SrsSkill;

  stage: number; // 0 = learning, 1+ = review
  dueAt: number;

  lastRating?: ReviewRating;
  lastReviewedAt?: number;
  correctStreak?: number;

  learningSource?: "guided" | "review" | "checkpoint" | "quiz";
  introducedAt?: number;
};
