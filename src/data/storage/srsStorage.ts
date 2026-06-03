import type { SrsRecord } from "../../logic/review/types";
import { getStorageKey, validateAndSanitizeSrs } from "./storageKeys";

export interface SrsData {
  records: Record<string, SrsRecord>; // key is `${itemId}_${skill}`
}

const SRS_BASE_KEY = "enpath.srs.v1";

export function loadSrsData(): SrsData {
  try {
    const key = getStorageKey(SRS_BASE_KEY);
    const raw = localStorage.getItem(key);
    if (!raw) return { records: {} };
    const sanitized = validateAndSanitizeSrs(raw);
    if (!sanitized) return { records: {} };
    return JSON.parse(sanitized) as SrsData;
  } catch {
    return { records: {} };
  }
}

export function saveSrsData(data: SrsData) {
  try {
    const key = getStorageKey(SRS_BASE_KEY);
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Fail silent
  }
}

export function getSrsRecordsToReview(now: number): SrsRecord[] {
  const data = loadSrsData();
  return Object.values(data.records).filter((r) => r.stage > 0 && r.dueAt <= now);
}

export function updateSrsRecord(record: SrsRecord) {
  const data = loadSrsData();
  const key = `${record.itemId}_${record.skill}`;
  data.records[key] = record;
  saveSrsData(data);
}

export function getSrsRecord(itemId: string, skill: SrsRecord["skill"]): SrsRecord | undefined {
  const data = loadSrsData();
  const key = `${itemId}_${skill}`;
  return data.records[key];
}
