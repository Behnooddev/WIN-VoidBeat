// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import type { ProjectFormatVersion } from './version.js';

/**
 * Track kinds supported by a VoidBeat project.
 */
export type TrackKind = 'audio' | 'midi' | 'instrument' | 'drum' | 'bus' | 'return' | 'master';

export interface ProjectTrack {
  readonly id: string;
  name: string;
  kind: TrackKind;
  volumeDb: number;
  pan: number;
  muted: boolean;
  soloed: boolean;
}

export interface ProjectMetadata {
  name: string;
  createdAt: string;
  modifiedAt: string;
  bpm: number;
  timeSignature: { numerator: number; denominator: number };
}

/**
 * The root, serializable representation of a VoidBeat project.
 *
 * This is the Phase 0 shape of the model: enough structure to define
 * the boundary between the project engine and everything else, not a
 * complete representation of every subsystem described in the
 * project specification. Fields are added as their owning subsystem
 * is implemented (see ROADMAP.md).
 */
export interface Project {
  readonly formatVersion: ProjectFormatVersion;
  readonly id: string;
  metadata: ProjectMetadata;
  tracks: ProjectTrack[];
}

export function createEmptyProject(input: { id: string; name: string }): Project {
  const now = new Date().toISOString();
  return {
    formatVersion: 1,
    id: input.id,
    metadata: {
      name: input.name,
      createdAt: now,
      modifiedAt: now,
      bpm: 120,
      timeSignature: { numerator: 4, denominator: 4 },
    },
    tracks: [
      {
        id: 'master',
        name: 'Master',
        kind: 'master',
        volumeDb: 0,
        pan: 0,
        muted: false,
        soloed: false,
      },
    ],
  };
}
