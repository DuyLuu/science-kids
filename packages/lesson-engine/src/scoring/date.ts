// Calendar arithmetic of `LocalDate.swift`; dates are "YYYY-MM-DD" strings.

const DAY_MS = 86_400_000;

/** Days since 1970-01-01. */
export function dayNumber(date: string): number {
  return Math.round(Date.parse(`${date}T00:00:00Z`) / DAY_MS);
}

export function fromDayNumber(day: number): string {
  return new Date(day * DAY_MS).toISOString().slice(0, 10);
}

/** ISO weekday: Monday 1 … Sunday 7. */
export function isoWeekday(day: number): number {
  return ((((day % 7) + 7 + 3) % 7) + 7) % 7 + 1;
}

/** `local_date`: the calendar date of an instant in an IANA time zone. */
export function localDate(completedAt: string | number, timeZone: string): string | { error: "unknown_timezone" } {
  let format: Intl.DateTimeFormat;
  try {
    format = new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  } catch {
    return { error: "unknown_timezone" };
  }
  const parts = format.formatToParts(new Date(completedAt));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year").padStart(4, "0")}-${get("month")}-${get("day")}`;
}
