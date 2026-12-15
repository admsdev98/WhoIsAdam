import assert from 'node:assert/strict';
import { test } from 'node:test';
import { layerAt, layerHeights, layerWeights } from '../src/scripts/tower.ts';

const COUNT = 5;

test('the scroll rests on every layer, in order, from the first to the last', () => {
  assert.equal(layerAt(0, COUNT), 0);
  assert.equal(layerAt(1, COUNT), COUNT - 1);
  let previous = 0;
  for (let step = 0; step <= 500; step += 1) {
    const layer = layerAt(step / 500, COUNT);
    assert.ok(layer >= previous && layer - previous < 0.06);
    previous = layer;
  }
  for (let index = 0; index < COUNT; index += 1) {
    assert.equal(layerAt((index + 0.3) / COUNT, COUNT), index);
  }
});

test('the light passes from one layer to the next without being lost', () => {
  [0, 0.4, 2.5, 3.9, 4].forEach((layer) => {
    const total = layerWeights(layer, COUNT).reduce((sum, weight) => sum + weight, 0);
    assert.ok(Math.abs(total - 1) < 1e-9);
  });
});

test('the chosen layer has the widest gap above and the pile keeps its order', () => {
  const heights = layerHeights(layerWeights(2, COUNT), 1);
  for (let index = 1; index < COUNT; index += 1) assert.ok(heights[index - 1] > heights[index]);
  const gaps = heights.slice(1).map((height, index) => heights[index] - height);
  assert.equal(Math.max(...gaps), gaps[1]);
});
