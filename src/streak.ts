export type StreakLevel = "none" | "building" | "strong" | "elite";

/** Bucket a streak length into a level. Throws loudly on invalid input. */
export function classifyStreak(days: number): StreakLevel {
  if (!Number.isInteger(days) || days < 0) {
    throw new Error(`classifyStreak: days must be a non-negative integer, got ${days}`);
  }
  if (days === 0) return "none";
  if (days < 7) return "building";
  if (days < 30) return "strong";
  return "elite";
}

/**
 * Count consecutive completed days ending at `today` (inclusive).
 * Dates are ISO `YYYY-MM-DD`. A gap breaks the streak.
 */
export function countConsecutive(completed: string[], today: string): number {
  const set = new Set(completed);
  const cursor = new Date(`${today}T00:00:00Z`);
  if (Number.isNaN(cursor.getTime())) {
    throw new Error(`countConsecutive: invalid today date ${today}`);
  }
  let count = 0;
  while (set.has(cursor.toISOString().slice(0, 10))) {
    count++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return count;
}
