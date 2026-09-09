// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export type SynthesisEngineType = 'subtractive' | 'fm' | 'wavetable';

export interface EnvelopeParams {
  attackSeconds: number;
  decaySeconds: number;
  sustainLevel: number;
  releaseSeconds: number;
}

export interface OscillatorParams {
  waveform: 'sine' | 'saw' | 'square' | 'triangle' | 'wavetable';
  detuneCents: number;
  levelDb: number;
}

export interface SynthParams {
  engineType: SynthesisEngineType;
  oscillators: OscillatorParams[];
  filterCutoffHz: number;
  filterResonance: number;
  ampEnvelope: EnvelopeParams;
  filterEnvelope: EnvelopeParams;
  unisonVoices: number;
  glideSeconds: number;
}

/**
 * A playable instrument. Concrete engines (subtractive, FM,
 * wavetable) implement this against a shared note interface so the
 * sequencer and MIDI input do not need to know which synthesis
 * method is in use.
 */
export interface Instrument {
  readonly id: string;
  readonly engineType: SynthesisEngineType;
  params: SynthParams;

  noteOn(pitch: number, velocity: number): void;
  noteOff(pitch: number): void;
  allNotesOff(): void;
}

export interface InstrumentFactory {
  create(engineType: SynthesisEngineType): Instrument;
}
