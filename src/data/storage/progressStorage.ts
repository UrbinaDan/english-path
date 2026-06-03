import { getStorageKey, validateAndSanitizeProgress } from "./storageKeys";

export interface ProgressData {
  missedItems: string[]; // itemIds that need Practice Again
}

const PROGRESS_BASE_KEY = "enpath.progress.v1";

export function loadProgressData(): ProgressData {
  try {
    const key = getStorageKey(PROGRESS_BASE_KEY);
    const raw = localStorage.getItem(key);
    if (!raw) return { missedItems: [] };
    const sanitized = validateAndSanitizeProgress(raw);
    if (!sanitized) return { missedItems: [] };
    return JSON.parse(sanitized) as ProgressData;
  } catch {
    return { missedItems: [] };
  }
}

export function saveProgressData(data: ProgressData) {
  try {
    const key = getStorageKey(PROGRESS_BASE_KEY);
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Fail silent
  }
}

export function addMissedItem(itemId: string) {
  const data = loadProgressData();
  if (!data.missedItems.includes(itemId)) {
    data.missedItems.push(itemId);
    saveProgressData(data);
  }
}

export function removeMissedItem(itemId: string) {
  const data = loadProgressData();
  data.missedItems = data.missedItems.filter(id => id !== itemId);
  saveProgressData(data);
}
