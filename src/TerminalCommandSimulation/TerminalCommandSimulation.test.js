import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { solution } from './TerminalCommandSimulation.js';

// Results are in the order [cp, ls, mv].
const cases = [
  ['example 1: mixed commands and references', ['ls', 'cp', 'mv', '!1', '!2', '!4'], [2, 3, 1]],
  ['example 2: chained references', ['cp', '!1', '!2', '!3', 'mv', '!5'], [4, 0, 2]],
  ['no commands', [], [0, 0, 0]],
  ['single cp', ['cp'], [1, 0, 0]],
  ['single ls', ['ls'], [0, 1, 0]],
  ['single mv', ['mv'], [0, 0, 1]],
  ['no references', ['mv', 'cp', 'mv', 'ls', 'mv', 'ls'], [1, 2, 3]],
  ['several references to the same command', ['ls', 'mv', '!2', '!2', '!2'], [0, 1, 4]],
  ['interleaved reference chains', ['cp', 'ls', '!1', '!2', '!3', '!4'], [3, 3, 0]],
  [
    'multi-digit reference',
    ['cp', 'ls', 'ls', 'ls', 'ls', 'ls', 'ls', 'ls', 'ls', 'mv', '!10', '!11'],
    [1, 8, 3],
  ],
];

describe('TerminalCommandSimulation', () => {
  for (const [name, commands, expected] of cases) {
    test(name, () => {
      assert.deepEqual(solution(commands), expected);
    });
  }

  test('does not modify the input', () => {
    const commands = ['ls', 'cp', '!1', '!3'];
    const original = [...commands];
    solution(commands);
    assert.deepEqual(commands, original);
  });

  // Each reference points to the one before it. Recursing without caching
  // overflows the stack, and re-walking the chain each time is O(n^2).
  test('100,000 commands in one reference chain', { timeout: 10_000 }, () => {
    const n = 100_000;
    const commands = Array.from({ length: n }, (_, i) => (i === 0 ? 'mv' : `!${i}`));
    assert.deepEqual(solution(commands), [0, 0, n]);
  });
});
