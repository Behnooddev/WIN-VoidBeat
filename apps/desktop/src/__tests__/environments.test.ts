// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { describe, expect, it } from 'vitest';
import { ENVIRONMENTS } from '../environments.js';

describe('ENVIRONMENTS', () => {
  it('defines exactly the eight environments from the product specification', () => {
    const ids = ENVIRONMENTS.map((e) => e.id);
    expect(ids).toEqual([
      'home',
      'studio',
      'beat',
      'sound',
      'mixer',
      'live',
      'library',
      'settings',
    ]);
  });

  it('has a unique id for every environment', () => {
    const ids = ENVIRONMENTS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
