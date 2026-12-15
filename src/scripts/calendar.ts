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

/** Month shown on the way between two dates. It slows down as it arrives. */
export function monthBetween(from: number, to: number, share: number): number {
  return Math.round(from + (to - from) * (1 - (1 - share) ** 3));
}
