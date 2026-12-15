import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cablePath } from '../src/scripts/cables.ts';

const numbers = (path: string) => path.match(/-?[\d.]+/g)!.map(Number);

test('a cable joins the group with the technology', () => {
  const points = numbers(cablePath({ x: 120, y: 60 }, { x: 50, y: 250 }, 180));
  assert.deepEqual(points.slice(0, 2), [120, 60]);
  assert.deepEqual(points.slice(-2), [50, 250]);
});

test('it goes straight down until the row above is over, so it never crosses it', () => {
  const [startX, , straight, firstX, , , , endX] = numbers(
    cablePath({ x: 120, y: 60 }, { x: 50, y: 250 }, 180),
  );
  assert.equal(straight, 180);
  assert.equal(firstX, startX);
  assert.equal(endX, 50);
});
