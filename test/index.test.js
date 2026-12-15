import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as algorithms from '../src/TerminalCommandSimulation/TerminalCommandSimulation.js';

test('module loads', () => {
  assert.ok(algorithms);
});
