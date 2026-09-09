// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { describe, expect, it } from 'vitest';
import { notImplemented, NotImplementedError } from '../not-implemented.js';

describe('notImplemented', () => {
  it('throws a NotImplementedError naming the subsystem', () => {
    expect(() => notImplemented('Sequencer')).toThrow(NotImplementedError);
    expect(() => notImplemented('Sequencer')).toThrow(/Sequencer/);
  });
});
