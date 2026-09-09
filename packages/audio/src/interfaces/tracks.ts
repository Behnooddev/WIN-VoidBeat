// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import type { TrackKind } from '@voidbeat/core';

export interface AudioClip {
  readonly id: string;
  startSeconds: number;
  durationSeconds: number;
  sourceSampleId: string;
  fadeInSeconds: number;
  fadeOutSeconds: number;
}

export interface EngineTrack {
  readonly id: string;
  kind: TrackKind;
  readonly clips: AudioClip[];

  addClip(clip: Omit<AudioClip, 'id'>): AudioClip;
  removeClip(clipId: string): void;
  splitClip(clipId: string, atSeconds: number): [AudioClip, AudioClip];
  moveClip(clipId: string, toSeconds: number): void;
}

export interface TrackRegistry {
  readonly tracks: EngineTrack[];
  createTrack(kind: TrackKind): EngineTrack;
  removeTrack(trackId: string): void;
  getTrack(trackId: string): EngineTrack | undefined;
}
