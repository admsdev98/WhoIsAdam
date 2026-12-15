const MONTHS = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];
const YEAR = MONTHS.length;

/** Share of each job's scroll where the calendar rests before and after turning. */
const REST_BEFORE = 0.15;
const REST_AFTER = 0.25;

export interface Span {
  start: number;
  end: number;
}

/** 'YYYY-MM' as a running count of months. */
export function toMonth(date: string): number {
  const [year, month] = date.split('-').map(Number);
  return year * YEAR + month - 1;
}

export function formatMonth(month: number) {
  const name = MONTHS[month % YEAR];
  return {
    name,
    short: name.slice(0, 3).toUpperCase(),
    year: String(Math.floor(month / YEAR)),
  };
}

/** Jobs go from first to last, and the calendar turns forward through each of them. */
export function calendarAt(progress: number, spans: Span[]): { job: number; month: number } {
  const position = progress * spans.length;
  const job = Math.min(Math.floor(position), spans.length - 1);
  const { start, end } = spans[job];
  const turned = (position - job - REST_BEFORE) / (1 - REST_BEFORE - REST_AFTER);
  const share = Math.min(Math.max(turned, 0), 1);
  return { job, month: Math.round(start + (end - start) * share) };
}
