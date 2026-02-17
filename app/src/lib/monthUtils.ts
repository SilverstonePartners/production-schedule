import type { MonthKey } from '@/types';

/** Parse "YYYY-MM" to { year, month } */
export function parseMonth(key: MonthKey): { year: number; month: number } {
  const [y, m] = key.split('-').map(Number);
  return { year: y, month: m };
}

/** Create MonthKey from year and month */
export function toMonthKey(year: number, month: number): MonthKey {
  return `${year.toString().padStart(4, '0')}-${month.toString().padStart(2, '0')}`;
}

/** Generate inclusive range of month keys */
export function monthRange(start: MonthKey, end: MonthKey): MonthKey[] {
  const result: MonthKey[] = [];
  const s = parseMonth(start);
  const e = parseMonth(end);
  let y = s.year, m = s.month;
  while (y < e.year || (y === e.year && m <= e.month)) {
    result.push(toMonthKey(y, m));
    m++;
    if (m > 12) { m = 1; y++; }
  }
  return result;
}

/** Add N months to a MonthKey */
export function addMonths(key: MonthKey, n: number): MonthKey {
  const { year, month } = parseMonth(key);
  const total = (year * 12 + month - 1) + n;
  const newYear = Math.floor(total / 12);
  const newMonth = (total % 12) + 1;
  return toMonthKey(newYear, newMonth);
}

/** Count months between two keys (inclusive) */
export function monthsBetween(start: MonthKey, end: MonthKey): number {
  const s = parseMonth(start);
  const e = parseMonth(end);
  return (e.year - s.year) * 12 + (e.month - s.month) + 1;
}

/** Compare two month keys: -1, 0, or 1 */
export function compareMonths(a: MonthKey, b: MonthKey): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Format "2026-01" as "Jan 2026" */
export function formatMonthShort(key: MonthKey): string {
  const { year, month } = parseMonth(key);
  const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${names[month - 1]} ${year}`;
}

/** Format "2026-01" as "Jan '26" */
export function formatMonthCompact(key: MonthKey): string {
  const { year, month } = parseMonth(key);
  const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${names[month - 1]} '${(year % 100).toString().padStart(2, '0')}`;
}
