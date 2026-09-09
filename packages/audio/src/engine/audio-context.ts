// Copyright © 2026 Behnood Shafiei
// All rights reserved.

/**
 * Minimal shape of the platform audio context this module depends
 * on. Modeled after the Web Audio `AudioContext` / `BaseAudioContext`
 * surface so a browser `AudioContext` satisfies it directly, while
 * still allowing a test double with no real audio hardware.
 */
export interface PlatformAudioContext {
  readonly sampleRate: number;
  readonly state: 'suspended' | 'running' | 'closed';
  resume(): Promise<void>;
  suspend(): Promise<void>;
  close(): Promise<void>;
}

export type AudioContextFactory = () => PlatformAudioContext;

export class AudioDeviceUnavailableError extends Error {
  constructor(reason: string) {
    super(`No audio context is available: ${reason}`);
    this.name = 'AudioDeviceUnavailableError';
  }
}

/**
 * Owns the single platform audio context for the engine. Device
 * enumeration and selection (Phase 1) build on top of this boundary;
 * Phase 0 only establishes context creation, resume/suspend, and
 * disposal.
 */
export class AudioContextBootstrap {
  private context: PlatformAudioContext | null = null;

  constructor(private readonly factory: AudioContextFactory) {}

  async initialize(): Promise<PlatformAudioContext> {
    if (this.context) return this.context;
    try {
      this.context = this.factory();
    } catch (cause) {
      throw new AudioDeviceUnavailableError(cause instanceof Error ? cause.message : String(cause));
    }
    return this.context;
  }

  requireContext(): PlatformAudioContext {
    if (!this.context) {
      throw new AudioDeviceUnavailableError('initialize() has not been called yet.');
    }
    return this.context;
  }

  async suspend(): Promise<void> {
    await this.requireContext().suspend();
  }

  async resume(): Promise<void> {
    await this.requireContext().resume();
  }

  async dispose(): Promise<void> {
    if (!this.context) return;
    await this.context.close();
    this.context = null;
  }
}
