// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import type { NavRailItem } from '@voidbeat/ui';

/**
 * The eight primary environments defined by the product
 * specification. Kept in its own module so the navigation contract
 * can be tested without rendering React.
 */
export const ENVIRONMENTS: readonly NavRailItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'studio', label: 'Studio' },
  { id: 'beat', label: 'Beat' },
  { id: 'sound', label: 'Sound' },
  { id: 'mixer', label: 'Mixer' },
  { id: 'live', label: 'Live' },
  { id: 'library', label: 'Library' },
  { id: 'settings', label: 'Settings' },
];
