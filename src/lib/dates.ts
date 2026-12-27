// Due dates are calendar days without a time, so everything here uses UTC.

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export function startOfTodayUtc(now = new Date()): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_IN_MS);
}

export function isOverdue(task: { dueDate: Date | null; status: string }, now = new Date()): boolean {
  return task.status !== "DONE" && task.dueDate !== null && task.dueDate < startOfTodayUtc(now);
}

/** 2026-03-09, the format a date input needs. */
export function toDateInputValue(date: Date | null): string {
  return date ? date.toISOString().slice(0, 10) : "";
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
