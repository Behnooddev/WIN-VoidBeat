// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { describe, expect, it, vi } from 'vitest';
import {
  AudioContextBootstrap,
  AudioDeviceUnavailableError,
  type PlatformAudioContext,
} from '../audio-context.js';

function createFakeContext(): PlatformAudioContext {
  let state: PlatformAudioContext['state'] = 'suspended';
  return {
    sampleRate: 48000,
    get state() {
      return state;
    },
    resume: vi.fn(async () => {
      state = 'running';
    }),
    suspend: vi.fn(async () => {
      state = 'suspended';
    }),
    close: vi.fn(async () => {
      state = 'closed';
    }),
  };
}

describe('AudioContextBootstrap', () => {
  it('creates a context on first initialize() and reuses it after', async () => {
    const factory = vi.fn(createFakeContext);
    const bootstrap = new AudioContextBootstrap(factory);

    const first = await bootstrap.initialize();
    const second = await bootstrap.initialize();

    expect(factory).toHaveBeenCalledTimes(1);
    expect(first).toBe(second);
  });

  it('throws AudioDeviceUnavailableError when requireContext is called before initialize', () => {
    const bootstrap = new AudioContextBootstrap(createFakeContext);
    expect(() => bootstrap.requireContext()).toThrow(AudioDeviceUnavailableError);
  });

  it('wraps factory failures in AudioDeviceUnavailableError', async () => {
    const bootstrap = new AudioContextBootstrap(() => {
      throw new Error('no audio device present');
    });
    await expect(bootstrap.initialize()).rejects.toThrow(AudioDeviceUnavailableError);
  });

  it('delegates suspend/resume/dispose to the underlying context', async () => {
    const context = createFakeContext();
    const bootstrap = new AudioContextBootstrap(() => context);
    await bootstrap.initialize();

    await bootstrap.suspend();
    expect(context.suspend).toHaveBeenCalledTimes(1);

    await bootstrap.resume();
    expect(context.resume).toHaveBeenCalledTimes(1);

    await bootstrap.dispose();
    expect(context.close).toHaveBeenCalledTimes(1);
    expect(() => bootstrap.requireContext()).toThrow(AudioDeviceUnavailableError);
  });
});
