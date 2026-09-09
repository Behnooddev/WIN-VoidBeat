// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import type { Transport } from './transport.js';
import type { Mixer } from './mixer.js';
import type { TrackRegistry } from './tracks.js';
import type { Sequencer } from './sequencer.js';
import type { InstrumentFactory } from './instruments.js';
import type { Sampler } from './sampler.js';
import type { EffectFactory } from './effects.js';
import type { AutomationEngine } from './automation.js';
import type { MidiEngine } from './midi.js';
import type { LiveEngine } from './live-engine.js';

export type AudioEngineState = 'uninitialized' | 'ready' | 'running' | 'suspended' | 'error';

/**
 * The top-level audio engine boundary consumed by the rest of the
 * application. Every subsystem is exposed through its own interface
 * so the UI layer never depends on implementation details.
 *
 * Subsystem implementations are introduced incrementally per
 * ROADMAP.md. Until a subsystem is implemented, accessing it throws
 * `NotImplementedError` (see ../engine/not-implemented.ts) rather
 * than returning a partially-working or fake implementation.
 */
export interface AudioEngine {
  readonly state: AudioEngineState;

  initialize(): Promise<void>;
  suspend(): Promise<void>;
  resume(): Promise<void>;
  dispose(): Promise<void>;

  readonly transport: Transport;
  readonly mixer: Mixer;
  readonly tracks: TrackRegistry;
  readonly sequencer: Sequencer;
  readonly instruments: InstrumentFactory;
  readonly sampler: Sampler;
  readonly effects: EffectFactory;
  readonly automation: AutomationEngine;
  readonly midi: MidiEngine;
  readonly live: LiveEngine;
}
