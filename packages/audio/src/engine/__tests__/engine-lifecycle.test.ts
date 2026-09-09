// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { describe, expect, it, vi } from 'vitest';
import { EngineLifecycle, InvalidEngineTransitionError } from '../engine-lifecycle.js';

describe('EngineLifecycle', () => {
  it('starts uninitialized', () => {
    const lifecycle = new EngineLifecycle();
    expect(lifecycle.state).toBe('uninitialized');
  });

  it('allows the documented happy-path transitions', () => {
    const lifecycle = new EngineLifecycle();
    lifecycle.transition('ready');
    lifecycle.transition('running');
    lifecycle.transition('suspended');
    lifecycle.transition('running');
    expect(lifecycle.state).toBe('running');
  });

  it('rejects transitions that skip required states', () => {
    const lifecycle = new EngineLifecycle();
    expect(() => lifecycle.transition('running')).toThrow(InvalidEngineTransitionError);
  });

  it('allows recovery from error back to uninitialized only', () => {
    const lifecycle = new EngineLifecycle();
    lifecycle.transition('ready');
    lifecycle.transition('error');
    expect(() => lifecycle.transition('running')).toThrow(InvalidEngineTransitionError);
    lifecycle.transition('uninitialized');
    expect(lifecycle.state).toBe('uninitialized');
  });

  it('notifies listeners on every successful transition', () => {
    const lifecycle = new EngineLifecycle();
    const listener = vi.fn();
    lifecycle.onStateChange(listener);

    lifecycle.transition('ready');
    lifecycle.transition('running');

    expect(listener).toHaveBeenNthCalledWith(1, 'ready');
    expect(listener).toHaveBeenNthCalledWith(2, 'running');
  });

  it('stops notifying after unsubscribe', () => {
    const lifecycle = new EngineLifecycle();
    const listener = vi.fn();
    const unsubscribe = lifecycle.onStateChange(listener);
    unsubscribe();

    lifecycle.transition('ready');
    expect(listener).not.toHaveBeenCalled();
  });
});
