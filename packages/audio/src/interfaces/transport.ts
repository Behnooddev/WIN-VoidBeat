// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export type TransportState = 'stopped' | 'playing' | 'paused' | 'recording';

export interface TransportPosition {
  bar: number;
  beat: number;
  tick: number;
  seconds: number;
}

export interface LoopRegion {
  startSeconds: number;
  endSeconds: number;
  enabled: boolean;
}

/**
 * Drives musical timing for every other engine subsystem. All other
 * subsystems read timing from the Transport rather than maintaining
 * their own clocks.
 */
export interface Transport {
  readonly state: TransportState;
  readonly position: TransportPosition;
  bpm: number;
  timeSignature: { numerator: number; denominator: number };
  metronomeEnabled: boolean;
  countInBars: number;
  loop: LoopRegion;

  play(): void;
  pause(): void;
  stop(): void;
  record(): void;
  seek(position: Pick<TransportPosition, 'bar' | 'beat' | 'tick'>): void;

  onTick(listener: (position: TransportPosition) => void): () => void;
  onStateChange(listener: (state: TransportState) => void): () => void;
}
