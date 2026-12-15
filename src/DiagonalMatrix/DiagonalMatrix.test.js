import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { solution } from './DiagonalMatrix.js';

const cases = [
  [
    'example from the problem statement (4x4)',
    [
      [1, 2, 3, 4],
      [5, 6, 7, 8],
      [9, 10, 11, 12],
      [13, 14, 15, 16],
    ],
    [
      [1, 9, 5, 4],
      [14, 6, 7, 2],
      [15, 10, 11, 3],
      [13, 12, 8, 16],
    ],
  ],
  ['1x1: only a diagonal element', [[7]], [[7]]],
  ['2x2: every element is on a diagonal', [[1, 2], [3, 4]], [[1, 2], [3, 4]]],
  [
    '3x3: only the edge midpoints move',
    [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ],
    [
      [1, 4, 3],
      [8, 5, 2],
      [7, 6, 9],
    ],
  ],
  [
    '5x5: inner and outer rings both rotate',
    [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18, 19, 20],
      [21, 22, 23, 24, 25],
    ],
    [
      [1, 16, 11, 6, 5],
      [22, 7, 12, 9, 2],
      [23, 18, 13, 8, 3],
      [24, 17, 14, 19, 4],
      [21, 20, 15, 10, 25],
    ],
  ],
  [
    'zeros and negative numbers',
    [
      [0, -1, 0],
      [-2, 0, -3],
      [0, -4, 0],
    ],
    [
      [0, -2, 0],
      [-4, 0, -1],
      [0, -3, 0],
    ],
  ],
];

describe('DiagonalMatrix', () => {
  for (const [name, matrix, expected] of cases) {
    test(name, () => {
      assert.deepEqual(solution(matrix), expected);
    });
  }

  test('500x500: largest allowed size', { timeout: 10_000 }, () => {
    const n = 500;
    const build = (valueAt) =>
      Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => valueAt(r, c)));
    const original = (r, c) => r * n + c;
    // After a clockwise turn, (r, c) holds what was at (n - 1 - c, r).
    const expected = build((r, c) =>
      r === c || r + c === n - 1 ? original(r, c) : original(n - 1 - c, r),
    );

    // assert.ok avoids printing a 250,000-element diff on failure.
    const result = solution(build(original));
    assert.ok(JSON.stringify(result) === JSON.stringify(expected), '500x500 result is incorrect');
  });
});
