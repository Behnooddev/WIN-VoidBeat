// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export interface MidiDeviceInfo {
  readonly id: string;
  readonly name: string;
  readonly direction: 'input' | 'output';
  connected: boolean;
}

export type MidiMessage =
  | { type: 'noteOn'; channel: number; note: number; velocity: number }
  | { type: 'noteOff'; channel: number; note: number; velocity: number }
  | { type: 'controlChange'; channel: number; controller: number; value: number }
  | { type: 'clock' };

export interface MidiMapping {
  readonly id: string;
  readonly controller: number;
  readonly channel: number;
  readonly targetParameterPath: string;
}

/**
 * MIDI I/O boundary. Implementations must not assume a single
 * connected device — `devices` may contain zero, one, or many
 * entries at any time.
 */
export interface MidiEngine {
  readonly devices: MidiDeviceInfo[];
  readonly mappings: MidiMapping[];

  onMessage(deviceId: string, listener: (message: MidiMessage) => void): () => void;
  send(deviceId: string, message: MidiMessage): void;

  startLearn(targetParameterPath: string): void;
  cancelLearn(): void;
  addMapping(mapping: Omit<MidiMapping, 'id'>): MidiMapping;
  removeMapping(mappingId: string): void;
}
