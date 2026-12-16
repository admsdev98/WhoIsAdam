import assert from 'node:assert/strict';
import { test } from 'node:test';
import { project } from '../src/data/project.ts';

test('the captures of each text stop while that text is on screen', () => {
  assert.deepEqual(
    project.captions.map(({ rest }) => Math.floor(rest)),
    project.captions.map((_, index) => index),
  );
});
