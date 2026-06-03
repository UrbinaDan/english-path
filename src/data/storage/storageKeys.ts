import type { SrsRecord } from "../../logic/review/types";

export const getStorageKey = (baseKey: string): string => {
  return `${baseKey}.guest`;
};

export function validateAndSanitizeSrs(raw: string): string | null {
  try {
    const parsed = JSON.parse(raw) as { records?: Record<string, unknown> } | null;
    if (!parsed || typeof parsed !== "object") return null;
    if (!parsed.records || typeof parsed.records !== "object") return null;

    const cleanRecords: Record<string, Record<string, unknown>> = {};
    for (const [key, value] of Object.entries(parsed.records)) {
      const val = value as Partial<SrsRecord>;
      if (!val || typeof val !== "object") continue;
      if (typeof val.itemId !== "string" || val.itemId.length > 100) continue;
      if (!["meaning", "wordRecall", "pronunciation", "verbForms"].includes(val.skill as string)) continue;
      if (typeof val.stage !== "number" || isNaN(val.stage) || val.stage < 0 || val.stage > 10) continue;
      if (typeof val.dueAt !== "number" || isNaN(val.dueAt) || val.dueAt < 0) continue;

      cleanRecords[key] = {
        itemId: val.itemId,
        skill: val.skill,
        stage: val.stage,
        dueAt: val.dueAt,
        learningSource: typeof val.learningSource === "string" ? val.learningSource : undefined,
        correctStreak: typeof val.correctStreak === "number" ? val.correctStreak : undefined,
        lastReviewedAt: typeof val.lastReviewedAt === "number" ? val.lastReviewedAt : undefined,
        lastRating: typeof val.lastRating === "string" ? val.lastRating : undefined,
      };
    }
    return JSON.stringify({ records: cleanRecords });
  } catch {
    return null;
  }
}

export function validateAndSanitizeProgress(raw: string): string | null {
  try {
    const parsed = JSON.parse(raw) as { missedItems?: string[] } | null;
    if (!parsed || typeof parsed !== "object") return null;
    
    let missedItems: string[] = [];
    if (Array.isArray(parsed.missedItems)) {
      missedItems = parsed.missedItems.filter(item => typeof item === "string");
    }

    return JSON.stringify({ missedItems });
  } catch {
    return null;
  }
}
