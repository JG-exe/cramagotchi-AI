/** Month maths shared by the Calendar page and the fallback date picker.
 *  Months are 0-based throughout, matching `new Date(month)` semantics. */

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

/** Weekday header row, Monday-first. */
export const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

/** One day in a month grid; `iso` is null for filler days of adjacent months. */
export interface MonthDay {
  day: number;
  iso: string | null;
}

/** Strict `YYYY-MM-DD`. */
export function isoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** The device's current day as `YYYY-MM-DD`. */
export function todayIso(): string {
  const now = new Date();
  return isoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

/** e.g. `December 2026`. */
export function monthLabel(year: number, month: number): string {
  return `${MONTH_NAMES[month]} ${year}`;
}

/** Monday-first days of a month, padded to full weeks. */
export function monthGrid(year: number, month: number): MonthDay[] {
  const days: MonthDay[] = [];
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const prevMonthDays = new Date(year, month, 0).getDate();
  for (let i = 0; i < offset; i++) {
    days.push({ day: prevMonthDays - offset + 1 + i, iso: null });
  }
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let day = 1; day <= daysInMonth; day++) {
    days.push({ day, iso: isoDate(year, month, day) });
  }
  const trailing = (7 - (days.length % 7)) % 7;
  for (let day = 1; day <= trailing; day++) {
    days.push({ day, iso: null });
  }
  return days;
}

/** The month `delta` months away, rolling over year boundaries. */
export function addMonths(year: number, month: number, delta: number): { year: number; month: number } {
  const total = year * 12 + month + delta;
  return { year: Math.floor(total / 12), month: ((total % 12) + 12) % 12 };
}
