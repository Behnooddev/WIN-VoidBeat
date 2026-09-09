// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export interface MeterReading {
  peakDb: number;
  rmsDb: number;
  clipping: boolean;
}

export interface Send {
  readonly id: string;
  readonly targetBusId: string;
  levelDb: number;
  preFader: boolean;
}

/**
 * A single mixer channel strip. Real implementations must produce
 * meter readings that reflect actual signal — decorative or fixed
 * meter values are not a valid implementation of this interface.
 */
export interface MixerChannel {
  readonly id: string;
  readonly trackId: string;
  volumeDb: number;
  pan: number;
  muted: boolean;
  soloed: boolean;
  readonly sends: Send[];
  readonly insertEffectIds: string[];

  addSend(targetBusId: string): Send;
  removeSend(sendId: string): void;
  getMeterReading(): MeterReading;
}

export interface Mixer {
  readonly channels: MixerChannel[];
  readonly masterChannel: MixerChannel;

  createChannel(trackId: string): MixerChannel;
  removeChannel(channelId: string): void;
  getChannel(channelId: string): MixerChannel | undefined;
}
