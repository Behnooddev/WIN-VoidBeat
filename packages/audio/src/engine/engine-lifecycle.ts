// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import type { AudioEngineState } from '../interfaces/audio-engine.js';

const VALID_TRANSITIONS: Record<AudioEngineState, AudioEngineState[]> = {
  uninitialized: ['ready', 'error'],
  ready: ['running', 'error'],
  running: ['suspended', 'error'],
  suspended: ['running', 'error'],
  error: ['uninitialized'],
};

export class InvalidEngineTransitionError extends Error {
  constructor(from: AudioEngineState, to: AudioEngineState) {
    super(`Cannot transition audio engine from "${from}" to "${to}".`);
    this.name = 'InvalidEngineTransitionError';
  }
}

/**
 * Tracks and validates audio engine lifecycle transitions. This is
 * deliberately independent of any concrete audio backend (Web Audio,
 * native, etc.) so it can be tested without an audio device and
 * reused by whichever backend is introduced in Phase 1.
 */
export class EngineLifecycle {
  private _state: AudioEngineState = 'uninitialized';
  private listeners = new Set<(state: AudioEngineState) => void>();

  get state(): AudioEngineState {
    return this._state;
  }

  transition(to: AudioEngineState): void {
    const allowed = VALID_TRANSITIONS[this._state];
    if (!allowed.includes(to)) {
      throw new InvalidEngineTransitionError(this._state, to);
    }
    this._state = to;
    for (const listener of this.listeners) listener(to);
  }

  onStateChange(listener: (state: AudioEngineState) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}
