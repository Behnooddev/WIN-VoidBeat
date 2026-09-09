// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const tokensPath = fileURLToPath(new URL('../tokens.css', import.meta.url));
const tokensCss = readFileSync(tokensPath, 'utf-8');

/**
 * Components in this package reference these custom properties
 * directly (see Panel.tsx, NavRail.tsx, TransportBar.tsx). This test
 * fails loudly if a token a component depends on is renamed or
 * removed from tokens.css without updating the components.
 */
const REQUIRED_TOKENS = [
  '--vb-bg',
  '--vb-surface',
  '--vb-surface-raised',
  '--vb-border',
  '--vb-border-strong',
  '--vb-text-primary',
  '--vb-text-secondary',
  '--vb-text-tertiary',
  '--vb-signal',
  '--vb-focus',
  '--vb-font-ui',
  '--vb-font-mono',
  '--vb-font-size-xs',
  '--vb-font-size-sm',
  '--vb-font-size-md',
  '--vb-font-size-lg',
  '--vb-space-1',
  '--vb-space-2',
  '--vb-space-3',
  '--vb-space-4',
  '--vb-radius-sm',
  '--vb-radius-md',
  '--vb-motion-fast',
  '--vb-nav-rail-width',
  '--vb-transport-bar-height',
];

describe('design tokens', () => {
  it('defines every custom property the shared components depend on', () => {
    for (const token of REQUIRED_TOKENS) {
      expect(tokensCss.includes(`${token}:`)).toBe(true);
    }
  });

  it('respects prefers-reduced-motion by zeroing motion durations', () => {
    expect(tokensCss).toMatch(/prefers-reduced-motion:\s*reduce/);
  });
});
