import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatMonth, monthBetween, toMonth } from '../src/scripts/calendar.ts';
import { stepAt } from '../src/scripts/scroll.ts';

test('the scroll goes through every step, in order, and stays on the last one', () => {
  assert.deepEqual([0, 0.34, 0.67, 1].map((progress) => stepAt(progress, 3)), [0, 1, 2, 2]);
});

test('the calendar runs from one job to another without leaving their dates', () => {
  const [from, to] = [toMonth('2021-09'), toMonth('2025-03')];
  assert.equal(monthBetween(from, to, 0), from);
  assert.equal(monthBetween(from, to, 1), to);
  let previous = from;
  for (let step = 0; step <= 100; step += 1) {
    const month = monthBetween(from, to, step / 100);
    assert.ok(month >= previous && month <= to);
    previous = month;
  }
});

test('the calendar also runs backwards when scrolling up', () => {
  const [from, to] = [toMonth('2026-08'), toMonth('2025-03')];
  assert.equal(monthBetween(from, to, 1), to);
  assert.ok(monthBetween(from, to, 0.5) < from);
});

test('months are written for people and for the calendar', () => {
  assert.deepEqual(formatMonth(toMonth('2026-08')), { name: 'Agosto', short: 'AGO', year: '2026' });
  assert.deepEqual(formatMonth(toMonth('2025-12')), { name: 'Diciembre', short: 'DIC', year: '2025' });
});
