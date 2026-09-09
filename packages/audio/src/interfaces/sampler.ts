// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export type SamplerPlaybackMode = 'one-shot' | 'loop' | 'gate' | 'slice';

export interface SampleZone {
  readonly id: string;
  sampleId: string;
  startFrame: number;
  endFrame: number;
  loopStartFrame: number;
  loopEndFrame: number;
  reversed: boolean;
  pitchSemitones: number;
  gainDb: number;
  choke_group?: string;
}

export interface Sampler {
  readonly zones: SampleZone[];
  playbackMode: SamplerPlaybackMode;

  loadSample(sampleId: string, buffer: ArrayBuffer): Promise<void>;
  addZone(zone: Omit<SampleZone, 'id'>): SampleZone;
  removeZone(zoneId: string): void;
  slice(sampleId: string, sliceCount: number): SampleZone[];
  trigger(zoneId: string, velocity: number): void;
  release(zoneId: string): void;
}
