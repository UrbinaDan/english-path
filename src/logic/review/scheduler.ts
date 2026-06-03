import type { ReviewRating } from "./types";

const INTERVALS = {
  again: 0,           // Review immediately/within same session
  good_stage_0: 4,    // 4 hours
  good_stage_1: 24,   // 1 day
  good_stage_2: 72,   // 3 days
  good_stage_3: 168,  // 1 week
  good_stage_4: 336,  // 2 weeks
  good_stage_5: 720,  // 1 month
  easy_multiplier: 1.5, // E.g., if good is 24h, easy is 36h
};

export function calculateNextReview(
  currentStage: number,
  rating: ReviewRating,
  now: number = Date.now()
): { nextStage: number; nextDueAt: number } {
  
  if (rating === "again") {
    // Reset to learning stage but maybe keep a slight penalty stage 0
    return {
      nextStage: 0,
      nextDueAt: now, // Due immediately
    };
  }

  const isEasy = rating === "easy";
  let nextStage = currentStage + (isEasy ? 2 : 1);
  
  let hoursToAdd = 0;
  switch (nextStage) {
    case 1: hoursToAdd = INTERVALS.good_stage_0; break;
    case 2: hoursToAdd = INTERVALS.good_stage_1; break;
    case 3: hoursToAdd = INTERVALS.good_stage_2; break;
    case 4: hoursToAdd = INTERVALS.good_stage_3; break;
    case 5: hoursToAdd = INTERVALS.good_stage_4; break;
    default: 
      hoursToAdd = INTERVALS.good_stage_5; 
      if (nextStage > 6) {
        hoursToAdd += (nextStage - 5) * 720; // add another month for each stage
      }
      break;
  }

  if (isEasy) {
    hoursToAdd = Math.floor(hoursToAdd * INTERVALS.easy_multiplier);
  }

  const msToAdd = hoursToAdd * 60 * 60 * 1000;
  
  return {
    nextStage,
    nextDueAt: now + msToAdd,
  };
}
