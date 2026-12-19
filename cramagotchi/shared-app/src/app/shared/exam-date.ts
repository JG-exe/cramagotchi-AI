/** Strict `YYYY-MM-DD` + real-calendar-day check (no 2026-02-30 leaks). */
export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  if (month < 1 || month > 12 || day < 1) return false;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return day <= daysInMonth;
}

/** Optional time of day, strict 24h `HH:mm` (00:00–23:59). */
export function isValidIsoTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

/**
 * Light time mask as you type: digits only, max 5 chars, colon inserted
 * after the second digit (`143` → `14:3`). Partial strings stay editable.
 */
export function maskIsoTime(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}

/** Chip display: `HH:mm` verbatim; anything unparsable renders blank. */
export function formatExamTimeDisplay(timeIso: string | null | undefined): string {
  return timeIso && isValidIsoTime(timeIso) ? timeIso : '';
}

const MONTH_ABBREVIATIONS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

/**
 * Display form for chip pills: strict `YYYY-MM-DD` → `DD Mon YYYY`
 * (e.g. `2026-11-30` → `30 Nov 2026`). Off-calendar or unparsable
 * values fall back to the raw string so nothing ever renders blank.
 */
export function formatExamDateDisplay(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const [year, month, day] = iso.split('-').map(Number);
  if (month < 1 || month > 12 || day < 1 || day > 31) return iso;
  return `${String(day).padStart(2, '0')} ${MONTH_ABBREVIATIONS[month - 1]} ${year}`;
}
