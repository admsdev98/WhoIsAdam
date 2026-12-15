import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calendarAt, formatMonth, toMonth } from '../src/scripts/calendar.ts';

const NOW = toMonth('2026-12');
const spans = [
  { start: toMonth('2021-09'), end: toMonth('2025-03') },
  { start: toMonth('2025-03'), end: toMonth('2026-03') },
  { start: toMonth('2026-08'), end: NOW },
];

test('the calendar starts with the first job and ends today', () => {
  assert.deepEqual(calendarAt(0, spans), { job: 0, month: toMonth('2021-09') });
  assert.deepEqual(calendarAt(1, spans), { job: 2, month: NOW });
});

test('the month never leaves the job on screen and never goes back', () => {
  let previous = spans[0].start;
  for (let step = 0; step <= 300; step += 1) {
    const { job, month } = calendarAt(step / 300, spans);
    assert.ok(month >= spans[job].start && month <= spans[job].end);
    assert.ok(month >= previous);
    previous = month;
  }
});

test('months are written for people and for the calendar', () => {
  assert.deepEqual(formatMonth(toMonth('2026-08')), { name: 'Agosto', short: 'AGO', year: '2026' });
  assert.deepEqual(formatMonth(toMonth('2025-12')), { name: 'Diciembre', short: 'DIC', year: '2025' });
});
